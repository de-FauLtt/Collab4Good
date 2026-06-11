import ExchangeRequest from '../models/ExchangeRequest.js';
import Resource from '../models/Resource.js';
import User from '../models/User.js';
import { sendExchangeRequestEmail, sendRequestAcceptedEmail, sendRequestRejectedEmail } from '../utils/emailService.js';

// @desc    Create exchange request
// @route   POST /api/exchange/request
// @access  Private
export const createExchangeRequest = async (req, res) => {
  try {
    const { resourceId, message, exchangeType } = req.body;

    const resource = await Resource.findById(resourceId);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if (resource.ngo.toString() === req.user.id) {
      return res.status(400).json({ message: 'Cannot request your own resource' });
    }

    if (resource.availability !== 'available') {
      return res.status(400).json({ message: 'Resource is not available' });
    }

    // Check if there's already a pending request
    const existingRequest = await ExchangeRequest.findOne({
      resource: resourceId,
      requester: req.user.id,
      status: { $in: ['pending', 'accepted', 'counter_offered', 'agreed'] },
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'You already have a pending request for this resource' });
    }

    const exchangeRequest = await ExchangeRequest.create({
      resource: resourceId,
      requester: req.user.id,
      provider: resource.ngo,
      message,
      exchangeType: exchangeType || resource.exchangeType,
    });

    const populatedRequest = await ExchangeRequest.findById(exchangeRequest._id)
      .populate('resource')
      .populate('requester', 'name email profileImage')
      .populate('provider', 'name email profileImage');

    // Send email notification to provider
    await sendExchangeRequestEmail(
      populatedRequest.provider.email,
      populatedRequest.requester.name,
      populatedRequest.resource.title,
      populatedRequest.requester.name
    );

    res.status(201).json({
      success: true,
      exchangeRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get received exchange requests
// @route   GET /api/exchange/received
// @access  Private
export const getReceivedRequests = async (req, res) => {
  try {
    const requests = await ExchangeRequest.find({ provider: req.user.id })
      .populate('resource')
      .populate('requester', 'name email profileImage address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get sent exchange requests
// @route   GET /api/exchange/sent
// @access  Private
export const getSentRequests = async (req, res) => {
  try {
    const requests = await ExchangeRequest.find({ requester: req.user.id })
      .populate('resource')
      .populate('provider', 'name email profileImage address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Accept exchange request
// @route   PUT /api/exchange/:id/accept
// @access  Private
export const acceptRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.provider.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is not in pending status' });
    }

    request.status = 'accepted';
    request.updatedAt = Date.now();
    await request.save();

    const populatedRequest = await ExchangeRequest.findById(request._id)
      .populate('resource')
      .populate('requester', 'name email profileImage')
      .populate('provider', 'name email profileImage');

    // Send email notification to requester
    await sendRequestAcceptedEmail(
      populatedRequest.requester.email,
      populatedRequest.resource.title,
      populatedRequest.provider.name
    );

    res.status(200).json({
      success: true,
      exchangeRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reject exchange request
// @route   PUT /api/exchange/:id/reject
// @access  Private
export const rejectRequest = async (req, res) => {
  try {
    const { reason } = req.body;
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.provider.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is not in pending status' });
    }

    request.status = 'rejected';
    request.message = reason || request.message;
    request.updatedAt = Date.now();
    await request.save();

    // Send email notification to requester
    await sendRequestRejectedEmail(
      request.requester.email,
      request.resource.title,
      request.provider.name,
      reason
    );

    res.status(200).json({
      success: true,
      exchangeRequest: request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Counter offer
// @route   PUT /api/exchange/:id/counter
// @access  Private
export const counterOffer = async (req, res) => {
  try {
    const { counterOffer, counterCost } = req.body;
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.provider.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is not in pending status' });
    }

    request.status = 'counter_offered';
    request.counterOffer = counterOffer;
    request.counterCost = counterCost || 0;
    request.updatedAt = Date.now();
    await request.save();

    const populatedRequest = await ExchangeRequest.findById(request._id)
      .populate('resource')
      .populate('requester', 'name email profileImage')
      .populate('provider', 'name email profileImage');

    res.status(200).json({
      success: true,
      exchangeRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Accept counter offer
// @route   PUT /api/exchange/:id/accept-counter
// @access  Private
export const acceptCounterOffer = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.requester.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (request.status !== 'counter_offered') {
      return res.status(400).json({ message: 'Request is not in counter-offered status' });
    }

    request.status = 'agreed';
    request.updatedAt = Date.now();
    await request.save();

    const populatedRequest = await ExchangeRequest.findById(request._id)
      .populate('resource')
      .populate('requester', 'name email profileImage')
      .populate('provider', 'name email profileImage');

    res.status(200).json({
      success: true,
      exchangeRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Schedule pickup
// @route   PUT /api/exchange/:id/schedule
// @access  Private
export const schedulePickup = async (req, res) => {
  try {
    const { date, time, location, notes } = req.body;
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.provider.toString() !== req.user.id && request.requester.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (!['accepted', 'agreed'].includes(request.status)) {
      return res.status(400).json({ message: 'Request must be accepted or agreed first' });
    }

    request.scheduledPickup = { date, time, location, notes };
    request.status = 'scheduled';
    request.updatedAt = Date.now();
    await request.save();

    const populatedRequest = await ExchangeRequest.findById(request._id)
      .populate('resource')
      .populate('requester', 'name email profileImage')
      .populate('provider', 'name email profileImage');

    res.status(200).json({
      success: true,
      exchangeRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Confirm handover
// @route   PUT /api/exchange/:id/confirm
// @access  Private
export const confirmHandover = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.status !== 'scheduled') {
      return res.status(400).json({ message: 'Request must be scheduled first' });
    }

    if (request.provider.toString() === req.user.id) {
      request.providerConfirmed = true;
    } else if (request.requester.toString() === req.user.id) {
      request.requesterConfirmed = true;
    } else {
      return res.status(403).json({ message: 'Not authorized' });
    }

    request.updatedAt = Date.now();

    // If both confirmed, mark as completed
    if (request.providerConfirmed && request.requesterConfirmed) {
      request.status = 'completed';
      request.completedAt = Date.now();

      // Update resource availability
      await Resource.findByIdAndUpdate(request.resource, { availability: 'fulfilled' });

      // Update user exchange counts
      await User.findByIdAndUpdate(request.provider, { $inc: { exchangesCompleted: 1 } });
      await User.findByIdAndUpdate(request.requester, { $inc: { exchangesCompleted: 1 } });
    }

    await request.save();

    const populatedRequest = await ExchangeRequest.findById(request._id)
      .populate('resource')
      .populate('requester', 'name email profileImage')
      .populate('provider', 'name email profileImage');

    res.status(200).json({
      success: true,
      exchangeRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel request
// @route   PUT /api/exchange/:id/cancel
// @access  Private
export const cancelRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.provider.toString() !== req.user.id && request.requester.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (request.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel completed request' });
    }

    request.status = 'cancelled';
    request.updatedAt = Date.now();
    await request.save();

    res.status(200).json({
      success: true,
      exchangeRequest: request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
