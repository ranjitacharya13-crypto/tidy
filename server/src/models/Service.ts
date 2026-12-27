import { Schema, model, Document, Types } from 'mongoose';

export interface IPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMins: number;
  popular?: boolean;
}

export interface IService extends Document {
  _id: Types.ObjectId;
  slug: string;
  name: string;
  categorySlug: string;
  summary: string;
  description: string;
  basePrice: number;
  durationMins: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  packages: IPackage[];
  popular: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const packageSchema = new Schema<IPackage>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    durationMins: { type: Number, required: true, min: 15 },
    popular: { type: Boolean, default: false },
  },
  { _id: false },
);

const serviceSchema = new Schema<IService>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    categorySlug: { type: String, required: true, index: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    basePrice: { type: Number, required: true, min: 0, index: true },
    durationMins: { type: Number, required: true, min: 15 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    badge: { type: String },
    highlights: { type: [String], default: [] },
    includes: { type: [String], default: [] },
    excludes: { type: [String], default: [] },
    packages: { type: [packageSchema], default: [] },
    popular: { type: Boolean, default: false, index: true },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

serviceSchema.index({ name: 'text', summary: 'text', description: 'text' });

serviceSchema.set('toJSON', {
  transform: (_doc, ret: any) => {
    ret.id = String(ret._id);
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export const Service = model<IService>('Service', serviceSchema);

