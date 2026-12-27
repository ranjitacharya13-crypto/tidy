import { Router } from 'express';
import { z } from 'zod';
import { Types } from 'mongoose';
import { Booking } from '../models/Booking';
import { Service } from '../models/Service';
import { Address } from '../models/Address';
import { ApiError, asyncHandler } from '../middleware/error';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  SLOTS,
  SLOT_CAPACITY,
  getSlot,
  isWithinBookingWindow,
  listBookableDates,
} from '../lib/slots';
import { isActiveStatus, makeReference } from '../lib/status';
import { isApprovedCategory, getApprovedCategories } from '../data/catalog';

const router = Router();
router.use(requireAuth);

const ACTIVE_STATUSES = ['pending', 'confirmed', 'in_progress'] as const;

const availabilitySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'),
});

const createSchema = z.object({
  serviceId: z.string().min(1, 'Choose a service'),
  packageId: z.string().min(1, 'Choose a package'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a valid date'),
  slot: z.string().min(1, 'Choose a time slot'),
  addressId: z.string().min(1, 'Choose a service address'),
  notes: z.string().trim().max(500).optional().or(z.literal('')),
  idempotencyKey: z.string().min(8).max(120),
});

router.get(
  '/dates',
  asyncHandler(async (_req, res) => {
    res.json({ dates: listBookableDates() });
  }),
);

router.get(
  '/availability',
  validate(availabilitySchema, 'query'),
  asyncHandler(async (req, res) => {
    const { date } = req.query as unknown as z.infer<typeof availabilitySchema>;

    if (!isWithinBookingWindow(date)) {
      throw ApiError.badRequest('Pick a date within the next 14 days');
    }

    const counts = await Booking.aggregate<{ _id: string; count: number }>([
      { $match: { date, status: { $in: ACTIVE_STATUSES } } },
      { $group: { _id: '$slot', count: { $sum: 1 } } },
    ]);

    const bySlot = new Map(counts.map((row) => [row._id, row.count]));

    res.json({
      date,
      capacity: SLOT_CAPACITY,
      slots: SLOTS.map((slot) => {
        const booked = bySlot.get(slot.id) ?? 0;
        const remaining = Math.max(0, SLOT_CAPACITY - booked);
        return { ...slot, remaining, available: remaining > 0 };
      }),
    });
  }),
);

router.post(
  '/',
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as z.infer<typeof createSchema>;

    const existing = await Booking.findOne({
      user: req.user!.id,
      idempotencyKey: body.idempotencyKey,
    });
    if (existing) {
      res.status(200).json({ booking: existing, replayed: true });
      return;
    }

    if (!isWithinBookingWindow(body.date)) {
      throw ApiError.badRequest('Pick a date within the next 14 days');
    }

    const slot = getSlot(body.slot);
    if (!slot) throw ApiError.badRequest('That time slot is not available');

    const service = await Service.findOne({ _id: body.serviceId, active: true });
    if (!service) throw ApiError.badRequest('That service is no longer available');

    // Reject bookings for unapproved categories
    if (!isApprovedCategory(service.categorySlug)) {
      throw ApiError.badRequest('This service is not available for booking');
    }

    const selectedPackage = service.packages.find((item) => item.id === body.packageId);
    if (!selectedPackage) throw ApiError.badRequest('That package is no longer available');

    const address = await Address.findOne({ _id: body.addressId, user: req.user!.id });
    if (!address) throw ApiError.badRequest('Choose one of your saved addresses');

    const activeCount = await Booking.countDocuments({
      date: body.date,
      slot: body.slot,
      status: { $in: ACTIVE_STATUSES },
    });
    if (activeCount >= SLOT_CAPACITY) {
      throw ApiError.conflict('That slot was just booked. Please pick another time.');
    }

    const statusHistory = [
      {
        status: 'pending' as const,
        at: new Date(),
        note: 'Booking created',
        by: 'customer',
      },
    ];

    let booking = null;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      try {
        booking = await Booking.create({
          reference: makeReference(),
          user: new Types.ObjectId(req.user!.id),
          service: service._id,
          serviceSlug: service.slug,
          serviceName: service.name,
          categorySlug: service.categorySlug,
          packageId: selectedPackage.id,
          packageName: selectedPackage.name,
          packagePrice: selectedPackage.price,
          durationMins: selectedPackage.durationMins,
          date: body.date,
          slot: slot.id,
          slotLabel: slot.label,
          address: {
            label: address.label,
            contactName: address.contactName,
            phone: address.phone,
            line1: address.line1,
            line2: address.line2,
            city: address.city,
            state: address.state,
            pincode: address.pincode,
            latitude: address.latitude,
            longitude: address.longitude,
            locationConfirmed: address.locationConfirmed,
          },
          notes: body.notes || undefined,
          status: 'pending',
          statusHistory,
          idempotencyKey: body.idempotencyKey,
          total: selectedPackage.price,
        });
        break;
      } catch (error) {
        const mongoError = error as { code?: number; keyValue?: Record<string, unknown> };
        const isReferenceCollision =
          mongoError.code === 11000 && mongoError.keyValue && 'reference' in mongoError.keyValue;
        if (!isReferenceCollision) throw error;
      }
    }

    if (!booking) {
      throw new ApiError(500, 'Could not create the booking. Please try again.', 'booking_failed');
    }

    // Guard against a race where two requests grab the last slot at the same time.
    const afterInsert = await Booking.countDocuments({
      date: body.date,
      slot: body.slot,
      status: { $in: ACTIVE_STATUSES },
    });
    if (afterInsert > SLOT_CAPACITY) {
      await Booking.deleteOne({ _id: booking._id });
      throw ApiError.conflict('That slot was just booked. Please pick another time.');
    }

    res.status(201).json({ booking, replayed: false });
  }),
);

router.get(
  '/mine',
  asyncHandler(async (req, res) => {
    const bookings = await Booking.find({ user: req.user!.id }).sort({
      date: -1,
      createdAt: -1,
    });
    res.json({ bookings });
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw ApiError.notFound('Booking not found');
    const owns = String(booking.user) === req.user!.id;
    if (!owns && req.user!.role !== 'admin') throw ApiError.forbidden();
    res.json({ booking });
  }),
);

router.patch(
  '/:id/cancel',
  asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw ApiError.notFound('Booking not found');
    if (String(booking.user) !== req.user!.id) throw ApiError.forbidden();

    if (booking.status === 'cancelled') {
      res.json({ booking, alreadyCancelled: true });
      return;
    }
    if (!isActiveStatus(booking.status) || booking.status === 'in_progress') {
      throw ApiError.conflict('This booking can no longer be cancelled');
    }

    booking.status = 'cancelled';
    booking.statusHistory.push({
      status: 'cancelled',
      at: new Date(),
      note: 'Cancelled by customer',
      by: 'customer',
    });
    await booking.save();

    res.json({ booking, alreadyCancelled: false });
  }),
);

export default router;
