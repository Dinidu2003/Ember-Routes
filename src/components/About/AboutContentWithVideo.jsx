import React from 'react';
import { motion } from 'framer-motion';

const AboutContentWithVideo = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-coconut-white to-neutral-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          {/* Section Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-jungle-green mb-8"
          >
            About 
            <span className="bg-gradient-to-r from-sunset-gold via-ceylon-red to-deep-coral-red bg-clip-text text-transparent ml-3">
              Us
            </span>
          </motion.h2>

          {/* About Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <p className="text-lg sm:text-xl text-slate-lavender leading-relaxed">
              At Ember Routes, we are passionate about showcasing Sri Lanka's natural beauty and rich culture. Our mission is to provide travelers with authentic, unforgettable experiences that highlight the island's unique charm, from beaches to ancient temples and vibrant cities.
            </p>
            
            <p className="text-lg sm:text-xl text-slate-lavender leading-relaxed">
              With years of experience and a team of local experts, we offer personalized travel packages tailored to your needs. Our commitment to excellent customer service ensures that your journey through Sri Lanka is seamless and memorable.
            </p>
            
            <p className="text-lg sm:text-xl text-slate-lavender leading-relaxed">
              We create bespoke itineraries that immerse you in Sri Lanka's culture and landscapes. Whether you're seeking adventure or relaxation, we focus on the details to ensure your travel experience exceeds expectations.
            </p>
          </motion.div>
        </motion.div>

        {/* Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative mb-20"
        >
          {/* Video Container */}
          <div className="relative w-full max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="relative bg-coconut-white rounded-2xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-300"
            >
              {/* Video Embed */}
              <div className="w-full h-[500px] sm:h-[600px] lg:h-[700px]">
                <video
                  src="/video.mp4"
                  title="About Us Video"
                  className="w-full h-full object-cover rounded-2xl"
                  autoPlay
                  muted
                  loop
                  playsInline
                  disablePictureInPicture
                  controlsList="nodownload nofullscreen noremoteplayback"
                  style={{
                    pointerEvents: 'none'
                  }}
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              
              {/* Video Overlay Border */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-slate-lavender/20 pointer-events-none" />
            </motion.div>
            
            {/* Decorative Background Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.1, scale: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              viewport={{ once: true }}
              className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-sunset-gold to-ceylon-red rounded-full blur-xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.1, scale: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-ceylon-red to-deep-coral-red rounded-full blur-xl"
            />
          </div>
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-slate-lavender max-w-3xl mx-auto leading-relaxed">
            <span className="text-xl font-semibold text-jungle-green block mb-3">Our Vision and Commitment to Excellence</span>
            At Ember Routes, we strive to be the top choice for travelers seeking authentic Sri Lankan experiences. With a focus on personalized service and quality, we ensure that every journey is seamless, memorable, and tailored to your needs. Choose Ember Routes for a travel experience that exceeds expectations.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutContentWithVideo;