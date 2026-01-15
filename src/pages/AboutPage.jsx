import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

// Import About page components
import Hero from '../components/About/Hero';
import AboutContentWithVideo from '../components/About/AboutContentWithVideo';
import PlanTripCTA from '../components/About/PlanTripCTA';
import HowToBook from '../components/About/HowToBook';
import Testimonials from '../components/About/Testimonials';
import Stats from '../components/About/Stats';

// Import shared components
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';

const AboutPage = ({ includeFooter = false }) => {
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
      className="min-h-screen bg-coconut-white"
      style={{ willChange: 'opacity' }}
    >
      {/* Page Container */}
      <div className="w-full overflow-hidden">
        
        {/* 1. Hero Section */}
        <section className="relative">
          <Hero />
        </section>

        {/* 2. About Content With Video */}
        <section className="relative">
          <AboutContentWithVideo />
        </section>

        {/* 3. Plan Trip CTA */}
        <section className="relative">
          <PlanTripCTA />
        </section>

        {/* 4. How To Book */}
        <section className="relative">
          <HowToBook />
        </section>

        {/* 5. Testimonials */}
        <section className="relative">
          <Testimonials />
        </section>

        {/* 6. Stats */}
        <section className="relative">
          <Stats />
        </section>

        {/* 7. Footer - Only show if includeFooter prop is true */}
        {includeFooter && (
          <section className="relative">
            <Footer />
          </section>
        )}

      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 p-3 bg-gradient-to-r from-emerald-green to-crimson-red text-coconut-white rounded-full shadow-glow-emerald hover:shadow-glow-crimson transition-all duration-300"
        aria-label="Scroll to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>

      <BackToTop />
    </motion.div>
  );
};

export default AboutPage;