import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Animated counter hook
  const useCounter = (end, duration = 2000, startCounting = false) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (!startCounting) return;
      
      let startTime;
      let animationFrame;
      
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));
        
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };
      
      animationFrame = requestAnimationFrame(animate);
      
      return () => {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }
      };
    }, [end, duration, startCounting]);
    
    return count;
  };

  // Individual counters for each stat
  const tourCount = useCounter(50, 2500, isInView);
  const clientCount = useCounter(150, 2500, isInView);
  const happyCount = useCounter(150, 2500, isInView);
  const yearCount = useCounter(2, 2500, isInView);
  
  const stats = [
    {
      number: 50,
      suffix: "+",
      title: "Total Tours",
      description: "Expertly crafted travel packages",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      number: 150,
      suffix: "+",
      title: "Total Clients",
      description: "Travelers from around the world",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    },
    {
      number: 150,
      suffix: "+",
      title: "Happy Travelers",
      description: "Satisfied customers worldwide",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      number: 2,
      suffix: "+",
      title: "Years in Business",
      description: "Growing travel expertise",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ];

  const statsCounts = [tourCount, clientCount, happyCount, yearCount];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-coconut-white to-neutral-sand relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-sunset-gold to-ceylon-red rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
          className="absolute bottom-1/4 right-10 w-48 h-48 bg-gradient-to-r from-ceylon-red to-deep-coral-red rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-jungle-green mb-4">
            Our 
            <span className="bg-gradient-to-r from-sunset-gold via-ceylon-red to-deep-coral-red bg-clip-text text-transparent ml-3">
              Achievements
            </span>
          </h2>
          <p className="text-xl text-slate-lavender max-w-2xl mx-auto">
            Numbers that reflect our commitment to excellence and customer satisfaction
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => {
            const count = statsCounts[index];
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
              >
                <div className="bg-coconut-white rounded-2xl p-8 text-center shadow-lg hover:shadow-brand-glow transition-all duration-300 hover:-translate-y-2 border border-neutral-sand/50">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-r from-sunset-gold/10 to-ceylon-red/10 rounded-xl flex items-center justify-center text-slate-lavender mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>

                  {/* Number */}
                  <div className="mb-4">
                    <span className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sunset-gold via-ceylon-red to-deep-coral-red bg-clip-text text-transparent">
                      {count}
                    </span>
                    <span className="text-4xl sm:text-5xl font-bold text-ceylon-red">
                      {stat.suffix}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-jungle-green mb-2">
                    {stat.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-lavender text-sm leading-relaxed">
                    {stat.description}
                  </p>

                  {/* Decorative Element */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-sunset-gold to-ceylon-red rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-slate-lavender max-w-3xl mx-auto leading-relaxed">
            Join our growing community of satisfied travelers discovering the magic of Sri Lanka. 
            Your next adventure awaits!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;