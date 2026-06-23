import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { Booking } from '../models/Booking';
import { AppError } from '../middleware/errorHandler';

export const createBooking = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const booking = await Booking.create({ ...req.body, user: req.user!.id });
    res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
};

export const getMyBookings = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bookings = await Booking.find({ user: req.user!.id }).populate('property', 'title images price location').sort({ scheduledDate: -1 });
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
};

export const getAllBookings = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bookings = await Booking.find().populate('property', 'title').populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
};

export const updateBookingStatus = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!booking) throw new AppError('Booking not found', 404);
    res.json({ booking });
  } catch (err) {
    next(err);
  }
};
