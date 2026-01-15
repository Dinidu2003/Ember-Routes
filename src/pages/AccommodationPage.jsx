import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Components
import AccommodationHero from '../components/Accommodation/AccommodationHero';
import AccommodationFilters from '../components/Accommodation/AccommodationFilters';
import HotelGrid from '../components/Accommodation/HotelGrid';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';

// Data
import { hotelsByDestination } from '../utils/hotelData';

const AccommodationPage = () => {
  // State for filters - restore from sessionStorage if available
  const [selectedDestination, setSelectedDestination] = useState(() => {
    return sessionStorage.getItem('accommodationDestination') || 'all';
  });
  const [selectedCategory, setSelectedCategory] = useState(() => {
    return sessionStorage.getItem('accommodationCategory') || 'all';
  });
  const [priceRange, setPriceRange] = useState(() => {
    return sessionStorage.getItem('accommodationPriceRange') || 'all';
  });
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = sessionStorage.getItem('accommodationPage');
    return savedPage ? parseInt(savedPage) : 1;
  });
  const hotelsPerPage = 9;

  // Restore scroll position after component mounts and renders
  useEffect(() => {
    const savedScrollPosition = sessionStorage.getItem('accommodationScrollPosition');
    
    if (savedScrollPosition) {
      // Use setTimeout to ensure DOM is fully rendered
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedScrollPosition));
        // Clear the saved position after restoring
        sessionStorage.removeItem('accommodationScrollPosition');
      }, 100);
    } else {
      // If no saved position, scroll to top
      window.scrollTo(0, 0);
    }
  }, []);

  // Save filter state and scroll position to sessionStorage whenever they change
  useEffect(() => {
    sessionStorage.setItem('accommodationDestination', selectedDestination);
    sessionStorage.setItem('accommodationCategory', selectedCategory);
    sessionStorage.setItem('accommodationPriceRange', priceRange);
    sessionStorage.setItem('accommodationPage', currentPage.toString());
  }, [selectedDestination, selectedCategory, priceRange, currentPage]);

  // Get all hotels from all destinations
  const getAllHotels = () => {
    const allHotels = [];
    Object.keys(hotelsByDestination).forEach((destination) => {
      hotelsByDestination[destination].forEach((hotel) => {
        allHotels.push({
          ...hotel,
          destination: destination
        });
      });
    });
    return allHotels;
  };

  // Filter hotels based on selected criteria
  const getFilteredHotels = () => {
    let hotels = getAllHotels();

    // Filter by destination
    if (selectedDestination !== 'all') {
      hotels = hotels.filter(hotel => hotel.destination === selectedDestination);
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      hotels = hotels.filter(hotel => hotel.category === selectedCategory);
    }

    // Filter by price range
    if (priceRange !== 'all') {
      hotels = hotels.filter(hotel => {
        const price = parseInt(hotel.price.replace('$', ''));
        switch (priceRange) {
          case 'budget':
            return price < 150;
          case 'mid-range':
            return price >= 150 && price <= 250;
          case 'luxury':
            return price > 250;
          default:
            return true;
        }
      });
    }

    return hotels;
  };

  const filteredHotels = getFilteredHotels();

  // Pagination
  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);
  const indexOfLastHotel = currentPage * hotelsPerPage;
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
  const currentHotels = filteredHotels.slice(indexOfFirstHotel, indexOfLastHotel);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDestination, selectedCategory, priceRange]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll to hotels section with a slight delay to ensure DOM updates
    setTimeout(() => {
      const hotelsSection = document.getElementById('hotels-section');
      if (hotelsSection) {
        const yOffset = -100; // Offset for sticky filters
        const y = hotelsSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ 
          top: y, 
          behavior: 'smooth' 
        });
      }
    }, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="min-h-screen bg-light-gray"
      style={{ willChange: 'opacity' }}
    >
      {/* Hero Section */}
      <div className="relative">
        <AccommodationHero />
      </div>

      {/* Filters Section */}
      <div className="relative">
        <AccommodationFilters
          selectedDestination={selectedDestination}
          setSelectedDestination={setSelectedDestination}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          totalHotels={filteredHotels.length}
        />
      </div>

      {/* Hotels Grid Section */}
      <div className="relative">
        <HotelGrid
          hotels={currentHotels}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      {/* Footer */}
      <div>
        <Footer />
      </div>

      <BackToTop />
    </motion.div>
  );
};

export default AccommodationPage;
