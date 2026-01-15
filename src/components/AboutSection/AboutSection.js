import React from 'react';
import { motion } from 'framer-motion';
import './AboutSection.css';

export default function AboutSection() {
  const floatingImages = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/26923471/pexels-photo-26923471.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Wild Waters Flow',
      delay: 0
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/14762782/pexels-photo-14762782.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Temple Elephant',
      delay: 0.2
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/29202503/pexels-photo-29202503.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Buddha Statue',
      delay: 0.4
    }
  ];

  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Side - Floating Images */}
        <div className="about-images">
          {floatingImages.map((image, index) => (
            <motion.div
              key={image.id}
              className={`floating-image floating-image-${index + 1}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: image.delay }}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </motion.div>
          ))}
          
          {/* Decorative Elements */}
          <div className="decorative-circle decorative-circle-1"></div>
          <div className="decorative-circle decorative-circle-2"></div>
        </div>

        {/* Right Side - Content */}
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div
            className="about-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            About Us
          </motion.div>

          <h2 className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6">
            Discover Sri Lanka's Hidden Treasures
          </h2>

          <div className="about-text">
            <p>
              At <strong>Ember Routes</strong>, we are passionate about showcasing Sri Lanka's natural beauty and rich culture. Our mission is to provide travelers with authentic, unforgettable experiences that highlight the island's unique charm, from beaches to ancient temples and vibrant cities.
            </p>

            <p>
              With years of experience and a team of local experts, we offer personalized travel packages tailored to your needs. Our commitment to excellent customer service ensures that your journey through Sri Lanka is seamless and memorable.
            </p>

            <p>
              We create bespoke itineraries that immerse you in Sri Lanka's culture and landscapes. Whether you're seeking adventure or relaxation, we focus on the details to ensure your travel experience exceeds expectations.
            </p>
          </div>

          {/* Features List */}
          <div className="about-features">
            <motion.div 
              className="feature-tag"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Expert Local Guides
            </motion.div>
            <motion.div 
              className="feature-tag"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Personalized Itineraries
            </motion.div>
            <motion.div 
              className="feature-tag"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              24/7 Support
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
