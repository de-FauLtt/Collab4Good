import express from 'express';
import {
  createExchangeRequest,
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
  counterOffer,
  acceptCounterOffer,
  schedulePickup,
  confirmHandover,
  cancelRequest,
} from '../controllers/exchangeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/request', protect, createExchangeRequest);
router.get('/received', protect, getReceivedRequests);
router.get('/sent', protect, getSentRequests);
router.put('/:id/accept', protect, acceptRequest);
router.put('/:id/reject', protect, rejectRequest);
router.put('/:id/counter', protect, counterOffer);
router.put('/:id/accept-counter', protect, acceptCounterOffer);
router.put('/:id/schedule', protect, schedulePickup);
router.put('/:id/confirm', protect, confirmHandover);
router.put('/:id/cancel', protect, cancelRequest);

export default router;
