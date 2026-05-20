import mongoose, { Schema, Document } from 'mongoose';

export interface IBanner extends Document {
  title: string;
  imageUrl: string;
  linkTo: string;
  isActive: boolean;
  position: number;
}

const BannerSchema = new Schema<IBanner>({
  title: String,
  imageUrl: String,
  linkTo: String,
  isActive: { type: Boolean, default: true },
  position: Number,
});

export default mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);
