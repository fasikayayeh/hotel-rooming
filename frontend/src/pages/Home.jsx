import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Calendar, Users } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import api from '../api/axios';

const SAMPLE_ROOMS = [
  {
    _id: '1',
    title: 'Oceanview Villa with Private Pool',
    description: 'Experience luxury in our most exclusive villa featuring a stunning infinity pool overlooking the ocean, private butler service, and exquisite design.',
    price: 1200,
    location: 'Maldives',
    images: ['https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Villa',
    rating: 5.0
  },
  {
    _id: '2',
    title: 'Panoramic City Suite',
    description: 'Floor-to-ceiling windows offer breathtaking views of the city skyline. Modern amenities and elegant furnishings await.',
    price: 450,
    location: 'New York',
    images: ['https://images.unsplash.com/photo-1541913080221-49415cb5046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 4.8
  },
  {
    _id: '3',
    title: 'Serene Forest Retreat',
    description: 'Disconnect and unwind in this beautiful cabin surrounded by ancient trees. Perfect for nature lovers seeking peace.',
    price: 320,
    location: 'Swiss Alps',
    images: ['https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Cabin',
    rating: 4.9
  },
  {
    _id: '4',
    title: 'Cliffside Santorini Suite',
    description: 'Whitewashed elegance with panoramic views of the Aegean Sea and the iconic blue domes.',
    price: 850,
    location: 'Greece',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 4.9
  },
  {
    _id: '5',
    title: 'Zen Garden Ryokan',
    description: 'Traditional Japanese hospitality meets modern luxury. Private onsen and meticulously designed gardens.',
    price: 600,
    location: 'Kyoto',
    images: ['https://images.unsplash.com/photo-1503899036084-c55cdd92da26?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Traditional',
    rating: 5.0
  },
  {
    _id: '6',
    title: 'Royal Safari Lodge',
    description: 'Witness the majesty of the savannah from your private deck. Gourmet dining under the stars.',
    price: 950,
    location: 'Kenya',
    images: ['https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Lodge',
    rating: 4.7
  },
  {
    _id: '7',
    title: 'Poseidon Underwater Suite',
    description: 'Sleep beneath the waves in a world-first underwater residence. Surround yourself with marine life in total luxury.',
    price: 3500,
    location: 'Dubai',
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Suite',
    rating: 5.0
  },
  {
    _id: '8',
    title: 'Aurora Glass Igloo',
    description: 'Fall asleep under the Northern Lights in a climate-controlled glass dome. A truly magical arctic experience.',
    price: 720,
    location: 'Finland',
    images: ['https://images.unsplash.com/photo-1517404212738-19266ad4017f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Igloo',
    rating: 4.9
  },
  {
    _id: '9',
    title: 'Alpine Glass Chalet',
    description: 'Modern minimalist design in the heart of the French Alps. Floor-to-ceiling windows with breathtaking mountain views.',
    price: 1100,
    location: 'France',
    images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Chalet',
    rating: 4.8
  },
  {
    _id: '10',
    title: 'Tropical Bamboo Treehouse',
    description: 'An architectural marvel nestled in the lush jungles of Bali. Sustainable luxury at its finest.',
    price: 380,
    location: 'Bali',
    images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    type: 'Treehouse',
    rating: 5.0
  }
];

const Home = () => {
  const [allRooms, setAllRooms] = useState([]);
  const [popularRooms, setPopularRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLocation, setSearchLocation] = useState('');
  const location = useLocation();

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await api.get('/recommendations/popular');
        if (data.length > 0) {
          setAllRooms(data);
          setPopularRooms(data);
        } else {
          setAllRooms(SAMPLE_ROOMS);
          setPopularRooms(SAMPLE_ROOMS);
        }
      } catch (error) {
        setAllRooms(SAMPLE_ROOMS);
        setPopularRooms(SAMPLE_ROOMS);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const handleSearch = () => {
    const filtered = allRooms.filter(room => 
      room.location.toLowerCase().includes(searchLocation.toLowerCase()) ||
      room.title.toLowerCase().includes(searchLocation.toLowerCase())
    );
    setPopularRooms(filtered);
    
    // Scroll to results
    const element = document.getElementById('experiences');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-50">
      {/* Hero Section */}
      <section id="destinations" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Resort Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl text-white font-serif font-bold mb-6 drop-shadow-lg leading-tight"
          >
            Discover the Art of <br/><span className="text-gold italic font-light">Refined Living</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-brand-100 mb-12 font-light max-w-3xl mx-auto"
          >
            Curated experiences and unparalleled luxury in the world's most breathtaking destinations.
          </motion.p>
          
          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-card p-4 rounded-full max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4 relative z-20"
          >
            <div className="flex-1 flex items-center bg-white/50 px-6 py-3 rounded-full w-full">
              <Search className="w-5 h-5 text-brand-800 mr-3" />
              <input 
                type="text" 
                placeholder="Where do you want to go?" 
                className="bg-transparent outline-none w-full text-brand-900 placeholder-brand-700" 
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="flex-1 flex items-center bg-white/50 px-6 py-3 rounded-full w-full">
              <Calendar className="w-5 h-5 text-brand-800 mr-3" />
              <input type="text" placeholder="Check-in - Check-out" className="bg-transparent outline-none w-full text-brand-900 placeholder-brand-700" />
            </div>
            <div className="flex-1 flex items-center bg-white/50 px-6 py-3 rounded-full w-full">
              <Users className="w-5 h-5 text-brand-800 mr-3" />
              <input type="text" placeholder="Guests" className="bg-transparent outline-none w-full text-brand-900 placeholder-brand-700" />
            </div>
            <button 
              onClick={handleSearch}
              className="btn-primary w-full md:w-auto rounded-full py-4 px-8 shadow-lg"
            >
              Search
            </button>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white"
        >
          <span className="text-sm font-medium tracking-widest uppercase mb-2">Scroll Down</span>
          <div className="w-[1px] h-12 bg-white/30 overflow-hidden relative">
            <motion.div 
              animate={{ y: [0, 48, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute top-0 w-full h-1/2 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* Popular Rooms Section */}
      <section id="experiences" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-900 mb-4">Popular Experiences</h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
          <p className="text-brand-700 mt-6 max-w-2xl mx-auto">
            Explore our most sought-after accommodations, favored by discerning travelers worldwide.
          </p>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-800"></div>
          </div>
        ) : (
          <div className="flex overflow-x-auto pb-12 gap-8 no-scrollbar snap-x snap-mandatory">
            {popularRooms.map((room, index) => (
              <div key={room._id} className="min-w-[350px] md:min-w-[400px] snap-center">
                <RoomCard room={room} index={index} />
              </div>
            ))}
          </div>
        )}
      </section>
      
      {/* Personalized Section Placeholder (Can implement logic to show only if logged in) */}
      <section className="py-24 px-6 md:px-12 bg-brand-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white leading-tight">Curated Specifically <br/><span className="text-gold italic">For You</span></h2>
            <p className="text-brand-300 text-lg mb-8 leading-relaxed">
              Based on your exquisite taste and past journeys, we have hand-selected a collection of properties that align perfectly with your desires.
            </p>
            <button className="btn-primary bg-gold text-brand-900 hover:bg-gold-light border-none">
              View Your Recommendations
            </button>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-t-full shadow-2xl" alt="Curated" />
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                <p className="text-brand-900 font-serif font-bold text-xl mb-1">Presidential Suite</p>
                <p className="text-brand-600 text-sm">Matches your preference for High-Floor City Views.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
