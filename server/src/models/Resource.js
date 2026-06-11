import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
  ngo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Please provide resource title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide description'],
  },
  category: {
    type: String,
    required: [true, 'Please provide category'],
    enum: ['food', 'clothing', 'medical', 'educational', 'electronics', 'furniture', 'books', 'toys', 'equipment', 'other'],
  },
  condition: {
    type: String,
    required: [true, 'Please provide condition'],
    enum: ['new', 'like_new', 'good', 'fair', 'needs_repair'],
  },
  quantity: {
    type: Number,
    required: [true, 'Please provide quantity'],
    min: 1,
  },
  unit: {
    type: String,
    enum: ['pieces', 'kg', 'liters', 'boxes', 'sets', 'units'],
    default: 'pieces',
  },
  expiryDate: {
    type: Date,
  },
  location: {
    street: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: String,
    country: { type: String, default: 'India' },
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
  },
  photos: [{
    type: String,
  }],
  exchangeType: {
    type: String,
    required: [true, 'Please provide exchange type'],
    enum: ['donate', 'borrow', 'swap', 'low_cost'],
  },
  cost: {
    type: Number,
    default: 0,
  },
  availability: {
    type: String,
    enum: ['available', 'reserved', 'fulfilled', 'unavailable'],
    default: 'available',
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium',
  },
  tags: [{
    type: String,
  }],
  requirements: {
    type: String,
  },
  pickupInstructions: {
    type: String,
  },
  views: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Index location for geospatial queries
resourceSchema.index({ location: '2dsphere' });
// Index for search
resourceSchema.index({ category: 1, availability: 1 });
resourceSchema.index({ ngo: 1, availability: 1 });

const Resource = mongoose.model('Resource', resourceSchema);

export default Resource;
