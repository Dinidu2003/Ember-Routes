// Featured Experience Component - Showcase unique tour experiences
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const FeaturedExperience = ({ 
  experiences = [], 
  title = "Featured Experiences",
  subtitle = "Unique moments that make this tour unforgettable",
  showViewAll = true,
  layout = "grid", // "grid", "carousel", "masonry"
  className = ""
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);

  // Default sample experiences if none provided
  const defaultExperiences = [
    {
      id: 1,
      title: "Sigiriya Rock Fortress Sunrise",
      description: "Climb the ancient rock fortress at dawn and witness breathtaking panoramic views as the sun rises over the Central Province. Explore 1,500-year-old frescoes and palace ruins.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Adventure",
      duration: "4 hours",
      difficulty: "Moderate",
      highlights: ["Ancient frescoes", "Palace ruins", "360° views", "Historical significance"],
      bestTime: "Early morning (6:00 AM)"
    },
    {
      id: 2,
      title: "Temple of the Tooth Ceremony",
      description: "Witness the sacred evening ritual at Sri Lanka's most revered Buddhist temple. Experience the spiritual atmosphere and learn about centuries-old traditions.",
      image: "https://images.unsplash.com/photo-1571986402234-4d4d4aa4b9c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Cultural",
      duration: "2 hours",
      difficulty: "Easy",
      highlights: ["Sacred tooth relic", "Evening ceremony", "Buddhist chanting", "Temple architecture"],
      bestTime: "Evening (6:30 PM)"
    },
    {
      id: 3,
      title: "Traditional Village Experience",
      description: "Immerse yourself in authentic Sri Lankan village life. Participate in traditional cooking, farming activities, and interact with welcoming local families.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Cultural",
      duration: "6 hours",
      difficulty: "Easy",
      highlights: ["Cooking class", "Village walk", "Local interaction", "Traditional crafts"],
      bestTime: "Full day"
    },
    {
      id: 4,
      title: "Elephant Gathering Safari",
      description: "Witness the world's largest gathering of Asian elephants in their natural habitat. Experience incredible wildlife photography opportunities.",
      image: "https://images.unsplash.com/photo-1593651604361-a3a4fb813c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Wildlife",
      duration: "8 hours",
      difficulty: "Easy",
      highlights: ["Wild elephants", "Photography", "Nature conservation", "Safari experience"],
      bestTime: "Morning & Evening"
    },
    {
      id: 5,
      title: "Tea Plantation Discovery",
      description: "Journey through emerald tea fields, learn the art of tea plucking, and taste fresh Ceylon tea while enjoying misty mountain views.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Nature",
      duration: "5 hours",
      difficulty: "Easy",
      highlights: ["Tea tasting", "Plantation tour", "Mountain views", "Tea factory visit"],
      bestTime: "Morning"
    }
  ];

  const experienceData = experiences.length > 0 ? experiences : defaultExperiences;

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

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -15,
      scale: 1.03,
      rotateY: 5,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Adventure: 'from-ceylon-red to-sunset-gold',
      Cultural: 'from-sunset-gold to-slate-lavender',
      Wildlife: 'from-jungle-green to-slate-lavender',
      Nature: 'from-slate-lavender to-jungle-green',
      Food: 'from-sunset-gold to-ceylon-red'
    };
    return colors[category] || 'from-jungle-green to-sunset-gold';
  };

  const getDifficultyIcon = (difficulty) => {
    const icons = {
      Easy: '🟢',
      Moderate: '🟡',
      Hard: '🔴'
    };
    return icons[difficulty] || '🟢';
  };

  return (
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-neutral-sand to-coconut-white relative overflow-hidden ${className}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-sunset-gold/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 right-32 w-64 h-64 bg-slate-lavender/30 rounded-full blur-2xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-ceylon-red/20 rounded-full blur-xl animate-pulse"></div>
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
            className="inline-block px-6 py-3 bg-gradient-to-r from-sunset-gold/20 to-slate-lavender/20 backdrop-blur-sm rounded-full text-jungle-green font-semibold text-sm mb-6 border border-sunset-gold/30"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ✨ Unique Experiences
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

        {/* Experiences Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {experienceData.slice(0, layout === 'grid' ? 6 : experienceData.length).map((experience, index) => (
            <motion.div
              key={experience.id}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden cursor-pointer"
              variants={cardVariants}
              whileHover="hover"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedExperience(experience)}
              style={{ 
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Experience Image */}
              <div className="relative h-64 lg:h-72 overflow-hidden">
                <motion.img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                  whileHover={{ scale: 1.15 }}
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/80 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <motion.span 
                    className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(experience.category)} text-white font-semibold text-sm rounded-full shadow-lg backdrop-blur-sm`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {experience.category}
                  </motion.span>
                </div>

                {/* Duration & Difficulty */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-jungle-green font-medium text-xs rounded-full shadow-lg">
                    {experience.duration}
                  </span>
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-jungle-green font-medium text-xs rounded-full shadow-lg flex items-center gap-1">
                    {getDifficultyIcon(experience.difficulty)} {experience.difficulty}
                  </span>
                </div>

                {/* Hover Overlay */}
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-sunset-gold/20 to-transparent flex items-end p-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-white">
                        <p className="text-sm font-medium mb-1">📍 Best Time:</p>
                        <p className="text-xs opacity-90">{experience.bestTime}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <motion.h3 
                  className="text-xl lg:text-2xl font-display font-bold text-jungle-green mb-4 group-hover:text-ceylon-red transition-colors duration-300 line-clamp-2"
                  layoutId={`title-${experience.id}`}
                >
                  {experience.title}
                </motion.h3>

                <p className="text-slate-lavender text-sm lg:text-base mb-6 leading-relaxed line-clamp-3">
                  {experience.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-jungle-green mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.highlights.slice(0, 3).map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-neutral-sand/50 text-jungle-green text-xs rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                    {experience.highlights.length > 3 && (
                      <span className="px-2 py-1 bg-neutral-sand/50 text-slate-lavender text-xs rounded-full">
                        +{experience.highlights.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Learn More Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-gradient-to-r group-hover:from-ceylon-red group-hover:to-sunset-gold group-hover:text-white group-hover:border-transparent transition-all duration-300"
                >
                  <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Learn More
                </Button>
              </div>

              {/* Glow Effect on Hover */}
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-sunset-gold/10 via-transparent to-slate-lavender/10" />
              </motion.div>

              {/* Floating Particles */}
              {hoveredIndex === index && (
                <>
                  <motion.div
                    className="absolute top-1/4 right-8 w-2 h-2 bg-sunset-gold/60 rounded-full"
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div
                    className="absolute bottom-1/4 left-8 w-1.5 h-1.5 bg-slate-lavender/60 rounded-full"
                    animate={{
                      y: [0, 15, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  />
                </>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        {showViewAll && experienceData.length > 6 && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Button
              variant="primary"
              size="lg"
              className="shadow-xl hover:shadow-2xl"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              View All Experiences
            </Button>
          </motion.div>
        )}
      </div>

      {/* Experience Detail Modal/Popup (Optional) */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-jungle-green/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExperience(null)}
          >
            <motion.div
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedExperience.image}
                  alt={selectedExperience.title}
                  className="w-full h-64 object-cover rounded-t-2xl"
                />
                <button
                  onClick={() => setSelectedExperience(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors duration-300"
                >
                  <svg className="w-6 h-6 text-jungle-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-display font-bold text-jungle-green mb-4">
                  {selectedExperience.title}
                </h3>
                <p className="text-slate-lavender leading-relaxed mb-6">
                  {selectedExperience.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="font-semibold text-jungle-green text-sm">Duration</p>
                    <p className="text-slate-lavender">{selectedExperience.duration}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-jungle-green text-sm">Difficulty</p>
                    <p className="text-slate-lavender">{selectedExperience.difficulty}</p>
                  </div>
                </div>
                <div className="mb-6">
                  <p className="font-semibold text-jungle-green text-sm mb-2">All Highlights:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedExperience.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-neutral-sand/50 text-jungle-green text-sm rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
                <Button variant="primary" size="lg" className="w-full">
                  Book This Experience
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedExperience;