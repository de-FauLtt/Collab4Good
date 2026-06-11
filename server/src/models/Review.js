import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  exchangeRequest: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ExchangeRequest',
    required: true,
  },
  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  reviewed: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: [true, 'Please provide a comment'],
  },
  categories: {
    communication: { type: Number, min: 1, max: 5, default: 5 },
    reliability: { type: Number, min: 1, max: 5, default: 5 },
    resourceQuality: { type: Number, min: 1, max: 5, default: 5 },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Ensure one review per exchange per direction
reviewSchema.index({ exchangeRequest: 1, reviewer: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

export default Review;
