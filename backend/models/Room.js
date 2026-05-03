import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  images: [{ type: String }],
  type: { type: String, required: true }, // e.g., 'Suite', 'Single', 'Double', 'Villa'
  rating: { type: Number, default: 0 },
  bookingsCount: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Room', roomSchema);
