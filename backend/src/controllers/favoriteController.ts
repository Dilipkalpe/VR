import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { User } from '../models/User';
import { AppError } from '../middleware/errorHandler';

export const toggleFavorite = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await User.findById(req.user!.id);
    if (!user) throw new AppError('User not found', 404);

    const propertyId = req.params.propertyId;
    const index = user.favorites.findIndex((f) => f.toString() === propertyId);

    if (index >= 0) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push(propertyId as unknown as typeof user.favorites[0]);
    }
    await user.save();
    res.json({ favorites: user.favorites, isFavorite: index < 0 });
  } catch (err) {
    next(err);
  }
};

export const getFavorites = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await User.findById(req.user!.id).populate('favorites');
    if (!user) throw new AppError('User not found', 404);
    res.json({ favorites: user.favorites });
  } catch (err) {
    next(err);
  }
};
