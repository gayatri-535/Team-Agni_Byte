import { Router } from 'express';

import { getMyNotifications } from '../controllers/notificationController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', verifyToken, getMyNotifications);

export default router;