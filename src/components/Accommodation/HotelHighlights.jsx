import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const HotelHighlights = ({ highlights }) => {
  if (!highlights || highlights.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-gradient-to-br from-emerald-green/5 to-forest-green/5 rounded-2xl p-8 shadow-lg border border-emerald-green/20"
    >
      <h2 className="text-3xl font-display font-bold text-dark-gray mb-6">
        Why Choose This Hotel?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {highlights.map((highlight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
            className="flex items-center gap-3 p-4 bg-white rounded-xl hover:shadow-md transition-all duration-300 group"
          >
            <CheckCircleIcon className="w-6 h-6 text-emerald-green flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-dark-gray font-medium capitalize">{highlight}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default HotelHighlights;
