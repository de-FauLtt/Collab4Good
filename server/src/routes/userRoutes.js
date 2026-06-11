import express from 'express';
import {
  getProfile,
  updateProfile,
  uploadProfileImage,
  uploadDocuments,
  getPublicProfile,
  getVerifiedNGOs,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload, uploadMultiple } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/verified-ngos', getVerifiedNGOs);
router.get('/public/:id', getPublicProfile);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/profile-image', protect, upload.single('profileImage'), uploadProfileImage);
router.post('/documents', protect, uploadMultiple, uploadDocuments);

export default router;
