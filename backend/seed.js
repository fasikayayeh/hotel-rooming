import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/Room.js';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const rooms = [
  {
    title: 'Oceanview Villa with Private Pool',
    description: 'Experience luxury in our most exclusive villa featuring a stunning infinity pool overlooking the ocean, private butler service, and exquisite design.',
    price: 1200,
    location: 'Maldives',
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    type: 'Villa',
    rating: 5.0,
    bookingsCount: 45
  },
  {
    title: 'Panoramic City Suite',
    description: 'Floor-to-ceiling windows offer breathtaking views of the city skyline. Modern amenities and elegant furnishings await.',
    price: 450,
    location: 'New York',
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 4.8,
    bookingsCount: 30
  },
  {
    title: 'Serene Forest Retreat',
    description: 'Disconnect and unwind in this beautiful cabin surrounded by ancient trees. Perfect for nature lovers seeking peace.',
    price: 320,
    location: 'Swiss Alps',
    images: ['https://images.unsplash.com/photo-1542314831-c6a4d14d8c1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Cabin',
    rating: 4.9,
    bookingsCount: 60
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding');

    await Room.deleteMany();
    await User.deleteMany();

    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@lumina.com',
      password: hashedPassword,
      role: 'admin'
    });

    const regularUser = await User.create({
      name: 'Test User',
      email: 'user@lumina.com',
      password: hashedPassword,
      role: 'user'
    });

    await Room.insertMany(rooms);

    console.log('Data Imported!');
    console.log(`Admin Login: admin@lumina.com | Password: password123`);
    console.log(`User Login: user@lumina.com | Password: password123`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
