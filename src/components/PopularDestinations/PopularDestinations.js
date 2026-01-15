import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerText } from '../../hooks/animations';
import { hotelsByDestination } from '../../utils/hotelData';

// Best 4 hotels from different destinations
const hotels = [
  {
    ...hotelsByDestination['colombo'][6], // Shangri-La Colombo
    destination: 'colombo',
    location: 'Colombo, Sri Lanka',
    reviews: 3245,
    duration: 'per night'
  },
  {
    ...hotelsByDestination['kandy'][0], // Kings Pavilion
    destination: 'kandy',
    location: 'Kandy, Sri Lanka',
    reviews: 2187,
    duration: 'per night'
  },
  {
    ...hotelsByDestination['sigiriya'][0], // Lake Lodge Kandalama
    destination: 'sigiriya',
    location: 'Sigiriya, Sri Lanka',
    reviews: 2956,
    duration: 'per night'
  },
  {
    ...hotelsByDestination['passikudah'][0], // Uga Bay
    destination: 'passikudah',
    location: 'Passikudah, Sri Lanka',
    reviews: 2634,
    duration: 'per night'
  }
];

export default function PopularDestinations() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();
  
  const titleRef = useStaggerText(0.2);
  const containerRef = useFadeUp(0.4);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={i} className="w-4 h-4 fill-current text-sunset-gold" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {hasHalfStar && (
          <svg className="w-4 h-4 fill-current text-sunset-gold" viewBox="0 0 20 20">
            <defs>
              <linearGradient id="halfStar">
                <stop offset="50%" stopColor="#F4B400" />
                <stop offset="50%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        )}
        <span className="text-sm text-slate-lavender ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <section className="py-20 px-6 lg:px-12 xl:px-20 bg-gradient-to-b from-neutral-sand to-coconut-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            ref={titleRef}
            className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6"
          >
            Popular Hotels
          </motion.h2>
          <motion.p
            className="text-lg text-jungle-green max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Stay at Sri Lanka's finest hotels, from luxury resorts to heritage properties and boutique accommodations
          </motion.p>
        </div>

        {/* Hotels Grid */}
        <motion.div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-premium transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setHoveredCard(hotel.id)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-jungle-green">
                    {hotel.category}
                  </span>
                </div>

                {/* View More Button */}
                <motion.button
                  onClick={() => navigate(`/accommodation/${hotel.destination}/${hotel.id}`)}
                  className="absolute bottom-4 right-4 bg-ceylon-red text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-deep-coral-red"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  animate={{ 
                    scale: hoveredCard === hotel.id ? 1 : 0,
                    opacity: hoveredCard === hotel.id ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="font-semibold text-lg text-jungle-green mb-1 group-hover:text-slate-lavender transition-colors duration-300">
                    {hotel.name}
                  </h3>
                  <p className="text-sm text-jungle-green/70 flex items-center">
                    <svg className="w-4 h-4 mr-1 text-sunset-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {hotel.location}
                  </p>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  {renderStars(hotel.rating)}
                  <p className="text-xs text-jungle-green/60 mt-1">
                    {hotel.reviews.toLocaleString()} reviews
                  </p>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-transparent"
                animate={{
                  borderColor: hoveredCard === hotel.id ? 'rgba(138, 145, 181, 0.3)' : 'transparent',
                  boxShadow: hoveredCard === hotel.id ? '0 0 30px rgba(138, 145, 181, 0.2)' : 'none'
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View More Hotels Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.button
            onClick={() => navigate('/accommodation')}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-slate-lavender to-jungle-green text-white font-semibold rounded-full shadow-lg hover:shadow-glow-lavender transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>View More Hotels</span>
            <svg 
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}