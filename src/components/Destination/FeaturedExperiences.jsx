import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const FeaturedExperiences = () => {
  const navigate = useNavigate();
  const experiences = [
    {
      id: 1,
      title: "Ancient City Exploration",
      description: "Journey through 2,500 years of history visiting Anuradhapura, Polonnaruwa, and Sigiriya",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      duration: "7 Days",
      price: "$899",
      highlights: ["UNESCO World Heritage Sites", "Professional Guide", "Cultural Immersion"]
    },
    {
      id: 2,
      title: "Hill Country Tea Experience",
      description: "Scenic train rides through tea plantations with tastings and colonial heritage",
      image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      duration: "5 Days",
      price: "$649",
      highlights: ["Tea Factory Tours", "Scenic Train Journey", "Mountain Views"]
    },
    {
      id: 3,
      title: "Wildlife Safari Adventure",
      description: "Multi-park safari experience with elephants, leopards, and diverse bird species",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      duration: "6 Days",
      price: "$759",
      highlights: ["Yala National Park", "Udawalawe Elephant Orphanage", "Leopard Spotting"]
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-neutral-sand to-white">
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
            Featured Experiences
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Immerse yourself in carefully crafted journeys that showcase the very best of Sri Lanka's 
            natural beauty, cultural heritage, and unique experiences
          </p>
        </motion.div>

        {/* Experiences Grid */}
        <div className="space-y-16">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 lg:gap-12 items-center`}
            >
              {/* Image Section */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full lg:w-1/2"
              >
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-premium group">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Price Badge */}
                  <div className="absolute top-6 right-6 bg-sunset-gold text-jungle-green px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                    {experience.price}
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute top-6 left-6 bg-white/90 text-jungle-green px-4 py-2 rounded-full font-semibold shadow-lg backdrop-blur-sm">
                    {experience.duration}
                  </div>
                </div>
              </motion.div>

              {/* Content Section */}
              <div className="w-full lg:w-1/2 space-y-6">
                <motion.h3
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-display font-bold text-jungle-green"
                >
                  {experience.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-lg text-slate-lavender/80 leading-relaxed"
                >
                  {experience.description}
                </motion.p>

                {/* Highlights */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-jungle-green mb-3">Experience Highlights:</h4>
                  <div className="space-y-2">
                    {experience.highlights.map((highlight, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-2 h-2 bg-sunset-gold rounded-full"></div>
                        <span className="text-slate-lavender">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button 
                    variant="primary" 
                    className="flex-1 sm:flex-none"
                    onClick={() => navigate('/contact')}
                  >
                    Book Now
                  </Button>
                  <Button variant="secondary" className="flex-1 sm:flex-none">
                    Learn More
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperiences;