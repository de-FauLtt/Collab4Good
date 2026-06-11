import express from 'express';
import {
  createResource,
  getResources,
  getResource,
  updateResource,
  deleteResource,
  getMyResources,
  updateAvailability,
  uploadResourcePhotos,
} from '../controllers/resourceController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getResources);
router.get('/my/resources', protect, getMyResources);
router.get('/:id', getResource);
router.post('/', protect, createResource);
router.put('/:id', protect, updateResource);
router.delete('/:id', protect, deleteResource);
router.put('/:id/availability', protect, updateAvailability);
router.post('/:id/photos', protect, upload.array('photos', 10), uploadResourcePhotos);

export default router;
