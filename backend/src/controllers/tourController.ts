import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { VirtualTour } from '../models/VirtualTour';
import { AppError } from '../middleware/errorHandler';

export const getTourByProperty = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    let tour = await VirtualTour.findOne({ property: req.params.propertyId });
    if (!tour) {
      tour = await VirtualTour.create({
        property: req.params.propertyId,
        rooms: [
          {
            id: 'living-room',
            name: 'Living Room',
            panoramaUrl: '',
            position: { x: 0, y: 0, z: 0 },
            hotspots: [{ targetRoomId: 'bedroom', position: { x: 3, y: 0, z: 0 }, label: 'Bedroom' }],
          },
          {
            id: 'bedroom',
            name: 'Bedroom',
            panoramaUrl: '',
            position: { x: 5, y: 0, z: 0 },
            hotspots: [{ targetRoomId: 'living-room', position: { x: -3, y: 0, z: 0 }, label: 'Living Room' }],
          },
        ],
        staging: [],
      });
    }
    res.json({ tour });
  } catch (err) {
    next(err);
  }
};

export const updateTour = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const tour = await VirtualTour.findOneAndUpdate({ property: req.params.propertyId }, req.body, {
      new: true,
      upsert: true,
    });
    res.json({ tour });
  } catch (err) {
    next(err);
  }
};

export const saveStaging = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { roomId, furniture } = req.body;
    const tour = await VirtualTour.findOne({ property: req.params.propertyId });
    if (!tour) throw new AppError('Tour not found', 404);

    const stagingIndex = tour.staging.findIndex((s) => s.roomId === roomId);
    if (stagingIndex >= 0) {
      tour.staging[stagingIndex].furniture = furniture;
    } else {
      tour.staging.push({ roomId, furniture });
    }
    await tour.save();
    res.json({ tour });
  } catch (err) {
    next(err);
  }
};
