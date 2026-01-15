import React from 'react';
import { motion } from 'framer-motion';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  ClockIcon,
  ChevronDownIcon 
} from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const Hero = () => {
  const scrollToContactDetails = () => {
    const contactSection = document.getElementById('contact-details');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('/contact.webp')` }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-5xl mx-auto text-center text-coconut-white">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <motion.h1 
              id="hero-heading"
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 bg-gradient-to-r from-coconut-white via-emerald-green to-coconut-white bg-clip-text text-transparent drop-shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Get in Touch
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl lg:text-3xl mb-12 opacity-95 leading-relaxed max-w-4xl mx-auto font-light drop-shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ready to embark on your Sri Lankan adventure? Our travel specialists are here to craft your perfect journey through the pearl of the Indian Ocean.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button 
                variant="secondary" 
                size="lg" 
                onClick={scrollToContactDetails}
                className="text-lg px-10 py-4 shadow-2xl hover:shadow-glow-red group focus:ring-4 focus:ring-crimson-red/50"
                aria-label="Scroll to contact details section to start planning your trip"
              >
                Start Planning Now
                <ChevronDownIcon className="w-6 h-6 ml-2 group-hover:translate-y-1 transition-transform duration-300" aria-hidden="true" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Quick Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            {/* Phone */}
            <motion.div 
              className="bg-coconut-white/15 backdrop-blur-md rounded-2xl p-6 border border-coconut-white/30 hover:bg-coconut-white/20 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="w-12 h-12 bg-emerald-green/90 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <PhoneIcon className="w-6 h-6 text-dark-forest" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Call Us</h3>
              <p className="text-sm opacity-90 font-medium">+94 77 123 4567</p>
              <p className="text-xs opacity-75 mt-1">Available 24/7</p>
            </motion.div>

            {/* Email */}
            <motion.div 
              className="bg-coconut-white/15 backdrop-blur-md rounded-2xl p-6 border border-coconut-white/30 hover:bg-coconut-white/20 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <div className="w-12 h-12 bg-sunset-gold/90 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <EnvelopeIcon className="w-6 h-6 text-jungle-green" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Email Us</h3>
              <p className="text-sm opacity-90 font-medium">hello@emberroutes.lk</p>
              <p className="text-xs opacity-75 mt-1">Quick responses</p>
            </motion.div>

            {/* Location */}
            <motion.div 
              className="bg-coconut-white/15 backdrop-blur-md rounded-2xl p-6 border border-coconut-white/30 hover:bg-coconut-white/20 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="w-12 h-12 bg-sunset-gold/90 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <MapPinIcon className="w-6 h-6 text-jungle-green" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Visit Us</h3>
              <p className="text-sm opacity-90 font-medium">Colombo, Sri Lanka</p>
              <p className="text-xs opacity-75 mt-1">Central location</p>
            </motion.div>

            {/* Hours */}
            <motion.div 
              className="bg-coconut-white/15 backdrop-blur-md rounded-2xl p-6 border border-coconut-white/30 hover:bg-coconut-white/20 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              <div className="w-12 h-12 bg-sunset-gold/90 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <ClockIcon className="w-6 h-6 text-jungle-green" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Open Hours</h3>
              <p className="text-sm opacity-90 font-medium">9 AM - 6 PM</p>
              <p className="text-xs opacity-75 mt-1">Monday - Saturday</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;