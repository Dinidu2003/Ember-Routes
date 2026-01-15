import { useEffect, useRef, useCallback, useState } from 'react';
import { rafThrottle, throttle } from '../utils/performanceOptimization';

/**
 * Custom hook for optimized scroll handling with throttling
 */
export const useOptimizedScroll = (callback, delay = 100) => {
  const callbackRef = useRef(callback);
  
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const handleScroll = rafThrottle(() => {
      callbackRef.current();
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [delay]);
};

/**
 * Custom hook for optimized resize handling
 */
export const useOptimizedResize = (callback, delay = 250) => {
  const callbackRef = useRef(callback);
  
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const handleResize = throttle(() => {
      callbackRef.current();
    }, delay);

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [delay]);
};

/**
 * Custom hook for detecting if element is in viewport (optimized)
 */
export const useInViewport = (ref, options = {}) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options.threshold, options.rootMargin]);

  return isIntersecting;
};

/**
 * Custom hook for prefetching data on hover
 */
export const usePrefetch = (url) => {
  const [isPrefetched, setIsPrefetched] = useState(false);

  const prefetch = useCallback(() => {
    if (!isPrefetched && url) {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = url;
      document.head.appendChild(link);
      setIsPrefetched(true);
    }
  }, [url, isPrefetched]);

  return prefetch;
};

export default {
  useOptimizedScroll,
  useOptimizedResize,
  useInViewport,
  usePrefetch,
};
