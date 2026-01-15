/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Updated Ember Routes Brand Colors - Dark Green & Red Theme
        // Primary Colors
        'dark-forest': '#1B4332',     // Main dark green
        'forest-green': '#2D6A4F',    // Medium green
        'emerald-green': '#52B788',   // Bright green accent
        
        // Red Colors
        'crimson-red': '#DC2626',     // Main red
        'deep-red': '#991B1B',        // Dark red
        'coral-red': '#EF4444',       // Bright red accent
        
        // Supporting Colors
        'coconut-white': '#FFFFFF',
        'light-gray': '#F8FAFC',
        'medium-gray': '#64748B',
        'dark-gray': '#1E293B',
        'charcoal': '#0F172A',
        
        // Legacy color mappings for compatibility
        'slate-lavender': '#2D6A4F',  // Maps to forest-green
        'sunset-gold': '#52B788',     // Maps to emerald-green
        'ceylon-red': '#DC2626',      // Maps to crimson-red
        'deep-coral-red': '#991B1B',  // Maps to deep-red
        'neutral-sand': '#F8FAFC',    // Maps to light-gray
        'jungle-green': '#1B4332',    // Maps to dark-forest
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-up': 'fadeUp 0.8s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'text-glow': 'textGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-left': 'slideLeft 0.6s ease-out',
        'slide-right': 'slideRight 0.6s ease-out',
        'zoom-in': 'zoomIn 0.5s ease-out',
        'rotate-slow': 'rotateSlow 10s linear infinite',
        'wave': 'wave 3s ease-in-out infinite',
        'magnetic': 'magnetic 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(82, 183, 136, 0.4)',
            transform: 'scale(1)',
          },
          '50%': {
            boxShadow: '0 0 40px rgba(82, 183, 136, 0.8)',
            transform: 'scale(1.05)',
          },
        },
        textGlow: {
          '0%, 100%': {
            textShadow: '0 0 5px rgba(82, 183, 136, 0.5), 0 0 10px rgba(82, 183, 136, 0.3)',
          },
          '50%': {
            textShadow: '0 0 10px rgba(82, 183, 136, 0.8), 0 0 20px rgba(82, 183, 136, 0.6)',
          },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(5deg)' },
          '75%': { transform: 'rotate(-5deg)' },
        },
        magnetic: {
          '0%': { transform: 'translateY(0) rotateX(0)' },
          '100%': { transform: 'translateY(-2px) rotateX(15deg)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '40px',
        '3xl': '64px',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(45, 106, 79, 0.4)',
        'glow-emerald': '0 0 20px rgba(82, 183, 136, 0.3)',
        'glow-red': '0 0 20px rgba(220, 38, 38, 0.4)',
        'glow-crimson': '0 0 25px rgba(153, 27, 27, 0.5)',
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'brand-glow': '0 10px 40px rgba(27, 67, 50, 0.3)',
        'dark-glow': '0 8px 32px rgba(15, 23, 42, 0.4)',
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'medium': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'strong': '0 15px 50px rgba(0, 0, 0, 0.15)',
        'inner-glow': 'inset 0 1px 3px rgba(82, 183, 136, 0.2)',
        'float': '0 10px 25px rgba(0, 0, 0, 0.1), 0 20px 48px rgba(0, 0, 0, 0.1)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
        'neon-green': '0 0 30px rgba(82, 183, 136, 0.6), 0 0 60px rgba(82, 183, 136, 0.4)',
        'neon-red': '0 0 30px rgba(220, 38, 38, 0.6), 0 0 60px rgba(220, 38, 38, 0.4)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-in': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'bounce-out': 'cubic-bezier(0.36, 0, 0.66, -0.56)',
        'elastic': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [],
}