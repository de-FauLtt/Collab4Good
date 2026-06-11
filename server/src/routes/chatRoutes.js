import express from 'express';
import {
  getChats,
  getChatById,
  createChat,
  sendMessage,
  markAsRead,
} from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getChats);
router.post('/', protect, createChat);
router.get('/:id', protect, getChatById);
router.post('/:id/message', protect, sendMessage);
router.put('/:id/read', protect, markAsRead);

export default router;
