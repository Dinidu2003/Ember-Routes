import React from 'react';
import { motion } from 'framer-motion';

/**
 * Skeleton loading component for better perceived performance
 */
export const Skeleton = ({ 
  width = '100%', 
  height = '20px', 
  borderRadius = '4px',
  className = '' 
}) => {
  return (
    <div 
      className={`bg-gray-200 animate-pulse ${className}`}
      style={{ 
        width, 
        height, 
        borderRadius,
      }}
    />
  );
};

/**
 * Card skeleton for destination/package cards
 */
export const CardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md p-4">
      <Skeleton height="200px" borderRadius="12px" className="mb-4" />
      <Skeleton width="70%" height="24px" className="mb-3" />
      <Skeleton width="90%" height="16px" className="mb-2" />
      <Skeleton width="85%" height="16px" className="mb-4" />
      <div className="flex justify-between items-center">
        <Skeleton width="40%" height="20px" />
        <Skeleton width="30%" height="36px" borderRadius="20px" />
      </div>
    </div>
  );
};

/**
 * Hero skeleton for main hero section
 */
export const HeroSkeleton = () => {
  return (
    <div className="h-screen w-full bg-gray-200 animate-pulse relative">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-6 px-6">
          <Skeleton width="300px" height="60px" className="mx-auto" />
          <Skeleton width="400px" height="24px" className="mx-auto" />
          <Skeleton width="150px" height="48px" borderRadius="24px" className="mx-auto" />
        </div>
      </div>
    </div>
  );
};

/**
 * Grid skeleton for destination/package grids
 */
export const GridSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
};

/**
 * Text skeleton for content loading
 */
export const TextSkeleton = ({ lines = 3 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton 
          key={index}
          height="16px" 
          width={index === lines - 1 ? '80%' : '100%'}
        />
      ))}
    </div>
  );
};

/**
 * Image skeleton with shimmer effect
 */
export const ImageSkeleton = ({ aspectRatio = '16/9', className = '' }) => {
  return (
    <div 
      className={`relative bg-gray-200 overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{
          x: ['-100%', '100%']
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: 'linear'
        }}
      />
    </div>
  );
};

/**
 * Navigation skeleton
 */
export const NavSkeleton = () => {
  return (
    <div className="h-20 bg-white shadow-md px-6 flex items-center justify-between">
      <Skeleton width="150px" height="40px" />
      <div className="flex gap-4">
        <Skeleton width="80px" height="16px" />
        <Skeleton width="80px" height="16px" />
        <Skeleton width="80px" height="16px" />
        <Skeleton width="100px" height="40px" borderRadius="20px" />
      </div>
    </div>
  );
};

/**
 * List skeleton for blog posts, reviews, etc.
 */
export const ListSkeleton = ({ count = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex gap-4 p-4 bg-white rounded-lg shadow">
          <Skeleton width="80px" height="80px" borderRadius="8px" />
          <div className="flex-1 space-y-2">
            <Skeleton width="60%" height="20px" />
            <Skeleton width="90%" height="16px" />
            <Skeleton width="40%" height="16px" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default {
  Skeleton,
  CardSkeleton,
  HeroSkeleton,
  GridSkeleton,
  TextSkeleton,
  ImageSkeleton,
  NavSkeleton,
  ListSkeleton,
};
