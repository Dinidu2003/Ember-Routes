import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ 
  size = 'md', 
  variant = 'primary',
  text = '',
  fullScreen = false 
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colors = {
    primary: 'border-crimson-red',
    secondary: 'border-forest-green',
    accent: 'border-emerald-green',
    white: 'border-white'
  };

  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const dotVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const LoadingContent = () => (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Modern Spinner */}
      <div className="relative">
        <motion.div
          className={`${sizes[size]} border-4 border-gray-200 rounded-full`}
          variants={spinnerVariants}
          animate="animate"
        >
          <motion.div
            className={`absolute inset-0 border-4 ${colors[variant]} border-t-transparent rounded-full`}
            variants={spinnerVariants}
            animate="animate"
          />
        </motion.div>
        
        {/* Center dot */}
        <motion.div
          className={`absolute inset-0 m-auto w-2 h-2 bg-gradient-to-r from-crimson-red to-emerald-green rounded-full`}
          variants={dotVariants}
          animate="animate"
        />
      </div>

      {/* Loading Text */}
      {text && (
        <motion.p
          className="text-lg font-medium text-forest-green"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {text}
        </motion.p>
      )}

      {/* Animated dots */}
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-emerald-green rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <motion.div
        className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <LoadingContent />
      </motion.div>
    );
  }

  return <LoadingContent />;
};

// Skeleton Loading Component
export const SkeletonLoader = ({ 
  width = 'w-full', 
  height = 'h-4', 
  className = '',
  rounded = 'rounded'
}) => {
  return (
    <div className={`${width} ${height} ${rounded} bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer ${className}`}>
      <div className="w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer" />
    </div>
  );
};

// Card Skeleton
export const CardSkeleton = ({ className = '' }) => {
  return (
    <div className={`p-6 space-y-4 bg-white rounded-2xl border shadow-soft ${className}`}>
      <SkeletonLoader height="h-48" rounded="rounded-xl" />
      <SkeletonLoader height="h-6" width="w-3/4" />
      <SkeletonLoader height="h-4" width="w-1/2" />
      <div className="space-y-2">
        <SkeletonLoader height="h-4" />
        <SkeletonLoader height="h-4" width="w-5/6" />
      </div>
    </div>
  );
};

export default LoadingSpinner;