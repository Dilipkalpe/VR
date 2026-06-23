import { Router } from 'express';
import { createBooking, getMyBookings, getAllBookings, updateBookingStatus } from '../controllers/bookingController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, createBooking);
router.get('/my', authenticate, getMyBookings);
router.get('/', authenticate, authorize('admin'), getAllBookings);
router.patch('/:id/status', authenticate, authorize('admin'), updateBookingStatus);

export default router;
