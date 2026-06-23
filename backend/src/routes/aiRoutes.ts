import { Router } from 'express';
import { chat, furnitureRecommendations, furnitureCatalog, furnitureByCategory } from '../controllers/aiController';

const router = Router();

router.post('/chat', chat);
router.post('/furniture-recommendations', furnitureRecommendations);
router.get('/furniture-catalog', furnitureCatalog);
router.get('/furniture-catalog/:category', furnitureByCategory);

export default router;
