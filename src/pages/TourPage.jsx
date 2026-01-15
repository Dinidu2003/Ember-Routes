// Tour Page - Main container with Hero, SelectTour, and Footer
import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Hero from '../components/Tour/Hero';
import SelectTour from '../components/Tour/SelectTour';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';

const TourPage = () => {
  // Instant scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Sri Lanka Tours & Travel Packages | Ceylon Explorer</title>
        <meta 
          name="description" 
          content="Discover amazing Sri Lanka tour packages including cultural heritage tours, adventure & wildlife, beach paradise, tea country experiences, and spiritual journeys. Book your dream vacation today!" 
        />
        <meta name="keywords" content="Sri Lanka tours, Ceylon travel packages, cultural tours, adventure travel, wildlife safari, beach holidays, tea country, spiritual journeys, vacation packages" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://ceylonexplorer.com/tours" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ceylonexplorer.com/tours" />
        <meta property="og:title" content="Sri Lanka Tours & Travel Packages | Ceylon Explorer" />
        <meta property="og:description" content="Discover amazing Sri Lanka tour packages including cultural heritage tours, adventure & wildlife, beach paradise, tea country experiences, and spiritual journeys." />
        <meta property="og:image" content="https://ceylonexplorer.com/images/sri-lanka-tours-og.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://ceylonexplorer.com/tours" />
        <meta property="twitter:title" content="Sri Lanka Tours & Travel Packages | Ceylon Explorer" />
        <meta property="twitter:description" content="Discover amazing Sri Lanka tour packages including cultural heritage tours, adventure & wildlife, beach paradise, tea country experiences, and spiritual journeys." />
        <meta property="twitter:image" content="https://ceylonexplorer.com/images/sri-lanka-tours-twitter.jpg" />
        
        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Ceylon Explorer",
            "description": "Premium Sri Lanka tour packages and travel experiences",
            "url": "https://ceylonexplorer.com/tours",
            "logo": "https://ceylonexplorer.com/logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+94-77-123-4567",
              "contactType": "customer service"
            },
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "LK",
              "addressLocality": "Colombo"
            }
          })}
        </script>
      </Helmet>

      <motion.div 
        className="tour-page overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ willChange: 'opacity' }}
      >
        <div className="w-full">
          {/* Hero Section */}
          <section className="relative">
            <Hero />
          </section>

          {/* SelectTour Section with 6 tour cards */}
          <section className="relative">
            <SelectTour />
          </section>

          {/* Footer Section */}
          <section className="relative">
            <Footer />
          </section>
          <BackToTop />
        </div>
      </motion.div>
    </>
  );
};

export default TourPage;