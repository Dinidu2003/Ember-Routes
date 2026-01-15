import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUpIcon } from '@heroicons/react/24/outline';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    let lenis;
    
    const toggleVisibility = () => {
      const windowScrolled = document.documentElement.scrollTop || document.body.scrollTop;
      const bodyScrolled = window.pageYOffset || window.scrollY;
      
      // Try to get Lenis scroll position if available
      const lenisScrolled = lenis ? lenis.scroll : 0;
      
      const scrollPosition = Math.max(windowScrolled, bodyScrolled, lenisScrolled);
      
      if (scrollPosition > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Check for Lenis instance
    const checkLenis = () => {
      if (window.lenis) {
        lenis = window.lenis;
        lenis.on('scroll', toggleVisibility);
      }
    };

    // Check initial state
    toggleVisibility();
    
    // Try to get Lenis instance
    checkLenis();
    
    // Fallback to regular scroll events
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    document.addEventListener('scroll', toggleVisibility, { passive: true });
    
    // Periodic check for scroll position (for smooth scroll libraries)
    const scrollCheck = setInterval(toggleVisibility, 100);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
      document.removeEventListener('scroll', toggleVisibility);
      if (lenis && typeof lenis.off === 'function') {
        lenis.off('scroll', toggleVisibility);
      }
      clearInterval(scrollCheck);
    };
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 20 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[9999] p-4 bg-gradient-to-r from-crimson-red to-deep-red text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group border-0"
          style={{ 
            backdropFilter: 'blur(10px)',
            background: 'linear-gradient(135deg, #DC2626, #B91C1C)',
            boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3), 0 0 0 1px rgba(220, 38, 38, 0.1)'
          }}
          aria-label="Back to top"
        >
          <ChevronUpIcon className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;