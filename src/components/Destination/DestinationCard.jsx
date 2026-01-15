import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { StarIcon } from '@heroicons/react/24/solid';
import Button from '../ui/Button';

const DestinationCard = ({ destination, index }) => {
  const navigate = useNavigate();

  const handleExploreMore = () => {
    // Navigate immediately without any scroll on current page
    navigate(`/destination/${destination.slug}`);
  };

  const cardVariants = {
    initial: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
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
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover="hover"
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer border border-neutral-sand/30 focus-within:ring-4 focus-within:ring-emerald-green/30"
      onClick={handleExploreMore}
      style={{ 
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
          whileHover={{ scale: 1.15 }}
        />
        
        {/* Hover Overlay - COPIED FROM TOUR CARDS */}
        <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent">
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-slate-lavender/90 text-white px-3 py-1 rounded-full text-sm capitalize backdrop-blur-sm">
          {destination.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-display font-bold text-jungle-green group-hover:text-slate-lavender transition-colors duration-300">
            {destination.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1">
            <StarIcon className="w-5 h-5 text-sunset-gold" />
            <span className="text-sm font-semibold text-jungle-green">
              {destination.rating}
            </span>
          </div>
        </div>

        <p className="text-slate-lavender/80 mb-6 leading-relaxed text-sm h-16 overflow-hidden">
          {destination.description.length > 100 
            ? `${destination.description.substring(0, 100)}...` 
            : destination.description
          }
        </p>

        {/* Action Button - COPIED FROM TOUR CARDS */}
        <Button 
          variant="primary" 
          size="md"
          className="w-full font-bold tracking-wide"
          onClick={(e) => {
            e.stopPropagation();
            handleExploreMore();
          }}
        >
          <svg 
            className="w-5 h-5 mr-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          Explore More
        </Button>
      </div>

      {/* Hover Glow Effect - COPIED FROM TOUR CARDS */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-green/20 via-transparent to-slate-lavender/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-green/10 to-transparent" />
      </motion.div>

      {/* Floating Elements - COPIED FROM TOUR CARDS */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <motion.div
          className="absolute top-4 right-8 w-2 h-2 bg-emerald-green rounded-full"
          animate={{
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-8 right-12 w-1.5 h-1.5 bg-jungle-green rounded-full"
          animate={{
            y: [0, -8, 0],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3
          }}
        />
        <motion.div
          className="absolute bottom-8 left-6 w-1 h-1 bg-sunset-gold rounded-full"
          animate={{
            y: [0, -6, 0],
            opacity: [0.4, 0.9, 0.4]
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6
          }}
        />
      </div>
    </motion.div>
  );
};

export default DestinationCard;