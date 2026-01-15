import React, { useEffect } from 'react';
import { motion } from 'framer-motion';


// Components
import Hero from '../components/Destination/Hero';
import ChooseDestination from '../components/Destination/ChooseDestination';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';

const DestinationPage = () => {
  // Instant scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="min-h-screen bg-neutral-sand"
      style={{ willChange: 'opacity' }}
    >
      {/* Hero Section */}
      <div className="relative">
        <Hero />
      </div>
      
      {/* Choose Destination Section with 10 destinations */}
      <div className="relative">
        <ChooseDestination />
      </div>
      
      {/* Footer */}
      <div>
        <Footer />
      </div>
      <BackToTop />
    </motion.div>
  );
};

export default DestinationPage;