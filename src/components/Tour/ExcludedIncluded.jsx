// Excluded Activities Component - Display what's not included in the tour
import React from 'react';
import { motion } from 'framer-motion';

const ExcludedIncluded = ({ 
  excludedItems = [], 
  title = "What's Not Included",
  subtitle = "Additional costs you should plan for",
  showEstimates = true,
  layout = "list", // "grid", "list"
  className = ""
}) => {
  // Default excluded activities if none provided
  const defaultExcluded = [
    {
      category: "Travel & Documentation",
      items: [
        { name: "International flights to/from Sri Lanka", estimate: "$800 - $1,500", required: true },
        { name: "Sri Lankan visa fees", estimate: "$35 - $50", required: true },
        { name: "Travel insurance", estimate: "$50 - $150", required: true },
        { name: "Passport renewal (if needed)", estimate: "$110 - $150", required: false }
      ],
      icon: "✈️",
      color: "from-red-500 to-orange-500"
    },
    {
      category: "Personal Expenses",
      items: [
        { name: "Personal shopping and souvenirs", estimate: "$100 - $500", required: false },
        { name: "Tips for guides and drivers", estimate: "$10 - $20/day", required: false },
        { name: "Laundry services", estimate: "$5 - $15/item", required: false },
        { name: "Telephone calls and internet", estimate: "$20 - $50", required: false }
      ],
      icon: "🛍️",
      color: "from-orange-500 to-yellow-500"
    },
    {
      category: "Food & Beverages",
      items: [
        { name: "Alcoholic beverages", estimate: "$5 - $15/drink", required: false },
        { name: "Meals not mentioned in itinerary", estimate: "$15 - $30/meal", required: false },
        { name: "Room service charges", estimate: "$5 - $20", required: false },
        { name: "Special dietary requirements", estimate: "Varies", required: false }
      ],
      icon: "🍷",
      color: "from-yellow-500 to-red-500"
    },
    {
      category: "Optional Activities",
      items: [
        { name: "Hot air balloon rides", estimate: "$200 - $400", required: false },
        { name: "Helicopter tours", estimate: "$150 - $300", required: false },
        { name: "Spa treatments (additional)", estimate: "$50 - $200", required: false },
        { name: "Photography/videography fees at some sites", estimate: "$5 - $20", required: false }
      ],
      icon: "🎈",
      color: "from-purple-500 to-pink-500"
    },
    {
      category: "Accommodation Extras",
      items: [
        { name: "Early check-in charges", estimate: "$20 - $50", required: false },
        { name: "Late check-out charges", estimate: "$20 - $50", required: false },
        { name: "Room upgrades", estimate: "$30 - $100/night", required: false },
        { name: "Mini-bar consumption", estimate: "As per usage", required: false }
      ],
      icon: "🏨",
      color: "from-blue-500 to-purple-500"
    }
  ];

  const excludedData = excludedItems.length > 0 ? excludedItems : defaultExcluded;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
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
      y: -5,
      scale: 1.01,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -15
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
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-neutral-sand to-coconut-white relative overflow-hidden ${className}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-32 left-20 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 right-20 w-56 h-56 bg-orange-500/20 rounded-full blur-2xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-40 h-40 bg-yellow-500/15 rounded-full blur-xl animate-pulse"></div>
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
            className="inline-block px-6 py-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm rounded-full text-jungle-green font-semibold text-sm mb-6 border border-red-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            💰 Plan Your Budget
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

        {/* Excluded Categories */}
        <motion.div
          className={`space-y-8 lg:space-y-10`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {excludedData.map((category, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-neutral-sand/30"
              variants={categoryVariants}
              whileHover="hover"
            >
              {/* Category Header */}
              <div className={`p-6 lg:p-8 bg-gradient-to-r ${category.color} text-white relative overflow-hidden`}>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-xl lg:text-2xl font-display font-bold mb-1">
                      {category.category}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {category.items.filter(item => item.required).length > 0 ? 
                        `${category.items.filter(item => item.required).length} required • ${category.items.filter(item => !item.required).length} optional` 
                        : `${category.items.length} optional items`}
                    </p>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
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
                      className={`flex items-start justify-between gap-4 p-4 rounded-xl transition-all duration-300 ${
                        item.required ? 'bg-red-50 border border-red-200' : 'bg-gray-50 hover:bg-neutral-sand/30'
                      }`}
                      variants={itemVariants}
                      custom={itemIndex}
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <svg 
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            item.required ? 'text-red-500' : 'text-orange-500'
                          }`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          {item.required ? (
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          ) : (
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          )}
                        </svg>
                        <div className="flex-1">
                          <span className={`font-medium text-sm lg:text-base leading-relaxed ${
                            item.required ? 'text-red-700' : 'text-slate-lavender'
                          }`}>
                            {item.name}
                          </span>
                          {item.required && (
                            <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full font-medium">
                              Required
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {showEstimates && item.estimate && (
                        <div className="text-right flex-shrink-0">
                          <div className={`text-sm font-semibold ${
                            item.required ? 'text-red-600' : 'text-orange-600'
                          }`}>
                            {item.estimate}
                          </div>
                          <div className="text-xs text-slate-lavender/70">
                            Estimated
                          </div>
                        </div>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Important Notice */}
        <motion.div
          className="mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6 lg:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-yellow-800 mb-2">
                  💡 Important Planning Tips
                </h4>
                <ul className="text-yellow-700 space-y-2 text-sm lg:text-base">
                  <li>• <strong>Required items</strong> are essential for travel - budget for these first</li>
                  <li>• <strong>Optional items</strong> can enhance your experience but aren't necessary</li>
                  <li>• Estimated costs are guidelines - actual prices may vary by season and location</li>
                  <li>• We can help you arrange most excluded items at competitive rates</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Budget Summary */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="inline-flex items-center gap-6 px-8 py-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-neutral-sand/50">
            <div className="text-center">
              <div className="text-lg font-bold text-red-600">
                ${excludedData.reduce((total, cat) => total + cat.items.filter(item => item.required).length, 0) * 200}+
              </div>
              <div className="text-xs text-slate-lavender font-medium">Required Budget</div>
            </div>
            <div className="w-px h-8 bg-neutral-sand"></div>
            <div className="text-center">
              <div className="text-lg font-bold text-orange-600">
                ${excludedData.reduce((total, cat) => total + cat.items.filter(item => !item.required).length, 0) * 100}+
              </div>
              <div className="text-xs text-slate-lavender font-medium">Optional Budget</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExcludedIncluded;