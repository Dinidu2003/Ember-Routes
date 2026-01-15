import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DestinationCard from './DestinationCard';

const ChooseDestination = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const destinations = [
    {
      id: 1,
      name: "Sigiriya",
      slug: "sigiriya",
      category: "cultural",
      image: "https://images.pexels.com/photos/6045035/pexels-photo-6045035.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Home to the iconic Sigiriya Rock Fortress, an ancient palace atop a massive rock with spectacular views.",
      rating: 4.9,
      price: "From $45"
    },
    {
      id: 2,
      name: "Anuradhapura",
      slug: "anuradhapura",
      category: "cultural",
      image: "https://images.pexels.com/photos/14056229/pexels-photo-14056229.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "An ancient city with historical Buddhist temples, stupas, and ruins, a UNESCO World Heritage site.",
      rating: 4.7,
      price: "From $35"
    },
    {
      id: 3,
      name: "Galle",
      slug: "galle",
      category: "cultural",
      image: "https://images.pexels.com/photos/33052041/pexels-photo-33052041.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "A historic city known for its UNESCO-listed Galle Fort, with Dutch colonial architecture and vibrant streets.",
      rating: 4.7,
      price: "From $30"
    },
    {
      id: 4,
      name: "Polonnaruwa",
      slug: "polonnaruwa",
      category: "cultural",
      image: "https://images.pexels.com/photos/13764963/pexels-photo-13764963.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "A UNESCO World Heritage site with well-preserved ruins from Sri Lanka's medieval era, including temples and statues.",
      rating: 4.7,
      price: "From $38"
    },
    {
      id: 5,
      name: "Jaffna",
      slug: "jaffna",
      category: "cultural",
      image: "https://lakpura.com/cdn/shop/products/LK61120100-03-E-1280-720.jpg?v=1620984944&width=800",
      description: "A cultural destination in the north, rich in Tamil heritage, temples, and tranquil beaches.",
      rating: 4.6,
      price: "From $40"
    },
    {
      id: 6,
      name: "Ella",
      slug: "ella",
      category: "nature",
      image: "https://images.pexels.com/photos/4553621/pexels-photo-4553621.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "A small town surrounded by nature, with scenic hiking trails, waterfalls, and breathtaking viewpoints.",
      rating: 4.8,
      price: "From $30"
    },
    {
      id: 7,
      name: "Nuwara Eliya",
      slug: "nuwara-eliya",
      category: "nature",
      image: "https://images.pexels.com/photos/26576014/pexels-photo-26576014.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Known as \"Little England,\" it offers scenic tea plantations and cool, colonial-style charm.",
      rating: 4.8,
      price: "From $40"
    },
    {
      id: 8,
      name: "Gal Oya",
      slug: "gal-oya",
      category: "nature",
      image: "https://cdn.atrsafari.com/cdn/05explore/locations-and-lodges/asia/srilanka/gal-oya/0/stills/00page/01.jpg",
      description: "Unique boat safaris on Senanayake Samudraya reservoir, spotting swimming elephants and diverse wildlife.",
      rating: 4.6,
      price: "From $48"
    },
    {
      id: 9,
      name: "Mirissa",
      slug: "mirissa",
      category: "beach",
      image: "https://images.unsplash.com/photo-1544750040-4ea9b8a27d38?fm=jpg&q=60&w=800&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWlyaXNzYXxlbnwwfHwwfHx8MA%3D%3D",
      description: "A beach town famous for whale watching, laid-back vibes, and stunning beaches.",
      rating: 4.7,
      price: "From $35"
    },
    {
      id: 10,
      name: "Trincomalee",
      slug: "trincomalee",
      category: "beach",
      image: "https://djpadb6zmchmi.cloudfront.net/2020/04/3478-desktop-banner.jpg",
      description: "A coastal city with pristine beaches, historical temples, and Fort Frederick.",
      rating: 4.6,
      price: "From $40"
    },
    {
      id: 11,
      name: "Pasikuda",
      slug: "pasikuda",
      category: "beach",
      image: "https://pix10.agoda.net/hotelImages/1184817/-1/f5fe4ac82230565ab50ec0b172e4c23e.jpg?ca=0&ce=1&s=800x600",
      description: "Pristine beaches with calm, shallow waters perfect for swimming, snorkeling, and water sports.",
      rating: 4.6,
      price: "From $38"
    },
    {
      id: 12,
      name: "Tangalle",
      slug: "tangalle",
      category: "beach",
      image: "https://images.pexels.com/photos/16508229/pexels-photo-16508229.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "A peaceful coastal town with golden beaches, lagoons, and a tranquil atmosphere away from crowds.",
      rating: 4.5,
      price: "From $32"
    },
    {
      id: 13,
      name: "Negombo",
      slug: "negombo",
      category: "beach",
      image: "https://images.unsplash.com/photo-1581420456035-58b8efadcdea?fm=jpg&q=60&w=800&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmVnb21ib3xlbnwwfHwwfHx8MA%3D%3D",
      description: "A vibrant fishing town near the airport with beautiful beaches, Dutch colonial heritage, and fresh seafood.",
      rating: 4.4,
      price: "From $28"
    },
    {
      id: 14,
      name: "Wilpattu",
      slug: "wilpattu",
      category: "wildlife",
      image: "https://images.pexels.com/photos/8126089/pexels-photo-8126089.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Sri Lanka's largest national park, known for its leopards, elephants, and diverse wildlife in natural lakes.",
      rating: 4.7,
      price: "From $50"
    },
    {
      id: 15,
      name: "Yala",
      slug: "yala",
      category: "wildlife",
      image: "https://images.pexels.com/photos/10607669/pexels-photo-10607669.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Famous for having the highest density of leopards in the world, plus elephants, sloth bears, and diverse birdlife.",
      rating: 4.9,
      price: "From $55"
    },
    {
      id: 16,
      name: "Kandy",
      slug: "kandy",
      category: "cultural",
      image: "https://images.pexels.com/photos/739409/pexels-photo-739409.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "A cultural and religious hub, home to the Temple of the Tooth, surrounded by lush mountains and lakes.",
      rating: 4.8,
      price: "From $35"
    },
    {
      id: 17,
      name: "Colombo",
      slug: "colombo",
      category: "cultural",
      image: "https://images.pexels.com/photos/23338899/pexels-photo-23338899.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "The bustling capital, mixing modernity with colonial charm, featuring markets, shopping, and parks.",
      rating: 4.5,
      price: "From $25"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Destinations' },
    { id: 'cultural', label: 'Cultural' },
    { id: 'nature', label: 'Nature' },
    { id: 'beach', label: 'Beach' },
    { id: 'wildlife', label: 'Wildlife' }
  ];

  const filteredDestinations = activeFilter === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.category === activeFilter);

  return (
    <section id="choose-destination" className="py-20 px-6 bg-neutral-sand">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold text-jungle-green mb-6">
            Choose Your Destination
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto leading-relaxed">
            Discover the incredible diversity of Sri Lanka - from ancient kingdoms and sacred temples 
            to pristine beaches and wildlife sanctuaries. Each destination offers its own unique magic.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-slate-lavender text-white shadow-brand-glow'
                  : 'bg-white text-slate-lavender hover:bg-slate-lavender hover:text-white border border-slate-lavender/30'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Destinations Grid - 4 Per Row with Larger Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <AnimatePresence mode="wait">
            {filteredDestinations.map((destination, index) => (
              <DestinationCard
                key={`${activeFilter}-${destination.id}`}
                destination={destination}
                index={index}
                activeFilter={activeFilter}
              />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default ChooseDestination;