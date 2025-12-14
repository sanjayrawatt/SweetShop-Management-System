import mongoose, { Schema, Document } from 'mongoose';
import { ISweet } from '../types';

export interface ISweetDocument extends Omit<ISweet, '_id'>, Document {}

const sweetSchema = new Schema<ISweetDocument>(
  {
    name: {
      type: String,
      required: [true, 'Sweet name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
      default: 0,
    },
    description: {
      type: String,
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISweetDocument>('Sweet', sweetSchema);
