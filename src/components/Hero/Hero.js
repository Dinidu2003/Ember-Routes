import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useScrollFadeIn } from '../../hooks/animations';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import ScrollReveal from '../ui/ScrollReveal';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import OptimizedImage from '../ui/OptimizedImage';

const destinations = [
  {
    id: 1,
    name: 'Nine Arch Bridge',
    location: 'Ella, Sri Lanka',
    image: 'https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Marvel at this architectural wonder nestled in lush green hills, perfect for photography and nature walks.',
  },
  {
    id: 2,
    name: 'Sigiriya Rock Fortress',
    location: 'Sigiriya, Sri Lanka',
    image: 'https://images.pexels.com/photos/13391116/pexels-photo-13391116.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Ancient palace ruins atop a massive rock formation offering breathtaking views and rich history.',
  },
  {
    id: 4,
    name: 'Galle Fort',
    location: 'Galle, Sri Lanka',
    image: 'https://images.pexels.com/photos/1072531/pexels-photo-1072531.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Historic fort city with Dutch colonial architecture and stunning ocean views.',
  },
  {
    id: 5,
    name: 'Yala National Park',
    location: 'Yala, Sri Lanka',
    image: 'https://images.pexels.com/photos/33130315/pexels-photo-33130315.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Wildlife sanctuary famous for leopards, elephants, and diverse bird species in pristine natural habitat.',
  },

];

export default function Hero() {
  const [activeDestination, setActiveDestination] = useState(destinations[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(true);
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Optimized auto-rotate with performance throttling
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setActiveDestination(prev => {
        const currentIndex = destinations.findIndex(d => d.id === prev.id);
        const nextIndex = (currentIndex + 1) % destinations.length;
        return destinations[nextIndex];
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);
  
  const toggleWishlist = useCallback(() => {
    setIsWishlisted(prev => !prev);
    // Haptic feedback for mobile
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  }, []);
  
  const handleDestinationSelect = useCallback((destination) => {
    if (destination.id !== activeDestination.id) {
      setActiveDestination(destination);
      setIsPaused(true);
      setTimeout(() => setIsPaused(false), 3000);
    }
  }, [activeDestination.id]);

  return (
    <section 
      className="hero-section relative h-screen w-full overflow-hidden" 
      ref={heroRef}
    >
      {/* Background Images with Optimized Crossfade Transition */}
      <div className="absolute inset-0 w-full h-full">
        {destinations.map((destination) => (
          <motion.div
            key={destination.id}
            className="absolute inset-0 w-full h-full"
            animate={{ 
              opacity: activeDestination.id === destination.id ? 1 : 0,
            }}
            transition={{ 
              duration: 0.6,
              ease: 'easeInOut'
            }}
            style={{ 
              zIndex: activeDestination.id === destination.id ? 2 : 1,
              willChange: activeDestination.id === destination.id ? 'opacity' : 'auto'
            }}
          >
            <OptimizedImage
              src={destination.image}
              alt={destination.name}
              className="hero-image"
              priority={destination.id === destinations[0].id}
              objectFit="cover"
              blur={true}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20" />
          </motion.div>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 h-full flex items-center justify-between px-6 lg:px-12 xl:px-20">
        {/* Left Side - Destination Info */}
        <div className="hero-content flex-1 max-w-2xl text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="mb-4"
          >
            <span className="inline-flex items-center px-4 py-2 bg-forest-green/20 backdrop-blur-sm rounded-full text-sm font-medium border border-emerald-green/30">
              <svg className="w-4 h-4 mr-2 text-emerald-green" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {activeDestination.location}
            </span>
          </motion.div>

          <motion.h1
            key={`${activeDestination.id}-title`}
            className="text-5xl lg:text-7xl font-display font-bold mb-6 leading-tight text-coconut-white drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.5,
              ease: 'easeOut'
            }}
          >
            {activeDestination.name}
          </motion.h1>

          <motion.p
            key={`${activeDestination.id}-desc`}
            className="text-lg lg:text-xl text-coconut-white/90 mb-8 leading-relaxed max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: 0.4,
              ease: 'easeOut',
              delay: 0.15
            }}
          >
            {activeDestination.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
          >
            <motion.button 
              onClick={() => navigate('/destinations')}
              className="btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Book Your Adventure
            </motion.button>
            
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="p-4 rounded-full glass-morphism hover:bg-white/20 transition-all duration-300 group"
            >
              <svg 
                className={`w-6 h-6 transition-all duration-300 ${isWishlisted ? 'text-crimson-red fill-current' : 'text-white group-hover:text-emerald-green'}`}
                fill={isWishlisted ? 'currentColor' : 'none'} 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Right Side - Destination Carousel */}
        <div className="hidden lg:block flex-1 max-w-md">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
          >
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">
              Discover Sri Lanka
            </h3>
            
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeDestination.id === destination.id 
                    ? 'ring-2 ring-emerald-green scale-105 shadow-glow-emerald' 
                    : 'hover:scale-102 hover:shadow-glow-lavender'
                }`}
                onClick={() => handleDestinationSelect(destination)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative h-24 bg-gradient-to-r from-slate-lavender to-jungle-green">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-jungle-green/60 to-transparent" />
                  
                  <div className="absolute inset-0 p-4 flex items-center">
                    <div className="text-white">
                      <p className="text-xs text-coconut-white/80 mb-1">
                        {destination.location}
                      </p>
                      <h4 className="font-semibold text-sm leading-tight">
                        {destination.name}
                      </h4>
                    </div>
                  </div>

                  {/* Active Indicator */}
                  {activeDestination.id === destination.id && (
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-sunset-gold"
                      layoutId="activeIndicator"
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}