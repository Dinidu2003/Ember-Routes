// Tour Hero Component
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const Hero = () => {
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('select-tour');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('/tour.webp')` }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-6 py-2 bg-sunset-gold/90 text-jungle-green font-semibold rounded-full backdrop-blur-sm">
            Discover Amazing Tours
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
        >
          Explore Sri Lanka's
          <br />
          <span className="bg-gradient-to-r from-sunset-gold via-slate-lavender to-ceylon-red bg-clip-text text-transparent">
            Hidden Treasures
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl lg:text-2xl mb-8 text-neutral-sand/95 leading-relaxed max-w-4xl mx-auto"
        >
          Embark on unforgettable journeys through ancient temples, pristine beaches, 
          lush tea plantations, and vibrant cultural experiences that will create memories for a lifetime.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={scrollToNextSection}
            className="px-8 py-4 text-lg"
            aria-label="Scroll down to discover available tour packages"
          >
            Discover Tours
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;