import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
  ngo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Please provide need title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide description'],
  },
  category: {
    type: String,
    required: [true, 'Please provide category'],
    enum: ['food', 'clothing', 'medical', 'educational', 'electronics', 'furniture', 'books', 'toys', 'equipment', 'volunteers', 'funds', 'other'],
  },
  quantity: {
    type: Number,
    required: [true, 'Please provide quantity'],
    min: 1,
  },
  unit: {
    type: String,
    enum: ['pieces', 'kg', 'liters', 'boxes', 'sets', 'units', 'hours', 'currency'],
    default: 'pieces',
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium',
  },
  isRecurring: {
    type: Boolean,
    default: false,
  },
  recurringInterval: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'quarterly', 'yearly'],
  },
  deadline: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'fulfilled', 'closed'],
    default: 'open',
  },
  tags: [{
    type: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Wishlist = mongoose.model('Wishlist', wishlistSchema);

export default Wishlist;
