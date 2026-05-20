import mongoose, { Schema, Document } from 'mongoose';

export interface ICoupon extends Document {
  code: string;
  discountType: 'flat' | 'percent';
  discountValue: number;
  minOrderValue?: number;
  maxUses?: number;
  usedCount?: number;
  expiresAt?: Date;
  isActive: boolean;
}

const CouponSchema = new Schema<ICoupon>({
  code: { type: String, unique: true },
  discountType: { type: String, enum: ['flat', 'percent'] },
  discountValue: Number,
  minOrderValue: Number,
  maxUses: Number,
  usedCount: { type: Number, default: 0 },
  expiresAt: Date,
  isActive: { type: Boolean, default: true },
});

export default mongoose.models.Coupon || mongoose.model<ICoupon>('Coupon', CouponSchema);
