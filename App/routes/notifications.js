import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  subscribeNotifications,
  getNotifications,
  createNotification  // Added this import
} from '../controllers/notificationController.js';

const router = express.Router();

router.use(protect);

// SSE endpoint for real-time notifications subscription
router.get('/subscribe', subscribeNotifications);

// Get all notifications for logged-in user
router.get('/', getNotifications);

// Add POST route to create notification
router.post('/', createNotification);

export default router;
