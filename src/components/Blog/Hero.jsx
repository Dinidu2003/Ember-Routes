import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const BlogHero = () => {
  const navigate = useNavigate();

  // Scroll to blog posts section
  const scrollToBlogPosts = () => {
    const blogSection = document.getElementById('blog-posts');
    if (blogSection) {
      blogSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('/blog.webp')` }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 lg:px-12 xl:px-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.h1 
            className="text-5xl lg:text-7xl xl:text-8xl font-display font-bold text-coconut-white mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Latest Travel Stories
          </motion.h1>
          
          <motion.p 
            className="text-xl lg:text-2xl text-coconut-white/90 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover hidden gems, travel tips, and inspiring stories from the pearl of the Indian Ocean
          </motion.p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button 
            variant="secondary" 
            size="lg"
            onClick={scrollToBlogPosts}
            className="shadow-glow-red hover:shadow-glow-red/60"
          >
            Explore Stories
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHero;