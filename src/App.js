import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar/Navbar';

// Utils
import SmoothScroll from './utils/SmoothScroll';
import { applyCSSContainment, lazyLoadImages } from './utils/performanceOptimization';
import { initFontOptimization } from './utils/fontOptimization';

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-sand">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-forest-green mx-auto mb-4"></div>
      <p className="text-forest-green font-medium">Loading...</p>
    </div>
  </div>
);

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const DestinationPage = lazy(() => import('./pages/DestinationPage'));
const SingleDestinationPage = lazy(() => import('./pages/SingleDestinationPage'));
const TourPage = lazy(() => import('./pages/TourPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const TourDetails = lazy(() => import('./components/Tour/TourDetails'));
const AccommodationPage = lazy(() => import('./pages/AccommodationPage'));
const HotelDetailPage = lazy(() => import('./pages/HotelDetailPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    // Force immediate scroll to top on route change
    window.history.scrollRestoration = 'manual';
    
    // Don't scroll to top if navigating TO accommodation page 
    // (it will handle its own scroll restoration)
    if (pathname === '/accommodation') {
      return;
    }
    
    // Immediate scroll for other pages
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Multiple aggressive scroll attempts at different intervals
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
      }, 10),
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 50),
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 100),
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 200)
    ];
    
    return () => timeouts.forEach(clearTimeout);
  }, [pathname]);
  
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="sync">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationPage />} />
          <Route path="/destination/:slug" element={<SingleDestinationPage />} />
          <Route path="/tours" element={<TourPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/tour/:id" element={<TourDetails />} />
          <Route path="/accommodation" element={<AccommodationPage />} />
          <Route path="/accommodation/:destination/:hotelId" element={<HotelDetailPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

function App() {
  useEffect(() => {
    // Apply performance optimizations on mount
    applyCSSContainment();
    
    // Initialize font optimization
    initFontOptimization();
    
    // Initialize lazy loading for images
    const timer = setTimeout(() => {
      lazyLoadImages();
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <SmoothScroll>
          <div className="App min-h-screen bg-neutral-sand">
            <Navbar />
            <AnimatedRoutes />
          </div>
        </SmoothScroll>
      </Router>
    </HelmetProvider>
  );
}

export default App;
