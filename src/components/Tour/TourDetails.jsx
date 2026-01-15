// Tour Details Component - Complete tour detail page
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { StarIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { getRandomHotels } from '../../utils/hotelData';

const TourDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeDay, setActiveDay] = useState(1);

  // Sample tour data - in real app, this would come from API
  const tourData = {
    1: {
      name: "Cultural Heritage Tour",
      shortDescription: "Explore ancient temples, royal palaces, and UNESCO World Heritage sites",
      longDescription: "Immerse yourself in Sri Lanka's rich cultural tapestry as you journey through millennia of history. This comprehensive tour takes you to the most significant cultural and archaeological sites, where ancient kingdoms once flourished and Buddhist traditions continue to thrive.",
      duration: "7 Days / 6 Nights",
      price: "$1,299",
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1512100356356-de1b84283e18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Colombo",
          activities: ["Airport pickup", "Check-in at hotel", "Welcome dinner", "Brief about the tour"],
          accommodation: "Luxury Hotel in Colombo",
          meals: "Dinner"
        },
        {
          day: 2,
          title: "Colombo to Kandy",
          activities: ["Visit Temple of the Tooth", "Royal Botanical Gardens", "Cultural dance show", "Kandy Lake walk"],
          accommodation: "Heritage Hotel in Kandy",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 3,
          title: "Kandy to Sigiriya",
          activities: ["Climb Sigiriya Rock Fortress", "Village tour", "Traditional cooking class", "Sunset at Pidurangala Rock"],
          accommodation: "Boutique Resort near Sigiriya",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 4,
          title: "Ancient Polonnaruwa",
          activities: ["Explore Polonnaruwa ruins", "Bicycle tour of archaeological sites", "Visit Gal Vihara", "Local market visit"],
          accommodation: "Eco Lodge in Polonnaruwa",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 5,
          title: "Anuradhapura Discovery",
          activities: ["Sacred Bo Tree visit", "Ancient monasteries", "Ruwanwelisaya Stupa", "Archaeological museum"],
          accommodation: "Heritage Hotel in Anuradhapura",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 6,
          title: "Return to Colombo",
          activities: ["Morning temple visit", "Shopping in Colombo", "City tour", "Farewell dinner"],
          accommodation: "Luxury Hotel in Colombo",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 7,
          title: "Departure",
          activities: ["Check-out", "Last-minute shopping", "Airport transfer", "Departure"],
          accommodation: "Day use until departure",
          meals: "Breakfast"
        }
      ],
      featuredExperiences: [
        {
          title: "Sigiriya Rock Fortress",
          description: "Climb the ancient rock fortress and marvel at the breathtaking views",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Temple of the Tooth",
          description: "Visit the sacred temple housing Buddha's tooth relic",
          image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Cultural Dance Show",
          description: "Experience traditional Sri Lankan dance and music performances",
          image: "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
      ],
      included: [
        "Accommodation in luxury/heritage hotels",
        "All meals as mentioned in itinerary",
        "Private air-conditioned vehicle with driver",
        "Professional English-speaking guide",
        "All entrance fees to monuments and sites",
        "Cultural dance show tickets",
        "Airport transfers",
        "Government taxes and service charges"
      ],
      excluded: [
        "International flights",
        "Visa fees",
        "Travel insurance",
        "Personal expenses and tips",
        "Alcoholic beverages",
        "Optional activities not mentioned",
        "Camera/video fees at some sites",
        "Early check-in/late check-out charges"
      ],
      sampleHotels: getRandomHotels(3)
    },
    2: {
      name: "Adventure & Wildlife",
      shortDescription: "Safari adventures, wildlife encounters, and thrilling outdoor activities",
      longDescription: "Experience the wild side of Sri Lanka with thrilling safaris, wildlife encounters, and adventure activities. From elephant herds to elusive leopards, discover nature at its finest.",
      duration: "5 Days / 4 Nights",
      price: "$899",
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival & Pinnawala",
          activities: ["Airport pickup", "Visit Pinnawala Elephant Orphanage", "Transfer to Habarana", "Evening relaxation"],
          accommodation: "Safari Lodge in Habarana",
          meals: "Lunch, Dinner"
        },
        {
          day: 2,
          title: "Minneriya National Park",
          activities: ["Morning safari in Minneriya", "Elephant gathering experience", "Afternoon village tour", "Traditional lunch"],
          accommodation: "Safari Lodge in Habarana",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 3,
          title: "Yala National Park",
          activities: ["Transfer to Yala", "Afternoon safari", "Leopard tracking", "Sunset viewing"],
          accommodation: "Tented Camp near Yala",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 4,
          title: "Full Day Yala Safari",
          activities: ["Early morning safari", "Wildlife photography", "Bird watching", "Evening safari"],
          accommodation: "Tented Camp near Yala",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 5,
          title: "Departure",
          activities: ["Morning relaxation", "Transfer to Colombo", "Last-minute shopping", "Airport drop-off"],
          accommodation: "Day use",
          meals: "Breakfast"
        }
      ],
      featuredExperiences: [
        {
          title: "Yala Leopard Safari",
          description: "Track the elusive leopards in their natural habitat",
          image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Elephant Gathering",
          description: "Witness hundreds of elephants at Minneriya National Park",
          image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Wildlife Photography",
          description: "Capture stunning moments with exotic wildlife",
          image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
      ],
      included: ["Safari jeep tours", "Wildlife expert guide", "All park fees", "Accommodation", "Meals", "Binoculars", "Water bottles"],
      excluded: ["International flights", "Travel insurance", "Personal expenses", "Optional activities", "Alcoholic beverages"],
      sampleHotels: getRandomHotels(3)
    },
    3: {
      name: "Beach Paradise Escape",
      shortDescription: "Relax on pristine beaches and experience coastal charm",
      longDescription: "Unwind on Sri Lanka's stunning beaches, enjoy water sports, whale watching, and explore historic coastal towns. The perfect tropical getaway.",
      duration: "4 Days / 3 Nights",
      price: "$699",
      rating: 4.7,
      images: [
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1540202404-d0c7fe46a087?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Mirissa",
          activities: ["Airport pickup", "Transfer to Mirissa", "Beach resort check-in", "Sunset beach walk"],
          accommodation: "Beach Resort in Mirissa",
          meals: "Dinner"
        },
        {
          day: 2,
          title: "Whale Watching Adventure",
          activities: ["Early morning whale watching", "Swimming and snorkeling", "Beach relaxation", "Water sports"],
          accommodation: "Beach Resort in Mirissa",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 3,
          title: "Galle Fort Exploration",
          activities: ["Visit historic Galle Fort", "Colonial architecture tour", "Shopping in Galle", "Return to beach"],
          accommodation: "Beach Resort in Mirissa",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 4,
          title: "Departure",
          activities: ["Morning beach time", "Check-out", "Transfer to Colombo", "Airport drop-off"],
          accommodation: "Day use",
          meals: "Breakfast"
        }
      ],
      featuredExperiences: [
        {
          title: "Whale Watching",
          description: "Spot blue whales and dolphins in their natural habitat",
          image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Galle Fort",
          description: "Explore the UNESCO World Heritage Dutch fort",
          image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Water Sports",
          description: "Enjoy surfing, snorkeling, and beach activities",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
      ],
      included: ["Beach resort accommodation", "Water sports activities", "Whale watching tour", "All transfers", "Breakfast", "Galle Fort tour"],
      excluded: ["International flights", "Lunch and dinner", "Travel insurance", "Personal expenses", "Alcoholic beverages"],
      sampleHotels: getRandomHotels(3)
    },
    4: {
      name: "Tea Country Experience",
      shortDescription: "Journey through emerald tea plantations and cool hill country",
      longDescription: "Explore the lush green tea estates of Sri Lanka's hill country. Visit tea factories, enjoy scenic train rides, and experience the colonial charm of Nuwara Eliya.",
      duration: "3 Days / 2 Nights",
      price: "$549",
      rating: 4.6,
      images: [
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        {
          day: 1,
          title: "Journey to Nuwara Eliya",
          activities: ["Pickup from Colombo", "Scenic drive to hill country", "Visit tea factory", "Check-in to colonial hotel"],
          accommodation: "Colonial Hotel in Nuwara Eliya",
          meals: "Lunch, Dinner"
        },
        {
          day: 2,
          title: "Tea Plantation Exploration",
          activities: ["Visit Pedro Tea Estate", "Tea plucking experience", "Horton Plains National Park", "World's End viewpoint"],
          accommodation: "Colonial Hotel in Nuwara Eliya",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 3,
          title: "Scenic Train to Ella",
          activities: ["Famous train ride to Ella", "Nine Arch Bridge visit", "Little Adam's Peak hike", "Return to Colombo"],
          accommodation: "Day use",
          meals: "Breakfast"
        }
      ],
      featuredExperiences: [
        {
          title: "Tea Factory Tour",
          description: "Learn how Ceylon tea is processed from leaf to cup",
          image: "https://images.unsplash.com/photo-1564670670816-9601508685d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Scenic Train Ride",
          description: "Experience one of the world's most beautiful train journeys",
          image: "https://images.unsplash.com/photo-1610632556100-e1f3d8e8c1e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Horton Plains",
          description: "Trek to World's End with stunning highland views",
          image: "https://images.unsplash.com/photo-1587819558008-a84d8925c3f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
      ],
      included: ["Hill country hotels", "Tea factory tours", "Scenic train journey", "All meals", "Guide service", "Horton Plains entrance"],
      excluded: ["International flights", "Travel insurance", "Personal expenses", "Optional activities"],
      sampleHotels: getRandomHotels(3)
    },
    5: {
      name: "Spiritual Journey",
      shortDescription: "Discover Buddhist temples, meditation retreats, and sacred sites",
      longDescription: "Embark on a spiritual journey through Sri Lanka's most sacred Buddhist sites. Experience meditation, temple rituals, and find inner peace in serene locations.",
      duration: "6 Days / 5 Nights",
      price: "$1,199",
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Kandy",
          activities: ["Airport pickup", "Transfer to Kandy", "Temple of the Tooth Relic visit", "Evening cultural show"],
          accommodation: "Hotel in Kandy",
          meals: "Dinner"
        },
        {
          day: 2,
          title: "Kandy Spiritual Sites",
          activities: ["Meditation session", "Visit Buddhist monasteries", "Royal Botanical Gardens", "Lake walk meditation"],
          accommodation: "Hotel in Kandy",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 3,
          title: "Ancient City of Anuradhapura",
          activities: ["Travel to Anuradhapura", "Sacred Bodhi Tree visit", "Ancient dagobas tour", "Meditation at ruins"],
          accommodation: "Hotel in Anuradhapura",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 4,
          title: "Mihintale Pilgrimage",
          activities: ["Mihintale temple climb", "Meditation retreat", "Monk interaction", "Spiritual teachings"],
          accommodation: "Hotel in Anuradhapura",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 5,
          title: "Dambulla Cave Temples",
          activities: ["Travel to Dambulla", "Cave temple exploration", "Golden temple visit", "Meditation session"],
          accommodation: "Hotel in Dambulla",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 6,
          title: "Departure",
          activities: ["Morning meditation", "Transfer to Colombo", "Gangaramaya Temple visit", "Airport drop-off"],
          accommodation: "Day use",
          meals: "Breakfast"
        }
      ],
      featuredExperiences: [
        {
          title: "Temple of the Tooth",
          description: "Visit the most sacred Buddhist temple in Sri Lanka",
          image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Meditation Retreats",
          description: "Practice mindfulness in serene temple settings",
          image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Sacred Bodhi Tree",
          description: "Experience the ancient tree of enlightenment",
          image: "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
      ],
      included: ["Temple accommodations", "Meditation sessions", "Spiritual guide", "All temple visits", "Vegetarian meals", "Cultural shows"],
      excluded: ["International flights", "Travel insurance", "Personal expenses", "Donations to temples"],
      sampleHotels: getRandomHotels(3)
    },
    6: {
      name: "Complete Sri Lanka",
      shortDescription: "The ultimate Sri Lankan experience covering all major attractions",
      longDescription: "Experience everything Sri Lanka has to offer in this comprehensive tour. From cultural heritage to wildlife, beaches to mountains, this is the complete island adventure.",
      duration: "14 Days / 13 Nights",
      price: "$2,499",
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Colombo",
          activities: ["Airport pickup", "Colombo city tour", "Gangaramaya Temple", "Galle Face Green"],
          accommodation: "Hotel in Colombo",
          meals: "Dinner"
        },
        {
          day: 2,
          title: "Cultural Triangle - Anuradhapura",
          activities: ["Drive to Anuradhapura", "Sacred Bodhi Tree", "Ancient dagobas", "Archaeological sites"],
          accommodation: "Hotel in Anuradhapura",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 3,
          title: "Sigiriya Rock Fortress",
          activities: ["Climb Sigiriya Rock", "Ancient frescoes", "Water gardens", "Pidurangala Rock sunset"],
          accommodation: "Hotel in Sigiriya",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 4,
          title: "Polonnaruwa & Minneriya",
          activities: ["Polonnaruwa ancient city", "Royal Palace ruins", "Gal Vihara", "Minneriya elephant safari"],
          accommodation: "Hotel in Sigiriya",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 5,
          title: "Dambulla & Kandy",
          activities: ["Cave temples tour", "Spice garden visit", "Temple of the Tooth", "Cultural dance show"],
          accommodation: "Hotel in Kandy",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 6,
          title: "Kandy Exploration",
          activities: ["Royal Botanical Gardens", "Gem museum", "Traditional crafts", "Lake walk"],
          accommodation: "Hotel in Kandy",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 7,
          title: "Journey to Tea Country",
          activities: ["Pinnawala Elephant Orphanage", "Ramboda waterfall", "Tea factory tour", "Nuwara Eliya town"],
          accommodation: "Hotel in Nuwara Eliya",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 8,
          title: "Horton Plains & Ella",
          activities: ["World's End trek", "Baker's Falls", "Scenic train to Ella", "Nine Arch Bridge"],
          accommodation: "Hotel in Ella",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 9,
          title: "Ella Adventures",
          activities: ["Little Adam's Peak", "Ravana Falls", "Zip-lining", "Ella Rock hike"],
          accommodation: "Hotel in Ella",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 10,
          title: "Yala National Park",
          activities: ["Drive to Yala", "Afternoon safari", "Leopard tracking", "Bird watching"],
          accommodation: "Tented Camp near Yala",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 11,
          title: "Yala Safari & Mirissa",
          activities: ["Morning safari", "Transfer to south coast", "Beach relaxation", "Sunset viewing"],
          accommodation: "Beach Resort in Mirissa",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 12,
          title: "Whale Watching & Beach",
          activities: ["Whale watching tour", "Snorkeling", "Water sports", "Beach activities"],
          accommodation: "Beach Resort in Mirissa",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 13,
          title: "Galle Fort & Bentota",
          activities: ["Galle Fort exploration", "Colonial architecture", "Bentota beach", "Water activities"],
          accommodation: "Beach Resort in Bentota",
          meals: "Breakfast, Lunch, Dinner"
        },
        {
          day: 14,
          title: "Departure",
          activities: ["Morning beach time", "Last-minute shopping", "Transfer to Colombo", "Airport drop-off"],
          accommodation: "Day use",
          meals: "Breakfast"
        }
      ],
      featuredExperiences: [
        {
          title: "Ancient Kingdoms",
          description: "Explore UNESCO World Heritage cultural sites",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Wildlife Safaris",
          description: "Track leopards, elephants, and exotic birds",
          image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        },
        {
          title: "Beach Paradise",
          description: "Relax on pristine southern beaches and whale watch",
          image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        }
      ],
      included: ["All accommodations", "All meals", "Private vehicle", "Expert guide", "All activities", "All entrance fees", "Safari jeeps", "Train tickets"],
      excluded: ["International flights", "Travel insurance", "Personal expenses", "Tips and gratuities", "Alcoholic beverages"],
      sampleHotels: getRandomHotels(3)
    },
    7: {
      name: "Romantic Honeymoon",
      shortDescription: "Luxurious romantic getaway with private experiences for couples",
      longDescription: "Celebrate your love in paradise with this carefully curated honeymoon package featuring luxury resorts, private beach dinners, couples spa treatments, and romantic experiences.",
      duration: "7 Days / 6 Nights",
      price: "$1,899",
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1540202404-d0c7fe46a087?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        { day: 1, title: "Arrival & Welcome", activities: ["Airport welcome with flowers", "Luxury resort check-in", "Welcome spa treatment", "Romantic dinner on beach"], accommodation: "5-Star Beach Resort", meals: "Dinner" },
        { day: 2, title: "Beach & Relaxation", activities: ["Couples massage", "Private beach cabana", "Water sports", "Sunset cruise"], accommodation: "5-Star Beach Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 3, title: "Whale Watching", activities: ["Private whale watching tour", "Champagne breakfast", "Beach picnic", "Starlit dinner"], accommodation: "5-Star Beach Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 4, title: "Cultural Experience", activities: ["Galle Fort private tour", "Jewelry shopping", "Traditional Sri Lankan cooking class", "Cultural show"], accommodation: "5-Star Beach Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 5, title: "Tea Country Romance", activities: ["Scenic drive to hill country", "Tea plantation visit", "Private garden dinner", "Fireplace evening"], accommodation: "Colonial Boutique Hotel", meals: "Breakfast, Lunch, Dinner" },
        { day: 6, title: "Adventure Together", activities: ["Scenic train ride", "Nine Arch Bridge", "Little Adam's Peak hike", "Romantic hilltop dinner"], accommodation: "Boutique Hotel in Ella", meals: "Breakfast, Lunch, Dinner" },
        { day: 7, title: "Departure", activities: ["Breakfast in bed", "Couples photo session", "Last-minute shopping", "Airport transfer"], accommodation: "Day use", meals: "Breakfast" }
      ],
      featuredExperiences: [
        { title: "Private Beach Dinners", description: "Candlelit dinners on secluded beaches under the stars", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Couples Spa Treatments", description: "Rejuvenating spa sessions designed for two", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Sunset Cruises", description: "Private boat rides watching magical sunsets together", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
      ],
      included: ["Luxury 5-star accommodation", "All romantic experiences", "Private dinners", "Couples spa treatments", "Private tours", "Champagne & flowers", "Photography session"],
      excluded: ["International flights", "Travel insurance", "Personal shopping", "Additional spa treatments", "Alcoholic beverages beyond included"],
      sampleHotels: getRandomHotels(3)
    },
    8: {
      name: "Family Adventure",
      shortDescription: "Fun-filled family vacation with activities for all ages",
      longDescription: "Create unforgettable family memories with this specially designed tour featuring kid-friendly activities, educational experiences, and comfortable accommodations perfect for families.",
      duration: "8 Days / 7 Nights",
      price: "$1,599",
      rating: 4.7,
      images: [
        "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        { day: 1, title: "Arrival & Colombo", activities: ["Family-friendly hotel check-in", "Colombo zoo visit", "City parks", "Welcome dinner"], accommodation: "Family Resort in Colombo", meals: "Dinner" },
        { day: 2, title: "Elephant Experience", activities: ["Pinnawala Elephant Orphanage", "Elephant feeding", "River bathing with elephants", "Spice garden tour"], accommodation: "Family Resort in Dambulla", meals: "Breakfast, Lunch, Dinner" },
        { day: 3, title: "Sigiriya Adventure", activities: ["Climb Sigiriya Rock (optional)", "Village safari on bullock cart", "Traditional cooking lesson", "Pidurangala sunset"], accommodation: "Family Resort in Dambulla", meals: "Breakfast, Lunch, Dinner" },
        { day: 4, title: "Wildlife Safari", activities: ["Minneriya National Park safari", "Elephant gathering", "Bird watching", "Nature walks"], accommodation: "Safari Lodge", meals: "Breakfast, Lunch, Dinner" },
        { day: 5, title: "Kandy Culture", activities: ["Temple of the Tooth", "Royal Botanical Gardens", "Gem museum", "Cultural dance show"], accommodation: "Family Hotel in Kandy", meals: "Breakfast, Lunch, Dinner" },
        { day: 6, title: "Beach Time", activities: ["Transfer to beach", "Swimming and snorkeling", "Beach games", "Water sports"], accommodation: "Beach Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 7, title: "Beach Adventures", activities: ["Boat ride with dolphins", "Turtle hatchery visit", "Sandcastle building", "Beach BBQ"], accommodation: "Beach Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 8, title: "Departure", activities: ["Morning beach time", "Souvenir shopping", "Transfer to airport", "Departure"], accommodation: "Day use", meals: "Breakfast" }
      ],
      featuredExperiences: [
        { title: "Elephant Encounters", description: "Get up close with gentle giants at the elephant orphanage", image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Wildlife Safari", description: "Spot exotic animals on an exciting jeep safari", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Beach Fun", description: "Build sandcastles and play in crystal clear waters", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
      ],
      included: ["Family-friendly hotels", "All activities", "Child meals", "Safari jeeps", "Professional guide", "Educational experiences", "Safety equipment"],
      excluded: ["International flights", "Travel insurance", "Personal expenses", "Optional activities", "Snacks between meals"],
      sampleHotels: getRandomHotels(3)
    },
    9: {
      name: "Ayurveda Wellness",
      shortDescription: "Rejuvenate with authentic Ayurvedic treatments and wellness programs",
      longDescription: "Experience the ancient healing art of Ayurveda with personalized treatment programs, yoga sessions, meditation, and holistic wellness in serene spa resorts.",
      duration: "10 Days / 9 Nights",
      price: "$1,799",
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        { day: 1, title: "Arrival & Assessment", activities: ["Welcome to wellness resort", "Ayurvedic doctor consultation", "Body type assessment", "Detox dinner"], accommodation: "Ayurveda Resort", meals: "Dinner" },
        { day: 2, title: "Begin Treatments", activities: ["Morning yoga", "Abhyanga massage", "Herbal steam bath", "Meditation session"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 3, title: "Deep Cleanse", activities: ["Yoga at sunrise", "Panchakarma treatment", "Ayurvedic meals", "Evening meditation"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 4, title: "Rejuvenation", activities: ["Shirodhara treatment", "Herbal facials", "Nutritional consultation", "Pranayama"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 5, title: "Balance & Harmony", activities: ["Yoga nidra", "Full body massage", "Herbal baths", "Cooking class"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 6, title: "Healing Continues", activities: ["Morning meditation", "Specialized treatments", "Nature walks", "Aromatherapy"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 7, title: "Mind & Spirit", activities: ["Chakra balancing", "Sound healing", "Reflexology", "Mindfulness session"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 8, title: "Integration", activities: ["Gentle yoga", "Final treatments", "Wellness consultation", "Sunset meditation"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 9, title: "Preparation", activities: ["Morning yoga", "Closing ceremony", "Personalized wellness plan", "Farewell dinner"], accommodation: "Ayurveda Resort", meals: "Breakfast, Lunch, Dinner" },
        { day: 10, title: "Departure", activities: ["Final meditation", "Check-out", "Take-home wellness kit", "Airport transfer"], accommodation: "Day use", meals: "Breakfast" }
      ],
      featuredExperiences: [
        { title: "Panchakarma Therapy", description: "Deep cleansing and detoxification treatments", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Shirodhara Treatment", description: "Warm oil therapy for mental clarity and relaxation", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Yoga & Meditation", description: "Daily practice for mind-body balance", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
      ],
      included: ["Ayurveda resort accommodation", "All treatments", "Ayurvedic meals", "Yoga & meditation sessions", "Doctor consultations", "Herbal medicines", "Wellness kit"],
      excluded: ["International flights", "Travel insurance", "Additional treatments", "Personal shopping", "Non-Ayurvedic meals"],
      sampleHotels: getRandomHotels(3)
    },
    10: {
      name: "Photography Expedition",
      shortDescription: "Capture Sri Lanka's stunning landscapes and wildlife with expert guidance",
      longDescription: "Join professional photographers on an expedition to capture Sri Lanka's most photogenic locations, from sunrise at ancient temples to wildlife in their natural habitat.",
      duration: "9 Days / 8 Nights",
      price: "$1,699",
      rating: 4.6,
      images: [
        "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ],
      itinerary: [
        { day: 1, title: "Arrival & Briefing", activities: ["Welcome & equipment check", "Photography workshop", "Colombo street photography", "Night shots"], accommodation: "Hotel in Colombo", meals: "Dinner" },
        { day: 2, title: "Sigiriya Sunrise", activities: ["Pre-dawn Sigiriya climb", "Golden hour photography", "Ancient frescoes shoot", "Pidurangala sunset"], accommodation: "Hotel near Sigiriya", meals: "Breakfast, Lunch, Dinner" },
        { day: 3, title: "Cultural Photography", activities: ["Polonnaruwa ancient city", "Architectural details", "Local life photography", "Temple lighting"], accommodation: "Hotel near Sigiriya", meals: "Breakfast, Lunch, Dinner" },
        { day: 4, title: "Wildlife Safari", activities: ["Dawn wildlife safari", "Bird photography", "Elephant herds", "Sunset safari"], accommodation: "Safari Lodge", meals: "Breakfast, Lunch, Dinner" },
        { day: 5, title: "Leopard Tracking", activities: ["Early morning Yala safari", "Big cat photography", "Landscape shots", "Photo editing workshop"], accommodation: "Safari Lodge", meals: "Breakfast, Lunch, Dinner" },
        { day: 6, title: "Tea Country", activities: ["Scenic train photography", "Tea plucker portraits", "Landscape compositions", "Misty morning shots"], accommodation: "Hotel in Ella", meals: "Breakfast, Lunch, Dinner" },
        { day: 7, title: "Nine Arch Bridge", activities: ["Bridge photography", "Train passing shots", "Waterfall photography", "Golden hour in hills"], accommodation: "Hotel in Ella", meals: "Breakfast, Lunch, Dinner" },
        { day: 8, title: "Coastal Beauty", activities: ["Beach sunrise", "Stilt fishermen", "Galle Fort architecture", "Sunset seascapes"], accommodation: "Beach Hotel", meals: "Breakfast, Lunch, Dinner" },
        { day: 9, title: "Final Shots & Departure", activities: ["Morning beach shots", "Photo review session", "Best shots selection", "Airport transfer"], accommodation: "Day use", meals: "Breakfast" }
      ],
      featuredExperiences: [
        { title: "Wildlife Photography", description: "Capture leopards, elephants, and exotic birds", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Landscape Mastershots", description: "Sunrise at Sigiriya and tea country vistas", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { title: "Cultural Portraits", description: "Capture local life and traditions authentically", image: "https://images.unsplash.com/photo-1549144511-f099e773c147?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
      ],
      included: ["Professional photo guide", "All accommodations", "Safari permits", "Entrance fees", "Photography workshops", "Post-processing session", "Equipment tips"],
      excluded: ["Camera equipment rental", "International flights", "Travel insurance", "Personal expenses", "Photo printing services"],
      sampleHotels: getRandomHotels(3)
    }
  };

  const tour = tourData[id] || tourData[1]; // Default to tour 1 if not found



  useEffect(() => {
    // Scroll to top when component mounts or id changes
    // Reset scroll position instantly before page renders
    const resetScroll = () => {
      // Native scroll - use instant behavior
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // Reset Lenis immediately
      if (window.lenis) {
        window.lenis.scrollTo(0, { 
          immediate: true,
          duration: 0,
          force: true
        });
      }
      
      // Reset any scrollable containers
      const mainContainer = document.querySelector('.App');
      if (mainContainer) {
        mainContainer.scrollTop = 0;
      }
    };

    // Execute immediately - before any render
    resetScroll();
    
    // Also reset after a frame to catch any post-render scrolling
    const timeoutId = setTimeout(resetScroll, 0);
    
    return () => clearTimeout(timeoutId);
  }, [id]);



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const pageVariants = {
    initial: { 
      opacity: 0
    },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <motion.div 
      className="tour-details-page min-h-screen bg-gradient-to-b from-coconut-white to-neutral-sand"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
        {/* Navigation */}
        <Navbar />
      
      {/* Header Section */}
      <motion.section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        aria-labelledby="hero-heading"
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
            style={{ backgroundImage: `url('${tour.images[0]}')` }}
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-lavender/20 to-jungle-green/20"></div>

        {/* Back Button - positioned absolutely */}
        <motion.button
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onClick={() => navigate('/tours')}
          className="absolute top-24 left-6 z-20 flex items-center gap-2 bg-white/90 text-jungle-green px-4 py-2 rounded-full font-semibold hover:bg-white transition-all duration-300 backdrop-blur-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Tours
        </motion.button>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-6"
            >
              <span className="inline-block px-6 py-2 bg-sunset-gold/90 text-jungle-green font-semibold rounded-full backdrop-blur-sm">
                {tour.duration} • {tour.price}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
            >
              {tour.name.split(' ').slice(0, -1).join(' ')}
              <br />
              <span className="bg-gradient-to-r from-sunset-gold via-slate-lavender to-ceylon-red bg-clip-text text-transparent">
                {tour.name.split(' ').slice(-1)[0]}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl lg:text-2xl mb-8 text-neutral-sand/95 leading-relaxed max-w-4xl mx-auto"
            >
              {tour.longDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/contact')}
                className="px-8 py-4 text-lg"
                aria-label="Book this tour package"
              >
                Book This Tour
              </Button>
              
              {/* Rating Display */}
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(tour.rating) ? 'text-sunset-gold' : 'text-white/30'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-white/90 text-sm font-medium">({tour.rating}/5)</span>
              </div>
            </motion.div>
          </div>
      </motion.section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 py-16">
        {/* Itinerary Section */}
        <motion.section 
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-jungle-green mb-4">
              Detailed Itinerary
            </h2>
            <p className="text-lg text-slate-lavender max-w-2xl mx-auto">
              Follow your journey day by day through this carefully crafted experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Days List */}
            <div className="lg:col-span-1">
              <div className="space-y-2">
                {tour.itinerary.map((day) => (
                  <motion.button
                    key={day.day}
                    onClick={() => setActiveDay(day.day)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-500 ${
                      activeDay === day.day
                        ? 'bg-gradient-to-r from-ceylon-red to-sunset-gold text-white shadow-lg'
                        : 'bg-white text-jungle-green hover:bg-neutral-sand/50 shadow-sm'
                    }`}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.03, 
                      y: -2,
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                    }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 300, 
                      damping: 20 
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        activeDay === day.day ? 'bg-white/20' : 'bg-jungle-green/10'
                      }`}>
                        {day.day}
                      </span>
                      <span className="font-semibold">{day.title}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Day Details */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDay}
                  className="bg-white rounded-2xl p-8 shadow-xl"
                  initial={{ 
                    opacity: 0, 
                    x: 60, 
                    scale: 0.95,
                    filter: "blur(4px)"
                  }}
                  animate={{ 
                    opacity: 1, 
                    x: 0, 
                    scale: 1,
                    filter: "blur(0px)"
                  }}
                  exit={{ 
                    opacity: 0, 
                    x: -40, 
                    scale: 0.98,
                    filter: "blur(2px)"
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    filter: { duration: 0.4 }
                  }}
                >
                  {tour.itinerary.map((day) => 
                    day.day === activeDay && (
                      <div key={day.day}>
                        <h3 className="text-2xl font-display font-bold text-jungle-green mb-4">
                          Day {day.day}: {day.title}
                        </h3>
                        
                        <div className="space-y-6">
                          <div>
                            <h4 className="font-semibold text-jungle-green mb-2">Activities:</h4>
                            <ul className="space-y-2">
                              {day.activities.map((activity, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-slate-lavender">
                                  <svg className="w-4 h-4 text-sunset-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                  {activity}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold text-jungle-green mb-2">Accommodation:</h4>
                              <p className="text-slate-lavender">{day.accommodation}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-jungle-green mb-2">Meals:</h4>
                              <p className="text-slate-lavender">{day.meals}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* Featured Experiences */}
        <motion.section 
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-jungle-green mb-4">
              Featured Experiences
            </h2>
            <p className="text-lg text-slate-lavender max-w-2xl mx-auto">
              Unique moments that make this tour unforgettable
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tour.featuredExperiences.map((experience, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  rotateX: 2,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 20 
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-jungle-green mb-3">
                    {experience.title}
                  </h3>
                  <p className="text-slate-lavender leading-relaxed">
                    {experience.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Where You'll Stay Section */}
        <motion.section 
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-jungle-green mb-4">
              Where You'll Stay
            </h2>
            <p className="text-lg text-slate-lavender max-w-2xl mx-auto">
              Carefully selected accommodations that enhance your tour experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tour.sampleHotels && tour.sampleHotels.map((hotel, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -10 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-sunset-gold text-jungle-green px-3 py-2 rounded-xl font-bold text-sm shadow-lg">
                    {hotel.price}
                    <div className="text-xs font-medium">per night</div>
                  </div>
                  <div className="absolute top-4 left-4 bg-slate-lavender/90 text-white px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
                    {hotel.category}
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full backdrop-blur-sm">
                    <StarIcon className="w-4 h-4 text-sunset-gold" />
                    <span className="text-sm font-bold text-jungle-green">{hotel.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-jungle-green mb-2 group-hover:text-slate-lavender transition-colors duration-300">
                    {hotel.name}
                  </h3>
                  <p className="text-slate-lavender/70 text-sm mb-3">
                    📍 {hotel.distance}
                  </p>
                  <p className="text-slate-lavender/80 text-sm leading-relaxed line-clamp-3">
                    {hotel.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div variants={itemVariants} className="text-center mt-8">
            <p className="text-slate-lavender text-sm italic">
              *Hotels shown are sample accommodations. Final hotel selection will be confirmed based on availability.
            </p>
          </motion.div>
        </motion.section>

        {/* Included/Excluded Section */}
        <motion.section 
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-jungle-green mb-4">
              What's Included & Excluded
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Included */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-display font-bold text-jungle-green mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                What's Included
              </h3>
              <ul className="space-y-3">
                {tour.included.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-lavender">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Excluded */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-display font-bold text-jungle-green mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                What's Not Included
              </h3>
              <ul className="space-y-3">
                {tour.excluded.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-lavender">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Ready to Book CTA Section */}
        <motion.section 
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div 
            variants={itemVariants}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-jungle-green via-slate-lavender to-sunset-gold p-12 md:p-16 text-center text-white shadow-2xl"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-ceylon-red/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-6"
              >
                <svg className="w-10 h-10 text-sunset-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                Ready to Start Your Adventure?
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Get in touch with our travel experts to customize this tour to your preferences or ask any questions you may have.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/contact')}
                  className="bg-white/20 text-white backdrop-blur-sm border-2 border-white hover:bg-white/30"
                >
                  Contact Us
                </Button>
                <a href="tel:+94112345678">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white/20 text-white backdrop-blur-sm border-2 border-white hover:bg-white/30"
                  >
                    Call Now
                  </Button>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-2xl font-bold mb-1">24/7</div>
                  <div className="text-sm text-white/80">Customer Support</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-2xl font-bold mb-1">100+</div>
                  <div className="text-sm text-white/80">Tours Available</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-2xl font-bold mb-1">5000+</div>
                  <div className="text-sm text-white/80">Happy Travelers</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>

      <Footer />
    </motion.div>
  );
};

export default TourDetails;