import express from 'express';
import {
  createWishlistItem,
  getWishlistItems,
  getMyWishlistItems,
  updateWishlistItem,
  deleteWishlistItem,
  updateWishlistStatus,
} from '../controllers/wishlistController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getWishlistItems);
router.get('/my', protect, getMyWishlistItems);
router.post('/', protect, createWishlistItem);
router.put('/:id', protect, updateWishlistItem);
router.delete('/:id', protect, deleteWishlistItem);
router.put('/:id/status', protect, updateWishlistStatus);

export default router;
