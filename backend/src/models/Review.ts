import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  customer: mongoose.Types.ObjectId;
  homestay: mongoose.Types.ObjectId;
  booking: mongoose.Types.ObjectId;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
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
    booking: {
      type: Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
      unique: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be between 1 and 5'],
      max: [5, 'Rating must be between 1 and 5'],
    },
    comment: {
      type: String,
      required: [true, 'Comment is required'],
      minlength: [10, 'Comment must be at least 10 characters'],
      maxlength: [1000, 'Comment must not exceed 1000 characters'],
    },
  },
  { timestamps: true },
);

// Index for efficient queries
ReviewSchema.index({ homestay: 1 });
ReviewSchema.index({ customer: 1 });

export const Review = mongoose.model<IReview>('Review', ReviewSchema);
