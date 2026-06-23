import { Router } from 'express';
import { toggleFavorite, getFavorites } from '../controllers/favoriteController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getFavorites);
router.post('/:propertyId', authenticate, toggleFavorite);

export default router;
