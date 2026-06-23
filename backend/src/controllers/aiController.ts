import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { processChatMessage } from '../services/aiChatService';
import { getFurnitureRecommendations, getCatalog, getCatalogByCategory } from '../services/furnitureService';
import { paramId } from '../utils/params';

export const chat = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { messages, propertyId } = req.body;
    const response = await processChatMessage({ messages, propertyId });
    res.json({ message: response });
  } catch (err) {
    next(err);
  }
};

export const furnitureRecommendations = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const recommendations = getFurnitureRecommendations(req.body);
    res.json({ recommendations });
  } catch (err) {
    next(err);
  }
};

export const furnitureCatalog = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json({ catalog: getCatalog() });
  } catch (err) {
    next(err);
  }
};

export const furnitureByCategory = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const items = getCatalogByCategory(paramId(req.params.category));
    res.json({ items });
  } catch (err) {
    next(err);
  }
};
