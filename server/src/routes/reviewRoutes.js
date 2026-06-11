import express from 'express';
import {
  createReview,
  getUserReviews,
  getExchangeReview,
} from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createReview);
router.get('/user/:userId', getUserReviews);
router.get('/exchange/:exchangeRequestId', protect, getExchangeReview);

export default router;
