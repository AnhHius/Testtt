import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  customer: mongoose.Types.ObjectId;
  homestay: mongoose.Types.ObjectId;
  checkInDate: Date;
  checkOutDate: Date;
  numberOfGuests: number;
  numberOfNights: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'paid' | 'cancelled' | 'completed';
  paymentMethod?: 'qr' | 'card';
  paymentProof?: string;
  cancellationReason?: string;
  cancelledBy?: 'customer' | 'host';
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    customer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    homestay: {
      type: Schema.Types.ObjectId,
      ref: 'Homestay',
      required: true,
    },
    checkInDate: {
      type: Date,
      required: [true, 'Check-in date is required'],
    },
    checkOutDate: {
      type: Date,
      required: [true, 'Check-out date is required'],
    },
    numberOfGuests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'Must have at least 1 guest'],
    },
    numberOfNights: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: [0, 'Price must be greater than 0'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'paid', 'cancelled', 'completed'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      enum: ['qr', 'card'],
    },
    paymentProof: String,
    cancellationReason: String,
    cancelledBy: {
      type: String,
      enum: ['customer', 'host'],
    },
  },
  { timestamps: true },
);

// Index for efficient queries
BookingSchema.index({ customer: 1, status: 1 });
BookingSchema.index({ homestay: 1, checkInDate: 1, checkOutDate: 1 });
BookingSchema.index({ status: 1 });

export const Booking = mongoose.model<IBooking>('Booking', BookingSchema);
