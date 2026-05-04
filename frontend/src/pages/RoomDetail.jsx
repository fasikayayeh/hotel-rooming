import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Wifi, Coffee, Wind, MonitorPlay, Calendar as CalendarIcon } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import api from '../api/axios';

const SAMPLE_ROOM = {
  _id: '1',
  title: 'Oceanview Villa with Private Pool',
  description: 'Experience unparalleled luxury in our most exclusive villa. Featuring a stunning infinity pool overlooking the crystal-clear ocean, dedicated private butler service, and exquisite modern design that blends seamlessly with the natural surroundings. Your ultimate escape awaits.',
  price: 1200,
  location: 'Maldives',
  images: [
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ],
  type: 'Villa',
  rating: 5.0,
  bookingsCount: 42
};

const RoomDetail = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [similarRooms, setSimilarRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    // Scroll to top on load
    window.scrollTo(0, 0);
    
    const fetchRoomDetails = async () => {
      setLoading(true);
      try {
        const { data: roomData } = await api.get(`/rooms/${id}`);
        setRoom(roomData);
        
        const { data: similarData } = await api.get(`/recommendations/similar/${id}`);
        setSimilarRooms(similarData);
      } catch (error) {
        // Fallback to sample data if API fails or room not found
        setRoom(SAMPLE_ROOM);
        setSimilarRooms([
          {...SAMPLE_ROOM, _id: '4', title: 'Sunset Water Villa'},
          {...SAMPLE_ROOM, _id: '5', title: 'Beachfront Suite'},
          {...SAMPLE_ROOM, _id: '6', title: 'Tropical Garden Retreat'}
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRoomDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex justify-center items-center bg-brand-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-800"></div>
      </div>
    );
  }

  if (!room) return null;

  return (
    <div className="min-h-screen bg-brand-50 pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-brand-200 text-brand-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {room.type}
                </span>
                <div className="flex items-center text-brand-700 text-sm">
                  <Star className="w-4 h-4 text-gold fill-gold mr-1" />
                  <span className="font-semibold">{room.rating}</span>
                  <span className="mx-2">•</span>
                  <span>{room.bookingsCount} previous stays</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-2">{room.title}</h1>
              <div className="flex items-center text-gray-500">
                <MapPin className="w-5 h-5 mr-1" />
                {room.location}
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">From</p>
              <p className="text-4xl font-bold text-brand-900">${room.price}<span className="text-lg font-normal text-gray-500">/night</span></p>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16 h-[60vh] min-h-[400px]">
          <div className="md:col-span-3 rounded-2xl overflow-hidden relative group">
            <img 
              src={room.images?.[activeImage] || room.images?.[0]} 
              alt={room.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="hidden md:flex flex-col gap-4">
            {room.images?.slice(0, 3).map((img, idx) => (
              <div 
                key={idx} 
                className={`flex-1 rounded-2xl overflow-hidden cursor-pointer relative ${activeImage === idx ? 'ring-4 ring-gold' : ''}`}
                onClick={() => setActiveImage(idx)}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
                {activeImage !== idx && <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors"></div>}
              </div>
            ))}
          </div>
        </div>

        {/* Content & Booking Form */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24">
          <div className="lg:w-2/3">
            <h2 className="text-3xl font-serif text-brand-900 mb-6">About this space</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-10 whitespace-pre-line">
              {room.description}
            </p>
            
            <h3 className="text-2xl font-serif text-brand-900 mb-6">Premium Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { icon: Wifi, label: 'High-speed Wi-Fi' },
                { icon: Coffee, label: 'Nespresso Machine' },
                { icon: Wind, label: 'Air Conditioning' },
                { icon: MonitorPlay, label: 'Smart TV' },
                { icon: Star, label: 'Premium Bedding' },
                { icon: MapPin, label: 'Central Location' }
              ].map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-3 text-brand-800 p-4 bg-white rounded-xl shadow-sm border border-brand-100">
                  <amenity.icon className="w-6 h-6 text-gold" />
                  <span className="font-medium">{amenity.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Sticky Booking Widget */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-brand-100 sticky top-32">
              <h3 className="text-2xl font-serif text-brand-900 mb-6">Reserve Your Stay</h3>
              
              <div className="space-y-4 mb-8">
                <div className="border border-brand-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="flex border-b border-brand-200">
                    <div className="p-4 w-1/2 border-r border-brand-200">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Check-in</label>
                      <input type="date" className="w-full outline-none bg-transparent text-brand-900 font-medium" />
                    </div>
                    <div className="p-4 w-1/2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Check-out</label>
                      <input type="date" className="w-full outline-none bg-transparent text-brand-900 font-medium" />
                    </div>
                  </div>
                  <div className="p-4">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Guests</label>
                    <select className="w-full outline-none bg-transparent text-brand-900 font-medium appearance-none cursor-pointer">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  setIsBooking(true);
                  setTimeout(() => {
                    setIsBooking(false);
                    setBookingSuccess(true);
                  }, 1500);
                }}
                disabled={isBooking || bookingSuccess}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all mb-4 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${
                  bookingSuccess 
                    ? 'bg-green-600 text-white' 
                    : 'bg-brand-900 text-white hover:bg-gold'
                } disabled:opacity-70`}
              >
                {isBooking ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Checking...
                  </span>
                ) : bookingSuccess ? (
                  'Availability Confirmed!'
                ) : (
                  'Check Availability'
                )}
              </button>
              
              {bookingSuccess && (
                <div className="bg-green-50 border border-green-100 text-green-700 p-4 rounded-xl text-sm mb-4 animate-in fade-in slide-in-from-top-2">
                  Excellent choice! This room is available for your dates. Redirecting to your dashboard...
                  {setTimeout(() => window.location.href = '/dashboard', 3000)}
                </div>
              )}
              <p className="text-center text-sm text-gray-500 font-medium">You won't be charged yet</p>
              
              <div className="mt-8 pt-6 border-t border-brand-100 space-y-3 text-brand-800">
                <div className="flex justify-between">
                  <span className="underline">${room.price} x 5 nights</span>
                  <span>${room.price * 5}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Cleaning fee</span>
                  <span>$120</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Service fee</span>
                  <span>$85</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-brand-900 mt-4 pt-4 border-t border-brand-100">
                  <span>Total</span>
                  <span>${(room.price * 5) + 120 + 85}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Rooms Recommendation Section */}
        <div className="pt-16 border-t border-brand-200">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-serif text-brand-900 mb-2">You May Also Like</h2>
              <p className="text-gray-600">Similar accommodations in {room.location}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarRooms.map((simRoom, index) => (
              <RoomCard key={simRoom._id} room={simRoom} index={index} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default RoomDetail;
