import { Schema, model, Document, Types } from 'mongoose';

export const BOOKING_STATUSES = [
  'pending',
  'confirmed',
  'in_progress',
  'completed',
  'cancelled',
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface IStatusChange {
  status: BookingStatus;
  at: Date;
  note?: string;
  by?: string;
}

export interface IBookingAddress {
  label: string;
  contactName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  locationConfirmed?: boolean;
}

export interface IBooking extends Document {
  _id: Types.ObjectId;
  reference: string;
  user: Types.ObjectId;
  service: Types.ObjectId;
  serviceSlug: string;
  serviceName: string;
  categorySlug: string;
  packageId: string;
  packageName: string;
  packagePrice: number;
  durationMins: number;
  date: string;
  slot: string;
  slotLabel: string;
  address: IBookingAddress;
  notes?: string;
  status: BookingStatus;
  statusHistory: IStatusChange[];
  idempotencyKey: string;
  total: number;
  createdAt: Date;
  updatedAt: Date;
}

const addressSnapshotSchema = new Schema<IBookingAddress>(
  {
    label: { type: String, required: true },
    contactName: { type: String, required: true },
    phone: { type: String, required: true },
    line1: { type: String, required: true },
    line2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    latitude: { type: Number, min: -90, max: 90 },
    longitude: { type: Number, min: -180, max: 180 },
    locationConfirmed: { type: Boolean, default: false },
  },
  { _id: false },
);

const statusChangeSchema = new Schema<IStatusChange>(
  {
    status: { type: String, required: true },
    at: { type: Date, required: true },
    note: { type: String },
    by: { type: String },
  },
  { _id: false },
);

const bookingSchema = new Schema<IBooking>(
  {
    reference: { type: String, required: true, unique: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    serviceSlug: { type: String, required: true },
    serviceName: { type: String, required: true },
    categorySlug: { type: String, required: true },
    packageId: { type: String, required: true },
    packageName: { type: String, required: true },
    packagePrice: { type: Number, required: true, min: 0 },
    durationMins: { type: Number, required: true, min: 15 },
    date: { type: String, required: true, index: true },
    slot: { type: String, required: true },
    slotLabel: { type: String, required: true },
    address: { type: addressSnapshotSchema, required: true },
    notes: { type: String, maxlength: 500 },
    status: {
      type: String,
      enum: BOOKING_STATUSES,
      default: 'pending',
      index: true,
    },
    statusHistory: { type: [statusChangeSchema], default: [] },
    idempotencyKey: { type: String, required: true },
    total: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

bookingSchema.index({ user: 1, idempotencyKey: 1 }, { unique: true });
bookingSchema.index({ date: 1, slot: 1, status: 1 });

bookingSchema.set('toJSON', {
  transform: (_doc, ret: any) => {
    ret.id = String(ret._id);
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export const Booking = model<IBooking>('Booking', bookingSchema);

