import React from 'react';
import { motion } from 'framer-motion';
import { 
  WifiIcon, 
  SparklesIcon, 
  FireIcon,
  HomeIcon,
  GlobeAltIcon,
  BuildingOfficeIcon,
  TvIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const HotelAmenities = ({ amenities }) => {
  const getAmenityIcon = (amenity) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes('wifi') || amenityLower.includes('internet')) 
      return <WifiIcon className="w-6 h-6" />;
    if (amenityLower.includes('pool') || amenityLower.includes('spa')) 
      return <SparklesIcon className="w-6 h-6" />;
    if (amenityLower.includes('restaurant') || amenityLower.includes('dining') || amenityLower.includes('bar')) 
      return <FireIcon className="w-6 h-6" />;
    if (amenityLower.includes('gym') || amenityLower.includes('fitness')) 
      return <BuildingOfficeIcon className="w-6 h-6" />;
    if (amenityLower.includes('tv') || amenityLower.includes('entertainment')) 
      return <TvIcon className="w-6 h-6" />;
    if (amenityLower.includes('security') || amenityLower.includes('safe')) 
      return <ShieldCheckIcon className="w-6 h-6" />;
    if (amenityLower.includes('tour') || amenityLower.includes('experience')) 
      return <GlobeAltIcon className="w-6 h-6" />;
    return <HomeIcon className="w-6 h-6" />;
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white rounded-2xl p-8 shadow-lg"
    >
      <h2 className="text-3xl font-display font-bold text-dark-gray mb-6">
        Amenities & Facilities
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {amenities.map((amenity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
            className="flex items-center gap-4 p-4 bg-light-gray rounded-xl hover:bg-emerald-green/5 transition-colors duration-300 group"
          >
            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-forest-green to-emerald-green rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
              {getAmenityIcon(amenity)}
            </div>
            <span className="text-dark-gray font-medium">{amenity}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default HotelAmenities;
