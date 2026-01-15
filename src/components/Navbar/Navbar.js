import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', href: '#home', route: '/' },
    { name: 'Destinations', href: '/destinations', route: '/destinations' },
    { name: 'Tours', href: '/tours', route: '/tours' },
    { name: 'Hotels', href: '/accommodation', route: '/accommodation' },
    { name: 'Blog', href: '/blog', route: '/blog' },
    { name: 'Contact', href: '/contact', route: '/contact' }
  ];

  const handleNavigation = (item) => {
    if (item.route === '/destinations') {
      // Navigate to Destinations page
      navigate('/destinations');
    } else if (item.route === '/tours') {
      // Navigate to Tours page
      navigate('/tours');
    } else if (item.route === '/accommodation') {
      // Navigate to Accommodation page
      navigate('/accommodation');
    } else if (item.route === '/blog') {
      // Navigate to Blog page
      navigate('/blog');
    } else if (item.route === '/contact') {
      // Navigate to Contact page
      navigate('/contact');
    } else if (item.route === '/') {
      // Navigate to home first, then scroll to section
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(item.href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // Already on homepage, just scroll
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-premium border-b border-white/20'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand */}
          <motion.div
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (location.pathname !== '/') {
                navigate('/');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <div className="relative">
              <motion.div
                className="w-16 h-16 flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <img
                  src="/logo1.webp"
                  alt="Ember Routes Logo"
                  className="w-14 h-14 object-contain hover:drop-shadow-lg transition-all duration-300"
                />
              </motion.div>
            </div>
            <div>
              <h1 className={`font-display font-bold text-2xl transition-colors duration-300 ${
                isScrolled ? 'text-dark-forest' : 'text-white'
              }`}>
                Ember Routes
              </h1>
              <p className={`text-xs font-medium transition-colors duration-300 ${
                isScrolled ? 'text-forest-green' : 'text-coconut-white/80'
              }`}>
                Discover Sri Lanka
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item, index) => {
              const isActive = location.pathname === item.route || 
                              (item.route === '/blog' && location.pathname.startsWith('/blog'));
              
              return (
                <motion.button
                  key={item.name}
                  onClick={() => handleNavigation(item)}
                  className={`relative px-4 py-2 font-medium transition-all duration-300 group ${
                    isActive 
                      ? 'text-crimson-red' 
                      : isScrolled
                        ? 'text-dark-forest hover:text-forest-green'
                        : 'text-white hover:text-emerald-green'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  {/* Animated Underline */}
                  <motion.div
                    className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-crimson-red to-emerald-green`}
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? '100%' : 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <motion.button
            className="hidden lg:block btn-primary"
            onClick={() => navigate('/contact')}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(220, 38, 38, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Book Now
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            className={`lg:hidden relative p-3 rounded-xl transition-all duration-300 ${
              isMobileMenuOpen 
                ? 'bg-gradient-to-br from-emerald-green to-turquoise shadow-lg'
                : isScrolled 
                  ? 'bg-emerald-green/10 hover:bg-emerald-green/15' 
                  : 'bg-white/15 hover:bg-white/25 backdrop-blur-sm'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-6 h-6 flex flex-col justify-center items-center gap-1.5"
              animate={isMobileMenuOpen ? "open" : "closed"}
            >
              <motion.span
                className={`block h-0.5 w-6 rounded-full ${
                  isMobileMenuOpen ? 'bg-white' : isScrolled ? 'bg-emerald-green' : 'bg-white'
                }`}
                variants={{
                  closed: { rotate: 0, y: 0, width: '24px' },
                  open: { rotate: 45, y: 7, width: '24px' }
                }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              />
              <motion.span
                className={`block h-0.5 w-6 rounded-full ${
                  isMobileMenuOpen ? 'bg-white' : isScrolled ? 'bg-emerald-green' : 'bg-white'
                }`}
                variants={{
                  closed: { opacity: 1, width: '18px' },
                  open: { opacity: 0, width: '0px' }
                }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              />
              <motion.span
                className={`block h-0.5 w-6 rounded-full ${
                  isMobileMenuOpen ? 'bg-white' : isScrolled ? 'bg-emerald-green' : 'bg-white'
                }`}
                variants={{
                  closed: { rotate: 0, y: 0, width: '24px' },
                  open: { rotate: -45, y: -7, width: '24px' }
                }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              />
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden absolute top-full left-0 right-0 bg-gradient-to-br from-emerald-green/95 via-forest-green/95 to-emerald-green/95 backdrop-blur-2xl border-b border-white/20 shadow-xl overflow-hidden"
            initial={{ height: 0, opacity: 0, y: -20 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-turquoise/20 to-transparent rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-2xl" />
            
            <div className="relative px-6 py-6 space-y-1.5">
              {navigationItems.map((item, index) => {
                const isActive = location.pathname === item.route || 
                                (item.route === '/blog' && location.pathname.startsWith('/blog'));
                
                return (
                  <motion.button
                    key={item.name}
                    onClick={() => handleNavigation(item)}
                    className={`group relative block w-full text-left px-4 py-3 font-semibold rounded-xl transition-all duration-300 overflow-hidden ${
                      isActive 
                        ? 'text-white bg-gradient-to-r from-crimson-red to-red-600 shadow-lg shadow-crimson-red/30' 
                        : 'text-coconut-white hover:text-white bg-white/10 hover:bg-white/20 hover:shadow-md backdrop-blur-sm'
                    }`}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: index * 0.05,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Active side accent */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                    )}
                    
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`flex items-center justify-center w-6 h-6 rounded-lg ${
                          isActive ? 'bg-white/20' : 'bg-white/10 group-hover:bg-white/15'
                        }`}>
                          {isActive ? (
                            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-coconut-white/60 group-hover:bg-white" />
                          )}
                        </div>
                        <span className="text-[15px]">{item.name}</span>
                      </div>
                      
                      {isActive && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      )}
                    </div>
                  </motion.button>
                );
              })}
              
              {/* Divider */}
              <div className="py-2">
                <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              </div>
              
              {/* Mobile CTA Button */}
              <motion.button
                className="w-full px-5 py-3.5 bg-gradient-to-r from-crimson-red to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-xl shadow-lg shadow-crimson-red/40 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                onClick={() => {
                  navigate('/contact');
                  setIsMobileMenuOpen(false);
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: navigationItems.length * 0.05 + 0.2,
                  ease: [0.4, 0, 0.2, 1]
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                
                <span className="relative flex items-center justify-center gap-2 text-base">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Book Your Trip
                </span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.nav>
  );
}