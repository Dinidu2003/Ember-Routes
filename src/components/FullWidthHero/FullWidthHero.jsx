import React from 'react';
import { motion } from 'framer-motion';
import './FullWidthHero.css';

const FullWidthHero = () => {
  return (
    <motion.section 
      className="full-width-hero"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="full-width-hero__container">
        {/* Animated Background Elements */}
        <div className="full-width-hero__bg-pattern"></div>
        <div className="full-width-hero__gradient-overlay"></div>
        
        <div className="full-width-hero__image-wrapper">
          <img
            src="https://images.pexels.com/photos/16508230/pexels-photo-16508230.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Tangalle Beach Sri Lanka drone view"
            className="full-width-hero__image"
            loading="lazy"
          />
          <div className="full-width-hero__overlay"></div>
        </div>
        
        {/* Decorative Elements */}
        <div className="full-width-hero__decorative-line full-width-hero__decorative-line--left"></div>
        <div className="full-width-hero__decorative-line full-width-hero__decorative-line--right"></div>
        
        <motion.div 
          className="full-width-hero__content"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Accent Badge */}
          <motion.div 
            className="full-width-hero__badge"
            initial={{ scale: 0, rotate: -10 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
          >
            <span className="full-width-hero__badge-icon">✦</span>
            <span>Sri Lanka's Hidden Gems</span>
          </motion.div>
          
          <h2 className="full-width-hero__title">
            <span className="full-width-hero__title-line">Discover Your Next</span>
            <span className="full-width-hero__title-highlight">Adventure</span>
          </h2>
          
          <p className="full-width-hero__subtitle">
            Experience the journey of a lifetime with <strong>Ember Routes</strong>
          </p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="full-width-hero__actions"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <a href="/destinations" className="full-width-hero__btn full-width-hero__btn--primary">
              Explore Destinations
              <svg className="full-width-hero__btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="/tours" className="full-width-hero__btn full-width-hero__btn--secondary">
              View Tours
            </a>
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div 
            className="full-width-hero__scroll-indicator"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <div className="full-width-hero__scroll-line"></div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FullWidthHero;
