import { Router } from 'express';
import { getTourByProperty, updateTour, saveStaging } from '../controllers/tourController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/:propertyId', getTourByProperty);
router.put('/:propertyId', authenticate, authorize('admin'), updateTour);
router.post('/:propertyId/staging', authenticate, saveStaging);

export default router;
