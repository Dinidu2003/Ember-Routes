import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Components
import DestinationHero from '../components/Destination/DestinationHero';
import DestinationInfo from '../components/Destination/DestinationInfo';
import DestinationMap from '../components/Destination/DestinationMap';
import DestinationHotels from '../components/Destination/DestinationHotels';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/ui/BackToTop';
import Button from '../components/ui/Button';

const SingleDestinationPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Instant scroll to top when component mounts or slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const pageVariants = {
    initial: { 
      opacity: 0
    },
    animate: { 
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    exit: {
      opacity: 1,
      transition: {
        duration: 0
      }
    }
  };

  const sectionVariants = {
    initial: { 
      opacity: 1
    },
    animate: { 
      opacity: 1
    }
  };

  return (
    <motion.div
      key={slug} // Force re-animation when slug changes
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-neutral-sand"
    >
      <motion.div variants={sectionVariants}>
        <DestinationHero slug={slug} />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <DestinationInfo slug={slug} />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <DestinationMap slug={slug} />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <DestinationHotels slug={slug} />
      </motion.div>
      
      {/* Unified Contact CTA Section */}
      <motion.div variants={sectionVariants}>
        <section className="py-20 px-6 bg-neutral-sand">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gradient-to-r from-slate-lavender to-jungle-green rounded-3xl p-8 md:p-12 text-white">
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                  Ready to Plan Your Perfect Trip?
                </h2>
                <p className="text-xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">
                  Our travel experts are here to create personalized experiences, find the perfect accommodations, 
                  and craft custom packages tailored to your interests and budget. Every detail designed just for you.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎯</div>
                    <h3 className="text-xl font-semibold mb-2">Custom Experiences</h3>
                    <p className="text-sm opacity-80">Tailored activities and tours</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🏨</div>
                    <h3 className="text-xl font-semibold mb-2">Perfect Accommodations</h3>
                    <p className="text-sm opacity-80">Handpicked hotels and stays</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">💎</div>
                    <h3 className="text-xl font-semibold mb-2">Tailored Packages</h3>
                    <p className="text-sm opacity-80">Complete travel solutions</p>
                  </div>
                </div>
                
                <Button 
                  variant="secondary" 
                  className="px-10 py-4 text-lg font-semibold"
                  onClick={() => navigate('/contact')}
                >
                  Contact Our Travel Experts
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <Footer />
      </motion.div>
      <BackToTop />
    </motion.div>
  );
};

export default SingleDestinationPage;