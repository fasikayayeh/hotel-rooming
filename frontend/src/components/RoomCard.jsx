import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const RoomCard = ({ room, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={room.images?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
          alt={room.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 text-gold fill-gold" />
          <span className="text-sm font-semibold">{room.rating || '4.9'}</span>
        </div>
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-brand-800 tracking-wide uppercase">
          {room.type}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif font-semibold text-brand-900 group-hover:text-gold-dark transition-colors">{room.title}</h3>
          <p className="text-brand-800 font-bold text-lg">${room.price}<span className="text-sm text-gray-500 font-normal">/night</span></p>
        </div>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          {room.location}
        </div>
        
        <p className="text-gray-600 line-clamp-2 text-sm mb-6">{room.description}</p>
        
        <Link to={`/room/${room._id}`} className="block w-full text-center py-3 border border-brand-200 rounded-lg text-brand-800 font-medium hover:bg-brand-50 hover:border-brand-300 transition-colors">
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default RoomCard;
