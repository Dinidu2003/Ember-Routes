import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToPlanTrip = () => {
    const planTripSection = document.getElementById('plan-trip-cta');
    if (planTripSection) {
      planTripSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('/about.webp')` }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-coconut-white leading-tight"
          >
            Your Journey 
            <span className="block bg-gradient-to-r from-sunset-gold via-ceylon-red to-deep-coral-red bg-clip-text text-transparent">
              Begins Here
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl sm:text-2xl text-neutral-sand font-light max-w-3xl mx-auto leading-relaxed"
          >
            For over a decade, we've been crafting unforgettable adventures across Sri Lanka's most breathtaking destinations. 
            Discover why thousands of travelers trust us to create their perfect escape.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-4"
          >
            <button
              onClick={scrollToPlanTrip}
              className="group relative inline-flex items-center px-12 py-4 text-lg font-semibold text-coconut-white bg-gradient-to-r from-crimson-red to-deep-red rounded-full overflow-hidden shadow-glow-red hover:shadow-glow-red transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Start Planning Your Trip</span>
              <div className="absolute inset-0 bg-gradient-to-r from-deep-red to-crimson-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg 
                className="relative z-10 ml-3 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="absolute top-20 left-10 w-32 h-32 border border-sunset-gold rounded-full"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.2, delay: 1.2 }}
        className="absolute bottom-32 right-16 w-24 h-24 border border-ceylon-red rounded-full"
      />
    </section>
  );
};

export default Hero;