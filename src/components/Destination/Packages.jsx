import React from 'react';
import { motion } from 'framer-motion';
import { ClockIcon, UsersIcon, StarIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const Packages = () => {
  const packages = [
    {
      id: 1,
      name: "Cultural Triangle Explorer",
      duration: "8 Days / 7 Nights",
      groupSize: "2-15 people",
      rating: 4.9,
      originalPrice: "$1299",
      salePrice: "$999",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      highlights: ["Sigiriya Rock Fortress", "Anuradhapura Ancient City", "Polonnaruwa Ruins", "Dambulla Cave Temple"],
      includes: ["Luxury Accommodation", "All Meals", "Professional Guide", "Transportation"],
      popular: true
    },
    {
      id: 2,
      name: "Hill Country & Tea Experience",
      duration: "6 Days / 5 Nights",
      groupSize: "2-12 people",
      rating: 4.8,
      originalPrice: "$899",
      salePrice: "$729",
      image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      highlights: ["Nuwara Eliya Tea Plantations", "Ella Nine Arches Bridge", "Scenic Train Journey", "Tea Factory Tours"],
      includes: ["Boutique Hotels", "Tea Tastings", "Train Tickets", "Local Guide"],
      popular: false
    },
    {
      id: 3,
      name: "Wildlife Safari Adventure",
      duration: "7 Days / 6 Nights",
      groupSize: "4-10 people",
      rating: 4.9,
      originalPrice: "$1199",
      salePrice: "$959",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      highlights: ["Yala National Park", "Udawalawe Elephant Park", "Sinharaja Rainforest", "Bird Watching"],
      includes: ["Safari Lodge", "All Game Drives", "Park Fees", "Wildlife Expert"],
      popular: false
    },
    {
      id: 4,
      name: "Complete Sri Lanka",
      duration: "14 Days / 13 Nights",
      groupSize: "2-20 people",
      rating: 5.0,
      originalPrice: "$2299",
      salePrice: "$1899",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      highlights: ["All Major Destinations", "Cultural Sites", "Beach Relaxation", "Wildlife Safaris"],
      includes: ["Luxury Hotels", "All Activities", "Private Guide", "Airport Transfers"],
      popular: true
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
            Travel Packages
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Discover Sri Lanka with our expertly crafted tour packages, designed to give you 
            the perfect blend of culture, nature, and unforgettable experiences
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className={`relative bg-white rounded-3xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-500 group ${
                pkg.popular ? 'ring-2 ring-sunset-gold' : ''
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-6 left-6 z-20 bg-sunset-gold text-jungle-green px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  Most Popular
                </div>
              )}

              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Price Badge */}
                <div className="absolute top-6 right-6 bg-slate-lavender/90 text-white p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-center">
                    <div className="text-sm line-through opacity-70">{pkg.originalPrice}</div>
                    <div className="text-xl font-bold">{pkg.salePrice}</div>
                    <div className="text-xs">per person</div>
                  </div>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>

              {/* Content Section */}
              <div className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-display font-bold text-jungle-green mb-3 group-hover:text-slate-lavender transition-colors duration-300">
                    {pkg.name}
                  </h3>
                  
                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-lavender/80">
                    <div className="flex items-center gap-2">
                      <ClockIcon className="w-4 h-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UsersIcon className="w-4 h-4" />
                      <span>{pkg.groupSize}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <StarIcon className="w-4 h-4 text-sunset-gold fill-current" />
                      <span className="font-semibold">{pkg.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold text-jungle-green mb-3">Tour Highlights:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {pkg.highlights.map((highlight, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 * idx }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 text-sm text-slate-lavender/80"
                      >
                        <div className="w-1.5 h-1.5 bg-sunset-gold rounded-full flex-shrink-0"></div>
                        <span>{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-8">
                  <h4 className="font-semibold text-jungle-green mb-3">Package Includes:</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.includes.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-sand text-slate-lavender px-3 py-1 rounded-full text-sm font-medium"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="primary" className="flex-1">
                    Book This Package
                  </Button>
                  <Button variant="secondary" className="flex-1">
                    View Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-slate-lavender to-jungle-green rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Need a Custom Package?
          </h3>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Let us create a personalized Sri Lankan adventure tailored to your preferences, 
            budget, and travel dates
          </p>
          <Button variant="accent" className="px-8 py-4 text-lg">
            Plan My Custom Trip
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;