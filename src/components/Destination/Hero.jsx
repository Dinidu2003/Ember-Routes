import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Smooth scroll to next section
  const scrollToDestinations = () => {
    const destinationsSection = document.getElementById('choose-destination');
    if (destinationsSection) {
      destinationsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax Effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/32398191/pexels-photo-32398191.jpeg?auto=compress&cs=tinysrgb&w=1920')`
          }}
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
      
      {/* Additional Brand Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20"></div>
      
      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
     
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight"
        >
          Discover
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sunset-gold to-ceylon-red">
            Sri Lanka
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl md:text-2xl lg:text-3xl mb-10 text-neutral-sand/95 leading-relaxed max-w-4xl mx-auto"
        >
          Experience ancient kingdoms, pristine beaches, lush tea plantations, 
          and incredible wildlife in one magical island destination
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex justify-center items-center"
        >
          <motion.button
            onClick={scrollToDestinations}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-crimson-red to-deep-red text-coconut-white font-bold rounded-full hover:from-deep-red hover:to-crimson-red transition-all duration-300 shadow-glow-red hover:shadow-neon-red text-lg"
          >
            Explore Destinations
          </motion.button>
        </motion.div>
      </div>
      
      {/* Floating Animation Elements */}
      <motion.div
        animate={{ 
          y: [-20, 20, -20],
          rotate: [0, 5, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-24 h-24 bg-sunset-gold/15 rounded-full blur-xl"
      ></motion.div>
      
      <motion.div
        animate={{ 
          y: [20, -20, 20],
          rotate: [0, -5, 0],
          scale: [1.1, 1, 1.1]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-ceylon-red/15 rounded-full blur-xl"
      ></motion.div>

      <motion.div
        animate={{ 
          y: [-15, 15, -15],
          rotate: [0, 3, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-1/5 w-20 h-20 bg-jungle-green/15 rounded-full blur-xl"
      ></motion.div>

      <motion.div
        animate={{ 
          y: [10, -10, 10],
          x: [-5, 5, -5]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-slate-lavender/10 rounded-full blur-2xl"
      ></motion.div>
    </motion.section>
  );
};

export default Hero;