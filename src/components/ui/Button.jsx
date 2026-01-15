import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  disabled = false,
  type = 'button',
  magnetic = true,
  glow = true,
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Base styles with premium animations
  const baseStyles = "font-semibold rounded-full relative overflow-hidden transform-gpu transition-all duration-300 focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center justify-center gap-2 will-change-transform";
  
  // Size variants
  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };
  
  // Enhanced color variants with magnetic and glow effects
  const variantStyles = {
    primary: `bg-slate-lavender text-coconut-white hover:bg-emerald-green hover:shadow-lg focus:ring-slate-lavender/40 focus:ring-offset-2 ${glow ? 'shadow-glow-green hover:shadow-neon-green' : 'shadow-lg hover:shadow-xl'}`,
    secondary: `bg-gradient-to-r from-crimson-red to-deep-red text-coconut-white hover:from-deep-red hover:to-crimson-red focus:ring-crimson-red/40 focus:ring-offset-2 ${glow ? 'shadow-glow-red hover:shadow-neon-red' : 'shadow-lg hover:shadow-xl'}`,
    accent: `bg-gradient-to-r from-emerald-green to-forest-green text-coconut-white hover:from-forest-green hover:to-emerald-green focus:ring-emerald-green/40 focus:ring-offset-2 ${glow ? 'shadow-glow-emerald' : 'shadow-lg hover:shadow-xl'}`,
    outline: `border-2 border-dark-forest text-dark-forest hover:bg-dark-forest hover:text-white focus:ring-dark-forest/40 focus:ring-offset-2 backdrop-blur-sm bg-white/80`,
    ghost: `text-forest-green hover:bg-forest-green/10 focus:ring-forest-green/30 focus:ring-offset-2 backdrop-blur-sm`,
    white: `bg-white/90 backdrop-blur-md text-dark-forest hover:bg-white focus:ring-forest-green/40 focus:ring-offset-2 shadow-glass border border-white/20`,
    dark: `bg-gradient-to-r from-dark-forest to-charcoal text-coconut-white hover:from-charcoal hover:to-dark-forest focus:ring-dark-forest/40 focus:ring-offset-2 ${glow ? 'shadow-dark-glow' : 'shadow-lg hover:shadow-xl'}`
  };

  const buttonClasses = `
    ${baseStyles} 
    ${sizeStyles[size]} 
    ${variantStyles[variant]}
    ${magnetic ? 'btn-magnetic' : ''}
    ${className}
  `.trim();

  const magneticVariants = {
    initial: { 
      scale: 1, 
      rotateX: 0,
      y: 0,
      transition: { duration: 0.2 }
    },
    hover: { 
      scale: disabled ? 1 : 1.05,
      rotateX: magnetic && !disabled ? 15 : 0,
      y: magnetic && !disabled ? -2 : 0,
      transition: { 
        duration: 0.3,
        ease: "easeOut"
      }
    },
    tap: { 
      scale: disabled ? 1 : 0.98,
      rotateX: 0,
      y: 0,
      transition: { duration: 0.1 }
    }
  };

  return (
    <motion.button
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      type={type}
      variants={magneticVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
      {...props}
    >
      {/* Shimmer effect */}
      {!disabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{
            transform: 'translateX(-100%) rotate(45deg)',
            transformOrigin: 'center'
          }}
          animate={isHovered ? {
            transform: 'translateX(100%) rotate(45deg)'
          } : {}}
          transition={{ 
            duration: 0.6,
            ease: "easeInOut"
          }}
        />
      )}

      {/* Glow effect */}
      {glow && !disabled && (
        <motion.div
          className="absolute inset-0 rounded-full opacity-0"
          style={{
            background: variant === 'primary' ? 
              'radial-gradient(circle, rgba(220, 38, 38, 0.3), transparent)' :
              variant === 'secondary' ? 
              'radial-gradient(circle, rgba(45, 106, 79, 0.3), transparent)' :
              'radial-gradient(circle, rgba(82, 183, 136, 0.3), transparent)',
            filter: 'blur(8px)',
            scale: '1.2'
          }}
          animate={isHovered ? { opacity: 0.8 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

export default Button;