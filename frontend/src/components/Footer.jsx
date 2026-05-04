import React from 'react';
import { Hotel } from 'lucide-react';
import { Link } from 'react-router-dom';
const Footer = () => {
  return (
    <footer className="bg-brand-900 text-brand-100 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Hotel className="w-8 h-8 text-gold" />
              <span className="text-2xl font-serif font-bold text-white">Lumina</span>
            </div>
            <p className="text-brand-300 text-sm leading-relaxed">
              Experience the pinnacle of luxury and comfort in our handpicked selections of world-class accommodations.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-serif font-semibold mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-brand-300">
              <li><Link to="/#destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link to="/#experiences" className="hover:text-white transition-colors">Experiences</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Special Offers</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Our Story</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-serif font-semibold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-brand-300">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-serif font-semibold mb-6">Newsletter</h4>
            <p className="text-brand-300 text-sm mb-4">Subscribe to receive updates on exclusive offers and luxury insights.</p>
            <div className="flex">
              <input type="email" placeholder="Your email address" className="bg-brand-800 border border-brand-700 text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-gold" />
              <button className="bg-gold text-brand-900 px-4 py-2 rounded-r-md font-medium hover:bg-gold-light transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-400">
          <p>&copy; {new Date().getFullYear()} Lumina Hotels. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
