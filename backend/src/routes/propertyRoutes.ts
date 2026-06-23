import { Router } from 'express';
import {
  listProperties,
  getProperty,
  getPropertyRecommendations,
  createPropertyHandler,
  updatePropertyHandler,
  deletePropertyHandler,
} from '../controllers/propertyController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/', listProperties);
router.get('/:id', getProperty);
router.get('/:id/recommendations', getPropertyRecommendations);
router.post('/', authenticate, authorize('admin'), createPropertyHandler);
router.put('/:id', authenticate, authorize('admin'), updatePropertyHandler);
router.delete('/:id', authenticate, authorize('admin'), deletePropertyHandler);

export default router;
