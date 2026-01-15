import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectCoverflow } from 'swiper/modules';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerText } from '../../hooks/animations';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const packages = [
  {
    id: 1,
    title: 'Luxury Cultural Heritage Tour',
    type: 'Luxury',
    duration: '7 Days / 6 Nights',
    price: 1299,
    originalPrice: 1599,
    image: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&h=600&fit=crop',
    highlights: ['Private Guide', '5-Star Hotels', 'Cultural Sites', 'Gourmet Dining'],
    destinations: ['Sigiriya', 'Kandy', 'Galle', 'Colombo'],
    rating: 4.9,
    reviews: 234,
    discount: 19
  },
  {
    id: 2,
    title: 'Adventure Seeker\'s Tour',
    type: 'Adventure',
    duration: '10 Days / 9 Nights',
    price: 899,
    originalPrice: 1099,
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
    highlights: ['White Water Rafting', 'Rock Climbing', 'Wildlife Safari', 'Hiking'],
    destinations: ['Ella', 'Yala', 'Adam\'s Peak', 'Kitulgala'],
    rating: 4.8,
    reviews: 187,
    discount: 18
  },
  {
    id: 3,
    title: 'Romantic Honeymoon Tour',
    type: 'Honeymoon',
    duration: '5 Days / 4 Nights',
    price: 799,
    originalPrice: 999,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
    highlights: ['Beach Resort', 'Couples Spa', 'Private Dining', 'Sunset Cruise'],
    destinations: ['Mirissa', 'Unawatuna', 'Bentota'],
    rating: 4.9,
    reviews: 156,
    discount: 20
  },
  {
    id: 4,
    title: 'Budget Explorer\'s Tour',
    type: 'Budget',
    duration: '8 Days / 7 Nights',
    price: 449,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop',
    highlights: ['Local Transport', 'Guesthouses', 'Street Food Tours', 'Group Activities'],
    destinations: ['Kandy', 'Ella', 'Galle', 'Negombo'],
    rating: 4.6,
    reviews: 298,
    discount: 25
  },
  {
    id: 5,
    title: 'Wildlife & Nature Tour',
    type: 'Wildlife',
    duration: '6 Days / 5 Nights',
    price: 699,
    originalPrice: 849,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop',
    highlights: ['Safari Tours', 'Bird Watching', 'Nature Walks', 'Photography'],
    destinations: ['Yala', 'Udawalawe', 'Sinharaja', 'Minneriya'],
    rating: 4.7,
    reviews: 143,
    discount: 18
  }
];

export default function PackagesSlider() {
  const swiperRef = useRef(null);
  const navigate = useNavigate();
  const titleRef = useStaggerText(0.2);
  const containerRef = useFadeUp(0.4);

  const getTypeColor = (type) => {
    switch (type) {
      case 'Luxury': return 'bg-gradient-to-r from-sunset-gold to-sunset-gold/80';
      case 'Adventure': return 'bg-gradient-to-r from-ceylon-red to-deep-coral-red';
      case 'Honeymoon': return 'bg-gradient-to-r from-slate-lavender to-slate-lavender/80';
      case 'Budget': return 'bg-gradient-to-r from-jungle-green to-jungle-green/80';
      case 'Wildlife': return 'bg-gradient-to-r from-jungle-green to-jungle-green/80';
      default: return 'bg-gradient-to-r from-slate-lavender to-slate-lavender/80';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-coconut-white to-neutral-sand overflow-hidden relative">
      {/* Decorative Image */}
      <motion.div
        className="absolute top-0 right-0 w-48 h-48 lg:w-64 lg:h-64 opacity-60 pointer-events-none z-0"
        initial={{ opacity: 0, x: 50, y: -50 }}
        whileInView={{ opacity: 0.6, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <img
          src={`${process.env.PUBLIC_URL}/dec1.png`}
          alt="Decorative element"
          className="w-full h-full object-contain"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Explore Our Tours
          </motion.h2>
          <motion.p
            className="text-lg text-jungle-green max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Carefully curated tours designed to give you the perfect Sri Lankan experience
          </motion.p>
        </div>

        {/* Swiper Container */}
        <motion.div
          ref={containerRef}
          className="relative"
        >
          <Swiper
            ref={swiperRef}
            modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              el: '.swiper-pagination-custom',
              clickable: true,
            }}
            effect="coverflow"
            coverflowEffect={{
              rotate: 10,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 2.5,
              },
              1280: {
                slidesPerView: 3,
              },
            }}
            className="pb-16"
          >
            {packages.map((pkg, index) => (
              <SwiperSlide key={pkg.id}>
                <motion.div
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-premium transition-all duration-500 h-[600px]"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 via-transparent to-transparent" />
                    
                    {/* Package Type Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-4 py-2 ${getTypeColor(pkg.type)} text-white rounded-full text-sm font-semibold shadow-lg`}>
                        {pkg.type}
                      </span>
                    </div>

                    {/* Discount Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-2 bg-red-500 text-white rounded-full text-sm font-bold shadow-lg">
                        -{pkg.discount}%
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="absolute bottom-4 left-4 flex items-center bg-white/90 backdrop-blur-sm rounded-full px-3 py-2">
                      <svg className="w-4 h-4 text-sunset-gold fill-current mr-1" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm font-semibold text-jungle-green">{pkg.rating}</span>
                      <span className="text-xs text-jungle-green/70 ml-1">({pkg.reviews})</span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex flex-col h-[336px]">
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-jungle-green mb-2 group-hover:text-slate-lavender transition-colors duration-300">
                        {pkg.title}
                      </h3>
                      
                      <p className="text-jungle-green/70 text-sm mb-4 flex items-center">
                        <svg className="w-4 h-4 mr-2 text-sunset-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {pkg.duration}
                      </p>

                      {/* Highlights */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-jungle-green mb-2">Package Highlights:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {pkg.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-center text-xs text-jungle-green/70">
                              <svg className="w-3 h-3 mr-1 text-ceylon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {highlight}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Destinations */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-jungle-green mb-2">Destinations:</h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.destinations.map((dest, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-slate-lavender/10 text-slate-lavender text-xs rounded-full"
                            >
                              {dest}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Price and Action */}
                    <div className="border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-slate-lavender">
                              ${pkg.price}
                            </span>
                            <span className="text-lg text-gray-400 line-through">
                              ${pkg.originalPrice}
                            </span>
                          </div>
                          <p className="text-xs text-jungle-green/70">per person</p>
                        </div>
                      </div>
                      
                      <motion.button
                        className="w-full btn-primary"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Book Now
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              className="swiper-button-prev-custom w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-slate-lavender hover:bg-slate-lavender hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <div className="swiper-pagination-custom flex gap-2"></div>

            <motion.button
              className="swiper-button-next-custom w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-slate-lavender hover:bg-slate-lavender hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Custom Styles for Swiper */}
      <style jsx global>{`
        .swiper-pagination-custom {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
        }
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(138, 145, 181, 0.3);
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          background: #8A91B5;
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}