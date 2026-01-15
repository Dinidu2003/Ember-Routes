import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

// Enhanced Smooth Scrolling with Premium Features
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  
  useEffect(() => {
    // Initialize Lenis with optimized settings for performance
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
      normalizeWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = lenis;

    // Expose lenis instance globally for other components
    window.lenis = lenis;

    // Enhanced RAF with performance optimization
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Add optimized hardware acceleration styles
    const addHardwareAcceleration = () => {
      if (document.head.querySelector('#smooth-scroll-styles')) return;
      
      const style = document.createElement('style');
      style.id = 'smooth-scroll-styles';
      style.textContent = `
        body, html {
          overflow-x: hidden;
        }
        
        .scroll-smooth {
          will-change: auto;
          transform: translate3d(0, 0, 0);
        }
        
        /* Optimize footer and sections */
        .modern-footer,
        section {
          contain: layout style;
        }
        
        /* Reduce GPU load for particles */
        .footer-particles {
          contain: strict;
          will-change: auto;
        }
        
        /* Optimize images */
        img {
          content-visibility: auto;
        }
      `;
      document.head.appendChild(style);
    };
    
    addHardwareAcceleration();

    // Enhanced scroll animations with intersection observer
    const setupScrollAnimations = () => {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      }, observerOptions);

      // Observe all animatable elements
      const animateElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .slide-in');
      animateElements.forEach(el => observer.observe(el));

      return observer;
    };

    const observer = setupScrollAnimations();

    // Custom scroll-to utility with enhanced easing
    window.smoothScrollTo = (target, offset = 80, duration = 1.2) => {
      const element = typeof target === 'string' ? document.querySelector(target) : target;
      if (!element) return;

      const targetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
      
      lenis.scrollTo(targetPosition, {
        duration: duration,
        easing: (t) => 1 - Math.pow(1 - t, 3), // easeOutCubic
        onComplete: () => {
          // Add subtle glow effect to target
          element.style.transition = 'box-shadow 0.6s ease';
          element.style.boxShadow = '0 0 20px rgba(82, 183, 136, 0.3)';
          setTimeout(() => {
            element.style.boxShadow = 'none';
          }, 1000);
        }
      });
    };

    // Enhanced keyboard navigation
    const handleKeyNavigation = (e) => {
      const scrollAmount = window.innerHeight * 0.8;
      
      switch (e.key) {
        case 'ArrowDown':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            lenis.scrollTo(window.scrollY + scrollAmount, { duration: 0.8 });
          }
          break;
        case 'ArrowUp':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            lenis.scrollTo(window.scrollY - scrollAmount, { duration: 0.8 });
          }
          break;
        case 'Home':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            lenis.scrollTo(0, { duration: 1.2 });
          }
          break;
        case 'End':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            lenis.scrollTo(document.documentElement.scrollHeight, { duration: 1.2 });
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyNavigation);

    // Optimized parallax effect with throttling
    const setupParallax = () => {
      const parallaxElements = document.querySelectorAll('.parallax-bg, .parallax-slow, .parallax-fast');
      if (parallaxElements.length === 0) return;
      
      let ticking = false;
      
      lenis.on('scroll', ({ scroll }) => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            parallaxElements.forEach((element) => {
              if (!element.getBoundingClientRect) return;
              
              const rect = element.getBoundingClientRect();
              const speed = element.classList.contains('parallax-fast') ? 0.5 : 
                            element.classList.contains('parallax-slow') ? 0.2 : 0.3;
              
              if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
                const yPos = -(scroll * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
              }
            });
            ticking = false;
          });
          ticking = true;
        }
      });
    };

    setupParallax();

    // Cleanup function
    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      observer?.disconnect();
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyNavigation);
      delete window.smoothScrollTo;
      delete window.lenis;
      
      const style = document.head.querySelector('#smooth-scroll-styles');
      if (style) style.remove();
    };
  }, []);

  return children;
}

// Utility function for external use
export const scrollToElement = (target, offset = 80) => {
  if (window.smoothScrollTo) {
    window.smoothScrollTo(target, offset);
  } else {
    // Fallback for when Lenis is not loaded
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
};