import React, { useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Utils
import SmoothScroll from '../utils/SmoothScroll';

// Critical components - load immediately
import Hero from '../components/Hero/Hero';
import AboutSection from '../components/AboutSection/AboutSection';
import { GridSkeleton } from '../components/ui/Skeleton';

// Non-critical components - lazy load
const PackagesSlider = lazy(() => import('../components/PackagesSlider/PackagesSlider'));
const WhyChooseUs = lazy(() => import('../components/WhyChooseUs/WhyChooseUs'));
const ClientGallery = lazy(() => import('../components/ClientGallery/ClientGallery'));
const Testimonials = lazy(() => import('../components/About/Testimonials'));
const Blog = lazy(() => import('../components/Blog/Blog'));
const Footer = lazy(() => import('../components/Footer/Footer'));
const BackToTop = lazy(() => import('../components/ui/BackToTop'));

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Loading fallback for sections
const SectionLoader = () => (
  <div className="py-20">
    <GridSkeleton count={3} />
  </div>
);

function HomePage() {
  useEffect(() => {
    // Optimized ScrollTrigger refresh
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    // Cleanup
    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <SmoothScroll>
      <motion.div 
        className="HomePage min-h-screen bg-neutral-sand"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ willChange: 'opacity' }}
      >
        {/* Hero Section with Full Screen - No lazy loading for above-the-fold content */}
        <section id="home">
          <Hero />
        </section>
        
        {/* About Section - First content section */}
        <section id="about">
          <AboutSection />
        </section>
        
        {/* Main Content - Lazy loaded sections */}
        <div>
          {/* Why Choose Us Section */}
          <section id="why-choose-us">
            <Suspense fallback={<SectionLoader />}>
              <WhyChooseUs />
            </Suspense>
          </section>
          
          {/* Featured Packages Slider */}
          <section id="packages">
            <Suspense fallback={<SectionLoader />}>
              <PackagesSlider />
            </Suspense>
          </section>
          
          {/* Client Gallery Section */}
          <section id="gallery">
            <Suspense fallback={<SectionLoader />}>
              <ClientGallery />
            </Suspense>
          </section>
          
          {/* Testimonials Section */}
          <section id="testimonials">
            <Suspense fallback={<SectionLoader />}>
              <Testimonials />
            </Suspense>
          </section>
          
          {/* Travel Blog Section */}
          <section id="blog">
            <Suspense fallback={<SectionLoader />}>
              <Blog />
            </Suspense>
          </section>
          
          {/* Footer with integrated full-width hero */}
          <section id="contact">
            <Suspense fallback={<SectionLoader />}>
              <Footer />
            </Suspense>
          </section>
        </div>
      </motion.div>
      <Suspense fallback={null}>
        <BackToTop />
      </Suspense>
    </SmoothScroll>
  );
}

export default HomePage;