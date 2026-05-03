import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, CreditCard, LogOut } from 'lucide-react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(userInfo));

    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings');
        setBookings(data);
      } catch (error) {
        console.error('Failed to fetch bookings', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBookings();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-brand-50 pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Sidebar / User Info */}
          <div className="w-full md:w-1/4">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-100 text-center sticky top-28">
              <div className="w-24 h-24 bg-brand-800 text-gold rounded-full flex items-center justify-center text-4xl font-serif mx-auto mb-4">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-serif text-brand-900 mb-1">{user.name}</h2>
              <p className="text-gray-500 text-sm mb-6">{user.email}</p>
              
              <div className="w-full h-[1px] bg-brand-100 mb-6"></div>
              
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 text-brand-700 hover:text-brand-900 py-3 rounded-lg hover:bg-brand-50 transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
          
          {/* Main Content / Booking History */}
          <div className="w-full md:w-3/4">
            <h1 className="text-3xl font-serif text-brand-900 mb-8">Your Journeys</h1>
            
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-800"></div>
              </div>
            ) : bookings.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl shadow-sm border border-brand-100 text-center">
                <p className="text-gray-500 mb-6">You haven't booked any experiences yet.</p>
                <button onClick={() => navigate('/')} className="btn-primary">
                  Explore Destinations
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {bookings.map((booking) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={booking._id} 
                    className="bg-white rounded-2xl shadow-sm border border-brand-100 overflow-hidden flex flex-col md:flex-row group"
                  >
                    <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                      <img 
                        src={booking.room?.images?.[0] || "https://images.unsplash.com/photo-1542314831-c6a4d14d8c1e?auto=format&fit=crop&w=800&q=80"} 
                        alt="Room" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-800">
                        {booking.status}
                      </div>
                    </div>
                    <div className="p-6 md:w-2/3 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-serif font-semibold text-brand-900">
                            {booking.room?.title || 'Room Unavailable'}
                          </h3>
                          <p className="font-bold text-brand-900">${booking.totalPrice}</p>
                        </div>
                        <div className="flex items-center text-gray-500 text-sm mb-6">
                          <MapPin className="w-4 h-4 mr-1" />
                          {booking.room?.location || 'Unknown Location'}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Check-in</p>
                            <div className="flex items-center text-brand-800 font-medium text-sm">
                              <Calendar className="w-4 h-4 mr-2 text-gold" />
                              {new Date(booking.startDate).toLocaleDateString()}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Check-out</p>
                            <div className="flex items-center text-brand-800 font-medium text-sm">
                              <Calendar className="w-4 h-4 mr-2 text-gold" />
                              {new Date(booking.endDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 pt-4 border-t border-brand-50 flex justify-end">
                        <button className="text-brand-700 hover:text-gold transition-colors font-medium text-sm">
                          View Itinerary
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
