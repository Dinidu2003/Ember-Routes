import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { StarIcon, ClockIcon, UsersIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const DestinationExperiences = ({ slug }) => {
  const navigate = useNavigate();
  // Experience data for each destination
  const experienceData = {
    'kandy': [
      {
        id: 1,
        name: 'Sunrise View from Udawattekele Forest Reserve',
        description: 'Experience the serene beauty of Kandy at sunrise, with breathtaking views from the Udawattekele Forest Reserve. Enjoy the tranquility of nature as you watch the sun rise over Kandy Lake and the surrounding hills.',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '4-5 hours',
        groupSize: '2-15 people',
        difficulty: 'Moderate',
        price: '$45',
        rating: 4.9,
        highlights: ['Early morning start', 'Guided tour', 'Stunning panoramic views', 'Nature tranquility']
      },
      {
        id: 2,
        name: 'Kandy Cultural Heritage Walk',
        description: 'Discover the rich history of Kandy with a guided walk through the city\'s cultural landmarks, including the Temple of the Tooth and Royal Botanical Gardens. Learn about the royal past of Kandy and the significance of the city to Sri Lankan culture.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '3 hours',
        groupSize: '5-20 people',
        difficulty: 'Easy',
        price: '$35',
        rating: 4.7,
        highlights: ['Expert guide', 'Visit to the Temple of the Tooth', 'Explore the Royal Botanical Gardens', 'Cultural insights']
      },
      {
        id: 3,
        name: 'Photography Workshop at Kandy Lake',
        description: 'Enhance your photography skills while capturing the beauty of Kandy Lake, Temple of the Tooth, and the surrounding hills. A professional photographer will guide you to the best angles and offer tips on how to capture the stunning views.',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '6 hours',
        groupSize: '4-10 people',
        difficulty: 'Moderate',
        price: '$75',
        rating: 4.8,
        highlights: ['Professional photographer guide', 'Photography tips and techniques', 'Access to the best scenic spots around Kandy', 'Hands-on learning']
      }
    ],
    'sigiriya-rock-fortress': [
      {
        id: 1,
        name: 'Sunrise Climb to the Summit',
        description: 'Experience the magic of sunrise from atop the ancient fortress. Watch the mist clear over the Central Plains as the first rays illuminate the ancient ruins.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '4-5 hours',
        groupSize: '2-15 people',
        difficulty: 'Moderate',
        price: '$45',
        rating: 4.9,
        highlights: ['Early morning start', 'Guided tour', 'Frescoes viewing', 'Photography spots']
      },
      {
        id: 2,
        name: 'Cultural Heritage Walk',
        description: 'Discover the rich history and archaeological significance with expert guides who bring the ancient stories to life.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '3 hours',
        groupSize: '5-20 people',
        difficulty: 'Easy',
        price: '$35',
        rating: 4.7,
        highlights: ['Expert guide', 'Water gardens', 'Mirror wall', 'Historical insights']
      },
      {
        id: 3,
        name: 'Photography Workshop',
        description: 'Master the art of capturing this UNESCO site with professional photography guidance and exclusive access to best viewpoints.',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '6 hours',
        groupSize: '4-10 people',
        difficulty: 'Moderate',
        price: '$75',
        rating: 4.8,
        highlights: ['Pro photographer guide', 'Equipment tips', 'Best angles', 'Editing basics']
      }
    ],
    'temple-sacred-tooth-kandy': [
      {
        id: 1,
        name: 'Sacred Puja Ceremony',
        description: 'Witness the sacred rituals and ceremonies performed three times daily at this holiest of Buddhist temples.',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '2 hours',
        groupSize: '10-30 people',
        difficulty: 'Easy',
        price: '$25',
        rating: 4.9,
        highlights: ['Sacred ceremony', 'Traditional drums', 'Cultural significance', 'Spiritual experience']
      },
      {
        id: 2,
        name: 'Kandy Cultural Triangle',
        description: 'Explore the temple, Royal Palace Museum, and traditional arts & crafts workshops in historic Kandy.',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '4 hours',
        groupSize: '6-15 people',
        difficulty: 'Easy',
        price: '$40',
        rating: 4.6,
        highlights: ['Museum visit', 'Arts & crafts', 'Local markets', 'Traditional lunch']
      },
      {
        id: 3,
        name: 'Evening Cultural Show',
        description: 'Experience authentic Kandyan dance performances and traditional music in a historic venue.',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '2 hours',
        groupSize: '15-50 people',
        difficulty: 'Easy',
        price: '$30',
        rating: 4.7,
        highlights: ['Traditional dances', 'Fire walking', 'Live music', 'Cultural costumes']
      }
    ],
    'mirissa-beach': [
      {
        id: 1,
        name: 'Blue Whale Watching Safari',
        description: 'Encounter the majestic blue whales and dolphins in their natural habitat during peak season.',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '4-5 hours',
        groupSize: '10-25 people',
        difficulty: 'Easy',
        price: '$65',
        rating: 4.8,
        highlights: ['Blue whales', 'Dolphins', 'Marine biologist', 'Breakfast included']
      },
      {
        id: 2,
        name: 'Surfing Lessons & Beach Fun',
        description: 'Learn to surf with professional instructors on Mirissa\'s gentle waves, perfect for beginners and intermediates.',
        image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '3 hours',
        groupSize: '4-12 people',
        difficulty: 'Easy-Moderate',
        price: '$45',
        rating: 4.6,
        highlights: ['Pro instructor', 'Equipment included', 'Beach games', 'Safety briefing']
      },
      {
        id: 3,
        name: 'Sunset Coconut Hill Adventure',
        description: 'Climb the famous Coconut Hill for panoramic sunset views and enjoy fresh coconut water at the top.',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        duration: '2-3 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        price: '$25',
        rating: 4.7,
        highlights: ['Sunset views', 'Photo opportunities', 'Fresh coconuts', 'Local guide']
      }
    ],
    'galle': [
      {
        id: 1,
        name: 'Galle Fort Historical Walking Tour',
        price: '$40',
        rating: 4.9,
        duration: '3 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore the historic Galle Fort, visiting Dutch colonial buildings, narrow alleys, and the famous lighthouse.',
        highlights: ['Expert guide', 'Historic insights into colonial Sri Lanka', 'Visit Galle\'s ancient churches and temples', 'Lighthouse access and ocean views']
      },
      {
        id: 2,
        name: 'Unawatuna Beach Water Sports',
        price: '$50',
        rating: 4.8,
        duration: '3 hours',
        groupSize: '2-10 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1544968503-7ad532b11aed?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Enjoy thrilling water sports activities at Unawatuna Beach, including snorkeling, jet-skiing, and surfing.',
        highlights: ['Water sports instructor', 'Equipment provided', 'Ideal for both beginners and experienced', 'Beach safety briefing']
      },
      {
        id: 3,
        name: 'Turtle Conservation Experience',
        price: '$25',
        rating: 4.7,
        duration: '2 hours',
        groupSize: '2-20 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit one of the turtle hatcheries in the Galle area and participate in the conservation efforts to protect sea turtles.',
        highlights: ['Learn about turtle conservation', 'Release baby turtles into the ocean', 'Guided tour and educational session', 'Conservation certificate']
      }
    ],
    'colombo': [
      {
        id: 1,
        name: 'Colombo City Tour',
        price: '$35',
        rating: 4.8,
        duration: '4 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1599833975787-2c45b7201b4d?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Experience the vibrant life of Colombo with visits to the Colombo National Museum, Gangaramaya Temple, Galle Face Green, and Pettah Market.',
        highlights: ['Expert guide', 'Visit historical landmarks and cultural sites', 'Explore local markets and street food', 'City center highlights']
      },
      {
        id: 2,
        name: 'Colombo Nightlife Tour',
        price: '$45',
        rating: 4.7,
        duration: '4 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore Colombo\'s exciting nightlife, from rooftop bars to cozy pubs, and experience the vibrant local nightlife scene.',
        highlights: ['Visit Colombo\'s best bars and clubs', 'Live music and entertainment', 'Local drink specialties', 'Nightlife guide']
      },
      {
        id: 3,
        name: 'Colombo Street Food Tour',
        price: '$30',
        rating: 4.9,
        duration: '3 hours',
        groupSize: '2-12 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Discover the best street food spots in Pettah and Colombo Fort areas. Taste local delicacies such as kottu roti, hoppers, and samosas.',
        highlights: ['Taste authentic Sri Lankan street food', 'Visit local markets and street vendors', 'Discover Colombo\'s culinary culture', 'Food safety guidance']
      }
    ],
    'trincomalee': [
      {
        id: 1,
        name: 'Snorkeling at Pigeon Island',
        price: '$40',
        rating: 4.9,
        duration: '3 hours',
        groupSize: '2-10 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore the vibrant coral reefs and marine life around Pigeon Island, one of Sri Lanka\'s best snorkeling destinations.',
        highlights: ['Snorkeling guide', 'Equipment provided', 'Best for beginners and experienced snorkelers', 'Marine sanctuary access']
      },
      {
        id: 2,
        name: 'Koneswaram Temple Tour',
        price: '$25',
        rating: 4.8,
        duration: '2 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit the historic Koneswaram Temple, learn about its significance, and enjoy the panoramic views from the hilltop.',
        highlights: ['Expert guide', 'History and cultural insights', 'Visit the surrounding natural beauty', 'Panoramic ocean views']
      },
      {
        id: 3,
        name: 'Beach Day at Uppuveli',
        price: '$20',
        rating: 4.7,
        duration: 'Full Day',
        groupSize: '1-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Relax on the calm shores of Uppuveli Beach, perfect for swimming and sunbathing.',
        highlights: ['Beach chairs and umbrellas', 'Water activities available (jet-skiing, kayaking)', 'Relaxing atmosphere', 'Pristine white sand beach']
      }
    ],
    'mirissa': [
      {
        id: 1,
        name: 'Whale Watching Tour',
        price: '$55',
        rating: 4.9,
        duration: '3-4 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Embark on an exciting whale-watching tour to spot blue whales, dolphins, and other marine life in the waters off Mirissa.',
        highlights: ['Experienced crew and guides', 'Sightings of whales, dolphins, and more', 'Refreshments included', 'Best whale watching in the world']
      },
      {
        id: 2,
        name: 'Snorkeling at Secret Beach',
        price: '$40',
        rating: 4.7,
        duration: '2 hours',
        groupSize: '2-8 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Discover the underwater world of Mirissa at Secret Beach, a secluded and peaceful spot perfect for snorkeling.',
        highlights: ['Snorkeling equipment provided', 'Guide included', 'Clear, calm waters for great visibility', 'Hidden gem location']
      },
      {
        id: 3,
        name: 'Sunset Cruise',
        price: '$50',
        rating: 4.8,
        duration: '2 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Relax and enjoy a sunset cruise along the coast of Mirissa, complete with stunning ocean views and a chance to spot dolphins.',
        highlights: ['Guided tour with refreshments', 'Perfect for a romantic evening', 'Ideal for photography lovers', 'Dolphin spotting opportunities']
      }
    ],
    'sigiriya': [
      {
        id: 1,
        name: 'Sunrise Climb to the Summit',
        price: '$45',
        rating: 4.9,
        duration: '4-5 hours',
        groupSize: '2-15 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Experience the magnificent sunrise from the top of Sigiriya Rock with guided tour and frescoes viewing.',
        highlights: ['Guided tour', 'Frescoes viewing', 'Sunrise experience', 'Historical insights']
      },
      {
        id: 2,
        name: 'Cultural Heritage Walk',
        price: '$35',
        rating: 4.8,
        duration: '3 hours',
        groupSize: '5-20 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore the water gardens, mirror wall, and learn about the rich history of this ancient fortress.',
        highlights: ['Expert guide', 'Water gardens', 'Mirror wall', 'Historical context']
      },
      {
        id: 3,
        name: 'Photography Workshop',
        price: '$75',
        rating: 4.9,
        duration: '6 hours',
        groupSize: '4-10 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Professional photography workshop focusing on capturing the best angles and lighting of Sigiriya.',
        highlights: ['Pro photographer guide', 'Best angles', 'Equipment tips', 'Post-processing guidance']
      }
    ],
    'nuwara-eliya': [
      {
        id: 1,
        name: 'Tea Estate Tour',
        price: '$40',
        rating: 4.8,
        duration: '2 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Learn about tea production process and sample some of the finest Ceylon tea.',
        highlights: ['Tea production insights', 'Local tea sampling', 'Plantation walk', 'Expert guide']
      },
      {
        id: 2,
        name: 'Gregory Lake Boating',
        price: '$25',
        rating: 4.6,
        duration: '1 hour',
        groupSize: '2-6 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Enjoy serene views and peaceful boating experience on the beautiful Gregory Lake.',
        highlights: ['Scenic lake views', 'Peaceful boating', 'Photo opportunities', 'Mountain backdrop']
      },
      {
        id: 3,
        name: 'Hakgala Botanical Garden Tour',
        price: '$30',
        rating: 4.7,
        duration: '2 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore Sri Lanka\'s second-largest botanical garden with rare plants and beautiful landscapes.',
        highlights: ['Rare plant species', 'Beautiful landscapes', 'Botanical insights', 'Nature photography']
      }
    ],
    'anuradhapura': [
      {
        id: 1,
        name: 'Sacred City Tour',
        price: '$35',
        rating: 4.9,
        duration: '3 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore the Sri Maha Bodhi Tree, Ruwanwelisaya, and other sacred monuments with an expert guide.',
        highlights: ['Sri Maha Bodhi Tree', 'Ruwanwelisaya Stupa', 'Expert guide', 'Sacred monuments']
      },
      {
        id: 2,
        name: 'Ancient Monasteries & Stupas',
        price: '$45',
        rating: 4.8,
        duration: '4 hours',
        groupSize: '2-10 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit Jetavanarama Stupa, Abhayagiri Monastery, and learn about ancient Buddhist culture.',
        highlights: ['Jetavanarama Stupa', 'Abhayagiri Monastery', 'Buddhist culture', 'Ancient architecture']
      },
      {
        id: 3,
        name: 'Cycling Tour of Anuradhapura',
        price: '$25',
        rating: 4.7,
        duration: '2 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore the ruins on a bicycle, visiting the key historical sites in the ancient city.',
        highlights: ['Bicycle exploration', 'Key historical sites', 'Ancient city tour', 'Efficient coverage']
      }
    ],
    'ella': [
      {
        id: 1,
        name: 'Ella Rock Hike',
        price: '$40',
        rating: 4.8,
        duration: '3-4 hours',
        groupSize: '2-10 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1605832180747-d2421bbad518?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Enjoy a scenic hike with panoramic views of Ella and the valleys below.',
        highlights: ['Panoramic views', 'Scenic mountain trek', 'Valley views', 'Adventure hiking']
      },
      {
        id: 2,
        name: 'Nine Arches Bridge Tour',
        price: '$30',
        rating: 4.7,
        duration: '1.5 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit this iconic bridge and learn about its history and architecture.',
        highlights: ['Iconic railway bridge', 'Historical insights', 'Architecture tour', 'Photo opportunities']
      },
      {
        id: 3,
        name: 'Ravana Falls Trek',
        price: '$25',
        rating: 4.6,
        duration: '2 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'A relaxing trek to one of Ella\'s most famous waterfalls.',
        highlights: ['Famous waterfall', 'Nature photography', 'Refreshing experience', 'Easy trek']
      }
    ],
    'jaffna': [
      {
        id: 1,
        name: 'Jaffna Fort & Cultural Tour',
        price: '$25',
        rating: 4.5,
        duration: '2-3 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore the Jaffna Fort, local markets, and cultural landmarks with a guide.',
        highlights: ['Historic Dutch fort', 'Local markets', 'Cultural landmarks', 'Expert guide']
      },
      {
        id: 2,
        name: 'Beach Day at Casuarina Beach',
        price: '$20',
        rating: 4.4,
        duration: '3 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Relax on the beach and enjoy swimming in the clear waters.',
        highlights: ['Tranquil beach', 'Clear waters', 'Swimming', 'Beach relaxation']
      },
      {
        id: 3,
        name: 'Jaffna Culinary Tour',
        price: '$35',
        rating: 4.6,
        duration: '3 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Taste local Jaffna specialties like crab curry and Jaffna paratha.',
        highlights: ['Local cuisine', 'Crab curry', 'Jaffna paratha', 'Food culture']
      }
    ],
    'hikkaduwa': [
      {
        id: 1,
        name: 'Snorkeling at Hikkaduwa Marine Park',
        price: '$30',
        rating: 4.7,
        duration: '2 hours',
        groupSize: '2-8 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore vibrant coral reefs and spot diverse marine life like tropical fish and turtles.',
        highlights: ['Coral reef exploration', 'Marine life spotting', 'Tropical fish', 'Sea turtle encounters']
      },
      {
        id: 2,
        name: 'Surfing Lessons',
        price: '$45',
        rating: 4.6,
        duration: '2 hours',
        groupSize: '1-5 people',
        difficulty: 'Beginner',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Learn to surf with a certified instructor at Hikkaduwa Beach.',
        highlights: ['Certified instructor', 'Beginner-friendly', 'Beach surfing', 'Equipment provided']
      },
      {
        id: 3,
        name: 'Turtle Watching Tour',
        price: '$25',
        rating: 4.5,
        duration: '1.5 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit a local turtle hatchery and learn about sea turtle conservation efforts.',
        highlights: ['Turtle hatchery visit', 'Conservation education', 'Sea turtle protection', 'Wildlife experience']
      }
    ],
    'polonnaruwa': [
      {
        id: 1,
        name: 'Polonnaruwa Ancient City Tour',
        price: '$40',
        rating: 4.8,
        duration: '3 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit the major archaeological sites of Polonnaruwa, including Gal Vihara, Vatadage, and the Royal Palace.',
        highlights: ['Gal Vihara temple', 'Vatadage ruins', 'Royal Palace', 'Expert guide']
      },
      {
        id: 2,
        name: 'Cycling Tour of Polonnaruwa',
        price: '$25',
        rating: 4.6,
        duration: '3 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Cycle through the ancient city and visit various ruins, including Kiri Vihara and Parakrama Samudra.',
        highlights: ['Bicycle exploration', 'Kiri Vihara', 'Parakrama Samudra', 'Ancient ruins']
      },
      {
        id: 3,
        name: 'Boat Ride on Parakrama Samudra',
        price: '$35',
        rating: 4.7,
        duration: '1.5 hours',
        groupSize: '2-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Take a relaxing boat ride on the Parakrama Samudra and enjoy the surrounding natural beauty.',
        highlights: ['Ancient reservoir', 'Scenic boat ride', 'Natural beauty', 'Relaxing experience']
      }
    ],
    'wilpattu': [
      {
        id: 1,
        name: 'Full Day Leopard Safari',
        price: '$85',
        rating: 4.8,
        duration: '6-8 hours',
        groupSize: '4-6 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1535338454770-44aaa5e2f36e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Experience a full day safari with expert trackers searching for leopards, elephants, and sloth bears around the natural lakes.',
        highlights: ['Leopard tracking', 'Elephant sightings', 'Natural lakes', 'Expert guide']
      },
      {
        id: 2,
        name: 'Morning Wildlife Safari',
        price: '$60',
        rating: 4.7,
        duration: '4 hours',
        groupSize: '4-6 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Early morning safari when animals are most active, with opportunities to spot diverse wildlife around the willus.',
        highlights: ['Early morning start', 'Active wildlife', 'Birdwatching', 'Breakfast included']
      },
      {
        id: 3,
        name: 'Photography Safari',
        price: '$95',
        rating: 4.9,
        duration: '6 hours',
        groupSize: '2-4 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Specialized photography safari with extended stops at prime locations for wildlife photography.',
        highlights: ['Photography focused', 'Prime locations', 'Small group', 'Expert guidance']
      }
    ],
    'yala': [
      {
        id: 1,
        name: 'Leopard Tracking Safari',
        price: '$90',
        rating: 4.9,
        duration: '5-6 hours',
        groupSize: '4-6 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Track leopards in Block 1 with experienced guides who know the territories and behaviors of individual leopards.',
        highlights: ['Leopard hotspots', 'Expert trackers', 'Elephant herds', 'Sloth bears']
      },
      {
        id: 2,
        name: 'Full Day Wildlife Safari',
        price: '$110',
        rating: 4.8,
        duration: '8-10 hours',
        groupSize: '4-6 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1535338454770-44aaa5e2f36e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Comprehensive safari covering multiple blocks for maximum wildlife viewing opportunities.',
        highlights: ['Multiple blocks', 'Packed lunch', 'Diverse wildlife', 'Coastal areas']
      },
      {
        id: 3,
        name: 'Ancient Temple & Safari Combo',
        price: '$95',
        rating: 4.7,
        duration: '6 hours',
        groupSize: '4-8 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Combine wildlife safari with a visit to Sithulpawwa Rock Temple inside the park.',
        highlights: ['Wildlife viewing', 'Ancient temple', 'Cultural insights', 'History & nature']
      }
    ],
    'gal-oya': [
      {
        id: 1,
        name: 'Boat Safari - Swimming Elephants',
        price: '$75',
        rating: 4.8,
        duration: '3-4 hours',
        groupSize: '6-12 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1534759846116-5799c33ce22a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Unique boat safari on Senanayake Samudraya to witness elephants swimming between islands.',
        highlights: ['Swimming elephants', 'Boat safari', 'Bird watching', 'Scenic reservoir']
      },
      {
        id: 2,
        name: 'Combined Boat & Jeep Safari',
        price: '$105',
        rating: 4.9,
        duration: '6-7 hours',
        groupSize: '4-8 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Experience both boat and jeep safaris for comprehensive wildlife viewing on land and water.',
        highlights: ['Boat & jeep safari', 'Diverse wildlife', 'Lunch included', 'Complete experience']
      },
      {
        id: 3,
        name: 'Vedda Village Cultural Tour',
        price: '$50',
        rating: 4.6,
        duration: '3 hours',
        groupSize: '4-12 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit indigenous Vedda communities and learn about their traditional lifestyle and customs.',
        highlights: ['Vedda village', 'Cultural insights', 'Traditional practices', 'Indigenous community']
      }
    ],
    'pasikuda': [
      {
        id: 1,
        name: 'Water Sports Package',
        price: '$65',
        rating: 4.7,
        duration: '3-4 hours',
        groupSize: '2-8 people',
        difficulty: 'Easy-Moderate',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Enjoy jet skiing, kayaking, and snorkeling in the calm, shallow waters of Pasikuda Bay.',
        highlights: ['Jet skiing', 'Kayaking', 'Snorkeling', 'Equipment included']
      },
      {
        id: 2,
        name: 'Snorkeling & Coral Reef Tour',
        price: '$45',
        rating: 4.6,
        duration: '2-3 hours',
        groupSize: '4-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore vibrant coral reefs and marine life in the crystal-clear waters of Pasikuda.',
        highlights: ['Coral reefs', 'Marine life', 'Guided tour', 'Safe for beginners']
      },
      {
        id: 3,
        name: 'Sunrise Beach Yoga & Breakfast',
        price: '$35',
        rating: 4.8,
        duration: '2 hours',
        groupSize: '2-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Start your day with sunrise yoga on the beach followed by a healthy breakfast.',
        highlights: ['Beach yoga', 'Sunrise views', 'Healthy breakfast', 'Relaxation']
      }
    ],
    'tangalle': [
      {
        id: 1,
        name: 'Turtle Nesting Experience',
        price: '$40',
        rating: 4.9,
        duration: '2-3 hours',
        groupSize: '4-12 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Night visit to Rekawa Beach to witness sea turtles nesting with conservation guides.',
        highlights: ['Turtle nesting', 'Night beach walk', 'Conservation education', 'Guided experience']
      },
      {
        id: 2,
        name: 'Mulkirigala Rock Temple Tour',
        price: '$35',
        rating: 4.7,
        duration: '3 hours',
        groupSize: '4-15 people',
        difficulty: 'Moderate',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Climb the ancient rock temple and explore cave shrines with stunning frescoes and Buddha statues.',
        highlights: ['Ancient temple', 'Cave shrines', 'Panoramic views', 'Cultural heritage']
      },
      {
        id: 3,
        name: 'Lagoon Boat Safari',
        price: '$50',
        rating: 4.6,
        duration: '2-3 hours',
        groupSize: '4-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Explore mangrove ecosystems and spot diverse birdlife on a peaceful lagoon boat tour.',
        highlights: ['Mangrove forests', 'Bird watching', 'Peaceful experience', 'Nature exploration']
      }
    ],
    'negombo': [
      {
        id: 1,
        name: 'Fish Market & Lagoon Tour',
        price: '$30',
        rating: 4.6,
        duration: '3 hours',
        groupSize: '4-12 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit the bustling fish market at dawn and take a boat tour through the scenic Negombo Lagoon.',
        highlights: ['Fish market visit', 'Lagoon boat tour', 'Local life', 'Early morning start']
      },
      {
        id: 2,
        name: 'Dutch Canal Boat Ride',
        price: '$35',
        rating: 4.7,
        duration: '2 hours',
        groupSize: '4-15 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Cruise through historic Dutch canals and explore fishing villages and mangrove ecosystems.',
        highlights: ['Dutch canals', 'Fishing villages', 'Mangroves', 'Colonial heritage']
      },
      {
        id: 3,
        name: 'Culinary Seafood Experience',
        price: '$55',
        rating: 4.8,
        duration: '4 hours',
        groupSize: '4-10 people',
        difficulty: 'Easy',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        description: 'Visit the fish market, learn to cook traditional seafood dishes, and enjoy a feast.',
        highlights: ['Cooking class', 'Fish market tour', 'Traditional recipes', 'Seafood feast']
      }
    ]
  };

  const experiences = experienceData[slug] || experienceData['trincomalee'];

  return (
    <section id="experiences" className="py-20 px-6 bg-white">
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
            Featured Experiences
          </h2>
          <p className="text-xl text-slate-lavender max-w-3xl mx-auto">
            Immerse yourself in carefully curated experiences that showcase the best of this magnificent destination
          </p>
        </motion.div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-brand-glow transition-all duration-500 group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={experience.image}
                  alt={experience.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Price & Rating Badge */}
                <div className="absolute top-4 right-4 bg-sunset-gold text-jungle-green px-3 py-2 rounded-full font-bold shadow-lg">
                  {experience.price}
                </div>
                
                <div className="absolute top-4 left-4 bg-white/90 text-jungle-green px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm flex items-center gap-1">
                  <StarIcon className="w-4 h-4 text-sunset-gold" />
                  <span>{experience.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-jungle-green mb-3 group-hover:text-slate-lavender transition-colors duration-300">
                  {experience.name}
                </h3>

                <p className="text-slate-lavender/80 mb-6 text-sm leading-relaxed h-16 overflow-hidden">
                  {experience.description.length > 120 
                    ? `${experience.description.substring(0, 120)}...` 
                    : experience.description
                  }
                </p>

                {/* Meta Info */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <ClockIcon className="w-5 h-5 text-sunset-gold mx-auto mb-1" />
                    <div className="text-xs font-semibold text-jungle-green">{experience.duration}</div>
                  </div>
                  <div className="text-center">
                    <UsersIcon className="w-5 h-5 text-sunset-gold mx-auto mb-1" />
                    <div className="text-xs font-semibold text-jungle-green">{experience.groupSize}</div>
                  </div>
                  <div className="text-center">
                    <div className="w-5 h-5 mx-auto mb-1 text-sunset-gold font-bold">⚡</div>
                    <div className="text-xs font-semibold text-jungle-green">{experience.difficulty}</div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {experience.highlights.slice(0, 3).map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-sand text-slate-lavender px-2 py-1 rounded-full text-xs font-medium"
                      >
                        ✓ {highlight}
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
                    Book Now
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

export default DestinationExperiences;