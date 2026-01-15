import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ClockIcon, UsersIcon, StarIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const DestinationPackages = ({ slug }) => {
  const navigate = useNavigate();
  // Package data for each destination
  const packageData = {
    'kandy': [
      {
        id: 1,
        name: 'Kandy Cultural Discovery',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.9,
        originalPrice: '$299',
        salePrice: '$249',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Temple of the Tooth', 'Kandy Royal Botanical Gardens', 'Cultural Dance Performance', 'Kandy Lake Boat Ride'],
        includes: ['Accommodation', 'All Meals', 'Professional Guide', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Kandy & Nuwara Eliya Hill Country Adventure',
        duration: '5 Days / 4 Nights',
        groupSize: '4-10 people',
        rating: 4.8,
        originalPrice: '$399',
        salePrice: '$349',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Kandy Temple of the Tooth', 'Nuwara Eliya Tea Plantations', 'Scenic Train Ride from Kandy to Nuwara Eliya', 'Cultural Experiences in Kandy'],
        includes: ['Luxury Accommodation', 'All Activities', 'Guide Service', 'Transfers'],
        popular: false
      },
      {
        id: 3,
        name: 'Kandy Cultural Triangle Immersion',
        duration: '5 Days / 4 Nights',
        groupSize: '6-20 people',
        rating: 4.9,
        originalPrice: '$699',
        salePrice: '$549',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Kandy Temple of the Tooth', 'Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Polonnaruwa Ancient City'],
        includes: ['Heritage Hotels', 'Cultural Experiences', 'Expert Guide', 'All Transportation'],
        popular: false
      }
    ],
    'sigiriya-rock-fortress': [
      {
        id: 1,
        name: 'Ancient Kingdoms Explorer',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.9,
        originalPrice: '$399',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Polonnaruwa Ancient City', 'Village Safari'],
        includes: ['Accommodation', 'All Meals', 'Professional Guide', 'Transportation', 'Entrance Fees'],
        popular: true
      },
      {
        id: 2,
        name: 'Sigiriya Sunrise Special',
        duration: '2 Days / 1 Night',
        groupSize: '4-10 people',
        rating: 4.8,
        originalPrice: '$249',
        salePrice: '$199',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Early Morning Sigiriya Climb', 'Minneriya Elephant Gathering', 'Rural Village Experience', 'Traditional Lunch'],
        includes: ['Luxury Hotel', 'All Activities', 'Guide Service', 'Transfers'],
        popular: false
      },
      {
        id: 3,
        name: 'Cultural Triangle Immersion',
        duration: '5 Days / 4 Nights',
        groupSize: '6-20 people',
        rating: 4.9,
        originalPrice: '$699',
        salePrice: '$549',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Sigiriya & Pidurangala Rock', 'Anuradhapura Sacred City', 'Dambulla Cave Temple', 'Traditional Cooking Class'],
        includes: ['Heritage Hotels', 'Cultural Experiences', 'Expert Guide', 'All Transportation'],
        popular: false
      }
    ],
    'temple-sacred-tooth-kandy': [
      {
        id: 1,
        name: 'Sacred Kandy Heritage',
        duration: '2 Days / 1 Night',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$299',
        salePrice: '$229',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Temple of Sacred Tooth', 'Royal Botanical Gardens', 'Kandy Cultural Show', 'Tea Plantation Visit'],
        includes: ['Boutique Hotel', 'All Attractions', 'Cultural Guide', 'Traditional Meals'],
        popular: true
      },
      {
        id: 2,
        name: 'Hill Country & Temples',
        duration: '4 Days / 3 Nights',
        groupSize: '4-12 people',
        rating: 4.9,
        originalPrice: '$549',
        salePrice: '$449',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Sacred Tooth Temple', 'Nuwara Eliya Tea Country', 'Train Journey to Ella', 'Temple Complex Tours'],
        includes: ['Hill Country Hotels', 'Train Tickets', 'All Tours', 'Local Experiences'],
        popular: false
      },
      {
        id: 3,
        name: 'Spiritual Kandy Journey',
        duration: '3 Days / 2 Nights',
        groupSize: '6-18 people',
        rating: 4.7,
        originalPrice: '$399',
        salePrice: '$319',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&ixid=M3wxMajA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Morning Puja Ceremonies', 'Buddhist Meditation Session', 'Temple Architecture Tour', 'Spiritual Discussions'],
        includes: ['Sacred Accommodation', 'Spiritual Guide', 'All Ceremonies', 'Meditation Sessions'],
        popular: false
      }
    ],
    'mirissa': [
      {
        id: 1,
        name: 'Mirissa Beach & Whale Watching',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$450',
        salePrice: '$399',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Accommodation', 'Whale Watching Tour', 'All Meals', 'Transportation'],
        includes: ['Beachfront accommodation', 'Professional whale watching tour', 'All meals included', 'Airport/hotel transfers'],
        popular: true
      },
      {
        id: 2,
        name: 'Southern Sri Lanka Adventure',
        duration: '5 Days / 4 Nights',
        groupSize: '4-20 people',
        rating: 4.9,
        originalPrice: '$650',
        salePrice: '$550',
        image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Heritage Hotels', 'Safari in Yala', 'Whale Watching in Mirissa', 'Transfers'],
        includes: ['Heritage hotel accommodation', 'Yala National Park safari', 'Mirissa whale watching tour', 'All transfers and transportation'],
        popular: false
      },
      {
        id: 3,
        name: 'Relax and Explore Mirissa',
        duration: '4 Days / 3 Nights',
        groupSize: '2-12 people',
        rating: 4.7,
        originalPrice: '$299',
        salePrice: '$250',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Accommodation', 'Guided City Tour', 'Whale Watching', 'Airport Transfers'],
        includes: ['Comfortable accommodation', 'Guided city tour of Mirissa', 'Whale watching experience', 'Airport pickup and drop-off'],
        popular: false
      }
    ],
    'sigiriya': [
      {
        id: 1,
        name: 'Ancient Kingdoms Explorer',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.9,
        originalPrice: '$299',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Polonnaruwa Ancient City', 'Professional guide'],
        includes: ['Accommodation', 'All meals', 'Professional guide', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Sigiriya Sunrise Special',
        duration: '2 Days / 1 Night',
        groupSize: '2-10 people',
        rating: 4.8,
        originalPrice: '$199',
        salePrice: '$199',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Early morning Sigiriya climb', 'Minneriya elephant gathering', 'Luxury hotel', 'Guide service'],
        includes: ['Luxury hotel accommodation', 'Activities', 'Guide service', 'Transfers'],
        popular: false
      },
      {
        id: 3,
        name: 'Cultural Triangle Immersion',
        duration: '5 Days / 4 Nights',
        groupSize: '4-20 people',
        rating: 4.9,
        originalPrice: '$549',
        salePrice: '$549',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Sigiriya', 'Anuradhapura', 'Dambulla', 'Cultural experiences'],
        includes: ['Heritage hotels', 'Cultural experiences', 'Expert guide', 'All transportation'],
        popular: false
      }
    ],
    'nuwara-eliya': [
      {
        id: 1,
        name: 'Nuwara Eliya Escape',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$499',
        salePrice: '$499',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Tea estates', 'Gregory Lake', 'Cool mountain climate', 'Colonial charm'],
        includes: ['Accommodation', 'All meals', 'Tea estate tour', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Highland Adventure',
        duration: '5 Days / 4 Nights',
        groupSize: '4-12 people',
        rating: 4.9,
        originalPrice: '$799',
        salePrice: '$799',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Nuwara Eliya', 'Horton Plains', 'Ella', 'Train journey'],
        includes: ['Heritage accommodations', 'Scenic train journey', 'All activities', 'Expert guide'],
        popular: false
      },
      {
        id: 3,
        name: 'Tea Country Discovery',
        duration: '4 Days / 3 Nights',
        groupSize: '2-10 people',
        rating: 4.7,
        originalPrice: '$599',
        salePrice: '$599',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Tea plantation tours', 'Factory visits', 'Botanical gardens', 'Colonial architecture'],
        includes: ['Comfortable hotels', 'Tea experiences', 'Garden visits', 'All transfers'],
        popular: false
      }
    ],
    'anuradhapura': [
      {
        id: 1,
        name: 'Anuradhapura Heritage Tour',
        duration: '2 Days / 1 Night',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$299',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Sri Maha Bodhi Tree', 'Ruwanwelisaya', 'Jetavanarama Stupa', 'Expert guide'],
        includes: ['Accommodation', 'Meals', 'Transportation', 'Expert guide'],
        popular: true
      },
      {
        id: 2,
        name: 'Sacred City & Mihintale Tour',
        duration: '2 Days / 1 Night',
        groupSize: '2-12 people',
        rating: 4.7,
        originalPrice: '$199',
        salePrice: '$199',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Mihintale exploration', 'Birthplace of Buddhism', 'Anuradhapura monuments', 'Guided tours'],
        includes: ['Accommodation', 'Guided tours', 'Transfers', 'Cultural insights'],
        popular: false
      },
      {
        id: 3,
        name: 'Ancient Wonders of Sri Lanka',
        duration: '4 Days / 3 Nights',
        groupSize: '4-20 people',
        rating: 4.9,
        originalPrice: '$399',
        salePrice: '$399',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Anuradhapura', 'Sigiriya', 'Polonnaruwa', 'Ancient kingdoms'],
        includes: ['Accommodation', 'All meals', 'Transportation', 'Guided tours'],
        popular: false
      }
    ],
    'ella': [
      {
        id: 1,
        name: 'Ella Adventure Tour',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$299',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Hiking', 'Nine Arches Bridge visit', 'Ella Rock', 'Ravana Falls'],
        includes: ['Accommodation', 'All meals', 'Transportation', 'Guided hikes'],
        popular: true
      },
      {
        id: 2,
        name: 'Hill Country Explorer',
        duration: '4 Days / 3 Nights',
        groupSize: '4-12 people',
        rating: 4.7,
        originalPrice: '$450',
        salePrice: '$450',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Ella Rock hike', 'Tea plantation tours', 'Scenic train journey', 'Waterfall visits'],
        includes: ['Mountain accommodations', 'Train tickets', 'All activities', 'Professional guide'],
        popular: false
      },
      {
        id: 3,
        name: 'Nature & Tea Experience',
        duration: '2 Days / 1 Night',
        groupSize: '2-10 people',
        rating: 4.6,
        originalPrice: '$199',
        salePrice: '$199',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Tea estate visits', 'Nature walks', 'Lipton\'s Seat', 'Local culture'],
        includes: ['Comfortable lodging', 'Tea tastings', 'Nature guides', 'Transfers'],
        popular: false
      }
    ],
    'jaffna': [
      {
        id: 1,
        name: 'Jaffna Cultural & Coastal Adventure',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.6,
        originalPrice: '$350',
        salePrice: '$350',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Nallur Kandaswamy Kovil', 'Jaffna Fort', 'Casuarina Beach', 'Tamil culture'],
        includes: ['Cultural accommodations', 'Temple visits', 'Beach activities', 'Cultural guide'],
        popular: true
      },
      {
        id: 2,
        name: 'Northern Heritage Tour',
        duration: '4 Days / 3 Nights',
        groupSize: '4-12 people',
        rating: 4.5,
        originalPrice: '$450',
        salePrice: '$450',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Historical sites', 'Local cuisine', 'Cultural festivals', 'Island exploration'],
        includes: ['Heritage hotels', 'Culinary experiences', 'Cultural activities', 'Expert guide'],
        popular: false
      },
      {
        id: 3,
        name: 'Tamil Culture Immersion',
        duration: '2 Days / 1 Night',
        groupSize: '2-10 people',
        rating: 4.4,
        originalPrice: '$250',
        salePrice: '$250',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Tamil traditions', 'Local families', 'Authentic cuisine', 'Cultural workshops'],
        includes: ['Family homestay', 'Cultural workshops', 'Traditional meals', 'Cultural guide'],
        popular: false
      }
    ],
    'hikkaduwa': [
      {
        id: 1,
        name: 'Hikkaduwa Beach Escape',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.7,
        originalPrice: '$350',
        salePrice: '$350',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Hikkaduwa Beach relaxation', 'Marine National Park', 'Local seafood', 'Water sports'],
        includes: ['Accommodation', 'All meals', 'Water sport activities', 'Marine park access'],
        popular: true
      },
      {
        id: 2,
        name: 'Marine Adventure Package',
        duration: '4 Days / 3 Nights',
        groupSize: '4-12 people',
        rating: 4.6,
        originalPrice: '$480',
        salePrice: '$480',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Diving experiences', 'Snorkeling tours', 'Turtle watching', 'Surfing lessons'],
        includes: ['Beach resort', 'All water activities', 'Equipment rental', 'Marine guide'],
        popular: false
      },
      {
        id: 3,
        name: 'Surf & Sun Package',
        duration: '2 Days / 1 Night',
        groupSize: '2-8 people',
        rating: 4.5,
        originalPrice: '$220',
        salePrice: '$220',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Surfing lessons', 'Beach relaxation', 'Sunset views', 'Local beach culture'],
        includes: ['Beach accommodation', 'Surfing equipment', 'Professional instructor', 'Beach activities'],
        popular: false
      }
    ],
    'polonnaruwa': [
      {
        id: 1,
        name: 'Polonnaruwa Heritage & Culture Tour',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$299',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Ancient city exploration', 'Gal Vihara', 'Vatadage', 'Kiri Vihara', 'Parakrama Samudra boat ride'],
        includes: ['Accommodation', 'All meals', 'Guided tours', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Ancient Polonnaruwa & Sigiriya Exploration',
        duration: '5 Days / 4 Nights',
        groupSize: '4-15 people',
        rating: 4.9,
        originalPrice: '$450',
        salePrice: '$450',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Polonnaruwa ruins', 'Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Cultural sites'],
        includes: ['Accommodation', 'All meals', 'Transportation', 'Expert guides'],
        popular: false
      },
      {
        id: 3,
        name: 'Polonnaruwa Adventure & Relaxation',
        duration: '4 Days / 3 Nights',
        groupSize: '2-12 people',
        rating: 4.7,
        originalPrice: '$350',
        salePrice: '$350',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Cultural tours', 'Parakrama Samudra relaxation', 'Archaeological exploration', 'Nature experiences'],
        includes: ['Accommodation', 'Guided tours', 'All meals', 'Boat ride'],
        popular: false
      }
    ],
    'trincomalee': [
      {
        id: 1,
        name: 'Trincomalee Beach & Culture Escape',
        duration: '4 Days / 3 Nights',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$400',
        salePrice: '$349',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Koneswaram Temple', 'Fort Frederick', 'Uppuveli Beach', 'Nilaveli Beach'],
        includes: ['Accommodation', 'All Meals', 'Guide Service', 'Transfers'],
        popular: true
      },
      {
        id: 2,
        name: 'Eastern Sri Lanka Adventure',
        duration: '6 Days / 5 Nights',
        groupSize: '2-15 people',
        rating: 4.7,
        originalPrice: '$599',
        salePrice: '$499',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Trincomalee Beaches', 'Batticaloa Lagoon', 'Arugam Bay', 'Wildlife Experiences'],
        includes: ['Heritage Hotels', 'All Activities', 'Transportation', 'Guide Service'],
        popular: false
      },
      {
        id: 3,
        name: 'Trincomalee Beach and Snorkeling Package',
        duration: '3 Days / 2 Nights',
        groupSize: '2-10 people',
        rating: 4.6,
        originalPrice: '$350',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Uppuveli Beach Relaxation', 'Pigeon Island Snorkeling', 'Beach Activities', 'Marine Life'],
        includes: ['Accommodation', 'All Meals', 'Snorkeling Tour', 'Transfers'],
        popular: false
      }
    ],
    'colombo': [
      {
        id: 1,
        name: 'Colombo Cultural Experience',
        duration: '2 Days / 1 Night',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$250',
        salePrice: '$199',
        image: 'https://images.unsplash.com/photo-1599833975787-2c45b7201b4d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Gangaramaya Temple', 'Colombo National Museum', 'Pettah Market', 'Galle Face Green'],
        includes: ['Accommodation', 'All Meals', 'Professional Guide', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Sri Lanka Capital and Coast',
        duration: '5 Days / 4 Nights',
        groupSize: '2-15 people',
        rating: 4.7,
        originalPrice: '$699',
        salePrice: '$599',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Colombo City Tour', 'Galle Fort', 'Negombo Beach', 'Cultural Sites'],
        includes: ['Luxury Accommodation', 'All Activities', 'Guide Service', 'Transfers'],
        popular: false
      },
      {
        id: 3,
        name: 'City and Nature Explorer',
        duration: '6 Days / 5 Nights',
        groupSize: '4-20 people',
        rating: 4.6,
        originalPrice: '$850',
        salePrice: '$749',
        image: 'https://images.unsplash.com/photo-1544968503-7ad532b11aed?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Colombo Cultural Sites', 'Cultural Triangle', 'Nuwara Eliya', 'Tea Plantations'],
        includes: ['Heritage Hotels', 'Cultural Experiences', 'Expert Guide', 'All Transportation'],
        popular: false
      }
    ],
    'galle': [
      {
        id: 1,
        name: 'Galle Heritage and Beach Retreat',
        duration: '3 Days / 2 Nights',
        groupSize: '2-15 people',
        rating: 4.9,
        originalPrice: '$350',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Galle Fort Exploration', 'Unawatuna Beach', 'Hikkaduwa Coral Sanctuary', 'Dutch Colonial Heritage'],
        includes: ['Accommodation', 'All Meals', 'Professional Guide', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Southern Sri Lanka Explorer',
        duration: '5 Days / 4 Nights',
        groupSize: '2-15 people',
        rating: 4.8,
        originalPrice: '$499',
        salePrice: '$449',
        image: 'https://images.unsplash.com/photo-1544968503-7ad532b11aed?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Galle Fort & Lighthouse', 'Sinharaja Rainforest', 'Beach Activities', 'Wildlife Spotting'],
        includes: ['Luxury Accommodation', 'All Activities', 'Guide Service', 'Transfers'],
        popular: false
      },
      {
        id: 3,
        name: 'Galle Coastal and Cultural Experience',
        duration: '6 Days / 5 Nights',
        groupSize: '4-20 people',
        rating: 4.7,
        originalPrice: '$799',
        salePrice: '$699',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Galle Fort Heritage', 'Bentota Water Sports', 'Colombo City Tour', 'Traditional Crafts'],
        includes: ['Heritage Hotels', 'Cultural Experiences', 'Expert Guide', 'All Transportation'],
        popular: false
      }
    ],
    'wilpattu': [
      {
        id: 1,
        name: 'Wilpattu Wildlife Safari Adventure',
        duration: '2 Days / 1 Night',
        groupSize: '4-6 people',
        rating: 4.8,
        originalPrice: '$299',
        salePrice: '$249',
        image: 'https://images.unsplash.com/photo-1535338454770-44aaa5e2f36e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Full Day Safari', 'Leopard Tracking', 'Natural Lakes Visit', 'Expert Wildlife Guide'],
        includes: ['Accommodation', 'All Meals', 'Safari Tours', 'Park Fees'],
        popular: true
      },
      {
        id: 2,
        name: 'Extended Wilpattu Wildlife Experience',
        duration: '3 Days / 2 Nights',
        groupSize: '4-6 people',
        rating: 4.7,
        originalPrice: '$499',
        salePrice: '$449',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Multiple Safaris', 'Bird Watching', 'Ancient Ruins Visit', 'Photography Sessions'],
        includes: ['Safari Lodge', 'All Activities', 'Guide Service', 'Transportation'],
        popular: false
      }
    ],
    'yala': [
      {
        id: 1,
        name: 'Yala Leopard Safari Package',
        duration: '2 Days / 1 Night',
        groupSize: '4-6 people',
        rating: 4.9,
        originalPrice: '$349',
        salePrice: '$299',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Leopard Tracking', 'Elephant Herds', 'Temple Visit', 'Coastal Views'],
        includes: ['Safari Lodge', 'All Safaris', 'Meals', 'Park Fees'],
        popular: true
      },
      {
        id: 2,
        name: 'Yala & South Coast Adventure',
        duration: '4 Days / 3 Nights',
        groupSize: '4-8 people',
        rating: 4.8,
        originalPrice: '$699',
        salePrice: '$599',
        image: 'https://images.unsplash.com/photo-1535338454770-44aaa5e2f36e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Multiple Safaris', 'Beach Time', 'Cultural Sites', 'Wildlife & Nature'],
        includes: ['Accommodation', 'All Activities', 'Professional Guide', 'Transportation'],
        popular: false
      }
    ],
    'gal-oya': [
      {
        id: 1,
        name: 'Gal Oya Swimming Elephants Safari',
        duration: '3 Days / 2 Nights',
        groupSize: '4-8 people',
        rating: 4.9,
        originalPrice: '$599',
        salePrice: '$549',
        image: 'https://images.unsplash.com/photo-1534759846116-5799c33ce22a?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Boat Safari', 'Swimming Elephants', 'Vedda Village Visit', 'Nature Walks'],
        includes: ['Eco Lodge', 'All Activities', 'Cultural Tours', 'Meals'],
        popular: true
      },
      {
        id: 2,
        name: 'Gal Oya Cultural & Wildlife Package',
        duration: '4 Days / 3 Nights',
        groupSize: '4-10 people',
        rating: 4.7,
        originalPrice: '$799',
        salePrice: '$699',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Boat & Jeep Safaris', 'Indigenous Culture', 'Bird Watching', 'Photography Tours'],
        includes: ['Premium Lodge', 'All Safaris', 'Cultural Experiences', 'Transportation'],
        popular: false
      }
    ],
    'pasikuda': [
      {
        id: 1,
        name: 'Pasikuda Beach Escape',
        duration: '3 Days / 2 Nights',
        groupSize: '2-10 people',
        rating: 4.7,
        originalPrice: '$399',
        salePrice: '$349',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Beach Relaxation', 'Water Sports', 'Snorkeling', 'Sunrise Yoga'],
        includes: ['Beach Resort', 'Water Activities', 'Meals', 'WiFi'],
        popular: true
      },
      {
        id: 2,
        name: 'East Coast Beach & Culture Tour',
        duration: '5 Days / 4 Nights',
        groupSize: '2-12 people',
        rating: 4.6,
        originalPrice: '$699',
        salePrice: '$599',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Pasikuda Beach', 'Batticaloa Lagoon', 'Cultural Sites', 'Local Experiences'],
        includes: ['Accommodation', 'All Activities', 'Guide', 'Transportation'],
        popular: false
      }
    ],
    'tangalle': [
      {
        id: 1,
        name: 'Tangalle Beach & Nature Retreat',
        duration: '4 Days / 3 Nights',
        groupSize: '2-12 people',
        rating: 4.8,
        originalPrice: '$549',
        salePrice: '$479',
        image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Turtle Nesting', 'Beach Relaxation', 'Mulkirigala Temple', 'Lagoon Tours'],
        includes: ['Beach Resort', 'All Activities', 'Guided Tours', 'Meals'],
        popular: true
      },
      {
        id: 2,
        name: 'South Coast Explorer',
        duration: '6 Days / 5 Nights',
        groupSize: '4-15 people',
        rating: 4.7,
        originalPrice: '$899',
        salePrice: '$799',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Multiple Beaches', 'Cultural Sites', 'Wildlife Experiences', 'Local Cuisine'],
        includes: ['Accommodation', 'Transportation', 'Expert Guide', 'All Activities'],
        popular: false
      }
    ],
    'negombo': [
      {
        id: 1,
        name: 'Negombo Gateway Experience',
        duration: '2 Days / 1 Night',
        groupSize: '2-15 people',
        rating: 4.5,
        originalPrice: '$249',
        salePrice: '$199',
        image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Fish Market Tour', 'Lagoon Boat Ride', 'Dutch Canal Tour', 'Beach Relaxation'],
        includes: ['Beach Hotel', 'All Tours', 'Breakfast', 'Transportation'],
        popular: true
      },
      {
        id: 2,
        name: 'Negombo & West Coast Discovery',
        duration: '3 Days / 2 Nights',
        groupSize: '4-15 people',
        rating: 4.6,
        originalPrice: '$399',
        salePrice: '$349',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        highlights: ['Negombo Heritage', 'Coastal Exploration', 'Seafood Experience', 'Cultural Sites'],
        includes: ['Accommodation', 'All Activities', 'Meals', 'Guide Service'],
        popular: false
      }
    ]
  };

  const packages = packageData[slug] || packageData['trincomalee'];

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
          <h2 className="text-4xl md:text-5xl font-display font-bold text-jungle-green mb-6">
            Travel Packages
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Expertly crafted packages designed to showcase the best of this destination 
            with seamless experiences and authentic local encounters
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -10 }}
              className={`relative bg-white rounded-3xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-500 ${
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
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Price Badge */}
                <div className="absolute top-6 right-6 bg-slate-lavender/90 text-white p-3 rounded-xl backdrop-blur-sm text-center">
                  <div className="text-sm line-through opacity-70">{pkg.originalPrice}</div>
                  <div className="text-xl font-bold">{pkg.salePrice}</div>
                  <div className="text-xs">per person</div>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-xl font-display font-bold text-jungle-green mb-3">
                    {pkg.name}
                  </h3>
                  
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-slate-lavender/80 mb-3">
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
                <div className="mb-4">
                  <h4 className="font-semibold text-jungle-green mb-2 text-sm">Package Highlights:</h4>
                  <div className="space-y-1">
                    {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-lavender/80">
                        <div className="w-1.5 h-1.5 bg-sunset-gold rounded-full flex-shrink-0"></div>
                        <span>{highlight}</span>
                      </div>
                    ))}
                    {pkg.highlights.length > 3 && (
                      <div className="text-xs text-slate-lavender/60 mt-2">
                        +{pkg.highlights.length - 3} more highlights
                      </div>
                    )}
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-6">
                  <h4 className="font-semibold text-jungle-green mb-2 text-sm">Includes:</h4>
                  <div className="flex flex-wrap gap-1">
                    {pkg.includes.slice(0, 4).map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-sand text-slate-lavender px-2 py-1 rounded-full text-xs font-medium"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="px-8"
                    onClick={() => navigate('/contact')}
                  >
                    Book This Package
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default DestinationPackages;