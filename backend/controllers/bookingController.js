import Booking from '../models/Booking.js';
import Room from '../models/Room.js';

export const createBooking = async (req, res) => {
  try {
    const { room, startDate, endDate, totalPrice } = req.body;

    // Check for overlapping dates
    const existingBookings = await Booking.find({
      room,
      $or: [
        { startDate: { $lte: endDate }, endDate: { $gte: startDate } }
      ],
      status: { $ne: 'cancelled' }
    });

    if (existingBookings.length > 0) {
      return res.status(400).json({ message: 'Room is already booked for these dates' });
    }

    const booking = new Booking({
      user: req.user._id,
      room,
      startDate,
      endDate,
      totalPrice
    });

    const createdBooking = await booking.save();

    // Increment bookingsCount for the room
    await Room.findByIdAndUpdate(room, { $inc: { bookingsCount: 1 } });

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('room');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
