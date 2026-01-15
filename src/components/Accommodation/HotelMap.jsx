import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, PhoneIcon, GlobeAltIcon, ClockIcon } from '@heroicons/react/24/outline';

const HotelMap = ({ hotel }) => {
  // Generate Google Maps search URL
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.name + ', ' + hotel.destinationName + ', Sri Lanka')}`;
  
  // Generate Google Maps embed URL
  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(hotel.name + ', ' + hotel.destinationName + ', Sri Lanka')}&zoom=15`;

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-neutral-sand">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-jungle-green mb-6">
            Location & Contact
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Find us on the map and get in touch for your perfect stay
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-white to-neutral-sand/50 rounded-3xl overflow-hidden shadow-2xl hover:shadow-brand-glow transition-all duration-500 border-2 border-slate-lavender/10">
              {/* Map Container with gradient overlay */}
              <div className="relative h-[450px]">
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 rounded-t-3xl"
                  title={`${hotel.name} Location`}
                ></iframe>
                {/* Decorative corner accent */}
                <div className="absolute top-4 left-4 w-16 h-16 bg-gradient-to-br from-sunset-gold/30 to-transparent rounded-2xl backdrop-blur-sm"></div>
              </div>

              {/* Map Footer with enhanced button */}
              <div className="p-6 bg-gradient-to-r from-coconut-white via-neutral-sand/30 to-coconut-white">
                <motion.a
                  href={mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-slate-lavender to-jungle-green hover:from-jungle-green hover:to-slate-lavender text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl"
                >
                  <MapPinIcon className="w-6 h-6" />
                  <span>View on Google Maps</span>
                  <motion.svg 
                    className="w-5 h-5" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    whileHover={{ x: 2, y: -2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </motion.svg>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Hotel Name & Location */}
            <div className="bg-white rounded-3xl p-8 shadow-premium hover:shadow-brand-glow transition-all duration-500">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-sunset-gold to-ceylon-red rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPinIcon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-jungle-green mb-2">
                    {hotel.name}
                  </h3>
                  <p className="text-slate-lavender text-lg">
                    {hotel.destinationName}, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-lavender/20">
                {/* Contact Items */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-neutral-sand/30 to-transparent rounded-2xl hover:from-neutral-sand/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-jungle-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="w-6 h-6 text-jungle-green" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-lavender/70 font-medium">Phone</p>
                    <p className="text-jungle-green font-semibold">Contact hotel for details</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-neutral-sand/30 to-transparent rounded-2xl hover:from-neutral-sand/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-sunset-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <GlobeAltIcon className="w-6 h-6 text-sunset-gold" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-lavender/70 font-medium mb-1">Website</p>
                    {hotel.website ? (
                      <motion.a
                        href={hotel.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        className="inline-flex items-center gap-2 text-jungle-green hover:text-sunset-gold font-semibold transition-colors duration-300"
                      >
                        <span>Visit Official Website</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </motion.a>
                    ) : (
                      <p className="text-jungle-green font-semibold">Contact hotel for website</p>
                    )}
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-neutral-sand/30 to-transparent rounded-2xl hover:from-neutral-sand/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-ceylon-red/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <ClockIcon className="w-6 h-6 text-ceylon-red" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-lavender/70 font-medium">Check-in / Check-out</p>
                    <p className="text-jungle-green font-semibold">Contact hotel for times</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Quick Info Card */}
            <div className="bg-gradient-to-br from-jungle-green to-slate-lavender rounded-3xl p-8 text-white shadow-premium">
              <h4 className="text-2xl font-display font-bold mb-4 flex items-center gap-3">
                <span className="text-3xl">📍</span>
                Getting Here
              </h4>
              <p className="text-white/90 leading-relaxed mb-6">
                {hotel.name} is located in the beautiful destination of {hotel.destinationName}. 
                The hotel offers easy access to local attractions and is well-connected by road.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Airport Transfer', 'Parking Available', 'Easy Access'].map((feature, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium"
                  >
                    ✓ {feature}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HotelMap;
