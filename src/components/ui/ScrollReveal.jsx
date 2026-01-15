import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const ScrollReveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.6,
  distance = 30,
  cascade = false,
  className = '',
  once = true,
  ...props 
}) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once, 
    margin: "-100px",
    amount: 0.3
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && (!hasAnimated || !once)) {
      controls.start("visible");
      setHasAnimated(true);
    } else if (!isInView && !once) {
      controls.start("hidden");
    }
  }, [controls, isInView, hasAnimated, once]);

  const getDirectionValues = () => {
    switch (direction) {
      case 'up':
        return { x: 0, y: distance };
      case 'down':
        return { x: 0, y: -distance };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'scale':
        return { x: 0, y: 0, scale: 0.8 };
      default:
        return { x: 0, y: distance };
    }
  };

  const directionValues = getDirectionValues();

  const variants = {
    hidden: {
      opacity: 0,
      ...directionValues,
      transition: {
        duration: duration * 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
        when: "beforeChildren",
        staggerChildren: cascade ? 0.1 : 0
      }
    }
  };

  const childVariants = cascade ? {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  } : {};

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
      {...props}
    >
      {cascade ? (
        React.Children.map(children, (child, index) => (
          <motion.div key={index} variants={childVariants}>
            {child}
          </motion.div>
        ))
      ) : (
        children
      )}
    </motion.div>
  );
};

export default ScrollReveal;