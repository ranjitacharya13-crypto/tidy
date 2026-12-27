import bcrypt from 'bcryptjs';
import { connectDatabase, disconnectDatabase } from './config/db';
import { User } from './models/User';
import { Address } from './models/Address';
import { Category } from './models/Category';
import { Service } from './models/Service';
import { Booking } from './models/Booking';
import { categorySeeds, serviceSeeds } from './data/catalog';
import { addDaysKey } from './lib/slots';
import { makeReference } from './lib/status';

const DEMO_PASSWORD = 'Tidy@1234';
const ADMIN_PASSWORD = 'Admin@1234';

async function seed() {
  await connectDatabase();

  console.log('[seed] clearing catalogue');
  await Promise.all([Category.deleteMany({}), Service.deleteMany({})]);

  const categories = await Category.insertMany(categorySeeds);
  console.log(`[seed] inserted ${categories.length} categories`);

  const services = await Service.insertMany(
    serviceSeeds.map((service) => ({
      ...service,
      basePrice: Math.min(...service.packages.map((item) => item.price)),
      durationMins: service.packages[0].durationMins,
    })),
  );
  console.log(`[seed] inserted ${services.length} services`);

  const [customerHash, adminHash] = await Promise.all([
    bcrypt.hash(DEMO_PASSWORD, 10),
    bcrypt.hash(ADMIN_PASSWORD, 10),
  ]);

  const customer = await User.findOneAndUpdate(
    { email: 'customer@tidy.test' },
    {
      $set: {
        name: 'Aarav Demo',
        email: 'customer@tidy.test',
        phone: '9876543210',
        passwordHash: customerHash,
        role: 'customer',
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  const admin = await User.findOneAndUpdate(
    { email: 'admin@tidy.test' },
    {
      $set: {
        name: 'Tidy Admin',
        email: 'admin@tidy.test',
        phone: '9876500000',
        passwordHash: adminHash,
        role: 'admin',
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  console.log(`[seed] demo customer ${customer.email} / ${DEMO_PASSWORD}`);
  console.log(`[seed] demo admin ${admin.email} / ${ADMIN_PASSWORD}`);

  await Address.deleteMany({ user: customer._id });
  const address = await Address.create({
    user: customer._id,
    label: 'Home',
    contactName: 'Aarav Demo',
    phone: '9876543210',
    line1: '42, Palm Grove Residency',
    line2: 'Indiranagar 2nd Stage',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
  });

  console.log('[seed] demo address created');

  const bySlug = new Map(services.map((service) => [service.slug, service]));

  function demoBooking(input: {
    slug: string;
    packageIndex: number;
    date: string;
    slot: string;
    slotLabel: string;
    status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
    history: { status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'; note: string }[];
  }) {
    const service = bySlug.get(input.slug);
    if (!service) throw new Error(`Unknown demo service ${input.slug}`);
    const selected = service.packages[input.packageIndex];
    return {
      reference: makeReference(),
      user: customer._id,
      service: service._id,
      serviceSlug: service.slug,
      serviceName: service.name,
      categorySlug: service.categorySlug,
      packageId: selected.id,
      packageName: selected.name,
      packagePrice: selected.price,
      durationMins: selected.durationMins,
      date: input.date,
      slot: input.slot,
      slotLabel: input.slotLabel,
      address: {
        label: address.label,
        contactName: address.contactName,
        phone: address.phone,
        line1: address.line1,
        line2: address.line2,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },
      notes: 'Demo booking created by the seed script.',
      status: input.status,
      statusHistory: input.history.map((entry, index) => ({
        status: entry.status,
        at: new Date(Date.now() - (input.history.length - index) * 3_600_000),
        note: entry.note,
        by: index === 0 ? 'customer' : 'admin',
      })),
      idempotencyKey: `seed-${service.slug}-${input.date}-${input.slot}`,
      total: selected.price,
    };
  }

  const demoBookings = [
    demoBooking({
      slug: 'deep-home-cleaning',
      packageIndex: 1,
      date: addDaysKey(1),
      slot: '10:00',
      slotLabel: '10:00 AM - 12:00 PM',
      status: 'pending',
      history: [{ status: 'pending', note: 'Booking created' }],
    }),
    demoBooking({
      slug: 'ac-deep-cleaning',
      packageIndex: 0,
      date: addDaysKey(2),
      slot: '14:00',
      slotLabel: '2:00 PM - 4:00 PM',
      status: 'confirmed',
      history: [
        { status: 'pending', note: 'Booking created' },
        { status: 'confirmed', note: 'Confirmed by Tidy operations' },
      ],
    }),
    demoBooking({
      slug: 'bathroom-deep-cleaning',
      packageIndex: 0,
      date: addDaysKey(-3),
      slot: '16:00',
      slotLabel: '4:00 PM - 6:00 PM',
      status: 'completed',
      history: [
        { status: 'pending', note: 'Booking created' },
        { status: 'confirmed', note: 'Confirmed by Tidy operations' },
        { status: 'in_progress', note: 'Professional started the job' },
        { status: 'completed', note: 'Job completed' },
      ],
    }),
    demoBooking({
      slug: 'sofa-carpet-cleaning',
      packageIndex: 0,
      date: addDaysKey(4),
      slot: '08:00',
      slotLabel: '8:00 AM - 10:00 AM',
      status: 'cancelled',
      history: [
        { status: 'pending', note: 'Booking created' },
        { status: 'cancelled', note: 'Cancelled by customer' },
      ],
    }),
  ];

  await Booking.deleteMany({ user: customer._id });
  await Booking.insertMany(demoBookings);
  console.log(`[seed] inserted ${demoBookings.length} demo bookings`);

  await Promise.all([
    User.syncIndexes(),
    Address.syncIndexes(),
    Category.syncIndexes(),
    Service.syncIndexes(),
    Booking.syncIndexes(),
  ]);

  console.log('[seed] done');
  await disconnectDatabase();
}

seed().catch(async (error) => {
  console.error('[seed] failed', error);
  await disconnectDatabase().catch(() => undefined);
  process.exit(1);
});
