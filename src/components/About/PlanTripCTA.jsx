import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PlanTripCTA = () => {
  const navigate = useNavigate();

  const goToContact = () => {
    navigate('/contact');
  };

  return (
    <section id="plan-trip-cta" className="py-20 bg-jungle-green relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="absolute top-10 left-10 w-40 h-40 border border-sunset-gold rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
          className="absolute bottom-20 right-16 w-32 h-32 border border-ceylon-red rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          viewport={{ once: true }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-sunset-gold to-ceylon-red rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-coconut-white/10 backdrop-blur-md rounded-3xl p-12 sm:p-16 border border-coconut-white/20 shadow-premium hover:shadow-glow-lavender transition-all duration-300"
          >
            {/* Main Title */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-coconut-white mb-6 leading-tight"
            >
              Plan your trip
              <span className="block bg-gradient-to-r from-sunset-gold via-ceylon-red to-deep-coral-red bg-clip-text text-transparent">
                with us
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-xl sm:text-2xl text-neutral-sand font-light mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Ready for an unforgettable tour?
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <button
                onClick={goToContact}
                className="group relative inline-flex items-center px-12 py-4 text-lg font-semibold text-coconut-white bg-gradient-to-r from-crimson-red to-deep-red rounded-full overflow-hidden shadow-glow-red hover:shadow-glow-red transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Contact Us Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-deep-red to-crimson-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <svg 
                  className="relative z-10 ml-3 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>
            </motion.div>

            {/* Additional Info */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
              className="text-neutral-sand/80 text-sm mt-6"
            >
              Get personalized recommendations and expert guidance for your perfect Sri Lankan adventure
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements Animation */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-20 right-20 w-8 h-8 bg-sunset-gold rounded-full opacity-30"
      />
      
      <motion.div
        animate={{ 
          y: [0, 15, 0],
          rotate: [0, -3, 0]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1 
        }}
        className="absolute bottom-32 left-20 w-6 h-6 bg-ceylon-red rounded-full opacity-40"
      />
    </section>
  );
};

export default PlanTripCTA;