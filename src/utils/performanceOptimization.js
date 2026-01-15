// Performance Optimization Utilities

/**
 * Debounce function to limit function execution rate
 */
export const debounce = (func, wait = 100) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function to limit function execution frequency
 */
export const throttle = (func, limit = 100) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Request Animation Frame throttle for scroll events
 */
export const rafThrottle = (callback) => {
  let rafId = null;
  return function(...args) {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      callback.apply(this, args);
      rafId = null;
    });
  };
};

/**
 * Lazy load images when they enter viewport
 */
export const lazyLoadImages = () => {
  const images = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });

    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for browsers without IntersectionObserver
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
};

/**
 * Optimize animations based on device capabilities
 */
export const getOptimizedAnimationSettings = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLowEndDevice = navigator.hardwareConcurrency <= 4 || 
                          navigator.deviceMemory <= 4;
  
  return {
    duration: prefersReducedMotion ? 0.01 : (isLowEndDevice ? 0.3 : 0.5),
    particles: prefersReducedMotion ? 0 : (isLowEndDevice ? 2 : 3),
    blur: isLowEndDevice ? 5 : 20,
    enableParallax: !prefersReducedMotion && !isLowEndDevice,
  };
};

/**
 * Preload critical images
 */
export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

/**
 * Apply CSS containment for better rendering performance
 */
export const applyCSSContainment = () => {
  const style = document.createElement('style');
  style.textContent = `
    /* Apply CSS containment for better performance */
    .card-premium,
    .footer-section,
    .destination-card,
    .package-card {
      contain: layout style paint;
    }
    
    .modern-footer {
      contain: layout style;
    }
    
    /* Force GPU acceleration for animated elements */
    [class*="animate-"],
    .particle,
    .social-link,
    .btn-magnetic {
      transform: translateZ(0);
      will-change: auto;
    }
  `;
  document.head.appendChild(style);
};

/**
 * Clean up unused animations
 */
export const cleanupAnimations = () => {
  // Remove will-change after animations complete
  document.querySelectorAll('[style*="will-change"]').forEach(el => {
    setTimeout(() => {
      el.style.willChange = 'auto';
    }, 1000);
  });
};

/**
 * Monitor and log performance metrics
 */
export const logPerformanceMetrics = () => {
  if ('performance' in window) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    const connectTime = perfData.responseEnd - perfData.requestStart;
    const renderTime = perfData.domComplete - perfData.domLoading;
    
    console.log('Performance Metrics:', {
      pageLoadTime: `${pageLoadTime}ms`,
      connectTime: `${connectTime}ms`,
      renderTime: `${renderTime}ms`
    });
  }
};

/**
 * Optimize scroll event listeners
 */
export const optimizeScrollListeners = () => {
  let ticking = false;
  
  return (callback) => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        callback();
        ticking = false;
      });
      ticking = true;
    }
  };
};

export default {
  debounce,
  throttle,
  rafThrottle,
  lazyLoadImages,
  getOptimizedAnimationSettings,
  preloadImage,
  applyCSSContainment,
  cleanupAnimations,
  logPerformanceMetrics,
  optimizeScrollListeners
};
