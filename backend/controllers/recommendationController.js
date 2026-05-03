import Room from '../models/Room.js';
import Booking from '../models/Booking.js';

export const getPopularRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ bookingsCount: -1 }).limit(6);
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSimilarRooms = async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findById(roomId);
    
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    const minPrice = room.price * 0.8;
    const maxPrice = room.price * 1.2;

    const similarRooms = await Room.find({
      _id: { $ne: room._id },
      location: room.location,
      price: { $gte: minPrice, $lte: maxPrice }
    }).limit(3);

    res.json(similarRooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPersonalizedRecommendations = async (req, res) => {
  try {
    // 1. Get user's last booking
    const lastBooking = await Booking.findOne({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('room');

    if (!lastBooking || !lastBooking.room) {
      // Fallback to popular if no bookings
      const popular = await Room.find().sort({ bookingsCount: -1 }).limit(3);
      return res.json(popular);
    }

    const lastRoom = lastBooking.room;

    // 2. Find rooms with same type or location, but not the exact same room
    const recommended = await Room.find({
      _id: { $ne: lastRoom._id },
      $or: [
        { type: lastRoom.type },
        { location: lastRoom.location }
      ]
    })
    .sort({ rating: -1, bookingsCount: -1 })
    .limit(4);

    res.json(recommended);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
