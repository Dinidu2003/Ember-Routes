import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import OptimizedImage from '../ui/OptimizedImage';

const BlogCard = ({ post, index, featured = false }) => {
  const navigate = useNavigate();

  // Navigate to external article URL
  const handleReadMore = (e) => {
    e.stopPropagation();
    if (post.externalUrl) {
      window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Handle card click
  const handleCardClick = () => {
    if (post.externalUrl) {
      window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const imageVariants = {
    hover: { scale: 1.1 },
    tap: { scale: 1.05 }
  };

  return (
    <motion.article
      className={`group bg-coconut-white rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-all duration-500 focus-within:ring-4 focus-within:ring-slate-lavender/30 focus-within:ring-offset-2 ${
        featured ? 'lg:col-span-1' : ''
      }`}
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      tabIndex={0}
      role="article"
      aria-label={`Read article: ${post.title}`}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { 
            duration: 0.6, 
            delay: index * 0.1 
          }
        },
        hover: { 
          y: -15,
          boxShadow: '0 25px 50px -12px rgba(138, 145, 181, 0.25)',
          scale: 1.02
        }
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
    >
      {/* Image Container */}
      <div className={`relative overflow-hidden ${featured ? 'h-64' : 'h-48'}`}>
        <motion.div
          variants={imageVariants}
          transition={{ duration: 0.6 }}
          className="w-full h-full"
        >
          <OptimizedImage
            src={post.image}
            webpSrc={post.image.replace('&fit=crop', '&fit=crop&fm=webp')}
            alt={`${post.title} - ${post.category} travel guide`}
            className="w-full h-full"
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
            loading="lazy"
          />
        </motion.div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <motion.span 
            className="px-3 py-1 bg-slate-lavender text-coconut-white rounded-full text-xs font-semibold backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
          >
            {post.category}
          </motion.span>
        </div>

        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 right-4">
            <motion.span 
              className="px-3 py-1 bg-sunset-gold text-jungle-green rounded-full text-xs font-bold backdrop-blur-sm"
              animate={{ 
                boxShadow: ['0 0 0 rgba(244, 195, 0, 0)', '0 0 20px rgba(244, 195, 0, 0.3)', '0 0 0 rgba(244, 195, 0, 0)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Featured
            </motion.span>
          </div>
        )}

        {/* Read Time */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-2 py-1 bg-coconut-white/90 text-jungle-green rounded-full text-xs font-medium backdrop-blur-sm">
            {post.readTime}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`p-6 ${featured ? 'pb-8' : ''}`}>
        {/* Title */}
        <motion.h3 
          className={`font-bold text-jungle-green mb-3 group-hover:text-slate-lavender transition-colors duration-300 leading-tight ${
            featured ? 'text-xl lg:text-2xl' : 'text-lg'
          }`}
          whileHover={{ x: 5 }}
          transition={{ duration: 0.2 }}
          id={`blog-title-${post.id}`}
        >
          {post.title}
        </motion.h3>
        
        {/* Excerpt */}
        <p className={`text-jungle-green/70 mb-4 leading-relaxed ${
          featured ? 'text-base' : 'text-sm'
        }`}>
          {post.excerpt}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-jungle-green/60 mb-4">
          <div className="flex items-center gap-3">
            <motion.span 
              className="font-medium"
              whileHover={{ color: '#8A91B5' }}
            >
              {post.author}
            </motion.span>
            <span className="w-1 h-1 bg-jungle-green/30 rounded-full"></span>
            <span>{post.date}</span>
          </div>
        </div>

        {/* Read More Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            variant="ghost" 
            size={featured ? 'md' : 'sm'}
            onClick={handleReadMore}
            className="w-full bg-gradient-to-r from-forest-green to-dark-forest text-white hover:from-dark-forest hover:to-forest-green transition-all duration-300 border-0 focus:ring-4 focus:ring-forest-green/30 focus:ring-offset-2"
            aria-label={`Read full article: ${post.title}`}
            aria-describedby={`blog-title-${post.id}`}
          >
            <span>Read More</span>
            <motion.svg 
              className="w-4 h-4 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </motion.svg>
          </Button>
        </motion.div>
      </div>
    </motion.article>
  );
};

export default BlogCard;