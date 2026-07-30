import { Router } from 'express';

import {
	createComplaint,
	getAssignedComplaints,
	getMyComplaints,
	updateComplaintStatus,
} from '../controllers/complaintController.js';
import { verifyToken, requireAdmin, requireStudent } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = Router();

router.post('/', verifyToken, requireStudent, upload.single('image'), createComplaint);
router.get('/mine', verifyToken, requireStudent, getMyComplaints);
router.get('/assigned', verifyToken, requireAdmin, getAssignedComplaints);
router.patch('/:id/status', verifyToken, requireAdmin, updateComplaintStatus);

export default router;