import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CalendarIcon, 
  UserGroupIcon, 
  CurrencyDollarIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

const HotelBooking = ({ hotel }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const handleBooking = () => {
    // In a real app, this would handle the booking
    alert(`Booking request for ${hotel.name}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\nRooms: ${rooms}`);
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const nights = calculateNights();
  const pricePerNight = parseInt(hotel.price.replace('$', ''));
  const totalPrice = nights * pricePerNight * rooms;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-2xl sticky top-24 border-2 border-emerald-green/20"
    >
      {/* Price Header */}
      <div className="bg-gradient-to-r from-forest-green to-emerald-green text-white p-6 rounded-xl mb-6">
        <div className="flex items-baseline gap-2">
          <CurrencyDollarIcon className="w-8 h-8" />
          <span className="text-4xl font-bold">{hotel.price.replace('$', '')}</span>
          <span className="text-lg opacity-90">/ night</span>
        </div>
      </div>

      {/* Booking Form */}
      <div className="space-y-4">
        {/* Check-in */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-dark-gray mb-2">
            <CalendarIcon className="w-4 h-4 text-forest-green" />
            Check-in
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-neutral-sand/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-transparent transition-all"
          />
        </div>

        {/* Check-out */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-dark-gray mb-2">
            <CalendarIcon className="w-4 h-4 text-forest-green" />
            Check-out
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-neutral-sand/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-transparent transition-all"
          />
        </div>

        {/* Guests & Rooms */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-dark-gray mb-2">
              <UserGroupIcon className="w-4 h-4 text-forest-green" />
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-neutral-sand/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-transparent transition-all cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-dark-gray mb-2 block">
              Rooms
            </label>
            <select
              value={rooms}
              onChange={(e) => setRooms(parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-neutral-sand/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-green focus:border-transparent transition-all cursor-pointer"
            >
              {[1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Room' : 'Rooms'}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Summary */}
        {nights > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-light-gray rounded-xl p-4 space-y-2"
          >
            <div className="flex justify-between text-sm text-medium-gray">
              <span>${pricePerNight} × {nights} {nights === 1 ? 'night' : 'nights'} × {rooms} {rooms === 1 ? 'room' : 'rooms'}</span>
              <span>${totalPrice}</span>
            </div>
            <div className="border-t border-neutral-sand/50 pt-2 flex justify-between font-bold text-dark-gray">
              <span>Total</span>
              <span className="text-2xl text-forest-green">${totalPrice}</span>
            </div>
          </motion.div>
        )}

        {/* Book Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleBooking}
          disabled={!checkIn || !checkOut}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 ${
            checkIn && checkOut
              ? 'bg-gradient-to-r from-crimson-red to-coral-red text-white hover:shadow-xl'
              : 'bg-neutral-sand text-medium-gray cursor-not-allowed'
          }`}
        >
          {checkIn && checkOut ? 'Book Now' : 'Select Dates'}
        </motion.button>

        {/* Contact Options */}
        <div className="pt-4 border-t border-neutral-sand/50 space-y-3">
          <p className="text-sm text-center text-medium-gray mb-3">
            Need help with your booking?
          </p>
          <div className="grid grid-cols-2 gap-3">
            <a
              href="tel:+94112345678"
              className="flex items-center justify-center gap-2 py-2 px-3 bg-light-gray hover:bg-emerald-green/10 rounded-lg text-forest-green text-sm font-medium transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>Call</span>
            </a>
            <a
              href="mailto:info@emberroutes.com"
              className="flex items-center justify-center gap-2 py-2 px-3 bg-light-gray hover:bg-emerald-green/10 rounded-lg text-forest-green text-sm font-medium transition-colors"
            >
              <EnvelopeIcon className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HotelBooking;
