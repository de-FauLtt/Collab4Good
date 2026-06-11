import express from 'express';
import {
  getMatchSuggestions,
  getMatchesForWishlistItem,
} from '../controllers/matchController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/suggestions', protect, getMatchSuggestions);
router.get('/wishlist/:wishlistId', protect, getMatchesForWishlistItem);

export default router;
