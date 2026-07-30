import { Router } from 'express';

import { createComplaint } from '../controllers/complaintController.js';
import { verifyToken, requireStudent } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = Router();

router.post('/', verifyToken, requireStudent, upload.single('image'), createComplaint);

export default router;