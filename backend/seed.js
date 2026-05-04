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
    images: ['https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Villa',
    rating: 5.0,
    bookingsCount: 45
  },
  {
    title: 'Panoramic City Suite',
    description: 'Floor-to-ceiling windows offer breathtaking views of the city skyline. Modern amenities and elegant furnishings await.',
    price: 450,
    location: 'New York',
    images: ['https://images.unsplash.com/photo-1541913080221-49415cb5046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 4.8,
    bookingsCount: 30
  },
  {
    title: 'Serene Forest Retreat',
    description: 'Disconnect and unwind in this beautiful cabin surrounded by ancient trees. Perfect for nature lovers seeking peace.',
    price: 320,
    location: 'Swiss Alps',
    images: ['https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Cabin',
    rating: 4.9,
    bookingsCount: 60
  },
  {
    title: 'Cliffside Santorini Suite',
    description: 'Whitewashed elegance with panoramic views of the Aegean Sea and the iconic blue domes.',
    price: 850,
    location: 'Greece',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 4.9,
    bookingsCount: 25
  },
  {
    title: 'Zen Garden Ryokan',
    description: 'Traditional Japanese hospitality meets modern luxury. Private onsen and meticulously designed gardens.',
    price: 600,
    location: 'Kyoto',
    images: ['https://images.unsplash.com/photo-1503899036084-c55cdd92da26?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Traditional',
    rating: 5.0,
    bookingsCount: 15
  },
  {
    title: 'Royal Safari Lodge',
    description: 'Witness the majesty of the savannah from your private deck. Gourmet dining under the stars.',
    price: 950,
    location: 'Kenya',
    images: ['https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Lodge',
    rating: 4.7,
    bookingsCount: 10
  },
  {
    title: 'Poseidon Underwater Suite',
    description: 'Sleep beneath the waves in a world-first underwater residence. Surround yourself with marine life in total luxury.',
    price: 3500,
    location: 'Dubai',
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 5.0,
    bookingsCount: 5
  },
  {
    title: 'Aurora Glass Igloo',
    description: 'Fall asleep under the Northern Lights in a climate-controlled glass dome. A truly magical arctic experience.',
    price: 720,
    location: 'Finland',
    images: ['https://images.unsplash.com/photo-1517404212738-19266ad4017f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Igloo',
    rating: 4.9,
    bookingsCount: 20
  },
  {
    title: 'Alpine Glass Chalet',
    description: 'Modern minimalist design in the heart of the French Alps. Floor-to-ceiling windows with breathtaking mountain views.',
    price: 1100,
    location: 'France',
    images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Chalet',
    rating: 4.8,
    bookingsCount: 12
  },
  {
    title: 'Tropical Bamboo Treehouse',
    description: 'An architectural marvel nestled in the lush jungles of Bali. Sustainable luxury at its finest.',
    price: 380,
    location: 'Bali',
    images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Treehouse',
    rating: 5.0,
    bookingsCount: 35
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
