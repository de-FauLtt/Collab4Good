import express from 'express';
import {
  getPendingVerifications,
  getAllNGOs,
  approveNGO,
  rejectNGO,
  getAnalytics,
  getNGODetails,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/pending-verifications', getPendingVerifications);
router.get('/ngos', getAllNGOs);
router.get('/ngo/:id', getNGODetails);
router.put('/approve-ngo/:id', approveNGO);
router.put('/reject-ngo/:id', rejectNGO);
router.get('/analytics', getAnalytics);

export default router;
