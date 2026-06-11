import express from 'express';
import { sendBroadcast } from '../controllers/broadcastController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, admin, sendBroadcast);

export default router;
