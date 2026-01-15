import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import HotelCard from './HotelCard';

const HotelGrid = ({ hotels, currentPage, totalPages, onPageChange }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => onPageChange(i)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            currentPage === i
              ? 'bg-gradient-to-r from-forest-green to-emerald-green text-white shadow-lg scale-110'
              : 'bg-white text-dark-gray hover:bg-emerald-green/10 hover:scale-105'
          }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <section id="hotels-section" className="py-16 md:py-24 bg-light-gray">
      <div className="container mx-auto px-4">
        {hotels.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🏨</div>
              <h3 className="text-2xl font-display font-bold text-dark-gray mb-3">
                No hotels found
              </h3>
              <p className="text-medium-gray">
                Try adjusting your filters to see more options
              </p>
            </div>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-gray mb-4">
                Featured Hotels
              </h2>
              <p className="text-lg text-medium-gray max-w-2xl mx-auto">
                Handpicked hotels offering exceptional experiences across Sri Lanka
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
            >
              {hotels.map((hotel, index) => (
                <HotelCard key={`${hotel.destination}-${hotel.id}`} hotel={hotel} index={index} />
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex justify-center items-center gap-2 mt-16"
              >
                {/* Previous Button */}
                <button
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    currentPage === 1
                      ? 'bg-neutral-sand text-medium-gray cursor-not-allowed'
                      : 'bg-white text-forest-green hover:bg-emerald-green/10 hover:scale-110'
                  }`}
                >
                  <ChevronLeftIcon className="w-6 h-6" />
                </button>

                {/* Page Numbers */}
                <div className="flex gap-2">
                  {renderPageNumbers()}
                </div>

                {/* Next Button */}
                <button
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    currentPage === totalPages
                      ? 'bg-neutral-sand text-medium-gray cursor-not-allowed'
                      : 'bg-white text-forest-green hover:bg-emerald-green/10 hover:scale-110'
                  }`}
                >
                  <ChevronRightIcon className="w-6 h-6" />
                </button>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default HotelGrid;
