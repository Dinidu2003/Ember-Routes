/**
 * Font Loading Optimization
 * Improves font loading performance and prevents FOUT/FOIT
 */

// Preload critical fonts
export const preloadFonts = () => {
  const fonts = [
    {
      family: 'Inter',
      weights: [400, 500, 600, 700],
      display: 'swap'
    },
    {
      family: 'Playfair Display',
      weights: [400, 600, 700],
      display: 'swap'
    }
  ];

  fonts.forEach(font => {
    font.weights.forEach(weight => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.type = 'font/woff2';
      link.crossOrigin = 'anonymous';
      link.href = `https://fonts.gstatic.com/s/${font.family.toLowerCase().replace(' ', '')}/v1/${font.family.toLowerCase()}-${weight}.woff2`;
      document.head.appendChild(link);
    });
  });
};

// Use Font Loading API for better control
export const loadFontsAsync = async () => {
  if (!('fonts' in document)) {
    return; // Fallback for browsers without Font Loading API
  }

  try {
    const fonts = [
      new FontFace('Inter', 'url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2)', {
        weight: '400',
        style: 'normal',
        display: 'swap'
      }),
      new FontFace('Inter', 'url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiA.woff2)', {
        weight: '600',
        style: 'normal',
        display: 'swap'
      }),
      new FontFace('Playfair Display', 'url(https://fonts.gstatic.com/s/playfairdisplay/v30/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDXbtM.woff2)', {
        weight: '400',
        style: 'normal',
        display: 'swap'
      })
    ];

    // Load fonts
    await Promise.all(fonts.map(font => font.load()));
    
    // Add to document
    fonts.forEach(font => {
      document.fonts.add(font);
    });

    // Add loaded class to body
    document.body.classList.add('fonts-loaded');
    
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ Fonts loaded successfully');
    }
  } catch (error) {
    console.error('❌ Font loading failed:', error);
  }
};

// Optimize font display with localStorage caching
export const optimizeFontDisplay = () => {
  // Check if fonts were previously loaded
  const fontsCached = sessionStorage.getItem('fonts-cached');
  
  if (fontsCached) {
    // Fonts are cached, show immediately
    document.body.classList.add('fonts-loaded');
  } else {
    // Load fonts and cache the state
    loadFontsAsync().then(() => {
      sessionStorage.setItem('fonts-cached', 'true');
    });
  }
};

// Add critical font CSS to prevent FOUT
export const addCriticalFontCSS = () => {
  const style = document.createElement('style');
  style.textContent = `
    /* Font display optimization */
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    }
    
    body.fonts-loaded {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    
    .font-display.fonts-loaded {
      font-family: 'Playfair Display', Georgia, serif;
    }
    
    /* Prevent layout shift during font load */
    @font-face {
      font-family: 'Inter';
      font-display: swap;
      src: local('Inter');
    }
    
    @font-face {
      font-family: 'Playfair Display';
      font-display: swap;
      src: local('Playfair Display');
    }
  `;
  document.head.appendChild(style);
};

// Initialize font optimization
export const initFontOptimization = () => {
  // Add critical CSS immediately
  addCriticalFontCSS();
  
  // Optimize font display
  optimizeFontDisplay();
  
  // Preload fonts for next page
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      preloadFonts();
    });
  } else {
    setTimeout(preloadFonts, 1000);
  }
};

export default {
  preloadFonts,
  loadFontsAsync,
  optimizeFontDisplay,
  addCriticalFontCSS,
  initFontOptimization
};
