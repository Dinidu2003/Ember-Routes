import React from 'react';
import { motion } from 'framer-motion';
import { FunnelIcon } from '@heroicons/react/24/outline';

const AccommodationFilters = ({
  selectedDestination,
  setSelectedDestination,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  totalHotels
}) => {
  const destinations = [
    { value: 'all', label: 'All Destinations' },
    { value: 'colombo', label: 'Colombo' },
    { value: 'kandy', label: 'Kandy' },
    { value: 'galle', label: 'Galle' },
    { value: 'ella', label: 'Ella' },
    { value: 'sigiriya', label: 'Sigiriya' },
    { value: 'nuwara-eliya', label: 'Nuwara Eliya' },
    { value: 'yala', label: 'Yala' },
    { value: 'trincomalee', label: 'Trincomalee' },
    { value: 'passikudah', label: 'Passikudah' },
    { value: 'negombo', label: 'Negombo' },
    { value: 'south-coast', label: 'South Coast' },
    { value: 'arugambay', label: 'Arugam Bay' },
    { value: 'jaffna', label: 'Jaffna' },
    { value: 'wilpattu', label: 'Wilpattu' },
    { value: 'anuradhapura', label: 'Anuradhapura' },
    { value: 'gal-oya', label: 'Gal Oya' },
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Luxury Hotel', label: 'Luxury Hotel' },
    { value: 'Boutique Hotel', label: 'Boutique Hotel' },
    { value: 'Beach Resort', label: 'Beach Resort' },
    { value: '5-Star Hotel', label: '5-Star Hotel' },
    { value: 'Heritage Hotel', label: 'Heritage Hotel' },
    { value: 'Eco Resort', label: 'Eco Resort' },
    { value: 'Safari Lodge', label: 'Safari Lodge' },
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'budget', label: 'Under $150' },
    { value: 'mid-range', label: '$150 - $250' },
    { value: 'luxury', label: '$250+' },
  ];

  return (
    <section className="bg-gradient-to-r from-white via-light-gray to-white border-y border-emerald-green/10 sticky top-0 z-40 shadow-md backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8">
        {/* Mobile Filter Header */}
        <div className="flex items-center justify-between mb-4 md:hidden">
          <div className="flex items-center gap-2 text-forest-green">
            <FunnelIcon className="w-5 h-5" />
            <span className="font-semibold">Filters</span>
          </div>
          <span className="text-sm text-medium-gray">
            {totalHotels} {totalHotels === 1 ? 'hotel' : 'hotels'} found
          </span>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Destination Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <label className="block text-sm font-medium text-dark-gray mb-2">
              Destination
            </label>
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-emerald-green/20 bg-white text-dark-gray focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-emerald-green transition-all cursor-pointer hover:border-emerald-green shadow-sm hover:shadow-md"
            >
              {destinations.map((dest) => (
                <option key={dest.value} value={dest.value}>
                  {dest.label}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-dark-gray mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-emerald-green/20 bg-white text-dark-gray focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-emerald-green transition-all cursor-pointer hover:border-emerald-green shadow-sm hover:shadow-md"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Price Range Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-dark-gray mb-2">
              Price Range
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-emerald-green/20 bg-white text-dark-gray focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-emerald-green transition-all cursor-pointer hover:border-emerald-green shadow-sm hover:shadow-md"
            >
              {priceRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Results Count (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="hidden md:flex items-end"
          >
            <div className="w-full px-4 py-3 bg-gradient-to-r from-emerald-green/10 to-forest-green/10 rounded-xl border-2 border-emerald-green/30 shadow-sm">
              <div className="text-sm font-semibold text-forest-green flex items-center gap-2">
                <span className="text-lg">✓</span>
                {totalHotels} {totalHotels === 1 ? 'hotel' : 'hotels'} available
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clear Filters */}
        {(selectedDestination !== 'all' || selectedCategory !== 'all' || priceRange !== 'all') && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            onClick={() => {
              setSelectedDestination('all');
              setSelectedCategory('all');
              setPriceRange('all');
            }}
            className="mt-4 px-4 py-2 text-sm text-white bg-gradient-to-r from-crimson-red to-coral-red hover:from-deep-red hover:to-crimson-red font-medium transition-all rounded-full shadow-md hover:shadow-lg"
          >
            Clear all filters
          </motion.button>
        )}
      </div>
    </section>
  );
};

export default AccommodationFilters;
