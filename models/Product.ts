import mongoose, { Schema, Document, Types } from 'mongoose';

const ImageSchema = new Schema({
  url: String,
  publicId: String,
});

export interface IProduct extends Document {
  name: string;
  slug: string;
  description?: string;
  fabric: string;
  occasion: string[];
  color: string[];
  price: number;
  discountedPrice?: number;
  stock: number;
  images: typeof ImageSchema[];
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  tags: string[];
  ratings: { average: number; count: number };
  reviews: Types.ObjectId[];
  category?: string;
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  fabric: { type: String, enum: ['Chanderi', 'Banarasi', 'Organza', 'Cotton', 'Silk', 'Other'] },
  occasion: [String],
  color: [String],
  price: { type: Number, required: true },
  discountedPrice: Number,
  stock: { type: Number, default: 0 },
  images: [ImageSchema],
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  tags: [String],
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 },
  },
  reviews: [{ type: Schema.Types.ObjectId, ref: 'Review' }],
  category: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
