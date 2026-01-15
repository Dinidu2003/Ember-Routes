import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

// Components - Critical imports
import BlogHero from '../components/Blog/Hero';
import { GridSkeleton } from '../components/ui/Skeleton';

// Lazy load heavy components
const BlogPosts = lazy(() => import('../components/Blog/BlogPosts'));
const PostDetails = lazy(() => import('../components/Blog/PostDetails'));
const Footer = lazy(() => import('../components/Footer/Footer'));
const BackToTop = lazy(() => import('../components/ui/BackToTop'));

const BlogPage = () => {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const post = location.state?.post;

  // Newsletter subscription state
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  // Instant scroll to top when navigating between pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Newsletter subscription handler
  const handleSubscription = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Newsletter subscription successful!', email);
      setSubmitStatus('success');
      setEmail(''); // Clear email input
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Page transition variants - Optimized for performance
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  // Handle back navigation with smooth transition
  const handleBackToBlog = () => {
    navigate('/blog', { replace: true });
  };

  // If we have a slug, show individual post with enhanced animations
  if (slug) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="post-details"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
        <Helmet>
          <title>{post ? `${post.title} | Ember Routes Blog` : 'Blog Post | Ember Routes'}</title>
          <meta name="description" content={post ? post.excerpt : "Read our latest travel stories and tips about Sri Lanka."} />
          <meta name="keywords" content={post ? `${post.category}, Sri Lanka travel, ${post.title}, Ceylon tourism, travel guide, ${post.author}` : "Sri Lanka travel blog, travel stories, Ceylon tourism"} />
          
          {/* Open Graph Tags */}
          <meta property="og:title" content={post ? `${post.title} | Ember Routes` : 'Blog Post | Ember Routes'} />
          <meta property="og:description" content={post ? post.excerpt : "Read our latest travel stories and tips about Sri Lanka."} />
          <meta property="og:image" content={post ? post.image : '/og-default-blog.jpg'} />
          <meta property="og:image:alt" content={post ? `${post.title} - Travel guide image` : 'Ember Routes Blog'} />
          <meta property="og:url" content={`https://emberroutes.com/blog/${slug}`} />
          <meta property="og:type" content="article" />
          <meta property="og:site_name" content="Ember Routes" />
          
          {/* Twitter Card Tags */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={post ? post.title : 'Blog Post | Ember Routes'} />
          <meta name="twitter:description" content={post ? post.excerpt : "Read our latest travel stories and tips about Sri Lanka."} />
          <meta name="twitter:image" content={post ? post.image : '/og-default-blog.jpg'} />
          
          {/* Article specific tags */}
          {post && (
            <>
              <meta property="article:published_time" content={post.date} />
              <meta property="article:author" content={post.author} />
              <meta property="article:section" content={post.category} />
              <meta property="article:tag" content="Sri Lanka" />
              <meta property="article:tag" content="Travel" />
              <meta property="article:tag" content={post.category} />
            </>
          )}
          
          <link rel="canonical" href={`https://emberroutes.com/blog/${slug}`} />
          
          {/* JSON-LD Structured Data */}
          {post && (
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                "headline": post.title,
                "description": post.excerpt,
                "image": post.image,
                "author": {
                  "@type": "Person",
                  "name": post.author
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Ember Routes",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://emberroutes.com/logo.png"
                  }
                },
                "datePublished": post.date,
                "dateModified": post.date,
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://emberroutes.com/blog/${slug}`
                }
              })}
            </script>
          )}
        </Helmet>          <div className="min-h-screen bg-neutral-sand">
            {/* Skip to content link for accessibility */}
            <a 
              href="#main-content" 
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-slate-lavender text-coconut-white px-4 py-2 rounded-lg z-50 focus:ring-4 focus:ring-slate-lavender/40 focus:ring-offset-2"
            >
              Skip to main content
            </a>

            {/* Post Details with smooth reveal */}
            <Suspense fallback={<GridSkeleton count={3} />}>
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                <PostDetails 
                  post={post} 
                  onBack={handleBackToBlog}
                />
              </motion.div>
            </Suspense>

            {/* Animated Footer */}
            <Suspense fallback={null}>
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <Footer />
              </motion.div>
            </Suspense>
          </div>
          <Suspense fallback={null}>
            <BackToTop />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    );
  }

  // Default blog page with all posts - Enhanced with smooth section animations
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="blog-main"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Helmet>
          <title>Travel Blog | Ember Routes - Sri Lankan Adventures & Travel Tips</title>
          <meta name="description" content="Discover travel tips, destination guides, and inspiring stories about Sri Lanka. Your ultimate resource for planning the perfect Sri Lankan adventure with expert insights." />
          <meta name="keywords" content="Sri Lanka travel blog, travel tips, destination guides, Sri Lanka adventures, travel stories, Ceylon tourism, travel advice, vacation planning, cultural experiences" />
          
          {/* Open Graph Tags */}
          <meta property="og:title" content="Travel Blog | Ember Routes - Sri Lankan Adventures" />
          <meta property="og:description" content="Discover travel tips, destination guides, and inspiring stories about Sri Lanka." />
          <meta property="og:image" content="https://emberroutes.com/og-blog-hero.jpg" />
          <meta property="og:image:alt" content="Sri Lanka travel blog - Beautiful landscapes and travel destinations" />
          <meta property="og:url" content="https://emberroutes.com/blog" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Ember Routes" />
          
          {/* Twitter Card Tags */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Travel Blog | Ember Routes - Sri Lankan Adventures" />
          <meta name="twitter:description" content="Discover travel tips, destination guides, and inspiring stories about Sri Lanka." />
          <meta name="twitter:image" content="https://emberroutes.com/og-blog-hero.jpg" />
          
          <link rel="canonical" href="https://emberroutes.com/blog" />
          
          {/* JSON-LD Structured Data */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Blog",
              "name": "Ember Routes Travel Blog",
              "description": "Discover travel tips, destination guides, and inspiring stories about Sri Lanka",
              "url": "https://emberroutes.com/blog",
              "publisher": {
                "@type": "Organization",
                "name": "Ember Routes",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://emberroutes.com/logo.png"
                }
              },
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://emberroutes.com/blog"
              }
            })}
          </script>
        </Helmet>
        
        <div className="min-h-screen bg-neutral-sand overflow-hidden">
          
          {/* Skip to content link for accessibility */}
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-slate-lavender text-coconut-white px-4 py-2 rounded-lg z-50 focus:ring-4 focus:ring-slate-lavender/40 focus:ring-offset-2"
          >
            Skip to main content
          </a>

          {/* Hero Section with parallax effect */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
          >
            <BlogHero />
          </motion.div>

          {/* Blog Posts Section with scroll-triggered animation */}
          <Suspense fallback={<GridSkeleton count={6} />}>
            <motion.div
              id="main-content"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <BlogPosts />
            </motion.div>
          </Suspense>

          {/* Footer with scroll-triggered animation */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
      <Footer />
      <BackToTop />
    </motion.div>        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BlogPage;