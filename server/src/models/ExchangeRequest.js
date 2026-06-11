import mongoose from 'mongoose';

const exchangeRequestSchema = new mongoose.Schema({
  resource: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource',
    required: true,
  },
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'counter_offered', 'agreed', 'scheduled', 'completed', 'cancelled'],
    default: 'pending',
  },
  exchangeType: {
    type: String,
    enum: ['donate', 'borrow', 'swap', 'low_cost'],
    required: true,
  },
  message: {
    type: String,
  },
  counterOffer: {
    type: String,
  },
  counterCost: {
    type: Number,
    default: 0,
  },
  agreedTerms: {
    type: String,
  },
  scheduledPickup: {
    date: Date,
    time: String,
    location: String,
    notes: String,
  },
  requesterConfirmed: {
    type: Boolean,
    default: false,
  },
  providerConfirmed: {
    type: Boolean,
    default: false,
  },
  completedAt: {
    type: Date,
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

const ExchangeRequest = mongoose.model('ExchangeRequest', exchangeRequestSchema);

export default ExchangeRequest;
