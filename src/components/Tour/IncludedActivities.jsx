// Included Activities Component - Display what's included in the tour
import React from 'react';
import { motion } from 'framer-motion';

const IncludedActivities = ({ 
  includedItems = [], 
  title = "What's Included",
  subtitle = "Everything you need for an amazing experience",
  showIcons = true,
  layout = "grid", // "grid", "list"
  className = ""
}) => {
  // Default included activities if none provided
  const defaultIncluded = [
    {
      category: "Accommodation",
      items: [
        "Luxury/heritage hotels with breakfast",
        "Air-conditioned rooms with modern amenities",
        "Welcome drinks and traditional sweets",
        "Daily housekeeping and room service"
      ],
      icon: "🏨",
      color: "from-sunset-gold to-slate-lavender"
    },
    {
      category: "Transportation", 
      items: [
        "Private air-conditioned vehicle with driver",
        "Airport pickup and drop-off transfers",
        "All fuel costs and driver expenses",
        "Highway tolls and parking fees"
      ],
      icon: "🚗",
      color: "from-jungle-green to-slate-lavender"
    },
    {
      category: "Meals & Dining",
      items: [
        "Daily breakfast at hotels",
        "Welcome and farewell dinners",
        "Traditional Sri Lankan lunch experiences", 
        "Tea/coffee during temple visits"
      ],
      icon: "🍽️",
      color: "from-ceylon-red to-sunset-gold"
    },
    {
      category: "Activities & Experiences",
      items: [
        "Professional English-speaking guide",
        "All entrance fees to monuments and sites",
        "Cultural dance show tickets",
        "Village tour and cooking class"
      ],
      icon: "🎭",
      color: "from-slate-lavender to-jungle-green"
    },
    {
      category: "Services & Support",
      items: [
        "24/7 customer support hotline",
        "Government taxes and service charges",
        "Travel insurance consultation",
        "Photography assistance at key locations"
      ],
      icon: "🛎️",
      color: "from-sunset-gold to-ceylon-red"
    },
    {
      category: "Special Inclusions",
      items: [
        "Traditional Sri Lankan welcome ceremony",
        "Complimentary spa session (1 hour)",
        "Local SIM card with data package",
        "Souvenir gift pack"
      ],
      icon: "🎁",
      color: "from-jungle-green to-sunset-gold"
    }
  ];

  const includedData = includedItems.length > 0 ? includedItems : defaultIncluded;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const categoryVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -20
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-coconut-white to-neutral-sand relative overflow-hidden ${className}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-80 h-80 bg-sunset-gold/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 left-20 w-64 h-64 bg-jungle-green/30 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-slate-lavender/20 rounded-full blur-xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.span
            className="inline-block px-6 py-3 bg-gradient-to-r from-green-500/20 to-sunset-gold/20 backdrop-blur-sm rounded-full text-jungle-green font-semibold text-sm mb-6 border border-green-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ✅ All Inclusive Experience
          </motion.span>

          <motion.h2 
            className="text-4xl lg:text-6xl font-display font-bold text-jungle-green mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {title}
          </motion.h2>

          <motion.p 
            className="text-lg lg:text-xl text-slate-lavender max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Included Categories Grid */}
        <motion.div
          className={`grid grid-cols-1 ${layout === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-1 lg:grid-cols-2'} gap-8 lg:gap-10`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {includedData.map((category, index) => (
            <motion.div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-neutral-sand/30"
              variants={categoryVariants}
              whileHover="hover"
            >
              {/* Category Header */}
              <div className={`p-6 lg:p-8 bg-gradient-to-r ${category.color} text-white relative overflow-hidden`}>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-2">
                    {showIcons && (
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                        {category.icon}
                      </div>
                    )}
                    <h3 className="text-xl lg:text-2xl font-display font-bold">
                      {category.category}
                    </h3>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
              </div>

              {/* Items List */}
              <div className="p-6 lg:p-8">
                <motion.ul 
                  className="space-y-4"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {category.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      className="flex items-start gap-3 text-slate-lavender leading-relaxed group-hover:text-jungle-green transition-colors duration-300"
                      variants={itemVariants}
                      custom={itemIndex}
                    >
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium text-sm lg:text-base">{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Hover Glow Effect */}
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-green-500/5 via-transparent to-sunset-gold/5" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          className="mt-16 lg:mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-neutral-sand/50">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-jungle-green">
                {includedData.reduce((total, cat) => total + cat.items.length, 0)}+
              </div>
              <div className="text-sm text-slate-lavender font-medium">Inclusions</div>
            </div>
            <div className="w-px h-8 bg-neutral-sand"></div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-jungle-green">
                {includedData.length}
              </div>
              <div className="text-sm text-slate-lavender font-medium">Categories</div>
            </div>
            <div className="w-px h-8 bg-neutral-sand"></div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-green-500">100%</div>
              <div className="text-sm text-slate-lavender font-medium">Hassle-Free</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IncludedActivities;