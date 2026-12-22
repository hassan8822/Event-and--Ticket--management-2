import { Router } from 'express';
import auth from '../../middleware/authMiddleware';
import { eventsBooking } from './booking.controler';


 const router = Router();

router.post("/", auth("attendee", "organizer"), eventsBooking.bookingsController);

router.get("/", auth(),eventsBooking.usersBookings);

router.patch("/:id/cancel", auth(), eventsBooking.cancleBooking );

export const bookingsRouter = router;
