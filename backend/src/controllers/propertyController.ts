import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import {
  getProperties,
  getPropertyById,
  getRecommendations,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../services/propertyService';
import { AppError } from '../middleware/errorHandler';
import { paramId } from '../utils/params';

export const listProperties = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await getProperties({
      search: req.query.search as string,
      type: req.query.type as string,
      status: req.query.status as string,
      minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
      bedrooms: req.query.bedrooms ? Number(req.query.bedrooms) : undefined,
      city: req.query.city as string,
      featured: req.query.featured === 'true' ? true : undefined,
      page: req.query.page ? Number(req.query.page) : 1,
      limit: req.query.limit ? Number(req.query.limit) : 12,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getProperty = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const property = await getPropertyById(paramId(req.params.id));
    if (!property) throw new AppError('Property not found', 404);
    res.json({ property });
  } catch (err) {
    next(err);
  }
};

export const getPropertyRecommendations = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const recommendations = await getRecommendations(paramId(req.params.id));
    res.json({ recommendations });
  } catch (err) {
    next(err);
  }
};

export const createPropertyHandler = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const property = await createProperty(req.body, req.user!.id);
    res.status(201).json({ property });
  } catch (err) {
    next(err);
  }
};

export const updatePropertyHandler = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const property = await updateProperty(paramId(req.params.id), req.body);
    if (!property) throw new AppError('Property not found', 404);
    res.json({ property });
  } catch (err) {
    next(err);
  }
};

export const deletePropertyHandler = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const property = await deleteProperty(paramId(req.params.id));
    if (!property) throw new AppError('Property not found', 404);
    res.json({ message: 'Property deleted' });
  } catch (err) {
    next(err);
  }
};
