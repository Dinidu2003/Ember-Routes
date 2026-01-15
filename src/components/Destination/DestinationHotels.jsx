import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MapPinIcon,
  StarIcon,
  ClockIcon,
  CameraIcon,
  UserGroupIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import Button from '../ui/Button';
import { getHotelsForDestination } from '../../utils/hotelData';

const DestinationHotels = ({ slug }) => {
  const navigate = useNavigate();
  
  // Get hotels for this destination
  const hotels = getHotelsForDestination(slug);

  // Keep original hotelData for fallback (can be removed later)
  const hotelDataOld = {
    'kandy': [
      {
        id: 1,
        name: 'Kings Pavilion',
        category: 'Luxury Hotel',
        rating: 4.8,
        price: '$200',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Premier luxury accommodation offering exceptional service and stunning views of the Kandy hills, combining modern elegance with Sri Lankan hospitality.',
        amenities: ['Outdoor Pool', 'Spa', 'WiFi', 'Fine Dining', 'Fitness Center'],
        distance: 'Central Kandy',
        highlights: ['Luxury experience', 'Mountain views', 'Exceptional service', 'Premium amenities']
      },
      {
        id: 2,
        name: 'Fox Kandy',
        category: 'Boutique Hotel',
        rating: 4.7,
        price: '$165',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Contemporary boutique hotel with stylish design and personalized service, perfectly located for exploring Kandy\'s cultural treasures.',
        amenities: ['Restaurant', 'WiFi', 'Rooftop Bar', 'City Views'],
        distance: 'Near Temple of the Tooth',
        highlights: ['Modern design', 'Central location', 'Personalized service', 'Cultural proximity']
      },
      {
        id: 3,
        name: 'Cinnamon Citadel',
        category: 'River Resort',
        rating: 4.6,
        price: '$150',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Luxurious resort set along the Mahaweli River, offering tranquil riverside accommodation with lush tropical gardens.',
        amenities: ['River Views', 'Spa', 'Pool', 'Multiple Restaurants'],
        distance: '5 km from Kandy',
        highlights: ['Riverside setting', 'Tropical gardens', 'Peaceful atmosphere', 'Full resort amenities']
      },
      {
        id: 4,
        name: 'Amaya Hills',
        category: 'Hill Resort',
        rating: 4.5,
        price: '$140',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Hilltop resort with panoramic views of Kandy city and surrounding mountains, perfect for a peaceful retreat.',
        amenities: ['Mountain Views', 'Pool', 'Restaurant', 'WiFi'],
        distance: '3 km from city center',
        highlights: ['Hilltop location', 'Panoramic views', 'Peaceful setting', 'Modern comfort']
      },
      {
        id: 5,
        name: 'Ellerton',
        category: 'Heritage Villa',
        rating: 4.9,
        price: '$220',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Elegant heritage villa offering intimate luxury with colonial charm and personalized service in beautiful gardens.',
        amenities: ['Garden', 'Pool', 'Fine Dining', 'Butler Service'],
        distance: '4 km from Kandy',
        highlights: ['Colonial elegance', 'Intimate setting', 'Personalized service', 'Beautiful gardens']
      },
      {
        id: 6,
        name: 'W15 Hanthana',
        category: 'Mountain Retreat',
        rating: 4.8,
        price: '$195',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Contemporary mountain retreat with stunning Hanthana range views, combining luxury with nature immersion.',
        amenities: ['Mountain Views', 'Infinity Pool', 'Restaurant', 'Nature Trails'],
        distance: 'Hanthana Mountain Range',
        highlights: ['Mountain retreat', 'Infinity pool', 'Nature immersion', 'Contemporary design']
      },
      {
        id: 7,
        name: 'Sanatani',
        category: 'Wellness Retreat',
        rating: 4.7,
        price: '$180',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Serene wellness retreat focusing on holistic health and relaxation in the Kandy hills.',
        amenities: ['Spa', 'Yoga', 'Wellness Programs', 'Organic Dining'],
        distance: '6 km from Kandy',
        highlights: ['Wellness focus', 'Holistic programs', 'Peaceful setting', 'Organic cuisine']
      }
    ],
    'sigiriya-rock-fortress': [
      {
        id: 1,
        name: 'Lake Lodge Kandalama',
        category: 'Eco-Luxury Resort',
        rating: 4.9,
        price: '$295',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Stunning Geoffrey Bawa-designed eco-luxury resort built into a cliff face with panoramic views of Sigiriya Rock and Kandalama Lake.',
        amenities: ['Infinity Pool', 'Spa', 'WiFi', 'Multiple Restaurants', 'Nature Tours'],
        distance: '5 km from Sigiriya',
        highlights: ['Iconic Bawa design', 'Clifftop location', 'Lake views', 'Eco-luxury']
      },
      {
        id: 2,
        name: 'Jetwing Vil Uyana',
        category: 'Water Villas',
        rating: 4.8,
        price: '$240',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Unique eco-luxury villas built on stilts over water and marsh, offering an immersive nature experience.',
        amenities: ['Water Villas', 'Spa', 'WiFi', 'Nature Tours', 'Bird Watching'],
        distance: '8 km from Sigiriya',
        highlights: ['Over-water villas', 'Wildlife viewing', 'Sustainable luxury', 'Unique architecture']
      },
      {
        id: 3,
        name: 'Cinnamon Lodge',
        category: 'Nature Resort',
        rating: 4.6,
        price: '$175',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Charming resort set in lush surroundings near Habarana, offering comfortable accommodation and excellent service.',
        amenities: ['Pool', 'Restaurant', 'WiFi', 'Garden', 'Cultural Shows'],
        distance: 'Habarana',
        highlights: ['Natural setting', 'Comfortable rooms', 'Good amenities', 'Cultural experiences']
      },
      {
        id: 4,
        name: 'Water Garden',
        category: 'Boutique Hotel',
        rating: 4.7,
        price: '$210',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Beautiful boutique property with water features and gardens, offering a tranquil escape near ancient sites.',
        amenities: ['Water Gardens', 'Pool', 'Restaurant', 'Spa'],
        distance: 'Near Sigiriya',
        highlights: ['Water features', 'Boutique luxury', 'Garden setting', 'Peaceful atmosphere']
      },
      {
        id: 5,
        name: 'Jetwing Lake',
        category: 'Lakeside Resort',
        rating: 4.5,
        price: '$160',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Lakeside resort offering stunning views and comfortable accommodation in a serene setting.',
        amenities: ['Lake Views', 'Pool', 'Restaurant', 'WiFi'],
        distance: 'Dambulla area',
        highlights: ['Lakeside location', 'Scenic views', 'Comfortable stay', 'Nature access']
      }
    ],
    'temple-sacred-tooth-kandy': [
      {
        id: 1,
        name: 'The Kandy House',
        category: 'Boutique Hotel',
        rating: 4.8,
        price: '$225',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Elegant colonial manor house with contemporary luxury, set in tropical gardens overlooking Kandy valley.',
        amenities: ['Pool', 'Spa', 'WiFi', 'Restaurant', 'Garden'],
        distance: '3 km from Temple',
        highlights: ['Colonial charm', 'Valley views', 'Boutique luxury', 'Peaceful gardens']
      },
      {
        id: 2,
        name: 'Hotel Suisse',
        category: 'Historic Hotel',
        rating: 4.5,
        price: '$85',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Historic hotel in the heart of Kandy city, within walking distance of the Temple and Kandy Lake.',
        amenities: ['WiFi', 'Restaurant', 'City Views', 'Central Location'],
        distance: '0.5 km from Temple',
        highlights: ['Historic charm', 'City center', 'Walking distance', 'Local atmosphere']
      },
      {
        id: 3,
        name: 'Thilanka Hotel',
        category: 'City Hotel',
        rating: 4.4,
        price: '$95',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Modern hotel overlooking Kandy Lake with comfortable rooms and excellent city views.',
        amenities: ['Lake Views', 'WiFi', 'Restaurant', 'Pool', 'City Center'],
        distance: '0.3 km from Temple',
        highlights: ['Lake views', 'Modern comfort', 'Prime location', 'City amenities']
      }
    ],
    'mirissa': [
      {
        id: 1,
        name: 'Mirissa Beach Resort',
        category: 'Beach Resort',
        rating: 4.7,
        price: '$180',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A charming beach resort offering comfortable rooms, beachfront dining, and easy access to local attractions.',
        amenities: ['Beachfront access', 'Outdoor pool', 'Restaurant and bar', 'Wi-Fi'],
        distance: 'Located on Mirissa Beach',
        highlights: ['Beachfront location', 'Ocean views', 'Local attractions nearby', 'Comfortable accommodation']
      },
      {
        id: 2,
        name: 'Zest Mirissa',
        category: 'Boutique Hotel',
        rating: 4.6,
        price: '$150',
        image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A boutique hotel offering spacious rooms and an intimate atmosphere with lush garden views and close proximity to the beach.',
        amenities: ['Infinity pool', 'Restaurant', 'Spa services', 'Free Wi-Fi'],
        distance: '1 km from Mirissa Beach',
        highlights: ['Boutique experience', 'Garden views', 'Infinity pool', 'Intimate atmosphere']
      },
      {
        id: 3,
        name: 'Sri Sharavi Beach Villas & Spa',
        category: 'Luxury Villa',
        rating: 4.8,
        price: '$320',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A luxury villa complex with stunning beachfront views, offering exclusive experiences and wellness services.',
        amenities: ['Private villas', 'Beachfront access', 'Spa and wellness center', 'Fine dining restaurant'],
        distance: '3 km from Mirissa Beach',
        highlights: ['Luxury villas', 'Beachfront views', 'Exclusive experiences', 'Wellness services']
      }
    ],
    'sigiriya': [
      {
        id: 1,
        name: 'Heritance Kandalama',
        category: 'Eco-Luxury Resort',
        rating: 4.8,
        price: '$285',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Stunning eco-luxury resort with views of Sigiriya Rock, blending seamlessly with the natural environment.',
        amenities: ['Stunning eco-luxury resort', 'Views of Sigiriya Rock', 'Spa services', 'Fine dining'],
        distance: '5 km from Sigiriya',
        highlights: ['Eco-luxury', 'Sigiriya Rock views', 'Natural environment', 'World-class amenities']
      },
      {
        id: 2,
        name: 'Sigiriya Village Hotel',
        category: 'Village Resort',
        rating: 4.6,
        price: '$145',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Village-style accommodations with cultural experiences and traditional Sri Lankan hospitality.',
        amenities: ['Village-style accommodations', 'Cultural experiences', 'Traditional hospitality', 'Local cuisine'],
        distance: '2 km from Sigiriya',
        highlights: ['Village experience', 'Cultural immersion', 'Traditional architecture', 'Local activities']
      },
      {
        id: 3,
        name: 'Jetwing Vil Uyana',
        category: 'Eco-Villa',
        rating: 4.7,
        price: '$195',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Eco-luxury villas built on stilts over water, offering a unique and sustainable accommodation experience.',
        amenities: ['Eco-luxury villas', 'Built on stilts over water', 'Sustainable design', 'Nature integration'],
        distance: '8 km from Sigiriya',
        highlights: ['Stilts over water', 'Eco-luxury', 'Sustainable design', 'Unique experience']
      }
    ],
    'nuwara-eliya': [
      {
        id: 1,
        name: 'Grand Hotel',
        category: 'Colonial Hotel',
        rating: 4.6,
        price: '$220',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Colonial-style hotel with scenic views, offering traditional British elegance in the heart of the hill country.',
        amenities: ['Colonial-style architecture', 'Scenic mountain views', 'Traditional elegance', 'Fine dining'],
        distance: '5 km from the city center',
        highlights: ['Colonial charm', 'Mountain views', 'Traditional elegance', 'Historic atmosphere']
      },
      {
        id: 2,
        name: 'The Hill Club',
        category: 'Heritage Club',
        rating: 4.5,
        price: '$150',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'British colonial heritage with modern amenities, maintaining the old-world charm of the hill station era.',
        amenities: ['British colonial heritage', 'Modern amenities', 'Historic charm', 'Central location'],
        distance: '1 km from the city center',
        highlights: ['Colonial heritage', 'Historic charm', 'Central location', 'Modern comfort']
      },
      {
        id: 3,
        name: 'Heritance Tea Factory',
        category: 'Luxury Heritage',
        rating: 4.8,
        price: '$280',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Luxurious hotel set in a restored tea factory, offering stunning views and unique industrial heritage charm.',
        amenities: ['Restored tea factory', 'Luxury accommodations', 'Stunning views', 'Industrial heritage'],
        distance: '20 km from Nuwara Eliya',
        highlights: ['Tea factory heritage', 'Luxury comfort', 'Mountain views', 'Unique experience']
      }
    ],
    'anuradhapura': [
      {
        id: 1,
        name: 'Uga Ulagalla',
        category: 'Luxury Resort',
        rating: 4.9,
        price: '$350',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Exclusive luxury resort featuring private villas set in a 58-acre estate, combining contemporary elegance with ancient surroundings.',
        amenities: ['Private Villas', 'Pool', 'Spa', 'Fine Dining', 'Nature Trails'],
        distance: 'Near Anuradhapura',
        highlights: ['Private villa luxury', 'Exclusive estate', 'Contemporary design', 'Ultimate privacy']
      }
    ],
    'ella': [
      {
        id: 1,
        name: 'Ella Gap Resort',
        category: 'Mountain Resort',
        rating: 4.5,
        price: '$95',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A peaceful retreat offering stunning mountain views, perfect for relaxation after a long trek.',
        amenities: ['Mountain views', 'Peaceful atmosphere', 'Comfortable rooms', 'Restaurant'],
        distance: '3 km from Ella Rock',
        highlights: ['Mountain retreat', 'Stunning views', 'Post-trek relaxation', 'Peaceful setting']
      },
      {
        id: 2,
        name: 'Ella Jungle Resort',
        category: 'Eco Resort',
        rating: 4.6,
        price: '$135',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Eco-friendly resort with modern amenities and a private nature experience.',
        amenities: ['Eco-friendly design', 'Modern amenities', 'Nature experience', 'Private setting'],
        distance: '5 km from the Nine Arches Bridge',
        highlights: ['Eco-friendly', 'Nature immersion', 'Modern comfort', 'Private experience']
      },
      {
        id: 3,
        name: '98 Acres Resort & Spa',
        category: 'Luxury Resort',
        rating: 4.7,
        price: '$220',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Luxury boutique resort with stunning views and an outdoor infinity pool.',
        amenities: ['Luxury accommodations', 'Infinity pool', 'Spa services', 'Boutique experience'],
        distance: '6 km from Ella',
        highlights: ['Luxury boutique', 'Infinity pool', 'Stunning views', 'Spa services']
      }
    ],
    'jaffna': [
      {
        id: 1,
        name: 'The Thinnai',
        category: 'Modern Hotel',
        rating: 4.4,
        price: '$110',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A modern hotel with comfortable rooms, a swimming pool, and easy access to local attractions.',
        amenities: ['Modern design', 'Swimming pool', 'Comfortable rooms', 'Central location'],
        distance: 'Near Jaffna Town',
        highlights: ['Modern amenities', 'Swimming pool', 'Central location', 'Local attractions access']
      },
      {
        id: 2,
        name: 'Jaffna Heritage Hotel',
        category: 'Heritage Hotel',
        rating: 4.3,
        price: '$90',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A budget-friendly hotel offering traditional Tamil-style architecture and modern amenities.',
        amenities: ['Traditional architecture', 'Modern amenities', 'Budget-friendly', 'Cultural atmosphere'],
        distance: 'In the heart of Jaffna',
        highlights: ['Tamil architecture', 'Cultural experience', 'Budget-friendly', 'Central location']
      },
      {
        id: 3,
        name: 'The Uga Bay',
        category: 'Luxury Resort',
        rating: 4.7,
        price: '$200',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A luxury resort offering beachfront views and top-notch service.',
        amenities: ['Luxury accommodations', 'Beachfront views', 'Top-notch service', 'Premium amenities'],
        distance: 'Near Casuarina Beach',
        highlights: ['Luxury resort', 'Beachfront location', 'Excellent service', 'Premium experience']
      }
    ],
    'hikkaduwa': [
      {
        id: 1,
        name: 'Hikka Tranz by Cinnamon',
        category: 'Beach Hotel',
        rating: 4.5,
        price: '$120',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A beachfront hotel offering a mix of comfort, modern amenities, and stunning sea views.',
        amenities: ['Beachfront location', 'Modern amenities', 'Sea views', 'Comfortable rooms'],
        distance: '1 km from Hikkaduwa Beach',
        highlights: ['Beachfront hotel', 'Sea views', 'Modern comfort', 'Beach access']
      },
      {
        id: 2,
        name: 'Coral Sands Hotel',
        category: 'Beach Resort',
        rating: 4.6,
        price: '$150',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A beautiful hotel with an outdoor pool, restaurant, and beach access.',
        amenities: ['Beach access', 'Outdoor pool', 'Restaurant', 'Beautiful setting'],
        distance: 'Directly on Hikkaduwa Beach',
        highlights: ['Beach location', 'Outdoor pool', 'Restaurant', 'Direct beach access']
      },
      {
        id: 3,
        name: 'Turtle Beach Resort',
        category: 'Luxury Resort',
        rating: 4.7,
        price: '$200',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A tranquil resort offering luxurious rooms and direct access to the beach and marine park.',
        amenities: ['Luxury rooms', 'Beach access', 'Marine park access', 'Tranquil setting'],
        distance: 'Near Hikkaduwa Marine Park',
        highlights: ['Luxury resort', 'Marine park access', 'Tranquil atmosphere', 'Beach proximity']
      }
    ],
    'polonnaruwa': [
      {
        id: 1,
        name: 'Hotel Sudu Araliya',
        category: 'Lakeside Hotel',
        rating: 4.5,
        price: '$85',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A peaceful hotel offering stunning views of the reservoir, perfect for unwinding after a day of exploring Polonnaruwa.',
        amenities: ['Reservoir views', 'Peaceful atmosphere', 'Comfortable rooms', 'Restaurant'],
        distance: 'Located on the edge of Parakrama Samudra',
        highlights: ['Lakeside location', 'Stunning reservoir views', 'Peaceful setting', 'Archaeological site access']
      },
      {
        id: 2,
        name: 'The Lake Hotel',
        category: 'Lakeside Resort',
        rating: 4.6,
        price: '$100',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A serene lakeside hotel with modern amenities and a tranquil atmosphere for guests seeking comfort and peace.',
        amenities: ['Lakeside location', 'Modern amenities', 'Tranquil atmosphere', 'Quality service'],
        distance: 'Near Parakrama Samudra',
        highlights: ['Serene lakeside', 'Modern comfort', 'Tranquil atmosphere', 'Premium amenities']
      },
      {
        id: 3,
        name: 'Polonnaruwa Rest House',
        category: 'Heritage Hotel',
        rating: 4.2,
        price: '$75',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A simple yet comfortable accommodation offering convenient access to the main archaeological sites.',
        amenities: ['Central location', 'Comfortable rooms', 'Budget-friendly', 'Archaeological access'],
        distance: 'In the heart of Polonnaruwa',
        highlights: ['Central location', 'Budget-friendly', 'Archaeological sites access', 'Simple comfort']
      },
      {
        id: 4,
        name: 'Ranweli Holiday Village',
        category: 'Luxury Resort',
        rating: 4.4,
        price: '$120',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A luxurious retreat surrounded by nature with a full range of amenities, including a swimming pool and restaurant.',
        amenities: ['Luxury accommodations', 'Swimming pool', 'Restaurant', 'Nature setting'],
        distance: 'Near Parakrama Samudra',
        highlights: ['Luxury retreat', 'Nature surroundings', 'Full amenities', 'Swimming pool']
      }
    ],
    'trincomalee': [
      {
        id: 1,
        name: 'Trinco Blu by Cinnamon',
        category: 'Luxury Resort',
        rating: 4.7,
        price: '$210',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A luxury resort offering beachside relaxation and world-class facilities in the serene setting of Trincomalee.',
        amenities: ['Beachfront access', 'Outdoor pool', 'Restaurant', 'Wellness center'],
        distance: 'Located on Uppuveli Beach',
        highlights: ['Beachfront luxury', 'Serene location', 'World-class facilities', 'Ocean views']
      },
      {
        id: 2,
        name: 'Dutch Bay Beach Hotel',
        category: 'Colonial Hotel',
        rating: 4.5,
        price: '$120',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A peaceful hotel with traditional colonial architecture, ideal for those looking to relax by the sea.',
        amenities: ['Beach access', 'Spa', 'Restaurant', 'Wi-Fi'],
        distance: '3 km from Trincomalee Town',
        highlights: ['Colonial architecture', 'Peaceful setting', 'Beach access', 'Traditional charm']
      },
      {
        id: 3,
        name: 'Nilaveli Beach Resort',
        category: 'Beach Resort',
        rating: 4.6,
        price: '$150',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A charming beachfront resort offering easy access to Nilaveli Beach and a range of watersports.',
        amenities: ['Beachfront villas', 'Swimming pool', 'Water sports activities', 'Restaurant'],
        distance: '17 km from Trincomalee',
        highlights: ['Beachfront villas', 'Water sports', 'Nilaveli Beach access', 'Activity center']
      }
    ],
    'colombo': [
      {
        id: 1,
        name: 'Cinnamon Grand Colombo',
        category: 'Luxury Hotel',
        rating: 4.6,
        price: '$220',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A luxurious hotel offering a blend of Sri Lankan hospitality and international comfort, just a short distance from Galle Face Green.',
        amenities: ['Outdoor pool', 'Spa', 'Fine dining restaurants', 'Gym'],
        distance: 'In the heart of Colombo',
        highlights: ['Central location', 'Luxury amenities', 'International standards', 'Near Galle Face Green']
      },
      {
        id: 2,
        name: 'Galle Face Hotel',
        category: 'Heritage Hotel',
        rating: 4.7,
        price: '$180',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'One of Colombo\'s oldest and most iconic hotels, with colonial charm and modern luxury, offering views of the Indian Ocean.',
        amenities: ['Beachfront access', 'Swimming pool', 'Restaurant', 'Historical atmosphere'],
        distance: 'Located by the sea',
        highlights: ['Historic heritage', 'Ocean views', 'Colonial charm', 'Iconic location']
      },
      {
        id: 3,
        name: 'The Kingsbury Colombo',
        category: '5-Star Hotel',
        rating: 4.5,
        price: '$150',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A 5-star hotel offering panoramic views of the ocean and city, perfect for luxury travelers.',
        amenities: ['Infinity pool', 'Spa', 'Rooftop bar', 'Fitness center'],
        distance: '1 km from Colombo Fort',
        highlights: ['Panoramic views', 'Modern luxury', 'Rooftop dining', 'City convenience']
      }
    ],
    'galle': [
      {
        id: 1,
        name: 'Amangalla',
        category: 'Luxury Heritage Hotel',
        rating: 5.0,
        price: '$550',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A luxurious heritage hotel located within the walls of the Galle Fort, offering unparalleled views of the fort and the sea.',
        amenities: ['Spa', 'Infinity Pool', 'Fine dining restaurant', 'Heritage experience'],
        distance: 'Located inside Galle Fort',
        highlights: ['Historic fort location', 'Luxury heritage experience', 'Ocean views', 'Colonial architecture']
      },
      {
        id: 2,
        name: 'Fortaleza',
        category: 'Boutique Hotel',
        rating: 4.7,
        price: '$180',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A boutique hotel offering a blend of modern comfort and colonial charm, just a short walk from the Fort and Galle\'s bustling streets.',
        amenities: ['Outdoor pool', 'Restaurant', 'Garden views', 'Wi-Fi'],
        distance: '1 km from Galle Fort',
        highlights: ['Colonial charm', 'Modern comfort', 'Garden setting', 'Walking distance to Fort']
      },
      {
        id: 3,
        name: 'Coco Bay Unawatuna',
        category: 'Eco Resort',
        rating: 4.5,
        price: '$125',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A cozy eco-resort with views of Unawatuna Beach, perfect for those looking to relax by the ocean.',
        amenities: ['Beachfront access', 'Restaurant', 'Spa', 'Pool'],
        distance: '3 km from Galle Fort, Unawatuna Beach',
        highlights: ['Beachfront location', 'Eco-friendly', 'Ocean views', 'Relaxing atmosphere']
      }
    ],
    'wilpattu': [
      {
        id: 1,
        name: 'Big Game Wilpattu',
        category: 'Safari Lodge',
        rating: 4.6,
        price: '$165',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Luxury tented camp offering an authentic safari experience with comfortable accommodations near the park.',
        amenities: ['Safari tours', 'Restaurant', 'Nature walks', 'Wildlife viewing'],
        distance: '2 km from Wilpattu entrance',
        highlights: ['Tented accommodation', 'Safari experience', 'Close to park', 'Wildlife guides']
      },
      {
        id: 2,
        name: 'Leopard Trails Wilpattu',
        category: 'Eco Lodge',
        rating: 4.8,
        price: '$195',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Mobile tented camp that moves with the seasons to follow wildlife, offering exclusive safari experiences.',
        amenities: ['Mobile camp', 'All-inclusive safari', 'Expert trackers', 'Gourmet meals'],
        distance: 'Inside park boundaries',
        highlights: ['Mobile camp', 'Exclusive access', 'Expert guides', 'Premium experience']
      },
      {
        id: 3,
        name: 'Wilpattu Safari Camp',
        category: 'Budget Camp',
        rating: 4.3,
        price: '$85',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Comfortable budget-friendly camp with basic amenities and organized safaris.',
        amenities: ['Safari tours', 'Basic accommodation', 'Restaurant', 'WiFi'],
        distance: '5 km from park entrance',
        highlights: ['Budget friendly', 'Clean facilities', 'Safari packages', 'Good value']
      }
    ],
    'yala': [
      {
        id: 1,
        name: 'Wild Coast Tented Lodge',
        category: 'Luxury Safari Lodge',
        rating: 4.9,
        price: '$450',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Architectural masterpiece featuring cocoon-like tented suites overlooking Yala National Park.',
        amenities: ['Luxury tents', 'Infinity pool', 'Spa', 'Fine dining', 'Private safaris'],
        distance: 'Adjacent to park entrance',
        highlights: ['Unique architecture', 'Luxury experience', 'Prime location', 'Exclusive safaris']
      },
      {
        id: 2,
        name: 'Cinnamon Wild Yala',
        category: 'Safari Resort',
        rating: 4.7,
        price: '$185',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Beachside resort offering the perfect combination of safari adventures and ocean relaxation.',
        amenities: ['Beach access', 'Pool', 'Safari tours', 'Restaurant', 'Nature trails'],
        distance: '1 km from Yala',
        highlights: ['Beach & safari combo', 'Comfortable rooms', 'Good facilities', 'Great location']
      },
      {
        id: 3,
        name: 'Jetwing Yala',
        category: 'Eco Resort',
        rating: 4.6,
        price: '$155',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Eco-friendly resort with contemporary design, offering safari packages and beachfront access.',
        amenities: ['Beach access', 'Pool', 'Restaurant', 'Safari desk', 'Eco-friendly'],
        distance: '2 km from park',
        highlights: ['Eco-conscious', 'Beach location', 'Safari packages', 'Modern comfort']
      }
    ],
    'gal-oya': [
      {
        id: 1,
        name: 'Gal Oya Lodge',
        category: 'Eco Lodge',
        rating: 4.9,
        price: '$295',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Award-winning eco-lodge offering boat safaris, cultural experiences with Vedda communities, and stunning views.',
        amenities: ['All-inclusive', 'Boat safaris', 'Cultural tours', 'Gourmet dining', 'Nature walks'],
        distance: 'Near park entrance',
        highlights: ['Award-winning lodge', 'Unique experiences', 'Cultural immersion', 'Exceptional service']
      },
      {
        id: 2,
        name: 'Ekho Safari Tissa',
        category: 'Safari Hotel',
        rating: 4.5,
        price: '$125',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Comfortable hotel near Gal Oya with organized safari packages and modern amenities.',
        amenities: ['Pool', 'Restaurant', 'Safari tours', 'WiFi', 'Garden'],
        distance: '10 km from park',
        highlights: ['Good value', 'Organized tours', 'Comfortable stay', 'Easy access']
      },
      {
        id: 3,
        name: 'Gal Oya Safari Camp',
        category: 'Budget Camp',
        rating: 4.2,
        price: '$75',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Basic but clean camping accommodation with safari arrangements and local hospitality.',
        amenities: ['Camping', 'Basic meals', 'Safari booking', 'Nature guides'],
        distance: '5 km from park',
        highlights: ['Budget friendly', 'Authentic experience', 'Local guides', 'Simple comfort']
      }
    ],
    'pasikuda': [
      {
        id: 1,
        name: 'Maalu Maalu Resort',
        category: 'Beach Resort',
        rating: 4.7,
        price: '$165',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Beachfront resort with traditional architecture, offering water sports and spa facilities.',
        amenities: ['Beach access', 'Pool', 'Water sports', 'Spa', 'Restaurant'],
        distance: 'On Pasikuda Beach',
        highlights: ['Beachfront', 'Water sports', 'Traditional design', 'Spa facilities']
      },
      {
        id: 2,
        name: 'Amethyst Resort',
        category: 'Luxury Resort',
        rating: 4.8,
        price: '$195',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Modern luxury resort with direct beach access, multiple pools, and excellent dining options.',
        amenities: ['Multiple pools', 'Beach access', 'Spa', 'Water sports', 'Fine dining'],
        distance: 'Beachfront location',
        highlights: ['Modern luxury', 'Multiple pools', 'Excellent dining', 'Water activities']
      },
      {
        id: 3,
        name: 'Uga Bay',
        category: '5-Star Resort',
        rating: 4.9,
        price: '$225',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Ultra-luxury beachfront resort with spacious rooms, world-class service, and pristine beach.',
        amenities: ['Private beach', 'Infinity pool', 'Spa', 'Water sports', 'Gourmet restaurant'],
        distance: 'Prime beachfront',
        highlights: ['Ultra-luxury', 'Pristine beach', 'Exceptional service', 'Spacious rooms']
      }
    ],
    'tangalle': [
      {
        id: 1,
        name: 'Anantara Peace Haven',
        category: 'Luxury Resort',
        rating: 4.9,
        price: '$285',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Luxury clifftop resort overlooking pristine beaches with world-class spa and dining.',
        amenities: ['Clifftop location', 'Infinity pool', 'Spa', 'Fine dining', 'Private beach access'],
        distance: 'Beachfront Tangalle',
        highlights: ['Clifftop views', 'Luxury spa', 'Pristine beach', 'Fine dining']
      },
      {
        id: 2,
        name: 'Buckingham Place',
        category: 'Boutique Hotel',
        rating: 4.6,
        price: '$135',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Charming boutique hotel with colonial architecture, beautiful gardens, and beach access.',
        amenities: ['Garden', 'Pool', 'Restaurant', 'Beach access', 'WiFi'],
        distance: '500m from beach',
        highlights: ['Colonial charm', 'Beautiful gardens', 'Peaceful setting', 'Good value']
      },
      {
        id: 3,
        name: 'Amanwella',
        category: 'Ultra Luxury',
        rating: 5.0,
        price: '$625',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'One of Sri Lanka\'s most exclusive resorts, offering private villas with ocean views and ultimate luxury.',
        amenities: ['Private villas', 'Infinity pool', 'Spa', 'Fine dining', 'Private beach'],
        distance: 'Beachfront Tangalle',
        highlights: ['Ultimate luxury', 'Private villas', 'Exclusive experience', 'Perfect service']
      }
    ],
    'negombo': [
      {
        id: 1,
        name: 'Jetwing Beach',
        category: 'Beach Resort',
        rating: 4.7,
        price: '$145',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Iconic Geoffrey Bawa-designed resort with direct beach access, perfect for airport arrivals.',
        amenities: ['Beach access', 'Pool', 'Spa', 'Multiple restaurants', 'WiFi'],
        distance: '15 min from airport',
        highlights: ['Bawa design', 'Beach access', 'Near airport', 'Excellent facilities']
      },
      {
        id: 2,
        name: 'Jetwing Lagoon',
        category: 'Eco Resort',
        rating: 4.6,
        price: '$125',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Eco-friendly resort on Negombo Lagoon, offering boat tours and serene water views.',
        amenities: ['Lagoon views', 'Pool', 'Boat tours', 'Restaurant', 'Eco-friendly'],
        distance: '20 min from airport',
        highlights: ['Lagoon setting', 'Eco-conscious', 'Boat tours', 'Peaceful']
      },
      {
        id: 3,
        name: 'Heritance Negombo',
        category: 'Luxury Resort',
        rating: 4.8,
        price: '$175',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Modern luxury resort with contemporary design, beachfront location, and excellent amenities.',
        amenities: ['Beach access', 'Multiple pools', 'Spa', 'Restaurants', 'Modern design'],
        distance: '10 min from airport',
        highlights: ['Modern luxury', 'Airport proximity', 'Beach location', 'Great facilities']
      }
    ]
  };

  // Using new data source - hotels variable already set at top

  return (
    <section className="py-20 px-6 bg-neutral-sand">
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
            Where to Stay
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Carefully selected accommodations that perfectly complement your destination experience, 
            from luxury resorts to authentic local hospitality
          </p>
        </motion.div>

        {/* Hotels Grid - Compact Card Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.slice(0, 3).map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-500"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-sunset-gold text-jungle-green px-3 py-2 rounded-xl font-bold text-sm shadow-lg">
                  {hotel.price}
                  <div className="text-xs font-medium">per night</div>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-slate-lavender/90 text-white px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
                  {hotel.category}
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full backdrop-blur-sm">
                  <StarIcon className="w-4 h-4 text-sunset-gold fill-current" />
                  <span className="text-sm font-bold text-jungle-green">{hotel.rating}</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-xl font-display font-bold text-jungle-green mb-2 group-hover:text-slate-lavender transition-colors duration-300">
                    {hotel.name}
                  </h3>
                  <p className="text-slate-lavender/70 text-sm">
                    📍 {hotel.distance}
                  </p>
                </div>

                {/* Description */}
                <p className="text-slate-lavender/80 text-sm mb-4 leading-relaxed line-clamp-3">
                  {hotel.description.length > 120 
                    ? `${hotel.description.substring(0, 120)}...` 
                    : hotel.description
                  }
                </p>

                {/* Top Amenities */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-sand text-slate-lavender px-2 py-1 rounded-full text-xs font-medium"
                      >
                        ✓ {amenity}
                      </span>
                    ))}
                    {hotel.amenities.length > 3 && (
                      <span className="text-xs text-slate-lavender/60">
                        +{hotel.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  variant="primary" 
                  size="sm"
                  className="w-full"
                  onClick={() => navigate('/contact')}
                >
                  Book This Hotel
                </Button>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default DestinationHotels;