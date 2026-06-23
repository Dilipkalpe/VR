import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { Inquiry } from '../models/Inquiry';
import { AppError } from '../middleware/errorHandler';

export const createInquiry = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const inquiry = await Inquiry.create({
      ...req.body,
      user: req.user?.id,
    });
    res.status(201).json({ inquiry });
  } catch (err) {
    next(err);
  }
};

export const getAllInquiries = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const inquiries = await Inquiry.find().populate('property', 'title').sort({ createdAt: -1 });
    res.json({ inquiries });
  } catch (err) {
    next(err);
  }
};

export const updateInquiryStatus = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!inquiry) throw new AppError('Inquiry not found', 404);
    res.json({ inquiry });
  } catch (err) {
    next(err);
  }
};
