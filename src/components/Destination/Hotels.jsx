import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { StarIcon, WifiIcon, TruckIcon, SwimmingPoolIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const Hotels = () => {
  const navigate = useNavigate();

  const hotels = [
    {
      id: 1,
      name: "Heritance Kandalama",
      location: "Dambulla",
      rating: 4.8,
      price: "$285",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Eco-luxury resort built into a cliff face with stunning lake views",
      amenities: ["Pool", "Spa", "WiFi", "Restaurant"],
      category: "Luxury"
    },
    {
      id: 2,
      name: "Taru Villas - Lake Lodge",
      location: "Yala",
      rating: 4.9,
      price: "$195",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Intimate safari lodge perfect for wildlife enthusiasts",
      amenities: ["Safari", "Pool", "WiFi", "Bar"],
      category: "Safari"
    },
    {
      id: 3,
      name: "Amangalla",
      location: "Galle Fort",
      rating: 4.7,
      price: "$450",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Historic colonial hotel within the UNESCO Galle Fort",
      amenities: ["Spa", "Pool", "WiFi", "Heritage"],
      category: "Heritage"
    },
    {
      id: 4,
      name: "Tea Bush Hotel",
      location: "Ella",
      rating: 4.6,
      price: "$125",
      image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Boutique hotel surrounded by tea plantations",
      amenities: ["Views", "WiFi", "Restaurant", "Garden"],
      category: "Boutique"
    },
    {
      id: 5,
      name: "Cape Weligama",
      location: "Weligama",
      rating: 4.8,
      price: "$320",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Clifftop resort with panoramic ocean views",
      amenities: ["Beach", "Pool", "Spa", "WiFi"],
      category: "Beach"
    },
    {
      id: 6,
      name: "Ulagalla Resort",
      location: "Anuradhapura",
      rating: 4.5,
      price: "$210",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Converted mansion with modern luxury amenities",
      amenities: ["Pool", "Spa", "WiFi", "History"],
      category: "Resort"
    }
  ];

  const getAmenityIcon = (amenity) => {
    const icons = {
      WiFi: <WifiIcon className="w-4 h-4" />,
      Pool: <SwimmingPoolIcon className="w-4 h-4" />,
      Car: <TruckIcon className="w-4 h-4" />,
    };
    return icons[amenity] || <div className="w-4 h-4 bg-sunset-gold rounded-full"></div>;
  };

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
            Luxury Accommodations
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Stay in carefully selected hotels that perfectly complement your Sri Lankan adventure, 
            from heritage properties to eco-luxury resorts
          </p>
        </motion.div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-500 group"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-sunset-gold text-jungle-green px-3 py-2 rounded-full font-bold shadow-lg">
                  {hotel.price}/night
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-slate-lavender/90 text-white px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
                  {hotel.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-display font-bold text-jungle-green group-hover:text-slate-lavender transition-colors duration-300">
                      {hotel.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      <StarIcon className="w-4 h-4 text-sunset-gold fill-current" />
                      <span className="text-sm font-semibold text-jungle-green">
                        {hotel.rating}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-lavender/70 font-medium">
                    📍 {hotel.location}
                  </p>
                </div>

                {/* Description */}
                <p className="text-slate-lavender/80 mb-4 text-sm leading-relaxed">
                  {hotel.description}
                </p>

                {/* Amenities */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.map((amenity, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1 bg-neutral-sand px-3 py-1 rounded-full text-xs font-medium text-slate-lavender"
                      >
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => navigate('/contact')}
                  >
                    Book Now
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1">
                    Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="secondary" className="px-8">
            View All Hotels
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hotels;