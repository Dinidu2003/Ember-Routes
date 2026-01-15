import React from 'react';
import { motion } from 'framer-motion';
import HotelCard from './HotelCard';

const SimilarHotels = ({ hotels, destinationName }) => {
  if (!hotels || hotels.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-gray mb-4">
            More Hotels in {destinationName}
          </h2>
          <p className="text-lg text-medium-gray max-w-2xl mx-auto">
            Explore other exceptional accommodations in the same area
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel, index) => (
            <motion.div
              key={`${hotel.destination}-${hotel.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <HotelCard hotel={hotel} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimilarHotels;
