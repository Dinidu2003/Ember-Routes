
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function SearchBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '2 Adults'
  });

  const { scrollY } = useScroll();
  
  // Transform values based on scroll
  const scale = useTransform(scrollY, [0, 100], [1, 0.9]);
  const opacity = useTransform(scrollY, [0, 50], [1, 0.95]);
  const y = useTransform(scrollY, [0, 100], [0, -10]);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', updateScrollState);
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <motion.div
      className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-40 transition-all duration-500 ${
        isScrolled ? 'top-4' : 'top-20'
      }`}
      style={{ scale, opacity, y }}
    >
      <motion.div
        className={`glass-morphism backdrop-blur-xl rounded-2xl p-6 shadow-premium transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 border-white/30' 
            : 'bg-white/20 border-white/20'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-6 min-w-[320px] lg:min-w-[800px]">
          {/* Destination Input */}
          <motion.div 
            className="relative flex-1 w-full"
            whileFocus={{ scale: 1.02 }}
          >
            <label className="block text-sm font-medium text-jungle-green mb-2">
              Where to?
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ocean-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchData.destination}
                onChange={(e) => handleInputChange('destination', e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/90 border border-white/30 rounded-xl focus:ring-2 focus:ring-ocean-teal focus:border-transparent transition-all duration-300 text-jungle-green placeholder-jungle-green/60"
              />
            </div>
          </motion.div>

          {/* Check-in Date */}
          <motion.div 
            className="flex-1 w-full lg:w-auto"
            whileFocus={{ scale: 1.02 }}
          >
            <label className="block text-sm font-medium text-jungle-green mb-2">
              Check-in
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ocean-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <input
                type="date"
                value={searchData.checkIn}
                onChange={(e) => handleInputChange('checkIn', e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/90 border border-white/30 rounded-xl focus:ring-2 focus:ring-ocean-teal focus:border-transparent transition-all duration-300 text-jungle-green"
              />
            </div>
          </motion.div>

          {/* Check-out Date */}
          <motion.div 
            className="flex-1 w-full lg:w-auto"
            whileFocus={{ scale: 1.02 }}
          >
            <label className="block text-sm font-medium text-jungle-green mb-2">
              Check-out
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ocean-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <input
                type="date"
                value={searchData.checkOut}
                onChange={(e) => handleInputChange('checkOut', e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/90 border border-white/30 rounded-xl focus:ring-2 focus:ring-ocean-teal focus:border-transparent transition-all duration-300 text-jungle-green"
              />
            </div>
          </motion.div>

          {/* Guests Selection */}
          <motion.div 
            className="flex-1 w-full lg:w-auto"
            whileFocus={{ scale: 1.02 }}
          >
            <label className="block text-sm font-medium text-jungle-green mb-2">
              Guests
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ocean-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-.5a4 4 0 110 5.292M21 21v-1a4 4 0 00-3-3.87" />
              </svg>
              <select
                value={searchData.guests}
                onChange={(e) => handleInputChange('guests', e.target.value)}
                className="w-full pl-10 pr-8 py-3 bg-white/90 border border-white/30 rounded-xl focus:ring-2 focus:ring-ocean-teal focus:border-transparent transition-all duration-300 text-jungle-green appearance-none cursor-pointer"
              >
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>3 Adults</option>
                <option>4 Adults</option>
                <option>2 Adults, 1 Child</option>
                <option>2 Adults, 2 Children</option>
              </select>
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-ocean-teal pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </motion.div>

          {/* Search Button */}
          <motion.button
            className="btn-primary flex items-center gap-2 mt-6 lg:mt-8 w-full lg:w-auto px-8 py-4"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(11, 169, 164, 0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </motion.button>
        </div>
      </motion.div>

      {/* Quick Filters */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        {['Adventure Tours', 'Beach Resorts', 'Cultural Sites', 'Wildlife Safari'].map((filter, index) => (
          <motion.button
            key={filter}
            className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full border border-white/20 hover:bg-white/30 hover:border-white/40 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
          >
            {filter}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}

