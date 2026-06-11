import Review from '../models/Review.js';
import ExchangeRequest from '../models/ExchangeRequest.js';
import User from '../models/User.js';

// @desc    Create review
// @route   POST /api/reviews
// @access  Private
export const createReview = async (req, res) => {
  try {
    const { exchangeRequestId, reviewedId, rating, comment, categories } = req.body;

    const exchangeRequest = await ExchangeRequest.findById(exchangeRequestId);

    if (!exchangeRequest) {
      return res.status(404).json({ message: 'Exchange request not found' });
    }

    if (exchangeRequest.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed exchanges' });
    }

    // Check if user is part of the exchange
    if (
      exchangeRequest.requester.toString() !== req.user.id &&
      exchangeRequest.provider.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: 'Not authorized to review this exchange' });
    }

    // Check if review already exists
    const existingReview = await Review.findOne({
      exchangeRequest: exchangeRequestId,
      reviewer: req.user.id,
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this exchange' });
    }

    const review = await Review.create({
      exchangeRequest: exchangeRequestId,
      reviewer: req.user.id,
      reviewed: reviewedId,
      rating,
      comment,
      categories,
    });

    // Update user ratings
    const reviews = await Review.find({ reviewed: reviewedId });
    const averageRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    await User.findByIdAndUpdate(reviewedId, {
      'ratings.average': averageRating,
      'ratings.count': reviews.length,
    });

    const populatedReview = await Review.findById(review._id)
      .populate('reviewer', 'name profileImage')
      .populate('reviewed', 'name profileImage');

    res.status(201).json({
      success: true,
      review: populatedReview,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a user
// @route   GET /api/reviews/user/:userId
// @access  Public
export const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewed: req.params.userId })
      .populate('reviewer', 'name profileImage')
      .populate('exchangeRequest')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      reviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get review by exchange request
// @route   GET /api/reviews/exchange/:exchangeRequestId
// @access  Private
export const getExchangeReview = async (req, res) => {
  try {
    const review = await Review.findOne({
      exchangeRequest: req.params.exchangeRequestId,
      reviewer: req.user.id,
    })
      .populate('reviewer', 'name profileImage')
      .populate('reviewed', 'name profileImage');

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.status(200).json({
      success: true,
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
