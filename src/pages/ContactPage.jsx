import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useSpring } from 'framer-motion';

// Components
import Hero from '../components/Contact/Hero';
import ContactDetails from '../components/Contact/ContactDetails';
import QuestionsAndAnswers from '../components/Contact/QuestionsAndAnswers';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';

const ContactPage = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Instant scroll to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us - Ember Routes | Get in Touch with Sri Lanka Travel Experts</title>
        <meta 
          name="description" 
          content="Contact Ember Routes for personalized Sri Lankan travel planning. Our expert travel specialists are ready to craft your perfect adventure through the pearl of the Indian Ocean. Get quotes, ask questions, and start planning today." 
        />
        <meta 
          name="keywords" 
          content="contact ember routes, sri lanka travel agency, travel planning sri lanka, sri lanka tours contact, travel specialists sri lanka, book sri lanka tour, sri lanka travel consultation, travel agency colombo" 
        />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Us - Ember Routes | Sri Lanka Travel Experts" />
        <meta property="og:description" content="Get in touch with our Sri Lankan travel specialists for personalized tour planning and expert travel advice." />
        <meta property="og:url" content="https://emberroutes.lk/contact" />
        <meta property="og:site_name" content="Ember Routes" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us - Ember Routes | Sri Lanka Travel Experts" />
        <meta name="twitter:description" content="Get in touch with our Sri Lankan travel specialists for personalized tour planning and expert travel advice." />
        
        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Ember Routes" />
        <meta name="geo.region" content="LK" />
        <meta name="geo.placename" content="Colombo, Sri Lanka" />
        <link rel="canonical" href="https://emberroutes.lk/contact" />
        
        {/* Structured Data for Contact */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Ember Routes",
            "description": "Contact information for Ember Routes - Sri Lankan travel specialists",
            "url": "https://emberroutes.lk/contact",
            "mainEntity": {
              "@type": "TravelAgency",
              "name": "Ember Routes",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Galle Road",
                "addressLocality": "Colombo",
                "addressRegion": "Western Province",
                "postalCode": "00300",
                "addressCountry": "LK"
              },
              "telephone": "+94-77-123-4567",
              "email": "hello@emberroutes.lk",
              "url": "https://emberroutes.lk",
              "sameAs": [
                "https://facebook.com/emberroutes",
                "https://instagram.com/emberroutes",
                "https://twitter.com/emberroutes"
              ]
            }
          })}
        </script>
      </Helmet>
      
      {/* Skip to main content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-dark-forest text-coconut-white px-4 py-2 rounded-lg z-50 focus:ring-2 focus:ring-emerald-green"
      >
        Skip to main content
      </a>

      <motion.div 
        className="min-h-screen bg-gradient-to-br from-light-gray via-coconut-white to-forest-green/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ willChange: 'opacity' }}
      >
        {/* Main Content */}
        <main id="main-content" className="focus:outline-none" tabIndex="-1">
          {/* Hero Section */}
          <section className="relative" aria-labelledby="hero-heading">
            <Hero />
          </section>

          {/* Contact Details Section */}
          <section className="relative" aria-labelledby="contact-details-heading">
            <ContactDetails />
          </section>

          {/* Questions and Answers Section */}
          <section className="relative" aria-labelledby="faq-heading">
            <QuestionsAndAnswers />
          </section>
        </main>

        {/* Footer */}
        <footer className="relative">
          <Footer />
        </footer>

        {/* Floating Back to Top Button */}
        <motion.button
          className="fixed bottom-8 right-8 bg-gradient-to-r from-emerald-green to-forest-green text-dark-forest p-4 rounded-full shadow-premium hover:shadow-glow-emerald transition-all duration-300 z-40 focus:outline-none focus:ring-2 focus:ring-emerald-green focus:ring-offset-2"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            transition: { delay: 2, duration: 0.5 }
          }}
          whileHover={{ 
            scale: 1.1,
            rotate: -5,
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeJoinecap="round" 
              strokeWidth={2} 
              d="M5 10l7-7m0 0l7 7m-7-7v18" 
            />
          </svg>
        </motion.button>

        <BackToTop />
      </motion.div>
    </>
  );
};

export default ContactPage;