import { Router } from 'express';
import { createInquiry, getAllInquiries, updateInquiryStatus } from '../controllers/inquiryController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', createInquiry);
router.get('/', authenticate, authorize('admin'), getAllInquiries);
router.patch('/:id/status', authenticate, authorize('admin'), updateInquiryStatus);

export default router;
