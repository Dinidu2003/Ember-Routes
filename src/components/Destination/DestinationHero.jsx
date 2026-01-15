import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, StarIcon, MapPinIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const DestinationHero = ({ slug }) => {
  const navigate = useNavigate();

  // Destination data (in a real app, this would come from an API or context)
  const destinationData = {
    'trincomalee': {
      name: 'Trincomalee',
      shortName: 'Trincomalee',
      description: 'Discover stunning beaches, historical temples, and unspoiled nature in the vibrant city of Trincomalee. A serene coastal gem with pristine waters and rich cultural heritage.',
      image: 'https://djpadb6zmchmi.cloudfront.net/2020/04/3478-desktop-banner.jpg',
      rating: 4.8,
      category: 'Serene Coastal Gem',
      location: 'Eastern Province, Sri Lanka',
      bestTime: 'March - September',
      duration: 'Full Day Experience'
    },
    'colombo': {
      name: 'Colombo',
      shortName: 'Colombo',
      description: 'Explore the dynamic blend of colonial charm and modern energy in Sri Lanka\'s bustling capital. A vibrant mix of old-world charm and modern living with historic landmarks and thriving culture.',
      image: 'https://images.pexels.com/photos/23338899/pexels-photo-23338899.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.7,
      category: 'Vibrant Capital',
      location: 'Western Province, Sri Lanka',
      bestTime: 'December - March',
      duration: 'Full Day Experience'
    },
    'galle': {
      name: 'Galle',
      shortName: 'Galle',
      description: 'Step back in time while exploring the historic Galle Fort and enjoy Sri Lanka\'s sun-kissed southern coastline. A UNESCO World Heritage city that seamlessly blends colonial-era history with natural beauty.',
      image: 'https://images.pexels.com/photos/33052041/pexels-photo-33052041.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.8,
      category: 'Coastal Heritage',
      location: 'Southern Province, Sri Lanka',
      bestTime: 'November - April',
      duration: 'Full Day Experience'
    },
    'kandy': {
      name: 'Kandy',
      shortName: 'Kandy',
      description: 'The cultural capital of Sri Lanka, nestled in lush hills and famous for the Temple of the Tooth. This UNESCO World Heritage city offers stunning views of Kandy Lake and surrounding mountainous landscapes.',
      image: 'https://images.pexels.com/photos/739409/pexels-photo-739409.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.8,
      category: 'Cultural Capital',
      location: 'Central Province, Sri Lanka',
      bestTime: 'December - April',
      duration: 'Full Day Experience'
    },
    'sigiriya': {
      name: 'Sigiriya – The Lion\'s Rock',
      shortName: 'Sigiriya',
      description: 'Discover Sri Lanka\'s ancient citadel and marvel at its engineering and art.',
      image: 'https://images.pexels.com/photos/6045035/pexels-photo-6045035.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.9,
      category: 'Cultural Heritage',
      location: 'Matale District, Central Province, Sri Lanka',
      bestTime: 'December - April',
      duration: 'Half Day Visit'
    },
    'temple-sacred-tooth-kandy': {
      name: 'Temple of the Sacred Tooth',
      shortName: 'Temple of Sacred Tooth',
      description: 'Sacred Buddhist temple housing a tooth relic of Buddha, located in the royal palace complex of Kandy. This golden-roofed temple is one of the most important pilgrimage sites for Buddhists worldwide.',
      image: '/kandy.webp',
      rating: 4.8,
      category: 'Religious & Cultural',
      location: 'Kandy, Central Province',
      bestTime: 'Year Round',
      duration: '2-3 Hours'
    },
    'mirissa': {
      name: 'Mirissa – The Ultimate Beach Escape',
      shortName: 'Mirissa',
      description: 'Relax on stunning beaches, spot whales, and enjoy the laid-back charm of Mirissa.',
      image: 'https://images.unsplash.com/photo-1544750040-4ea9b8a27d38?fm=jpg&q=60&w=1920&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWlyaXNzYXxlbnwwfHwwfHx8MA%3D%3D',
      rating: 4.9,
      category: 'Beach Paradise',
      location: 'Southern Province, Sri Lanka',
      bestTime: 'November - April',
      duration: 'Full Day Experience'
    },
    'nuwara-eliya': {
      name: 'Nuwara Eliya – Sri Lanka\'s Hill Country Paradise',
      shortName: 'Nuwara Eliya',
      description: 'Escape to cooler climes and colonial charm.',
      image: 'https://images.pexels.com/photos/26576014/pexels-photo-26576014.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.7,
      category: 'Hill Station',
      location: 'Central Province, Sri Lanka',
      bestTime: 'Year Round',
      duration: '2-3 Hours'
    },
    'anuradhapura': {
      name: 'Anuradhapura – Sri Lanka\'s Sacred City',
      shortName: 'Anuradhapura',
      description: 'Explore the ancient capital and home of Sri Lanka\'s most revered Buddhist sites.',
      image: 'https://images.pexels.com/photos/14056229/pexels-photo-14056229.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.8,
      category: 'Sacred Ancient City',
      location: 'North Central Province, Sri Lanka',
      bestTime: 'May - September',
      duration: 'Full Day Experience'
    },
    'ella': {
      name: 'Ella – Sri Lanka\'s Scenic Hilltop Retreat',
      shortName: 'Ella',
      description: 'Hike through lush landscapes, explore waterfalls, and embrace the cool mountain breeze in Ella.',
      image: 'https://images.pexels.com/photos/4553621/pexels-photo-4553621.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.8,
      category: 'Hill Station',
      location: 'Uva Province, Sri Lanka',
      bestTime: 'December - March',
      duration: 'Full Day Experience'
    },
    'jaffna': {
      name: 'Jaffna – A Cultural and Coastal Gem',
      shortName: 'Jaffna',
      description: 'Discover the rich Tamil heritage, historic temples, and serene coastal beauty of Jaffna.',
      image: 'https://lakpura.com/cdn/shop/products/LK61120100-03-E-1280-720.jpg?v=1620984944&width=1920',
      rating: 4.6,
      category: 'Cultural Heritage',
      location: 'Northern Province, Sri Lanka',
      bestTime: 'December - April',
      duration: 'Full Day Experience'
    },
    'hikkaduwa': {
      name: 'Hikkaduwa – A Vibrant Beach Escape',
      shortName: 'Hikkaduwa',
      description: 'Dive into the crystal-clear waters, explore colorful coral reefs, and enjoy the lively atmosphere of Hikkaduwa.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80',
      rating: 4.5,
      category: 'Beach Paradise',
      location: 'Southern Province, Sri Lanka',
      bestTime: 'November - April',
      duration: 'Full Day Experience'
    },
    'polonnaruwa': {
      name: 'Polonnaruwa – Sri Lanka\'s Ancient City of Ruins',
      shortName: 'Polonnaruwa',
      description: 'Step back in time and explore the historical wonders of Sri Lanka\'s medieval capital.',
      image: 'https://images.pexels.com/photos/13764963/pexels-photo-13764963.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.8,
      category: 'Ancient Heritage',
      location: 'North Central Province, Sri Lanka',
      bestTime: 'May - October',
      duration: 'Full Day Experience'
    },
    'wilpattu': {
      name: 'Wilpattu National Park',
      shortName: 'Wilpattu',
      description: 'Experience Sri Lanka\'s largest national park, home to leopards, elephants, and unique natural lakes.',
      image: 'https://images.pexels.com/photos/8126089/pexels-photo-8126089.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.7,
      category: 'Wildlife Safari',
      location: 'North Western Province, Sri Lanka',
      bestTime: 'February - October',
      duration: 'Half Day Safari'
    },
    'yala': {
      name: 'Yala National Park',
      shortName: 'Yala',
      description: 'Discover the world\'s highest density of leopards in Sri Lanka\'s most famous wildlife park.',
      image: 'https://images.pexels.com/photos/10607669/pexels-photo-10607669.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.9,
      category: 'Wildlife Safari',
      location: 'Southern Province, Sri Lanka',
      bestTime: 'February - July',
      duration: 'Half Day Safari'
    },
    'gal-oya': {
      name: 'Gal Oya National Park',
      shortName: 'Gal Oya',
      description: 'Witness swimming elephants on unique boat safaris around Sri Lanka\'s largest reservoir.',
      image: 'https://cdn.atrsafari.com/cdn/05explore/locations-and-lodges/asia/srilanka/gal-oya/0/stills/00page/01.jpg',
      rating: 4.6,
      category: 'Wildlife Safari',
      location: 'Eastern Province, Sri Lanka',
      bestTime: 'March - September',
      duration: 'Half Day Safari'
    },
    'pasikuda': {
      name: 'Pasikuda Beach',
      shortName: 'Pasikuda',
      description: 'Relax on pristine beaches with incredibly calm, shallow waters perfect for swimming and water sports.',
      image: 'https://pix10.agoda.net/hotelImages/1184817/-1/f5fe4ac82230565ab50ec0b172e4c23e.jpg?ca=0&ce=1&s=1920x1080',
      rating: 4.6,
      category: 'Beach Paradise',
      location: 'Eastern Province, Sri Lanka',
      bestTime: 'April - October',
      duration: 'Full Day Experience'
    },
    'tangalle': {
      name: 'Tangalle',
      shortName: 'Tangalle',
      description: 'Escape to peaceful beaches, tranquil lagoons, and authentic coastal charm away from crowds.',
      image: 'https://images.pexels.com/photos/16508229/pexels-photo-16508229.jpeg?auto=compress&cs=tinysrgb&w=1920',
      rating: 4.5,
      category: 'Beach Paradise',
      location: 'Southern Province, Sri Lanka',
      bestTime: 'November - April',
      duration: 'Full Day Experience'
    },
    'negombo': {
      name: 'Negombo',
      shortName: 'Negombo',
      description: 'Experience vibrant fishing culture, colonial heritage, and beautiful beaches near the airport.',
      image: 'https://images.unsplash.com/photo-1581420456035-58b8efadcdea?fm=jpg&q=60&w=1920&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmVnb21ib3xlbnwwfHwwfHx8MA%3D%3D',
      rating: 4.4,
      category: 'Coastal City',
      location: 'Western Province, Sri Lanka',
      bestTime: 'December - March',
      duration: 'Half Day Experience'
    }
  };

  const destination = destinationData[slug] || destinationData['trincomalee'];

  const goBack = () => {
    navigate('/destinations');
  };

  const scrollToExperiences = () => {
    const element = document.getElementById('experiences');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('${destination.image}')` }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20"></div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onClick={goBack}
        className="absolute top-24 left-6 z-20 flex items-center gap-2 bg-white/90 text-jungle-green px-4 py-2 rounded-full font-semibold hover:bg-white transition-all duration-300 backdrop-blur-sm"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Destinations
      </motion.button>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-6 py-2 bg-sunset-gold/90 text-jungle-green font-semibold rounded-full backdrop-blur-sm">
            {destination.category}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
        >
          {destination.name}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl lg:text-2xl mb-8 text-neutral-sand/95 leading-relaxed max-w-4xl mx-auto"
        >
          {destination.description}
        </motion.p>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-4xl mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <StarIcon className="w-6 h-6 text-sunset-gold mx-auto mb-2" />
            <div className="font-bold text-lg">{destination.rating}</div>
            <div className="text-sm opacity-80">Rating</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <MapPinIcon className="w-6 h-6 text-sunset-gold mx-auto mb-2" />
            <div className="font-semibold text-sm">{destination.location.split(',')[0]}</div>
            <div className="text-xs opacity-80">Location</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🌤️</div>
            <div className="font-semibold text-sm">{destination.bestTime}</div>
            <div className="text-xs opacity-80">Best Time</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">⏱️</div>
            <div className="font-semibold text-sm">{destination.duration}</div>
            <div className="text-xs opacity-80">Duration</div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex justify-center"
        >
          <Button variant="primary" className="px-8 py-4 text-lg" onClick={scrollToExperiences}>
            Explore Experiences
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default DestinationHero;