import mongoose, { Schema, Document, Types } from 'mongoose';

const AddressSchema = new Schema({
  street: String,
  city: String,
  state: String,
  zip: String,
  country: String,
});

const OrderItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product' },
  qty: Number,
  price: Number,
});

export interface IOrder extends Document {
  user: Types.ObjectId;
  items: typeof OrderItemSchema[];
  totalAmount: number;
  discount?: number;
  couponUsed?: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  paymentId?: string;
  orderStatus: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: typeof AddressSchema;
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  items: [OrderItemSchema],
  totalAmount: Number,
  discount: Number,
  couponUsed: String,
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  paymentId: String,
  orderStatus: { type: String, enum: ['pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  shippingAddress: AddressSchema,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
