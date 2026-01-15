import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United States",
      rating: 5,
      review: "Ember Routes made our Sri Lankan dream vacation a reality! From the ancient temples to pristine beaches, every detail was perfectly planned. The personalized service and local insights made this trip truly unforgettable."
    },
    {
      name: "Marcus Weber",
      country: "Germany", 
      rating: 5,
      review: "Outstanding experience with Ember Routes! Sri Lanka exceeded all expectations - the cultural heritage, stunning landscapes, and warm hospitality. The team's expertise and attention to detail were exceptional."
    },
    {
      name: "Priya Sharma",
      country: "India",
      rating: 5,
      review: "Ember Routes showcased the best of Sri Lanka! The wildlife safaris in Yala, the tea plantations in Nuwara Eliya, and the beautiful southern coast. Professional service and incredible experiences throughout."
    },
    {
      name: "James Mitchell",
      country: "Australia",
      rating: 5,
      review: "Sri Lanka is absolutely magical, and Ember Routes knows how to show it! From climbing Sigiriya Rock to surfing in Mirissa, every moment was spectacular. Can't wait to return with this amazing team!"
    },
    {
      name: "Emma Thompson",
      country: "United Kingdom",
      rating: 5,
      review: "Ember Routes delivered the perfect Sri Lankan adventure! The blend of culture, nature, and relaxation was ideal. The guides were knowledgeable, friendly, and made us feel like family. Highly recommended!"
    },
    {
      name: "David Chen",
      country: "Canada",
      rating: 5,
      review: "Exceptional journey through Sri Lanka with Ember Routes! The ancient cities, scenic train rides, and coastal beauty were breathtaking. Their local expertise and seamless organization made this our best vacation ever!"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-sunset-gold' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-20 bg-jungle-green relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-sunset-gold to-ceylon-red rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.12, 0.08]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-coconut-white/20 to-slate-lavender/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-coconut-white mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-neutral-sand max-w-2xl mx-auto">
            Real experiences from travelers who chose us for their Sri Lankan adventure
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Display current and next testimonial on larger screens */}
              {[0, 1].map((offset) => {
                const index = (currentIndex + offset) % testimonials.length;
                const testimonial = testimonials[index];
                
                return (
                  <motion.div
                    key={`${currentIndex}-${offset}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: offset * 0.2 }}
                    className={`bg-coconut-white/10 backdrop-blur-md rounded-2xl p-8 border border-coconut-white/20 shadow-premium hover:shadow-glow-lavender transition-all duration-300 ${offset === 1 ? 'hidden lg:block' : ''}`}
                  >
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-4">
                      {renderStars(testimonial.rating)}
                    </div>

                    {/* Review */}
                    <p className="text-neutral-sand text-lg leading-relaxed mb-6 italic">
                      "{testimonial.review}"
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sunset-gold to-ceylon-red flex items-center justify-center border-2 border-sunset-gold shadow-lg">
                        <span className="text-coconut-white font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-coconut-white font-semibold text-lg">
                          {testimonial.name}
                        </h4>
                        <p className="text-neutral-sand/80 text-sm">
                          {testimonial.country}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-coconut-white/10 backdrop-blur-md border border-coconut-white/20 rounded-full text-coconut-white hover:bg-sunset-gold hover:text-jungle-green transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-sunset-gold w-8' 
                      : 'bg-coconut-white/40 w-2 hover:bg-coconut-white/60'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 bg-coconut-white/10 backdrop-blur-md border border-coconut-white/20 rounded-full text-coconut-white hover:bg-sunset-gold hover:text-jungle-green transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;