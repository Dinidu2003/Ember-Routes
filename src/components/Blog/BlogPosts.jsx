import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BlogCard from './BlogCard';

// Sample blog data with diverse Sri Lankan content
const blogData = [
  {
    id: 1,
    title: 'Best Time to Visit Sri Lanka: A Complete Seasonal Guide',
    excerpt: 'Discover the best months to visit Sri Lanka, including monsoon seasons, dry periods, and the ideal time to explore beaches, wildlife, and hill country.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'Lonely Planet',
    date: 'December 15, 2025',
    readTime: '7 min read',
    category: 'Travel Tips',
    featured: true,
    slug: 'best-time-visit-sri-lanka',
    externalUrl: 'https://www.lonelyplanet.com/articles/best-time-to-visit-sri-lanka'
  },
  {
    id: 2,
    title: '15 Best Places to Visit in Sri Lanka',
    excerpt: 'From ancient cities and tea plantations to golden beaches and national parks, explore Sri Lanka\'s must-visit destinations.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'Just Go Exploring',
    date: 'December 14, 2025',
    readTime: '10 min read',
    category: 'Destinations',
    featured: true,
    slug: 'top-places-visit-sri-lanka',
    externalUrl: 'https://justgoexploring.com/destinations/places-to-visit-in-sri-lanka/'
  },
  {
    id: 3,
    title: 'A Complete Guide to Wildlife Safaris in Sri Lanka',
    excerpt: 'Learn where to spot elephants, leopards, and exotic birds across Sri Lanka\'s famous national parks.',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'Just Go Exploring',
    date: 'December 13, 2025',
    readTime: '9 min read',
    category: 'Wildlife',
    featured: false,
    slug: 'wildlife-safaris-sri-lanka',
    externalUrl: 'https://justgoexploring.com/destinations/safari-in-sri-lanka/'
  },
  {
    id: 4,
    title: 'The Best Beaches in Sri Lanka',
    excerpt: 'A curated list of Sri Lanka\'s most beautiful beaches for surfing, relaxation, whale watching, and snorkeling.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'The Gone Goat',
    date: 'December 12, 2025',
    readTime: '8 min read',
    category: 'Beaches',
    featured: false,
    slug: 'best-beaches-sri-lanka',
    externalUrl: 'https://www.thegonegoat.com/sri-lanka/best-beaches-in-sri-lanka-south-coast'
  },
  {
    id: 5,
    title: 'Sri Lankan Food: 40 of the Island\'s Best Dishes',
    excerpt: 'Explore Sri Lanka\'s rich food culture, from spicy curries and hoppers to iconic street food favorites.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'Migrationology',
    date: 'December 11, 2025',
    readTime: '12 min read',
    category: 'Food & Culture',
    featured: false,
    slug: 'sri-lankan-food-guide',
    externalUrl: 'https://migrationology.com/sri-lankan-food/'
  },
  {
    id: 6,
    title: '10 Hidden Gems in Sri Lanka You Need to Visit',
    excerpt: 'Step away from the crowds and explore Sri Lanka\'s lesser-known waterfalls, villages, and scenic escapes.',
    image: 'https://images.pexels.com/photos/1072531/pexels-photo-1072531.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'World Nomads',
    date: 'December 10, 2025',
    readTime: '11 min read',
    category: 'Adventure',
    featured: false,
    slug: 'hidden-gems-sri-lanka',
    externalUrl: 'https://www.worldnomads.com/travel-safety/south-asia/sri-lanka/hidden-gems-of-sri-lanka'
  },
  {
    id: 7,
    title: 'Sri Lanka Travel Guide: Everything You Need to Know',
    excerpt: 'A complete travel guide covering visas, transport, safety, costs, and essential tips for first-time visitors to Sri Lanka.',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'Nomadic Matt',
    date: 'December 9, 2025',
    readTime: '15 min read',
    category: 'Travel Tips',
    featured: false,
    slug: 'sri-lanka-travel-guide-first-timers',
    externalUrl: 'https://www.nomadicmatt.com/travel-guides/sri-lanka-travel-tips/'
  },
  {
    id: 8,
    title: 'The Cultural Triangle of Sri Lanka: A Complete Guide',
    excerpt: 'Explore Sri Lanka\'s ancient cities, temples, and UNESCO World Heritage sites in Anuradhapura, Polonnaruwa, and Sigiriya.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
    author: 'UNESCO World Heritage Centre',
    date: 'December 8, 2025',
    readTime: '13 min read',
    category: 'Culture & History',
    featured: false,
    slug: 'cultural-triangle-sri-lanka',
    externalUrl: 'https://whc.unesco.org/en/list/'
  }
];

const categories = ['All', 'Travel Tips', 'Destinations', 'Wildlife', 'Beaches', 'Food & Culture', 'Adventure', 'Culture & History'];

const BlogPosts = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogData 
    : blogData.filter(post => post.category === selectedCategory);

  return (
    <section id="blog-posts" className="py-20 bg-gradient-to-b from-neutral-sand to-coconut-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6">
            Latest Travel Stories
          </h2>
          <p className="text-lg text-jungle-green/80 max-w-2xl mx-auto">
            Get inspired by our latest travel guides, tips, and stories from Sri Lanka
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
              }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-slate-lavender text-coconut-white shadow-brand-glow'
                  : 'bg-coconut-white text-jungle-green hover:bg-slate-lavender/10 border border-slate-lavender/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Posts (First 2 posts in a special layout) */}
        {selectedCategory === 'All' && (
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {blogData.filter(post => post.featured).slice(0, 2).map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.3 }
                  }}
                >
                  <BlogCard 
                    post={post} 
                    index={index}
                    featured={true}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Regular Blog Grid - Display all posts */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {filteredPosts
            .filter(post => selectedCategory === 'All' ? !post.featured : true)
            .map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              <BlogCard 
                post={post} 
                index={index}
                featured={false}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default BlogPosts;