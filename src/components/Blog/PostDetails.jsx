import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon, 
  CalendarIcon, 
  ClockIcon, 
  UserIcon, 
  TagIcon, 
  HeartIcon, 
  ShareIcon,
  ChatBubbleLeftIcon 
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import Button from '../ui/Button';

// Sample related posts data
const relatedPosts = [
  {
    id: 7,
    title: 'Hidden Beaches of Sri Lanka',
    excerpt: 'Discover pristine, untouched beaches away from the crowds.',
    image: 'https://images.unsplash.com/photo-1571218997644-68d1c1b6a42d?w=400&h=300&fit=crop&q=80',
    slug: 'hidden-beaches-sri-lanka'
  },
  {
    id: 8,
    title: 'Tea Plantation Adventures',
    excerpt: 'Explore the lush green tea estates in the hill country.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop&q=80',
    slug: 'tea-plantation-adventures'
  },
  {
    id: 9,
    title: 'Cultural Festivals of Sri Lanka',
    excerpt: 'Experience the vibrant festivals and celebrations.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&q=80',
    slug: 'cultural-festivals-sri-lanka'
  }
];

// Sample comments data
const sampleComments = [
  {
    id: 1,
    author: 'Alex Thompson',
    date: '2 days ago',
    content: 'Amazing article! This really helped me plan my upcoming trip to Sri Lanka. The tips about timing are incredibly valuable.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&q=80'
  },
  {
    id: 2,
    author: 'Maria Rodriguez',
    date: '4 days ago',
    content: 'I visited Sri Lanka last month following some of these recommendations. Absolutely breathtaking experience!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&q=80'
  }
];

const PostDetails = ({ post, onBack }) => {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen bg-neutral-sand flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-jungle-green text-lg mb-4">Post not found</p>
          <Button onClick={() => navigate('/blog')}>
            Back to Blog
          </Button>
        </motion.div>
      </div>
    );
  }

  const handleRelatedPostClick = (relatedPost) => {
    navigate(`/blog/${relatedPost.slug}`, { 
      state: { post: { ...relatedPost, author: 'Travel Writer', date: 'Recently', readTime: '5 min read', category: 'Travel' } } 
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-sand flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-12 h-12 border-4 border-slate-lavender border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-jungle-green">Loading article...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-b from-neutral-sand to-coconut-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header Navigation */}
      <div className="bg-coconut-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-lavender/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-4">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-sm text-jungle-green/70 mb-4" aria-label="Breadcrumb">
            <button 
              onClick={() => navigate('/')}
              className="hover:text-slate-lavender transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-slate-lavender/50 rounded px-1 py-0.5"
            >
              Home
            </button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <button 
              onClick={() => navigate('/blog')}
              className="hover:text-slate-lavender transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-slate-lavender/50 rounded px-1 py-0.5"
            >
              Blog
            </button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-jungle-green font-medium" aria-current="page">
              {post ? post.title.substring(0, 50) + (post.title.length > 50 ? '...' : '') : 'Article'}
            </span>
          </nav>

          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-jungle-green hover:text-slate-lavender focus:ring-4 focus:ring-slate-lavender/30 focus:ring-offset-2"
            aria-label="Return to blog listing"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Back to Blog
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          
          {/* Category Badge */}
          <motion.div 
            className="text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-flex items-center px-4 py-2 bg-slate-lavender text-coconut-white rounded-full text-sm font-semibold">
              <TagIcon className="w-4 h-4 mr-2" />
              {post.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1 
            className="text-4xl lg:text-6xl font-display font-bold text-jungle-green text-center mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {post.title}
          </motion.h1>

          {/* Meta Information */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-6 text-jungle-green/70 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
          </motion.div>

          {/* Social Actions */}
          <motion.div 
            className="flex items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                isLiked ? 'bg-ceylon-red/10 text-ceylon-red' : 'bg-coconut-white text-jungle-green hover:bg-slate-lavender/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isLiked ? (
                <HeartIconSolid className="w-5 h-5" />
              ) : (
                <HeartIcon className="w-5 h-5" />
              )}
              <span className="text-sm font-medium">Like</span>
            </motion.button>

            <motion.button
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-coconut-white text-jungle-green hover:bg-slate-lavender/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShareIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Share</span>
            </motion.button>

            <motion.button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-coconut-white text-jungle-green hover:bg-slate-lavender/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChatBubbleLeftIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Comments ({sampleComments.length})</span>
            </motion.button>
          </motion.div>

        </div>
      </section>

      {/* Featured Image */}
      <motion.section 
        className="mb-16"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="relative rounded-2xl overflow-hidden shadow-premium">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-96 lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/20 via-transparent to-transparent"></div>
          </div>
        </div>
      </motion.section>

      {/* Content */}
      <motion.section 
        className="pb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          
          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="text-xl text-jungle-green/80 leading-relaxed mb-8 p-6 bg-coconut-white rounded-xl border border-slate-lavender/20">
              {post.excerpt}
            </div>

            {/* Rich Article Content */}
            <div className="text-jungle-green/90 leading-relaxed space-y-8">
              
              <motion.p 
                className="text-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Sri Lanka, the pearl of the Indian Ocean, offers travelers an incredible diversity of experiences packed into this island nation. From pristine beaches to misty mountains, ancient temples to modern cities, every corner tells a unique story.
              </motion.p>

              <motion.h2 
                className="text-3xl font-display font-bold text-jungle-green mt-12 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                The Perfect Season for Every Experience
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Understanding Sri Lanka's climate is key to planning the perfect trip. The island experiences two monsoon seasons, creating distinct weather patterns across different regions. The southwest monsoon (May to September) brings rain to the western and southern coasts, while the northeast monsoon (October to January) affects the northern and eastern areas.
              </motion.p>

              {/* Embedded Image */}
              <motion.div 
                className="my-12"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&h=600&fit=crop&q=80"
                  alt="Sri Lankan landscape"
                  className="w-full h-80 object-cover rounded-xl shadow-premium"
                />
                <p className="text-sm text-jungle-green/60 text-center mt-3 italic">
                  The stunning landscapes of Sri Lanka's hill country
                </p>
              </motion.div>

              <motion.blockquote 
                className="border-l-4 border-sunset-gold pl-8 py-6 bg-gradient-to-r from-sunset-gold/5 to-transparent rounded-r-xl my-12"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <p className="text-xl italic text-jungle-green font-medium">
                  "Sri Lanka is not just a destination, it's an experience that touches your soul and leaves you forever changed. Every sunset paints a new masterpiece across the sky."
                </p>
                <footer className="mt-4 text-jungle-green/70">
                  — Marco Polo, Ancient Explorer
                </footer>
              </motion.blockquote>

              <motion.h2 
                className="text-2xl font-display font-bold text-jungle-green mt-12 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Essential Tips for Your Journey
              </motion.h2>

              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <div className="p-6 bg-coconut-white rounded-xl border border-slate-lavender/20 shadow-sm">
                  <h3 className="font-bold text-jungle-green mb-3">Best Time to Visit</h3>
                  <p className="text-sm text-jungle-green/80">December to March offers the most favorable weather conditions across most regions.</p>
                </div>
                <div className="p-6 bg-coconut-white rounded-xl border border-slate-lavender/20 shadow-sm">
                  <h3 className="font-bold text-jungle-green mb-3">Cultural Etiquette</h3>
                  <p className="text-sm text-jungle-green/80">Dress modestly when visiting temples and remove shoes before entering sacred spaces.</p>
                </div>
              </motion.div>

              <motion.ul 
                className="space-y-4 my-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-sunset-gold rounded-full mt-3 flex-shrink-0"></span>
                  <span><strong>Transportation:</strong> Tuk-tuks are perfect for short distances, while trains offer scenic journeys between major cities</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-sunset-gold rounded-full mt-3 flex-shrink-0"></span>
                  <span><strong>Currency:</strong> Sri Lankan Rupee (LKR) - US dollars are widely accepted in tourist areas</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-sunset-gold rounded-full mt-3 flex-shrink-0"></span>
                  <span><strong>Language:</strong> Sinhala and Tamil are official languages, but English is commonly spoken in tourist areas</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-sunset-gold rounded-full mt-3 flex-shrink-0"></span>
                  <span><strong>Safety:</strong> Sri Lanka is generally very safe for tourists, with friendly locals always ready to help</span>
                </li>
              </motion.ul>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                Whether you're seeking adventure in the wild, tranquility on pristine beaches, or cultural immersion in ancient cities, Sri Lanka delivers an unforgettable experience that will leave you planning your return before you've even left.
              </motion.p>

            </div>

          </div>

        </div>
      </motion.section>

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.section 
            className="py-16 bg-coconut-white"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-4xl mx-auto px-6 lg:px-12">
              <motion.h3 
                className="text-2xl font-display font-bold text-jungle-green mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Comments ({sampleComments.length})
              </motion.h3>

              {/* Comment Form */}
              <motion.div 
                className="mb-8 p-6 bg-neutral-sand rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts about this article..."
                  className="w-full p-4 border border-slate-lavender/20 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-slate-lavender/50 focus:border-slate-lavender"
                  rows={4}
                />
                <div className="flex justify-end mt-4">
                  <Button variant="primary" size="sm">
                    Post Comment
                  </Button>
                </div>
              </motion.div>

              {/* Comments List */}
              <div className="space-y-6">
                {sampleComments.map((comment, index) => (
                  <motion.div 
                    key={comment.id}
                    className="flex gap-4 p-6 bg-neutral-sand rounded-xl"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <img 
                      src={comment.avatar}
                      alt={comment.author}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-jungle-green">{comment.author}</h4>
                        <span className="text-sm text-jungle-green/60">{comment.date}</span>
                      </div>
                      <p className="text-jungle-green/80 leading-relaxed">{comment.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Related Articles Section */}
      <motion.section 
        className="py-20 bg-gradient-to-b from-neutral-sand to-coconut-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.h3 
            className="text-3xl font-display font-bold text-jungle-green text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Related Articles
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost, index) => (
              <motion.article
                key={relatedPost.id}
                className="group bg-coconut-white rounded-xl overflow-hidden shadow-lg hover:shadow-premium cursor-pointer transition-all duration-300"
                onClick={() => handleRelatedPostClick(relatedPost)}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <h4 className="text-lg font-bold text-jungle-green mb-3 group-hover:text-slate-lavender transition-colors duration-300">
                    {relatedPost.title}
                  </h4>
                  <p className="text-jungle-green/70 text-sm mb-4">
                    {relatedPost.excerpt}
                  </p>
                  <motion.div
                    className="flex items-center text-slate-lavender font-medium text-sm"
                    whileHover={{ x: 5 }}
                  >
                    <span>Read More</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section 
        className="py-16 bg-coconut-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center p-8 bg-gradient-to-br from-slate-lavender/10 to-sunset-gold/10 rounded-2xl border border-slate-lavender/20">
            <h3 className="text-2xl font-display font-bold text-jungle-green mb-4">
              Ready to Start Your Adventure?
            </h3>
            <p className="text-jungle-green/80 mb-6 max-w-2xl mx-auto">
              Let us help you plan the perfect Sri Lankan getaway with personalized itineraries and expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Plan Your Trip
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate('/contact')}>
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </motion.section>

    </motion.div>
  );
};

export default PostDetails;