import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';
import HotelDetailHero from '../components/Accommodation/HotelDetailHero';
import HotelAmenities from '../components/Accommodation/HotelAmenities';
import HotelHighlights from '../components/Accommodation/HotelHighlights';
import HotelBooking from '../components/Accommodation/HotelBooking';
import HotelMap from '../components/Accommodation/HotelMap';
import SimilarHotels from '../components/Accommodation/SimilarHotels';
import { hotelsByDestination } from '../utils/hotelData';

gsap.registerPlugin(ScrollTrigger);

const HotelDetailPage = () => {
  const { destination, hotelId } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [similarHotels, setSimilarHotels] = useState([]);

  // Immediate scroll to top on route change - multiple attempts to ensure it works
  useEffect(() => {
    // Immediate scroll
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Additional scroll attempts to override any interfering behaviors
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    
    // Multiple timeouts to ensure scroll happens
    const timeouts = [
      setTimeout(scrollToTop, 0),
      setTimeout(scrollToTop, 10),
      setTimeout(scrollToTop, 50),
      setTimeout(scrollToTop, 100),
      setTimeout(scrollToTop, 150),
      setTimeout(scrollToTop, 200)
    ];
    
    return () => timeouts.forEach(clearTimeout);
  }, [destination, hotelId]);

  useEffect(() => {
    // Find the hotel
    const destinationHotels = hotelsByDestination[destination];
    if (destinationHotels) {
      const foundHotel = destinationHotels.find(h => h.id === parseInt(hotelId));
      if (foundHotel) {
        setHotel({
          ...foundHotel,
          destination,
          destinationName: destination
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')
        });

        // Get similar hotels (same destination, excluding current)
        const similar = destinationHotels
          .filter(h => h.id !== parseInt(hotelId))
          .slice(0, 3)
          .map(h => ({
            ...h,
            destination,
            destinationName: destination
              .split('-')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ')
          }));
        setSimilarHotels(similar);
      } else {
        navigate('/accommodation');
      }
    } else {
      navigate('/accommodation');
    }
  }, [destination, hotelId, navigate]);

  // Force scroll to top whenever hotel data changes
  useEffect(() => {
    if (hotel) {
      // Multiple aggressive scroll attempts
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // Delayed scrolls to ensure it works
      const timeouts = [
        setTimeout(() => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }, 0),
        setTimeout(() => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }, 50),
        setTimeout(() => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }, 100)
      ];
      
      return () => timeouts.forEach(clearTimeout);
    }
  }, [hotel]);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [hotel]);

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-gray">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-forest-green border-t-transparent mx-auto mb-4"></div>
          <p className="text-medium-gray">Loading hotel details...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="HotelDetailPage min-h-screen bg-light-gray"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      style={{ willChange: 'opacity' }}
    >
      
      {/* Hero Section */}
      <HotelDetailHero hotel={hotel} />

      {/* Map Section */}
      <HotelMap hotel={hotel} />

      {/* Visit Hotel Website Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-light-gray to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest-green via-emerald-green to-jungle-green shadow-2xl">
              {/* Decorative pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-sunset-gold rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center p-8 md:p-16">
                {/* Left Content */}
                <div className="text-white space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-sm font-semibold">Quick Access</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 leading-tight">
                      Ready to Book Your Stay?
                    </h2>
                    
                    <p className="text-lg text-white/90 leading-relaxed">
                      Visit {hotel.name}'s official booking page to check availability, 
                      view room options, explore exclusive offers, and secure your reservation instantly.
                    </p>

                    <ul className="space-y-3 mt-6">
                      {['Real-time availability', 'Best price guarantee', 'Instant confirmation', 'Secure payment'].map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <svg className="w-6 h-6 text-sunset-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-white/95">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Right CTA */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20"
                >
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl">
                    <svg className="w-12 h-12 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">
                    Visit Official Website
                  </h3>

                  {hotel.website ? (
                    <motion.a
                      href={hotel.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-3 bg-sunset-gold hover:bg-sunset-gold/90 text-dark-gray px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 group"
                    >
                      <span>Visit Website</span>
                      <svg 
                        className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </motion.a>
                  ) : (
                    <p className="text-white font-semibold">Contact hotel for booking information</p>
                  )}

                  <p className="mt-4 text-sm text-white/70">
                    Official Hotel Website
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Similar Hotels */}
      {similarHotels.length > 0 && (
        <SimilarHotels hotels={similarHotels} destinationName={hotel.destinationName} />
      )}

      <Footer />
      <BackToTop />
    </motion.div>
  );
};

export default HotelDetailPage;
