import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { StarIcon, MapPinIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

const HotelDetailHero = ({ hotel }) => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on scroll
      gsap.to(imageRef.current, {
        y: 100,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <div 
          ref={imageRef}
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url('${hotel.image}')` }}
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
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          navigate(-1);
        }}
        className="absolute top-24 left-6 z-20 flex items-center gap-2 bg-white/90 text-jungle-green px-4 py-2 rounded-full font-semibold hover:bg-white transition-all duration-300 backdrop-blur-sm cursor-pointer"
        style={{ pointerEvents: 'auto' }}
      >
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Hotels
      </motion.button>

      {/* Content - Centered */}
      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-6 py-2 bg-emerald-green/90 text-white font-semibold rounded-full backdrop-blur-sm">
            {hotel.category} • {hotel.destinationName}
          </span>
        </motion.div>

        {/* Hotel Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
        >
          {hotel.name.split(' ').slice(0, -1).join(' ')}
          {hotel.name.split(' ').length > 1 && (
            <>
              <br />
              <span className="bg-gradient-to-r from-sunset-gold via-slate-lavender to-ceylon-red bg-clip-text text-transparent">
                {hotel.name.split(' ').slice(-1)[0]}
              </span>
            </>
          )}
          {hotel.name.split(' ').length === 1 && (
            <span className="bg-gradient-to-r from-sunset-gold via-slate-lavender to-ceylon-red bg-clip-text text-transparent">
              {hotel.name}
            </span>
          )}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl lg:text-2xl mb-8 text-neutral-sand/95 leading-relaxed max-w-4xl mx-auto"
        >
          {hotel.description}
        </motion.p>

        {/* Info Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {/* Rating */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <StarIcon className="w-5 h-5 text-sunset-gold" />
            <span className="text-white font-bold text-lg">{hotel.rating}</span>
            <span className="text-white/80 text-sm">/5</span>
          </div>

          {/* Location */}
          {hotel.distance && (
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <MapPinIcon className="w-5 h-5 text-coral-red" />
              <span className="text-white text-sm">{hotel.distance}</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 bg-crimson-red/90 backdrop-blur-sm px-4 py-2 rounded-full">
            <CurrencyDollarIcon className="w-5 h-5 text-white" />
            <span className="text-white font-bold text-xl">{hotel.price.replace('$', '')}</span>
            <span className="text-white/90 text-sm">per night</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HotelDetailHero;
