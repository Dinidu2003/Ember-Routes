import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { StarIcon, MapPinIcon } from '@heroicons/react/24/solid';
import { 
  WifiIcon, 
  FireIcon, 
  HomeIcon, 
  SparklesIcon 
} from '@heroicons/react/24/outline';

const HotelCard = ({ hotel, index }) => {
  const navigate = useNavigate();

  const handleHotelClick = () => {
    // Save current scroll position to sessionStorage before navigation
    sessionStorage.setItem('accommodationScrollPosition', window.pageYOffset.toString());
    
    // Navigate to hotel detail page
    navigate(`/accommodation/${hotel.destination}/${hotel.id}`);
    
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 0);
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -12,
      scale: 1.02,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const getAmenityIcon = (amenity) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes('wifi')) return <WifiIcon className="w-4 h-4" />;
    if (amenityLower.includes('pool') || amenityLower.includes('spa')) return <SparklesIcon className="w-4 h-4" />;
    if (amenityLower.includes('restaurant') || amenityLower.includes('dining')) return <FireIcon className="w-4 h-4" />;
    return <HomeIcon className="w-4 h-4" />;
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover="hover"
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer border border-neutral-sand/30"
      onClick={handleHotelClick}
      style={{ 
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-forest/70 via-dark-forest/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
          <StarIcon className="w-5 h-5 text-sunset-gold" />
          <span className="font-bold text-dark-gray">{hotel.rating}</span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-forest-green/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium">
          {hotel.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Hotel Name & Location */}
        <div className="mb-4">
          <h3 className="text-2xl font-display font-bold text-dark-gray mb-2 group-hover:text-forest-green transition-colors duration-300">
            {hotel.name}
          </h3>
          <div className="flex items-center gap-2 text-medium-gray">
            <MapPinIcon className="w-4 h-4 text-crimson-red" />
            <span className="text-sm font-medium">{hotel.destinationName}</span>
            {hotel.distance && (
              <>
                <span className="text-xs">•</span>
                <span className="text-sm">{hotel.distance}</span>
              </>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-medium-gray text-sm leading-relaxed mb-4 line-clamp-2">
          {hotel.description}
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-5">
          {hotel.amenities.slice(0, 4).map((amenity, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 bg-light-gray px-3 py-1.5 rounded-lg text-xs font-medium text-dark-gray border border-neutral-sand/50"
            >
              {getAmenityIcon(amenity)}
              <span>{amenity}</span>
            </div>
          ))}
        </div>

        {/* Highlights */}
        {hotel.highlights && hotel.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {hotel.highlights.slice(0, 3).map((highlight, idx) => (
              <span
                key={idx}
                className="text-xs bg-emerald-green/10 text-forest-green px-2.5 py-1 rounded-full font-medium"
              >
                {highlight}
              </span>
            ))}
          </div>
        )}

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-forest-green to-emerald-green text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group-hover:from-dark-forest group-hover:to-forest-green"
          onClick={handleHotelClick}
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
};

export default HotelCard;
