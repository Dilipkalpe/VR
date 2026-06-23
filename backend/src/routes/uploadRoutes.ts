import { Router } from 'express';
import { uploadFile, uploadMultiple } from '../controllers/uploadController';
import { upload } from '../config/upload';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, authorize('admin'), upload.single('file'), uploadFile);
router.post('/multiple', authenticate, authorize('admin'), upload.array('files', 10), uploadMultiple);

export default router;
