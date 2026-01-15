import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerText } from '../../hooks/animations';

const blogPosts = [
  {
    id: 1,
    title: 'Best Time to Visit Sri Lanka: A Complete Seasonal Guide',
    excerpt: 'Discover the best months to visit Sri Lanka, including monsoon seasons, dry periods, and the ideal time to explore beaches, wildlife, and hill country.',
    image: 'https://images.pexels.com/photos/31001510/pexels-photo-31001510.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Lonely Planet',
    date: 'December 15, 2025',
    readTime: '7 min read',
    category: 'Travel Tips',
    externalUrl: 'https://www.lonelyplanet.com/articles/best-time-to-visit-sri-lanka'
  },
  {
    id: 2,
    title: '15 Best Places to Visit in Sri Lanka',
    excerpt: 'From ancient cities and tea plantations to golden beaches and national parks, explore Sri Lanka\'s must-visit destinations.',
    image: 'https://images.pexels.com/photos/13391116/pexels-photo-13391116.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'PlanetWare',
    date: 'December 14, 2025',
    readTime: '10 min read',
    category: 'Destinations',
    externalUrl: 'https://www.planetware.com/tourist-attractions/sri-lanka-srl.htm'
  },
  {
    id: 3,
    title: 'A Complete Guide to Wildlife Safaris in Sri Lanka',
    excerpt: 'Learn where to spot elephants, leopards, and exotic birds across Sri Lanka\'s famous national parks.',
    image: 'https://images.pexels.com/photos/33130315/pexels-photo-33130315.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'National Geographic',
    date: 'December 13, 2025',
    readTime: '9 min read',
    category: 'Wildlife',
    externalUrl: 'https://www.nationalgeographic.com/travel/article/wildlife-sri-lanka'
  }
];

export default function Blog() {
  const navigate = useNavigate();
  const titleRef = useStaggerText(0.2);
  const containerRef = useFadeUp(0.4);

  return (
    <section className="py-20 bg-gradient-to-b from-coconut-white to-neutral-sand relative overflow-visible">
      {/* Decorative Image */}
      <motion.div
        className="absolute top-0 -left-10 lg:-left-16 w-48 h-48 lg:w-64 lg:h-64 opacity-60 pointer-events-none z-0"
        initial={{ opacity: 0, x: -50, y: -50 }}
        whileInView={{ opacity: 0.6, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <img
          src={`${process.env.PUBLIC_URL}/dec2.png`}
          alt="Decorative element"
          className="w-full h-full object-contain"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Latest Travel Stories
          </motion.h2>
          <motion.p
            className="text-lg text-jungle-green/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Insights, tips, and stories to inspire your Sri Lankan adventure
          </motion.p>
        </div>

        {/* Blog Grid */}
        <motion.div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-premium transition-all duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => post.externalUrl && window.open(post.externalUrl, '_blank', 'noopener,noreferrer')}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-ocean-teal text-white rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
                
                {/* External Link Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-jungle-green mb-3 group-hover:text-ocean-teal transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-jungle-green/70 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Meta Information */}
                <div className="flex items-center justify-between text-sm text-jungle-green/60 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{post.author}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>
                
                <div className="text-xs text-jungle-green/50">
                  {post.date}
                </div>

                {/* Read More Button */}
                <motion.button
                  className="mt-4 text-ocean-teal font-semibold hover:text-ocean-teal/80 transition-colors duration-300 flex items-center gap-2"
                  whileHover={{ x: 5 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    post.externalUrl && window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
                  }}
                >
                  Read Article
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            onClick={() => navigate('/blog')}
            className="btn-secondary px-12 py-4 text-lg"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 0 40px rgba(244, 180, 0, 0.4)' 
            }}
            whileTap={{ scale: 0.98 }}
          >
            View All Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}