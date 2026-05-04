import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hotel } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use dark text if we've scrolled OR if we're not on the home page
  const useDarkTheme = isScrolled || !isHomePage;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={clsx(
        'fixed w-full z-50 transition-all duration-300',
        useDarkTheme ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <Hotel className={clsx("w-8 h-8 transition-colors", useDarkTheme ? "text-brand-800" : "text-brand-800 md:text-white")} />
          <span className={clsx("text-2xl font-serif font-bold tracking-tight", useDarkTheme ? "text-brand-900" : "text-brand-900 md:text-white")}>
            Lumina
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/#destinations" className={clsx("font-medium hover:text-gold transition-colors", useDarkTheme ? "text-gray-700" : "text-white")}>Destinations</Link>
          <Link to="/#experiences" className={clsx("font-medium hover:text-gold transition-colors", useDarkTheme ? "text-gray-700" : "text-white")}>Experiences</Link>
          
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className={clsx("font-medium hover:text-gold transition-colors", useDarkTheme ? "text-gray-700" : "text-white")}>
                {user.role === 'admin' ? 'Admin Panel' : 'My Dashboard'}
              </Link>
            </>
          ) : (
            <Link to="/login" className={clsx("font-medium hover:text-gold transition-colors", useDarkTheme ? "text-gray-700" : "text-white")}>Sign In</Link>
          )}

          <Link to={user ? "/#destinations" : "/login"} className={clsx("px-6 py-2 rounded-full font-medium transition-all", useDarkTheme ? "bg-brand-800 text-white hover:bg-brand-900" : "bg-white text-brand-900 hover:bg-brand-50")}>
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6 text-brand-900" /> : <Menu className={clsx("w-6 h-6", useDarkTheme ? "text-brand-900" : "text-brand-900 md:text-white")} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col gap-4 border-t border-gray-100">
          <Link to="/#destinations" onClick={() => setIsMenuOpen(false)} className="text-brand-900 font-medium hover:text-gold transition-colors">Destinations</Link>
          <Link to="/#experiences" onClick={() => setIsMenuOpen(false)} className="text-brand-900 font-medium hover:text-gold transition-colors">Experiences</Link>
          {user ? (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setIsMenuOpen(false)} className="text-brand-900 font-medium hover:text-gold transition-colors">
              {user.role === 'admin' ? 'Admin Panel' : 'My Dashboard'}
            </Link>
          ) : (
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-brand-900 font-medium hover:text-gold transition-colors">Sign In</Link>
          )}
          <Link to={user ? "/#destinations" : "/login"} onClick={() => setIsMenuOpen(false)} className="btn-primary text-center">Book Now</Link>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
