import { Schema, model, Document } from 'mongoose';

export interface ICategory extends Document {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  order: number;
  active: boolean;
}

const categorySchema = new Schema<ICategory>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
    accent: { type: String, required: true },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

categorySchema.set('toJSON', {
  transform: (_doc, ret: any) => {
    ret.id = String(ret._id);
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export const Category = model<ICategory>('Category', categorySchema);

