import React from 'react';
import { motion } from 'framer-motion';

const DestinationDetails = () => {
  const features = [
    {
      title: "Rich Heritage",
      description: "2,500 years of documented history with ancient kingdoms and colonial influences",
      icon: "🏛️",
      color: "from-ceylon-red to-deep-coral-red"
    },
    {
      title: "Diverse Wildlife",
      description: "Home to elephants, leopards, whales, and over 400 bird species",
      icon: "🐘",
      color: "from-jungle-green to-slate-lavender"
    },
    {
      title: "Perfect Climate",
      description: "Year-round tropical weather with distinct seasons in different regions",
      icon: "☀️",
      color: "from-sunset-gold to-ceylon-red"
    },
    {
      title: "Warm Hospitality",
      description: "Experience the genuine warmth and friendliness of Sri Lankan people",
      icon: "🤝",
      color: "from-slate-lavender to-jungle-green"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold text-jungle-green mb-6">
            Why Sri Lanka?
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto leading-relaxed">
            Discover what makes the Pearl of the Indian Ocean a truly unique destination 
            that captures hearts and creates unforgettable memories
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br hover:shadow-premium transition-all duration-500 overflow-hidden"
              style={{
                background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
              }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-display font-bold text-jungle-green mb-3 group-hover:text-slate-lavender transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-lavender/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-lavender to-jungle-green rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "8", label: "UNESCO Sites", suffix: "" },
              { number: "103", label: "Protected Areas", suffix: "" },
              { number: "26", label: "National Parks", suffix: "" },
              { number: "2.5M", label: "Annual Visitors", suffix: "" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  className="text-4xl md:text-5xl font-bold mb-2 text-sunset-gold"
                >
                  {stat.number}{stat.suffix}
                </motion.div>
                <div className="text-lg font-semibold opacity-90">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DestinationDetails;