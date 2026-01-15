// Itinerary Component - Standalone itinerary section
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Itinerary = ({ 
  itineraryData = [], 
  title = "Detailed Itinerary",
  subtitle = "Follow your journey day by day through this carefully crafted experience",
  className = ""
}) => {
  const [activeDay, setActiveDay] = useState(1);
  const [expandedDay, setExpandedDay] = useState(null);

  // Default sample itinerary if none provided
  const defaultItinerary = [
    {
      day: 1,
      title: "Arrival Day",
      location: "Colombo",
      activities: ["Airport pickup and transfer", "Hotel check-in", "Welcome dinner", "Brief about the tour"],
      places: ["Bandaranaike International Airport", "Colombo City Hotel", "Local Restaurant"],
      accommodation: "Luxury Hotel in Colombo",
      meals: "Dinner",
      highlights: ["Meet your tour guide", "Orientation session"]
    },
    {
      day: 2,
      title: "Cultural Capital",
      location: "Kandy",
      activities: ["Visit Temple of the Tooth", "Royal Botanical Gardens tour", "Traditional dance show", "Kandy Lake evening walk"],
      places: ["Temple of the Tooth Relic", "Royal Botanical Gardens", "Kandy Cultural Centre", "Kandy Lake"],
      accommodation: "Heritage Hotel in Kandy",
      meals: "Breakfast, Lunch, Dinner",
      highlights: ["Sacred tooth relic viewing", "Spice garden visit"]
    },
    {
      day: 3,
      title: "Ancient Fortress",
      location: "Sigiriya",
      activities: ["Early morning Sigiriya climb", "Village tour experience", "Traditional cooking class", "Pidurangala sunset"],
      places: ["Sigiriya Rock Fortress", "Local Village", "Cooking School", "Pidurangala Rock"],
      accommodation: "Boutique Resort near Sigiriya",
      meals: "Breakfast, Lunch, Dinner",
      highlights: ["Ancient frescoes", "Summit palace ruins"]
    },
    {
      day: 4,
      title: "Archaeological Wonders",
      location: "Polonnaruwa",
      activities: ["Explore ancient ruins", "Bicycle tour of sites", "Visit Gal Vihara statues", "Local market exploration"],
      places: ["Polonnaruwa Archaeological Site", "Gal Vihara", "Royal Palace Ruins", "Local Market"],
      accommodation: "Eco Lodge in Polonnaruwa",
      meals: "Breakfast, Lunch, Dinner",
      highlights: ["Rock-carved Buddha statues", "Medieval city ruins"]
    },
    {
      day: 5,
      title: "Sacred City",
      location: "Anuradhapura",
      activities: ["Sacred Bo Tree pilgrimage", "Ancient monastery visit", "Ruwanwelisaya Stupa", "Archaeological museum"],
      places: ["Jaya Sri Maha Bodhi", "Abhayagiri Monastery", "Ruwanwelisaya", "Archaeological Museum"],
      accommodation: "Heritage Hotel in Anuradhapura",
      meals: "Breakfast, Lunch, Dinner",
      highlights: ["2000+ year old Bo Tree", "Ancient stupas"]
    },
    {
      day: 6,
      title: "Return Journey",
      location: "Colombo",
      activities: ["Morning temple visit", "Colombo city shopping", "Colonial architecture tour", "Farewell dinner"],
      places: ["Gangaramaya Temple", "Pettah Market", "Fort District", "Fine Dining Restaurant"],
      accommodation: "Luxury Hotel in Colombo",
      meals: "Breakfast, Lunch, Dinner",
      highlights: ["Last-minute shopping", "Colonial heritage tour"]
    }
  ];

  const itinerary = itineraryData.length > 0 ? itineraryData : defaultItinerary;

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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  const dayCardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    hover: {
      scale: 1.02,
      y: -5,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  return (
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-coconut-white to-neutral-sand relative overflow-hidden ${className}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-32 right-20 w-64 h-64 bg-sunset-gold/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 left-20 w-48 h-48 bg-slate-lavender/30 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-ceylon-red/20 rounded-full blur-xl animate-pulse"></div>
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
            variants={itemVariants}
          >
            Day by Day Journey
          </motion.span>

          <motion.h2 
            className="text-4xl lg:text-6xl font-display font-bold text-jungle-green mb-6"
            variants={itemVariants}
          >
            {title}
          </motion.h2>

          <motion.p 
            className="text-lg lg:text-xl text-slate-lavender max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Itinerary Content */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Days Navigation - Desktop Sidebar */}
          <div className="xl:col-span-1 order-2 xl:order-1">
            <motion.div
              className="xl:sticky xl:top-8 space-y-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <h3 className="text-lg font-semibold text-jungle-green mb-4 xl:mb-6">
                Select Day
              </h3>
              <div className="flex xl:flex-col gap-2 overflow-x-auto xl:overflow-visible pb-2 xl:pb-0">
                {itinerary.map((day) => (
                  <motion.button
                    key={day.day}
                    onClick={() => setActiveDay(day.day)}
                    className={`flex-shrink-0 xl:flex-shrink xl:w-full text-left p-4 rounded-xl transition-all duration-300 ${
                      activeDay === day.day
                        ? 'bg-gradient-to-r from-ceylon-red to-sunset-gold text-white shadow-lg scale-105'
                        : 'bg-white text-jungle-green hover:bg-gradient-to-r hover:from-neutral-sand/50 hover:to-slate-lavender/10 shadow-sm hover:shadow-md'
                    }`}
                    variants={dayCardVariants}
                    whileHover="hover"
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3 min-w-max xl:min-w-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                        activeDay === day.day 
                          ? 'bg-white/20 text-white' 
                          : 'bg-jungle-green/10 text-jungle-green group-hover:bg-sunset-gold/20'
                      }`}>
                        {day.day}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm xl:text-base">{day.title}</div>
                        <div className={`text-xs opacity-80 ${
                          activeDay === day.day ? 'text-white/90' : 'text-slate-lavender'
                        }`}>
                          {day.location}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Day Details - Main Content */}
          <div className="xl:col-span-3 order-1 xl:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDay}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {itinerary.map((day) => 
                  day.day === activeDay && (
                    <div key={day.day} className="p-8 lg:p-12">
                      {/* Day Header */}
                      <motion.div
                        className="flex items-center gap-4 mb-8"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >
                        <div className="w-16 h-16 bg-gradient-to-r from-ceylon-red to-sunset-gold rounded-2xl flex items-center justify-center">
                          <span className="text-2xl font-bold text-white">{day.day}</span>
                        </div>
                        <div>
                          <h3 className="text-3xl lg:text-4xl font-display font-bold text-jungle-green">
                            Day {day.day}: {day.title}
                          </h3>
                          <p className="text-lg text-slate-lavender font-medium mt-1">
                            📍 {day.location}
                          </p>
                        </div>
                      </motion.div>

                      {/* Content Grid */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* Activities */}
                        <motion.div
                          className="space-y-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.3 }}
                        >
                          <h4 className="text-xl font-display font-semibold text-jungle-green flex items-center gap-2">
                            <svg className="w-6 h-6 text-sunset-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            Daily Activities
                          </h4>
                          <ul className="space-y-3">
                            {day.activities.map((activity, idx) => (
                              <motion.li
                                key={idx}
                                className="flex items-start gap-3 text-slate-lavender leading-relaxed"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                              >
                                <svg className="w-5 h-5 text-sunset-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="font-medium">{activity}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>

                        {/* Places to Visit */}
                        <motion.div
                          className="space-y-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                        >
                          <h4 className="text-xl font-display font-semibold text-jungle-green flex items-center gap-2">
                            <svg className="w-6 h-6 text-ceylon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Places to Visit
                          </h4>
                          <ul className="space-y-3">
                            {day.places.map((place, idx) => (
                              <motion.li
                                key={idx}
                                className="flex items-start gap-3 text-slate-lavender leading-relaxed"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                              >
                                <svg className="w-5 h-5 text-ceylon-red flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                                <span className="font-medium">{place}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      </div>

                      {/* Highlights */}
                      {day.highlights && day.highlights.length > 0 && (
                        <motion.div
                          className="mb-8"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.6 }}
                        >
                          <h4 className="text-lg font-semibold text-jungle-green mb-3">
                            🌟 Day Highlights
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {day.highlights.map((highlight, idx) => (
                              <motion.span
                                key={idx}
                                className="px-4 py-2 bg-gradient-to-r from-sunset-gold/20 to-slate-lavender/20 text-jungle-green rounded-full text-sm font-medium border border-sunset-gold/30"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: 0.7 + idx * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                              >
                                {highlight}
                              </motion.span>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* Additional Info */}
                      <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gradient-to-r from-neutral-sand/30 to-slate-lavender/10 rounded-2xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-6 h-6 text-sunset-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <div>
                            <p className="font-semibold text-jungle-green text-sm">Accommodation</p>
                            <p className="text-slate-lavender text-sm">{day.accommodation}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <svg className="w-6 h-6 text-ceylon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <p className="font-semibold text-jungle-green text-sm">Meals Included</p>
                            <p className="text-slate-lavender text-sm">{day.meals}</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  )
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Timeline Progress Indicator */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            {itinerary.map((day) => (
              <motion.div
                key={day.day}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  day.day === activeDay ? 'bg-sunset-gold scale-125' : 
                  day.day < activeDay ? 'bg-ceylon-red' : 'bg-neutral-sand'
                }`}
                whileHover={{ scale: 1.2 }}
                onClick={() => setActiveDay(day.day)}
                style={{ cursor: 'pointer' }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Itinerary;