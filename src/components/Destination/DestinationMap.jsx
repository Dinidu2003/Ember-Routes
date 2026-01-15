import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPinIcon,
  ClockIcon,
  CameraIcon,
  UserGroupIcon,
  StarIcon,
  TruckIcon
} from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const DestinationMap = ({ slug }) => {
  // Location data for each destination
  const locationData = {
    'trincomalee': {
      name: 'Trincomalee',
      image: 'https://djpadb6zmchmi.cloudfront.net/2020/04/3478-desktop-banner.jpg',
      coordinates: { lat: 8.5658, lng: 81.2278 },
      address: 'Trincomalee, Eastern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Anuradhapura', distance: '132 km', time: '3.5 hrs' },
        { name: 'Colombo', distance: '257 km', time: '5 hrs' },
        { name: 'Batticaloa', distance: '120 km', time: '2.5 hrs' },
        { name: 'Nilaveli', distance: '17 km', time: '30 min' }
      ],
      transportation: [
        '🚗 Private vehicle (recommended)',
        '🚆 Train – Direct services from Colombo and Kandy',
        '🚌 Public buses',
        '✈️ China Bay Airport – Domestic flights from Colombo'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126481.5!2d81.2278!3d8.5658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afb85f02b8e7f85%3A0x29c8c55a2c4f0f6a!2sTrincomalee!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'colombo': {
      name: 'Colombo',
      image: 'https://images.pexels.com/photos/23338899/pexels-photo-23338899.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 6.9271, lng: 79.8612 },
      address: 'Colombo, Western Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Negombo', distance: '35 km', time: '45 min' },
        { name: 'Galle', distance: '119 km', time: '2-2.5 hrs' },
        { name: 'Kandy', distance: '115 km', time: '3 hrs' },
        { name: 'Anuradhapura', distance: '205 km', time: '4.5 hrs' }
      ],
      transportation: [
        '🚗 Private vehicle (recommended)',
        '🚆 Train – Direct services to Kandy, Galle, Matara',
        '🚌 Public buses',
        '✈️ Bandaranaike International Airport (CMB)'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.6!2d79.8612!3d6.9271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'galle': {
      name: 'Galle',
      image: 'https://images.pexels.com/photos/33052041/pexels-photo-33052041.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 6.0325, lng: 80.2207 },
      address: 'Galle, Southern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Hikkaduwa', distance: '19 km', time: '30 min' },
        { name: 'Matara', distance: '42 km', time: '1 hr' },
        { name: 'Colombo', distance: '119 km', time: '2 hrs' },
        { name: 'Unawatuna', distance: '5 km', time: '10 min' }
      ],
      transportation: [
        '🚗 Private vehicle (recommended)',
        '🚆 Train – Scenic coastal route',
        '🚌 Public buses',
        '🚖 Taxi/Ride-sharing'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126629.5!2d80.2207!3d6.0325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173bb6932fcc3%3A0x506e13e8c56ca1f4!2sGalle!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'kandy': {
      name: 'Kandy',
      image: 'https://images.pexels.com/photos/739409/pexels-photo-739409.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 7.2906, lng: 80.6337 },
      address: 'Kandy, Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Peradeniya', distance: '7 km', time: '15 min' },
        { name: 'Katugastota', distance: '5 km', time: '10 min' },
        { name: 'Gampola', distance: '20 km', time: '35 min' },
        { name: 'Nuwara Eliya', distance: '76 km', time: '2 hr 15 min' }
      ],
      transportation: [
        'Private Vehicle (recommended)',
        'Train from Colombo / Badulla Line', 
        'Public Bus',
        'Taxi & Ride Services'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126309.6!2d80.6337!3d7.2906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae368c742154a43%3A0xdf4d2fb9f6d7e6a!2sKandy!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'sigiriya-rock-fortress': {
      name: 'Sigiriya Rock Fortress',
      image: 'https://images.pexels.com/photos/6045035/pexels-photo-6045035.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 7.9570, lng: 80.7603 },
      address: 'Sigiriya, Matale District, Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Dambulla', distance: '19 km', time: '25 min' },
        { name: 'Habarana', distance: '15 km', time: '20 min' },
        { name: 'Polonnaruwa', distance: '52 km', time: '1h 15min' },
        { name: 'Kandy', distance: '85 km', time: '2h 30min' }
      ],
      transportation: [
        'Private vehicle (recommended)',
        'Tuk-tuk from nearby towns', 
        'Tour bus packages',
        'Train to Habarana + transfer'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126297.2!2d80.7603!3d7.9570!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afcf6b4c1f9f000%3A0x2c69e5d1b1e0c8d8!2sSigiriya!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'temple-sacred-tooth-kandy': {
      name: 'Temple of the Sacred Tooth',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      coordinates: { lat: 7.2936, lng: 80.6414 },
      address: 'Temple Street, Kandy, Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Kandy City Center', distance: '0.5 km', time: '5 min' },
        { name: 'Peradeniya', distance: '8 km', time: '15 min' },
        { name: 'Nuwara Eliya', distance: '77 km', time: '2h 30min' },
        { name: 'Colombo', distance: '115 km', time: '3h' }
      ],
      transportation: [
        'Walking from Kandy city',
        'Tuk-tuk within city',
        'Train to Kandy station',
        'Bus from major cities'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126309.5!2d80.6414!3d7.2936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae368c742154a43%3A0xf0ab8f8f5f6f5f6f!2sTemple%20of%20the%20Sacred%20Tooth%20Relic!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'mirissa': {
      name: 'Mirissa',
      image: 'https://images.unsplash.com/photo-1544750040-4ea9b8a27d38?fm=jpg&q=60&w=1920&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWlyaXNzYXxlbnwwfHwwfHx8MA%3D%3D',
      coordinates: { lat: 5.9486, lng: 80.4333 },
      address: 'Mirissa, Southern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Weligama', distance: '10 km', time: '15 min' },
        { name: 'Galle', distance: '30 km', time: '1 hr' },
        { name: 'Matara', distance: '26 km', time: '45 min' },
        { name: 'Colombo', distance: '160 km', time: '3.5 hrs' }
      ],
      transportation: [
        '🚗 Private vehicle (recommended) – The most convenient way to reach Mirissa from Colombo, Galle, or Weligama.',
        '🚌 Public buses – Buses run regularly from Colombo and Matara to Mirissa.',
        '🚆 Train – Mirissa has no direct train station, but the closest station is Weligama (10 km away), which connects to Colombo and other major cities.',
        '✈️ Koggala Airport – Located about 30 km from Mirissa, ideal for domestic flights.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126887.8!2d80.4333!3d5.9486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae138d151937cd9%3A0x4a5e8f1c35c5b1d1!2sMirissa!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'sigiriya': {
      name: 'Sigiriya',
      image: 'https://images.pexels.com/photos/6045035/pexels-photo-6045035.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 7.957, lng: 80.7603 },
      address: 'Sigiriya, Matale District, Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Dambulla', distance: '19 km', time: '25 min' },
        { name: 'Habarana', distance: '15 km', time: '20 min' },
        { name: 'Polonnaruwa', distance: '52 km', time: '1h 15min' },
        { name: 'Kandy', distance: '85 km', time: '2h 30min' }
      ],
      transportation: [
        'Private vehicle – Recommended for convenience.',
        'Tuk-tuk – Available from nearby towns.',
        'Tour bus – Common for group tours.',
        'Train to Habarana – 15 min transfer.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126297.2!2d80.7603!3d7.9570!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afcf6b4c1f9f000%3A0x2c69e5d1b1e0c8d8!2sSigiriya!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'nuwara-eliya': {
      name: 'Nuwara Eliya',
      image: 'https://images.pexels.com/photos/26576014/pexels-photo-26576014.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 6.9656, lng: 80.7835 },
      address: 'Nuwara Eliya, Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Kandy', distance: '75 km', time: '2.5 hours' },
        { name: 'Colombo', distance: '180 km', time: '4 hours' },
        { name: 'Hatton', distance: '47 km', time: '1.5 hours' },
        { name: 'Ella', distance: '90 km', time: '2.5 hours' }
      ],
      transportation: [
        'Private vehicle – The most convenient option.',
        'Train – The scenic Kandy to Nuwara Eliya route.',
        'Bus – Available from Colombo and Kandy.',
        'Taxi – Available for direct transfers.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126448.7!2d80.7835!3d6.9656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae38055f89f49e1%3A0x6f8c8f8f6f8f8f8f!2sNuwara%20Eliya!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'anuradhapura': {
      name: 'Anuradhapura',
      image: 'https://images.pexels.com/photos/14056229/pexels-photo-14056229.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 8.3142, lng: 80.4091 },
      address: 'Anuradhapura, North Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Mihintale', distance: '12 km', time: '20 min' },
        { name: 'Dambulla', distance: '74 km', time: '1.5 hours' },
        { name: 'Sigiriya', distance: '85 km', time: '1.5 hours' },
        { name: 'Kandy', distance: '135 km', time: '3 hours' }
      ],
      transportation: [
        'Private vehicle – Recommended for flexibility.',
        'Tuk-tuk – Available for short-distance travel within the city.',
        'Train – The Anuradhapura Railway Station connects to major cities like Colombo.',
        'Bus – Frequent buses connect Anuradhapura with Colombo, Kandy, and other cities.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126060.4!2d80.4091!3d8.3142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afcc7e38e8888f%3A0x9f9f9f9f9f9f9f9f!2sAnuradhapura!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'ella': {
      name: 'Ella',
      image: 'https://images.pexels.com/photos/4553621/pexels-photo-4553621.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 6.865, lng: 81.027 },
      address: 'Ella, Uva Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Badulla', distance: '27 km', time: '45 min' },
        { name: 'Nuwara Eliya', distance: '60 km', time: '2 hours' },
        { name: 'Kandy', distance: '120 km', time: '4 hours' }
      ],
      transportation: [
        'Private vehicle – Most convenient for accessing Ella and surrounding locations.',
        'Train – The Kandy to Ella train route is one of the most scenic in the world.',
        'Bus – Buses are available from Colombo and Kandy.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126728.2!2d81.027!3d6.865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae461e8c8c8c8c8%3A0x8e8e8e8e8e8e8e8e!2sElla!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'jaffna': {
      name: 'Jaffna',
      image: 'https://lakpura.com/cdn/shop/products/LK61120100-03-E-1280-720.jpg?v=1620984944&width=1920',
      coordinates: { lat: 9.6695, lng: 80.0221 },
      address: 'Jaffna, Northern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Kilinochchi', distance: '50 km', time: '1 hour' },
        { name: 'Vavuniya', distance: '130 km', time: '3 hours' },
        { name: 'Trincomalee', distance: '180 km', time: '4 hours' }
      ],
      transportation: [
        'Private vehicle – Recommended for comfort and convenience.',
        'Train – Jaffna has a railway station connecting to Colombo and Anuradhapura.',
        'Bus – Regular buses from Colombo to Jaffna.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125267.8!2d80.0221!3d9.6695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe5407b8f1b8f1%3A0x1a2b3c4d5e6f7g8h!2sJaffna!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'hikkaduwa': {
      name: 'Hikkaduwa',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      coordinates: { lat: 6.1026, lng: 80.1200 },
      address: 'Hikkaduwa, Southern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Galle', distance: '17 km', time: '25 min' },
        { name: 'Bentota', distance: '35 km', time: '50 min' },
        { name: 'Colombo', distance: '98 km', time: '2 hours' }
      ],
      transportation: [
        'Private vehicle – Ideal for quick access and convenience.',
        'Bus – Regular buses run between Colombo and Hikkaduwa.',
        'Train – The Colombo to Galle line also passes through Hikkaduwa.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126569.8!2d80.1200!3d6.1026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173bb6932fcc3%3A0x2f3f4f5f6f7f8f9f!2sHikkaduwa!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'polonnaruwa': {
      name: 'Polonnaruwa',
      image: 'https://images.pexels.com/photos/13764963/pexels-photo-13764963.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 7.9385, lng: 81.0131 },
      address: 'Polonnaruwa, North Central Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Sigiriya', distance: '50 km', time: '1.5 hours' },
        { name: 'Habarana', distance: '20 km', time: '30 min' },
        { name: 'Dambulla', distance: '55 km', time: '1.5 hours' }
      ],
      transportation: [
        'Private vehicle – The easiest and most comfortable way to explore Polonnaruwa and its surroundings.',
        'Bus – Public buses connect Polonnaruwa with major cities like Kandy and Colombo.',
        'Train – The nearest railway station is in Habarana, with further transport available to Polonnaruwa.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126302.1!2d81.0131!3d7.9385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afcc7e38e8888f%3A0x1b2c3d4e5f6g7h8i!2sPolonnaruwa!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'wilpattu': {
      name: 'Wilpattu National Park',
      image: 'https://images.pexels.com/photos/8126089/pexels-photo-8126089.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 8.4878, lng: 80.0382 },
      address: 'Wilpattu National Park, North Western Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Anuradhapura', distance: '30 km', time: '45 min' },
        { name: 'Puttalam', distance: '50 km', time: '1 hour' },
        { name: 'Mannar', distance: '60 km', time: '1.5 hours' }
      ],
      transportation: [
        'Private vehicle – Best option for safari and park access.',
        'Bus – Public buses to Nochchiyagama, then arrange park transport.',
        'Safari jeep – Most lodges and camps arrange transportation to the park.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126128.5!2d80.0382!3d8.4878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afc8f8f8f8f8f8f%3A0x1c2d3e4f5g6h7i8j!2sWilpattu%20National%20Park!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'yala': {
      name: 'Yala National Park',
      image: 'https://images.pexels.com/photos/10607669/pexels-photo-10607669.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 6.3716, lng: 81.5196 },
      address: 'Yala National Park, Southern & Uva Provinces, Sri Lanka',
      nearbyTowns: [
        { name: 'Tissamaharama', distance: '12 km', time: '20 min' },
        { name: 'Hambantota', distance: '35 km', time: '45 min' },
        { name: 'Kataragama', distance: '20 km', time: '30 min' }
      ],
      transportation: [
        'Private vehicle – Most convenient for reaching safari lodges.',
        'Bus – Regular buses to Tissamaharama from major cities.',
        'Safari jeep – Lodges provide transport to park entrances.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126935.3!2d81.5196!3d6.3716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae69f0f0f0f0f0f%3A0x1d2e3f4g5h6i7j8k!2sYala%20National%20Park!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'gal-oya': {
      name: 'Gal Oya National Park',
      image: 'https://cdn.atrsafari.com/cdn/05explore/locations-and-lodges/asia/srilanka/gal-oya/0/stills/00page/01.jpg',
      coordinates: { lat: 7.2156, lng: 81.3806 },
      address: 'Gal Oya National Park, Eastern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Ampara', distance: '40 km', time: '1 hour' },
        { name: 'Batticaloa', distance: '90 km', time: '2 hours' },
        { name: 'Monaragala', distance: '60 km', time: '1.5 hours' }
      ],
      transportation: [
        'Private vehicle – Essential for reaching this remote location.',
        'Bus – Limited service to nearby towns, then arrange park transport.',
        'Lodge transfer – Most eco-lodges provide transfers from major cities.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126382.4!2d81.3806!3d7.2156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae461e8c8c8c8c8%3A0x1e2f3g4h5i6j7k8l!2sGal%20Oya%20National%20Park!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'pasikuda': {
      name: 'Pasikuda Beach',
      image: 'https://pix10.agoda.net/hotelImages/1184817/-1/f5fe4ac82230565ab50ec0b172e4c23e.jpg?ca=0&ce=1&s=1920x1080',
      coordinates: { lat: 7.9340, lng: 81.5458 },
      address: 'Pasikuda, Eastern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Batticaloa', distance: '35 km', time: '45 min' },
        { name: 'Kalkudah', distance: '3 km', time: '5 min' },
        { name: 'Trincomalee', distance: '110 km', time: '2.5 hours' }
      ],
      transportation: [
        'Private vehicle – Most convenient option for beach resorts.',
        'Bus – Regular buses from Batticaloa and Trincomalee.',
        'Train – Batticaloa station with connecting transport to Pasikuda.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126288.9!2d81.5458!3d7.9340!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afb85f02b8e7f85%3A0x2f3g4h5i6j7k8l9m!2sPasikuda!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'tangalle': {
      name: 'Tangalle',
      image: 'https://images.pexels.com/photos/16508229/pexels-photo-16508229.jpeg?auto=compress&cs=tinysrgb&w=1920',
      coordinates: { lat: 6.0232, lng: 80.7968 },
      address: 'Tangalle, Southern Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Matara', distance: '45 km', time: '1 hour' },
        { name: 'Hambantota', distance: '50 km', time: '1 hour' },
        { name: 'Mirissa', distance: '85 km', time: '2 hours' }
      ],
      transportation: [
        'Private vehicle – Best for exploring multiple beaches.',
        'Bus – Regular buses along the southern coastal route.',
        'Train – Matara is the nearest station with bus connections to Tangalle.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126649.8!2d80.7968!3d6.0232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173bb6932fcc3%3A0x3g4h5i6j7k8l9m0n!2sTangalle!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    },
    'negombo': {
      name: 'Negombo',
      image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      coordinates: { lat: 7.2086, lng: 79.8358 },
      address: 'Negombo, Western Province, Sri Lanka',
      nearbyTowns: [
        { name: 'Colombo', distance: '37 km', time: '45 min' },
        { name: 'Katunayake (Airport)', distance: '10 km', time: '15 min' },
        { name: 'Chilaw', distance: '45 km', time: '1 hour' }
      ],
      transportation: [
        'Taxi/Uber – Quick and convenient from the airport.',
        'Bus – Frequent buses from Colombo and airport.',
        'Private transfer – Most hotels offer airport pickup services.'
      ],
      googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126354.7!2d79.8358!3d7.2086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2ee9c6c6c6c6c%3A0x4h5i6j7k8l9m0n1o!2sNegombo!5e0!3m2!1sen!2slk!4v1000000000000!5m2!1sen!2slk"
    }
  };

  const location = locationData[slug] || locationData['trincomalee'];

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
          <h2 className="text-4xl md:text-5xl font-display font-bold text-jungle-green mb-6">
            Location & Getting There
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Plan your journey to {location.name} with detailed location information and transportation options
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-500">
              {/* Hero Image with Overlay */}
              <div className="relative h-80 overflow-hidden">
                <motion.img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                {/* Location Info Overlay */}
                <div className="absolute inset-0 flex items-end justify-center p-6">
                  <div className="text-center text-white">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="mb-4"
                    >
                      <MapPinIcon className="w-12 h-12 text-sunset-gold mx-auto mb-3" />
                      <h3 className="text-2xl font-display font-bold mb-2">
                        {location.name}
                      </h3>
                      <p className="text-white/90 text-sm px-4 mb-4">
                        {location.address}
                      </p>
                    </motion.div>
                    
                    <div className="space-y-3">
                      <div className="text-xs text-white/70 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1 inline-block">
                        {location.coordinates.lat}°N, {location.coordinates.lng}°E
                      </div>
                      <div>
                        <Button 
                          variant="accent" 
                          size="sm"
                          className="bg-sunset-gold/90 hover:bg-sunset-gold text-jungle-green font-semibold"
                          onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.name + ', Sri Lanka')}`, '_blank')}
                        >
                          📍 View on Map
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Info Panel */}
              <div className="p-6 bg-gradient-to-r from-neutral-sand/50 to-white">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="group">
                    <div className="w-4 h-4 bg-sunset-gold rounded-full mx-auto mb-2 group-hover:scale-110 transition-transform duration-300"></div>
                    <span className="text-xs font-medium text-slate-lavender/80">Primary Location</span>
                  </div>
                  <div className="group">
                    <div className="w-4 h-4 bg-ceylon-red rounded-full mx-auto mb-2 group-hover:scale-110 transition-transform duration-300"></div>
                    <span className="text-xs font-medium text-slate-lavender/80">Nearby Towns</span>
                  </div>
                  <div className="group">
                    <div className="w-4 h-4 bg-jungle-green rounded-full mx-auto mb-2 group-hover:scale-110 transition-transform duration-300"></div>
                    <span className="text-xs font-medium text-slate-lavender/80">Transport Hub</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Location Info */}
          <div className="space-y-8">
            {/* Nearby Towns */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-display font-bold text-jungle-green mb-6 flex items-center gap-3">
                <MapPinIcon className="w-6 h-6 text-sunset-gold" />
                Nearby Locations
              </h3>
              <div className="space-y-4">
                {location.nearbyTowns.map((town, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group flex items-center justify-between p-5 bg-gradient-to-r from-white to-neutral-sand/30 rounded-2xl shadow-lg hover:shadow-premium transition-all duration-300 border border-slate-lavender/10 hover:border-sunset-gold/30"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-ceylon-red rounded-full group-hover:bg-sunset-gold transition-colors duration-300"></div>
                      <div>
                        <h4 className="font-bold text-jungle-green group-hover:text-slate-lavender transition-colors duration-300">{town.name}</h4>
                        <p className="text-slate-lavender/70 text-sm font-medium">{town.distance} away</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-lavender/80 bg-white/50 rounded-full px-3 py-2">
                      <ClockIcon className="w-4 h-4 text-sunset-gold" />
                      <span className="font-semibold">{town.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationMap;