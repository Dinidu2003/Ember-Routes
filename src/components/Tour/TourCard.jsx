// Tour Card Component - Reusable card for each tour
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const TourCard = ({ 
  tour, 
  index = 0,
  className = '',
  onClick,
  showPrice = true,
  showDuration = true,
  size = 'default' // 'default', 'large', 'compact'
}) => {
  const navigate = useNavigate();

  const handleExploreMore = (e) => {
    e.stopPropagation();
    if (onClick) {
      onClick(tour);
    } else {
      navigate(`/tour/${tour.id}`);
    }
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick(tour);
    } else {
      navigate(`/tour/${tour.id}`);
    }
  };

  // Size variants
  const sizeClasses = {
    compact: {
      container: "h-80",
      image: "h-40",
      content: "p-4"
    },
    default: {
      container: "h-96",
      image: "h-48",
      content: "p-6"
    },
    large: {
      container: "h-[28rem]",
      image: "h-56",
      content: "p-8"
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -12,
      scale: 1.03,
      rotateX: 5,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-neutral-sand/30 cursor-pointer ${sizeClasses[size].container} ${className}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onClick={handleCardClick}
      style={{ 
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {/* Tour Image */}
      <div className={`relative overflow-hidden ${sizeClasses[size].image}`}>
        <motion.img
          src={tour.image}
          alt={tour.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
        
        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4">
          {showDuration && tour.duration && (
            <motion.span 
              className="px-3 py-1 bg-sunset-gold/90 backdrop-blur-sm text-jungle-green font-semibold text-sm rounded-full shadow-lg"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              {tour.duration}
            </motion.span>
          )}
        </div>

        {/* Rating Badge (if available) */}
        {tour.rating && (
          <div className="absolute bottom-4 left-4">
            <motion.div 
              className="flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full shadow-lg"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <svg className="w-4 h-4 text-sunset-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-semibold text-jungle-green">{tour.rating}</span>
            </motion.div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`relative ${sizeClasses[size].content} flex flex-col`}>
        {/* Title */}
        <motion.h3 
          className="text-lg lg:text-xl font-display font-bold text-jungle-green mb-3 group-hover:text-ceylon-red transition-colors duration-300 line-clamp-2"
          whileHover={{ x: 5 }}
          transition={{ duration: 0.3 }}
        >
          {tour.name}
        </motion.h3>

        {/* Description */}
        <p className="text-slate-lavender text-sm lg:text-base mb-4 leading-relaxed line-clamp-3 flex-grow">
          {tour.description}
        </p>

        {/* Highlights/Features (if available) */}
        {tour.highlights && tour.highlights.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {tour.highlights.slice(0, 3).map((highlight, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-neutral-sand/50 text-jungle-green text-xs rounded-full"
                >
                  {highlight}
                </span>
              ))}
              {tour.highlights.length > 3 && (
                <span className="px-2 py-1 bg-neutral-sand/50 text-slate-lavender text-xs rounded-full">
                  +{tour.highlights.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Explore More Button */}
        <div className="mt-auto">
          <Button
            variant="outline"
            size="md"
            onClick={handleExploreMore}
            className="w-full group-hover:bg-gradient-to-r group-hover:from-ceylon-red group-hover:to-sunset-gold group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Explore More
          </Button>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-sunset-gold/10 via-transparent to-slate-lavender/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </motion.div>

      {/* Floating Elements on Hover */}
      <motion.div
        className="absolute -top-2 -right-2 w-4 h-4 bg-sunset-gold/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={{
          y: [0, -10, 0],
          x: [0, 5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute -bottom-2 -left-2 w-3 h-3 bg-slate-lavender/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={{
          y: [0, 8, 0],
          x: [0, -3, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </motion.div>
  );
};

export default TourCard;