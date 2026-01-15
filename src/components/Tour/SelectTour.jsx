// Select Tour Component
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import OptimizedImage from '../ui/OptimizedImage';

const SelectTour = () => {
  const navigate = useNavigate();

  const tours = [
    {
      id: 1,
      name: "Cultural Heritage Tour",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Ancient Buddhist temple with golden statues and ornate architecture showcasing Sri Lanka's cultural heritage",
      description: "Explore ancient temples, royal palaces, and UNESCO World Heritage sites across Kandy, Sigiriya, and Polonnaruwa.",
      duration: "7 Days",
      price: "$1,299",
      highlights: ["Temple of the Tooth", "Sigiriya Rock Fortress", "Ancient Polonnaruwa"]
    },
    {
      id: 2,
      name: "Adventure & Wildlife",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Wild elephants in their natural habitat at Yala National Park during an exciting safari adventure",
      description: "Safari adventures in national parks, white-water rafting, and wildlife encounters in their natural habitat.",
      duration: "5 Days",
      price: "$899",
      highlights: ["Yala National Park", "Elephant Orphanage", "River Rafting"]
    },
    {
      id: 3,
      name: "Beach Paradise Escape",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Pristine tropical beach with crystal clear waters and palm trees along Sri Lanka's stunning coastline",
      description: "Relax on pristine beaches, enjoy water sports, and experience the coastal charm of Galle and Mirissa.",
      duration: "4 Days",
      price: "$699",
      highlights: ["Galle Fort", "Mirissa Beach", "Whale Watching"]
    },
    {
      id: 4,
      name: "Tea Country Experience",
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Emerald green tea plantations covering rolling hills in Sri Lanka's central highlands near Nuwara Eliya",
      description: "Journey through emerald tea plantations, visit tea factories, and experience the cool hill country climate.",
      duration: "3 Days",
      price: "$549",
      highlights: ["Nuwara Eliya", "Tea Plantations", "Nine Arch Bridge"]
    },
    {
      id: 5,
      name: "Spiritual Journey",
      image: "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Sacred Buddhist temple with meditation halls and peaceful gardens for spiritual reflection and inner peace",
      description: "Discover Buddhist temples, meditation retreats, and spiritual sites across the island's sacred locations.",
      duration: "6 Days",
      price: "$1,199",
      highlights: ["Sacred Temples", "Meditation Retreats", "Spiritual Sites"]
    },
    {
      id: 6,
      name: "Complete Sri Lanka",
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Comprehensive Sri Lankan landscape showing diverse attractions from mountains to beaches to cultural sites",
      description: "The ultimate Sri Lankan experience covering culture, adventure, beaches, and hill country in one epic journey.",
      duration: "14 Days",
      price: "$2,499",
      highlights: ["All Major Attractions", "Cultural Sites", "Beach & Mountains"]
    },
    {
      id: 7,
      name: "Romantic Honeymoon",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Romantic beach sunset setting perfect for honeymoon couples in Sri Lanka",
      description: "Luxurious romantic getaway with private dinners, spa treatments, and unforgettable experiences for couples.",
      duration: "7 Days",
      price: "$1,899",
      highlights: ["Private Beach Dinners", "Couples Spa", "Luxury Resorts"]
    },
    {
      id: 8,
      name: "Family Adventure",
      image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      webpImage: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp",
      alt: "Family-friendly safari and adventure activities suitable for all ages in Sri Lanka",
      description: "Kid-friendly adventures with wildlife safaris, beach fun, and cultural experiences perfect for families.",
      duration: "8 Days",
      price: "$1,599",
      highlights: ["Wildlife Safaris", "Beach Activities", "Family-Friendly Hotels"]
    }
  ];

  const handleExploreMore = (tourId) => {
    navigate(`/tour/${tourId}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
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
      y: -12,
      scale: 1.03,
      rotateX: 5,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  // Detect user's motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section 
      id="select-tour" 
      className="py-20 lg:py-32 bg-gradient-to-b from-neutral-sand to-coconut-white relative overflow-hidden"
      aria-labelledby="tours-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className={`absolute top-20 right-20 w-40 h-40 bg-sunset-gold/20 rounded-full blur-3xl ${!prefersReducedMotion ? 'animate-float' : ''}`}></div>
        <div className={`absolute bottom-32 left-32 w-32 h-32 bg-slate-lavender/20 rounded-full blur-2xl ${!prefersReducedMotion ? 'animate-float' : ''}`} style={!prefersReducedMotion ? {animationDelay: '3s'} : {}}></div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <motion.header
          className="text-center mb-16 lg:mb-20"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 50 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.3 : 0.8 }}
        >
          <motion.span
            className="inline-block px-6 py-3 bg-gradient-to-r from-emerald-green/20 to-forest-green/20 backdrop-blur-sm rounded-full text-emerald-green font-semibold text-sm mb-6 border border-emerald-green/30"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: prefersReducedMotion ? 0.3 : 0.6, delay: prefersReducedMotion ? 0 : 0.2 }}
          >
            Choose Your Adventure
          </motion.span>

          <h2 
            id="tours-heading"
            className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6"
          >
            Select Your Tour
          </h2>

          <p className="text-lg lg:text-xl text-jungle-green/80 max-w-3xl mx-auto leading-relaxed">
            From cultural treasures to wild adventures, pristine beaches to misty mountains – 
            discover the perfect Sri Lankan experience tailored to your dreams.
          </p>
        </motion.header>

        {/* Tours Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
          variants={prefersReducedMotion ? 
            { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } } : 
            containerVariants
          }
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {tours.map((tour) => (
            <motion.article
              key={tour.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-neutral-sand/30 focus-within:ring-4 focus-within:ring-emerald-green/30"
              variants={prefersReducedMotion ? 
                { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } }, hover: {} } : 
                cardVariants
              }
              whileHover={prefersReducedMotion ? {} : "hover"}
              role="article"
              aria-labelledby={`tour-title-${tour.id}`}
              aria-describedby={`tour-description-${tour.id}`}
              style={{ 
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Tour Image */}
              <div className="relative h-64 overflow-hidden">
                <OptimizedImage
                  src={tour.image}
                  webpSrc={tour.webpImage}
                  alt={tour.alt}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-115"
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent" />
                
                {/* Duration Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-sunset-gold/90 backdrop-blur-sm text-jungle-green font-semibold text-sm rounded-full shadow-lg">
                    {tour.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 
                  id={`tour-title-${tour.id}`}
                  className="text-xl lg:text-2xl font-display font-bold text-jungle-green mb-3 group-hover:text-ceylon-red transition-colors duration-300"
                >
                  {tour.name}
                </h3>

                <p 
                  id={`tour-description-${tour.id}`}
                  className="text-slate-lavender text-sm lg:text-base mb-4 leading-relaxed"
                >
                  {tour.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-jungle-green mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {tour.highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-neutral-sand/50 text-jungle-green text-xs rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Explore More Button */}
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleExploreMore(tour.id)}
                  className="w-full font-bold tracking-wide"
                  aria-label={`Explore more details about ${tour.name} tour package`}
                >
                  <svg 
                    className="w-5 h-5 mr-2" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Explore More
                </Button>
              </div>

              {/* Hover Glow Effect */}
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-green/10 via-transparent to-slate-lavender/10" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              </motion.div>

              {/* Floating Elements on Hover */}
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-green/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  y: [0, -10, 0],
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                className="absolute -bottom-2 -left-2 w-3 h-3 bg-slate-lavender/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  y: [0, 8, 0],
                  x: [0, -3, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default SelectTour;