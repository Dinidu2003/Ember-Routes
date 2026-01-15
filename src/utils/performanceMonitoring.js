/**
 * Performance Monitoring and Web Vitals Tracking
 * Monitors key performance metrics and provides optimization suggestions
 */

// Track Core Web Vitals
export const trackWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

// Log performance metrics to console (dev mode)
export const logPerformanceMetrics = () => {
  if (process.env.NODE_ENV !== 'development') return;

  if ('performance' in window) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    const connectTime = perfData.responseEnd - perfData.requestStart;
    const renderTime = perfData.domComplete - perfData.domLoading;

    console.group('⚡ Performance Metrics');
    console.log('Page Load Time:', `${pageLoadTime}ms`);
    console.log('Connect Time:', `${connectTime}ms`);
    console.log('Render Time:', `${renderTime}ms`);
    
    // Check for performance issues
    if (pageLoadTime > 3000) {
      console.warn('⚠️ Slow page load detected. Consider code splitting and lazy loading.');
    }
    if (renderTime > 1000) {
      console.warn('⚠️ Slow render time. Check for heavy DOM operations.');
    }
    console.groupEnd();
  }
};

// Monitor FPS (Frames Per Second)
export const monitorFPS = (callback) => {
  let lastTime = performance.now();
  let frames = 0;

  const loop = () => {
    const currentTime = performance.now();
    frames++;

    if (currentTime >= lastTime + 1000) {
      const fps = Math.round((frames * 1000) / (currentTime - lastTime));
      callback(fps);
      
      if (fps < 30 && process.env.NODE_ENV === 'development') {
        console.warn(`⚠️ Low FPS detected: ${fps}. Consider reducing animations.`);
      }
      
      frames = 0;
      lastTime = currentTime;
    }

    requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
};

// Detect slow network
export const detectSlowNetwork = () => {
  if ('connection' in navigator) {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g';
  }
  return false;
};

// Memory usage monitoring
export const checkMemoryUsage = () => {
  if ('memory' in performance) {
    const memory = performance.memory;
    const usedMemoryMB = (memory.usedJSHeapSize / 1048576).toFixed(2);
    const totalMemoryMB = (memory.jsHeapSizeLimit / 1048576).toFixed(2);
    const percentage = ((memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100).toFixed(1);

    if (process.env.NODE_ENV === 'development') {
      console.log(`💾 Memory: ${usedMemoryMB}MB / ${totalMemoryMB}MB (${percentage}%)`);
    }

    if (percentage > 90) {
      console.warn('⚠️ High memory usage detected. Consider cleaning up unused objects.');
    }

    return {
      used: usedMemoryMB,
      total: totalMemoryMB,
      percentage: parseFloat(percentage)
    };
  }
  return null;
};

// Image loading performance tracker
export const trackImageLoading = () => {
  const images = document.querySelectorAll('img');
  let loaded = 0;
  let total = images.length;

  images.forEach(img => {
    if (img.complete) {
      loaded++;
    } else {
      img.addEventListener('load', () => {
        loaded++;
        if (loaded === total && process.env.NODE_ENV === 'development') {
          console.log('✅ All images loaded');
        }
      });
    }
  });

  return { loaded, total };
};

// Resource timing analysis
export const analyzeResourceTiming = () => {
  if (!performance.getEntriesByType) return;

  const resources = performance.getEntriesByType('resource');
  const analysis = {
    images: [],
    scripts: [],
    stylesheets: [],
    fonts: [],
    total: resources.length
  };

  resources.forEach(resource => {
    const type = resource.initiatorType;
    const duration = Math.round(resource.duration);
    const size = resource.transferSize || 0;

    const item = {
      name: resource.name.split('/').pop(),
      duration,
      size: `${(size / 1024).toFixed(2)}KB`
    };

    if (type === 'img') analysis.images.push(item);
    else if (type === 'script') analysis.scripts.push(item);
    else if (type === 'css') analysis.stylesheets.push(item);
    else if (type === 'font') analysis.fonts.push(item);
  });

  return analysis;
};

// Suggest optimizations based on metrics
export const getOptimizationSuggestions = () => {
  const suggestions = [];
  
  // Check if service worker is registered
  if (!('serviceWorker' in navigator)) {
    suggestions.push('Consider implementing a service worker for offline support and caching.');
  }

  // Check connection quality
  if (detectSlowNetwork()) {
    suggestions.push('Slow network detected. Reduce image quality and defer non-critical resources.');
  }

  // Check memory usage
  const memory = checkMemoryUsage();
  if (memory && memory.percentage > 80) {
    suggestions.push('High memory usage. Review component unmounting and event listener cleanup.');
  }

  // Check for render-blocking resources
  const resources = performance.getEntriesByType('resource');
  const renderBlockingCSS = resources.filter(r => r.initiatorType === 'css' && r.renderBlockingStatus === 'blocking');
  if (renderBlockingCSS.length > 0) {
    suggestions.push(`${renderBlockingCSS.length} render-blocking CSS file(s) detected. Consider critical CSS inlining.`);
  }

  return suggestions;
};

// Initialize performance monitoring
export const initPerformanceMonitoring = () => {
  if (process.env.NODE_ENV !== 'development') return;

  // Log initial metrics after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      logPerformanceMetrics();
      
      const suggestions = getOptimizationSuggestions();
      if (suggestions.length > 0) {
        console.group('💡 Optimization Suggestions');
        suggestions.forEach(s => console.log(`• ${s}`));
        console.groupEnd();
      }
    }, 2000);
  });

  // Monitor FPS
  monitorFPS((fps) => {
    if (fps < 30) {
      console.warn(`⚠️ Low FPS: ${fps}`);
    }
  });
};

export default {
  trackWebVitals,
  logPerformanceMetrics,
  monitorFPS,
  detectSlowNetwork,
  checkMemoryUsage,
  trackImageLoading,
  analyzeResourceTiming,
  getOptimizationSuggestions,
  initPerformanceMonitoring
};
