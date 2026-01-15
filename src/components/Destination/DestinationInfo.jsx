import React from 'react';
import { motion } from 'framer-motion';

const DestinationInfo = ({ slug }) => {
  // Detailed info data for each destination
  const destinationInfo = {
    'trincomalee': {
      overview: "Trincomalee is one of Sri Lanka's best-kept secrets, offering a peaceful and picturesque environment with a rich blend of cultural heritage and natural beauty. Located on the northeast coast, Trincomalee is known for its pristine beaches, crystal-clear waters, and some of the most beautiful coral reefs in Sri Lanka. The city is also famous for its Koneswaram Temple, perched on a hill with panoramic views of the ocean, and the Fort Frederick, which has historical significance dating back to the Dutch colonial era. Trincomalee also boasts some of the island's most serene and less crowded beaches like Uppuveli and Nilaveli, making it perfect for those seeking both cultural exploration and relaxation.",
      highlights: [
        "Koneswaram Temple – Ancient Hindu temple dedicated to Lord Shiva with stunning coastal views",
        "Fort Frederick – A colonial fort built by the Portuguese and later fortified by the Dutch",
        "Trincomalee Harbour – One of the world's largest natural harbors, used for naval operations",
        "Uppuveli Beach – Pristine beach known for its calm waters and white sand",
        "Nilaveli Beach – Famous for its beautiful coral reefs and excellent diving opportunities",
        "Pigeon Island – A marine sanctuary and national park home to vibrant coral reefs and abundant marine life"
      ],
      history: "Trincomalee has a long history as a key strategic location in Sri Lanka, with various colonial powers fighting for control over its port. The area is rich in cultural and religious significance, with Koneswaram Temple being one of the oldest Hindu temples in the country, said to date back to the 3rd century BC. The Fort Frederick, built by the Portuguese in 1623 and later expanded by the Dutch, tells the story of Sri Lanka's colonial past. Trincomalee has also been an important location during the Sri Lankan Civil War, and the area is now a peaceful destination, attracting visitors for its natural beauty and cultural heritage.",
      tips: [
        "💡 Trincomalee is best visited between March to September, as the weather is most favorable for beach activities",
        "💡 Be mindful of the cultural significance of the Koneswaram Temple; dress modestly when visiting",
        "💡 Pigeon Island is ideal for snorkeling and diving – bring your own gear or rent it locally",
        "💡 The city can get hot in the daytime, so be sure to carry water and sun protection when exploring",
        "💡 Fort Frederick is a great spot to see monkeys and enjoy a quiet walk"
      ]
    },
    'colombo': {
      overview: "Colombo, the bustling commercial capital of Sri Lanka, offers a vibrant mix of old-world charm and modern living. Known for its colonial heritage, Colombo features beautiful architecture, bustling markets, and a thriving cultural scene. The city is home to historic landmarks like the Galle Face Green, Gangaramaya Temple, and the Colombo National Museum. With its vibrant street markets, contemporary art galleries, and an ever-growing café culture, Colombo offers visitors a unique blend of the old and the new.",
      highlights: [
        "Galle Face Green – A large open space by the ocean perfect for evening walks and kite flying",
        "Gangaramaya Temple – A historic Buddhist temple featuring intricate architecture and a large collection of religious artifacts",
        "Colombo National Museum – Sri Lanka's largest museum showcasing the nation's rich cultural and historical heritage",
        "Beira Lake – A serene lake in the city center, home to Seema Malaka, a beautiful temple designed by Geoffrey Bawa",
        "Pettah Market – Colombo's famous market area, known for its hustle, vibrant street food, and local goods",
        "Colombo Lighthouse – The city's old lighthouse offering panoramic views of the coastline"
      ],
      history: "Colombo has long been a major trading port for Sri Lanka, dating back to ancient times. Under Portuguese, Dutch, and British colonial rule, the city became the focal point of commerce and governance. Today, Colombo stands as a modern cosmopolitan hub while retaining its colonial past through historical landmarks and temples. Colombo is also the seat of Sri Lanka's government and an economic powerhouse, connecting Sri Lanka to international trade routes.",
      tips: [
        "💡 Visit the Pettah Market early in the morning to avoid the crowds",
        "💡 Explore Gangaramaya Temple in the late afternoon for beautiful light and fewer tourists",
        "💡 Be mindful of traffic in Colombo, particularly during peak hours (8 AM to 10 AM and 5 PM to 7 PM)",
        "💡 Colombo is a great base for day trips to the southern beaches, Kandy, and Anuradhapura",
        "💡 If you enjoy shopping, Colombo has some great malls, including Odel and Crescat Boulevard"
      ]
    },
    'galle': {
      overview: "Galle, located on the southwest coast of Sri Lanka, is a city that seamlessly blends colonial-era history with natural beauty. The city is home to the Galle Fort, a UNESCO World Heritage site that was originally built by the Portuguese and later fortified by the Dutch. Today, Galle offers a mix of old-world charm with modern coastal living, making it a must-visit destination. With its beautiful beaches, vibrant markets, and bustling street life, Galle is the perfect blend of history, culture, and relaxation.",
      highlights: [
        "Galle Fort – Explore the centuries-old fortifications and Dutch colonial buildings",
        "Galle Lighthouse – A picturesque lighthouse perched on the edge of the fort, with breathtaking ocean views",
        "Unawatuna Beach – One of the most popular beaches in Sri Lanka, ideal for sunbathing, swimming, and water sports",
        "Turtle Hatcheries – Learn about conservation efforts and see baby turtles released into the wild",
        "Dutch Reformed Church – Visit one of the oldest churches in Sri Lanka, built during Dutch colonial times",
        "Galle International Cricket Stadium – For cricket enthusiasts, a chance to witness international matches in a scenic setting"
      ],
      history: "Galle is a historical city with colonial influences, starting with the Portuguese who built the original fort in the 16th century, later reinforced by the Dutch in the 17th century. The fort has served as a strategic military post, a trading hub, and now a living heritage site. The area inside the fort still retains its colonial charm, with cobblestone streets, Dutch-style houses, and churches. The Galle Fort remains one of the best-preserved colonial buildings in Asia, and its significance is heightened by its blend of European, African, and Asian cultural influences. The Temple of the Buddha's Tooth and various Buddhist shrines around the city also speak to Galle's rich Buddhist history.",
      tips: [
        "💡 Galle is easily reached from Colombo (about 2-2.5 hours by car)",
        "💡 Unawatuna Beach is just 5 km from the Fort, perfect for a beach day",
        "💡 Visit the Dutch Fort early in the morning or late in the afternoon to avoid crowds and heat",
        "💡 Explore the narrow streets within the Fort for local handicrafts, antiques, and small cafes",
        "💡 Be mindful of sun protection during beach days, as it can get quite hot"
      ]
    },
    'kandy': {
      overview: "Kandy is the cultural capital of Sri Lanka, nestled in the heart of the island surrounded by lush hills. It's famous for the Temple of the Tooth, which houses a relic of the Buddha. Kandy also offers stunning views of Kandy Lake and the surrounding mountainous landscapes, making it one of the most visited cities in Sri Lanka.",
      highlights: [
        "Temple of the Tooth - Sacred Sri Dalada Maligawa housing Buddha's relic",
        "Cultural Dance Performance - Traditional Kandyan dance and drumming",
        "Kandy Lake Boat Ride - Serene lake with views of hills and temples",
        "Royal Botanical Gardens - Beautiful botanical collection",
        "UNESCO World Heritage Site",
        "Scenic mountainous landscapes and lush hills"
      ],
      history: "Kandy served as the last capital of the ancient kings' era of Sri Lanka from 1469 to 1815. The city is a World Heritage Site, in part due to the Temple of the Sacred Tooth Relic. The temple and the relic have played an important role in local politics since ancient times, with the belief that whoever holds the relic holds the governance of the country.",
      tips: [
        "Best reached by train from Colombo for scenic views",
        "85 km from Colombo, about 2.5-hour drive",
        "Dress modestly when visiting the Temple of the Tooth",
        "Visit during puja ceremonies for authentic experience",
        "Combine with visits to nearby tea plantations"
      ]
    },
    'sigiriya-rock-fortress': {
      overview: "Sigiriya Rock Fortress, often referred to as the 'Lion Rock', is one of Sri Lanka's most iconic landmarks. This ancient citadel, built by King Kashyapa in the 5th century AD, stands majestically 200 meters above the surrounding plains.",
      highlights: [
        "UNESCO World Heritage Site since 1982",
        "Ancient palace ruins at the summit",
        "Famous frescoes of the 'Sigiriya Maidens'",
        "Mirror Wall with ancient graffiti",
        "Sophisticated water gardens and fountains",
        "Panoramic views of Central Sri Lanka"
      ],
      history: "Built between 477 and 495 AD by King Kashyapa, Sigiriya served as both a royal palace and fortress. The king chose this location after a dispute with his brother over succession to the throne. The site showcases remarkable ancient urban planning, hydraulic engineering, and artistic achievement.",
      tips: [
        "Start early (7 AM) to avoid crowds and heat",
        "Wear comfortable hiking shoes",
        "Bring water and sun protection",
        "Allow 3-4 hours for the complete experience",
        "Photography is not allowed at the frescoes"
      ]
    },
    'temple-sacred-tooth-kandy': {
      overview: "The Temple of the Sacred Tooth Relic, known as Sri Dalada Maligawa, is the most important Buddhist temple in Sri Lanka. It houses the sacred tooth relic of Lord Buddha, making it a primary pilgrimage destination.",
      highlights: [
        "Houses the Sacred Tooth Relic of Buddha",
        "Golden roof and intricate architecture",
        "Daily puja ceremonies",
        "Royal Palace Museum",
        "Beautiful lakeside location",
        "Traditional Kandyan cultural performances"
      ],
      history: "The temple has been the custodian of the Sacred Tooth Relic since the 16th century. According to legend, the tooth was taken from Buddha's funeral pyre in 543 BC and brought to Sri Lanka in 313 AD. The current temple complex was built by the last Sinhalese kings.",
      tips: [
        "Dress modestly - cover shoulders and legs",
        "Remove shoes and hats before entering",
        "Visit during puja times (5:30 AM, 10:30 AM, 6:30 PM)",
        "Photography inside the shrine is prohibited",
        "Combine with Kandy Lake and Royal Botanical Gardens"
      ]
    },
    'mirissa': {
      overview: "Mirissa is one of Sri Lanka's most popular beach destinations, known for its pristine golden sandy beaches, laid-back atmosphere, and incredible whale watching opportunities. Located on the southern coast, Mirissa is a tropical paradise perfect for relaxation, water sports, and nature lovers. It's not just a place for beach lovers but also a hub for whale watching, with the waters off Mirissa offering some of the best opportunities to see blue whales and dolphins in the world. The town is also home to vibrant beach bars, seafood restaurants, and stunning viewpoints.",
      highlights: [
        "Mirissa Beach – Famous for its serene atmosphere and crystal-clear waters, perfect for swimming and sunbathing.",
        "Whale Watching – Mirissa is one of the best places in the world to spot blue whales, dolphins, and other marine life.",
        "Parrot Rock – A small rock formation near the beach offering panoramic views of the coastline.",
        "Secret Beach – A hidden gem near Mirissa, ideal for a quiet, secluded beach experience.",
        "Weligama Bay – Just a short distance from Mirissa, perfect for surfing and learning how to ride the waves.",
        "Mirissa Fisheries Harbor – Watch the local fishermen bring in their fresh catch at the lively harbor."
      ],
      history: "Mirissa was once a quiet fishing village, but it has grown into a popular tourist destination thanks to its natural beauty and the boom in whale watching tours. The area's tranquil environment and friendly locals have made it a favorite among visitors looking for an authentic Sri Lankan beach experience. Mirissa is also a gateway for tourists heading to nearby Galle or the Southern Coast, making it a must-visit spot in Sri Lanka's travel circuit.",
      tips: [
        "💡 Best time for whale watching is from November to April.",
        "💡 If you're planning to visit Secret Beach, it's best to go early in the morning or late in the afternoon for the most peaceful experience.",
        "💡 Mirissa Beach can get crowded, especially in the peak season (December to March). For a quieter experience, try Weligama Bay nearby.",
        "💡 For good local seafood, head to the Mirissa Fisheries Harbor and enjoy fresh catches at the restaurants by the water.",
        "💡 Always carry sunscreen and water as the tropical sun can be intense."
      ]
    },
    'sigiriya': {
      overview: "Sigiriya, also known as Lion's Rock, is a UNESCO World Heritage site and one of Sri Lanka's most iconic landmarks. Built in the 5th century by King Kashyapa, it stands 200 meters tall above the plains, offering a breathtaking view of the surrounding landscape. The fortress is famous for its frescoes, Mirror Wall, and Lion's Gate.",
      highlights: [
        "Sigiriya Rock Fortress – An ancient royal palace with panoramic views.",
        "Frescoes of Sigiriya – Stunning murals of celestial maidens.",
        "Mirror Wall – Ancient inscriptions and graffiti.",
        "Water Gardens – Ingenious hydraulic engineering systems.",
        "Lion's Gate – The entrance with lion-shaped features."
      ],
      history: "Sigiriya was both a royal palace and a military stronghold built by King Kashyapa. The site's advanced engineering and artistic features have made it a symbol of Sri Lanka's rich history and cultural legacy.",
      tips: [
        "💡 Start early to avoid crowds and heat.",
        "💡 Wear comfortable shoes for the climb.",
        "💡 Photography is prohibited near the frescoes."
      ]
    },
    'nuwara-eliya': {
      overview: "Nuwara Eliya, often called Little England, is known for its cool climate, colonial buildings, and stunning tea plantations. Located in Sri Lanka's central highlands, this charming hill station offers peaceful parks, colonial architecture, and scenic walks through lush tea estates. It's an ideal destination for those looking to escape the heat of the lowlands and enjoy a tranquil retreat.",
      highlights: [
        "Gregory Lake – A beautiful lake offering boating and scenic views.",
        "Victoria Park – A lush park with vibrant flower gardens.",
        "Hakgala Botanical Gardens – A botanical treasure with rare plants.",
        "Nuwara Eliya Golf Course – A colonial-era golf course.",
        "Tea Plantations – Tour the picturesque estates and learn about Sri Lanka's tea production."
      ],
      history: "Developed by the British in the 19th century, Nuwara Eliya was used as a retreat for the British elite due to its cool climate. Today, the town retains its colonial charm, with British-style bungalows, gardens, and an old-world atmosphere.",
      tips: [
        "💡 Dress warmly, especially in the evenings.",
        "💡 Try a tour of a tea factory for an insight into tea production.",
        "💡 Explore Gregory Lake by boat for a unique perspective."
      ]
    },
    'anuradhapura': {
      overview: "Anuradhapura is one of the oldest cities in Sri Lanka and a UNESCO World Heritage Site. As the capital of Sri Lanka for over 1,300 years, it holds immense historical and spiritual significance. The city is home to sacred sites such as the Sri Maha Bodhi Tree, the world's oldest historically documented tree, and grand stupas like Ruwanwelisaya. Anuradhapura offers visitors a journey through time, with monuments that reflect the early Buddhist civilizations and Sri Lanka's ancient engineering marvels.",
      highlights: [
        "Sri Maha Bodhi Tree – The sacred tree believed to be a cutting from the Bodhi tree under which Buddha attained enlightenment.",
        "Ruwanwelisaya Stupa – One of the largest and most significant stupas in Sri Lanka.",
        "Abhayagiri Monastery – An extensive ancient Buddhist monastic complex.",
        "Jetavanarama Stupa – Once the tallest brick structure in the world.",
        "Kuttam Pokuna – Twin ancient bathing ponds of historical significance."
      ],
      history: "Anuradhapura was founded in the 4th century BC and was the capital of Sri Lanka until the 11th century. It is a center of Buddhist worship, and the city's sacred monuments continue to attract pilgrims from around the world. The city's extraordinary engineering feats, like the water management systems used for irrigation, remain an enduring legacy.",
      tips: [
        "💡 Rent a bicycle to easily explore the expansive ruins.",
        "💡 Visit early in the morning to avoid crowds and heat.",
        "💡 Modest clothing is required when visiting sacred sites.",
        "💡 Carry plenty of water as the site can be quite hot during the day."
      ]
    },
    'ella': {
      overview: "Ella is a charming hill town located in the central highlands of Sri Lanka. It is renowned for its cool climate, scenic views, and trekking opportunities. Ella offers stunning vistas of rolling tea plantations, lush greenery, and dramatic mountain landscapes. Famous for natural wonders like the Ravana Falls, Ella Rock, and the Nine Arches Bridge, it is a haven for nature lovers, hikers, and those looking for a peaceful retreat.",
      highlights: [
        "Ella Rock – A challenging hike offering panoramic views of Ella and the surrounding valleys.",
        "Nine Arches Bridge – A picturesque railway bridge nestled among tea plantations.",
        "Ravana Falls – A stunning waterfall, perfect for photos and a refreshing dip.",
        "Lipton's Seat – A scenic viewpoint atop a tea estate, offering sweeping views.",
        "Diyaluma Falls – The second-highest waterfall in Sri Lanka."
      ],
      history: "Ella is a part of the historical Uva Province. It was historically a key location for tea cultivation and became a hub for British colonial planters. Today, it's a popular destination for nature and adventure tourism, thanks to its stunning natural beauty.",
      tips: [
        "💡 Ideal time to visit is from December to March when the weather is dry and cool.",
        "💡 Wear comfortable shoes for trekking to Ella Rock and other sites.",
        "💡 Take a train ride through the scenic Kandy to Ella route for breathtaking views.",
        "💡 Be prepared for unpredictable weather – it can rain at any time in the hills."
      ]
    },
    'jaffna': {
      overview: "Jaffna, located in the northern tip of Sri Lanka, is a city steeped in Tamil culture and history. The city and its surrounding areas offer a unique blend of historical landmarks, natural beauty, and vibrant local life. Jaffna is known for its Hindu temples, the Jaffna Fort, and the Nallur Kandaswamy Kovil. The city also offers beautiful beaches like Casuarina Beach and the famous Jaffna Lagoon.",
      highlights: [
        "Jaffna Fort – A 17th-century Dutch fort that offers panoramic views of the city.",
        "Nallur Kandaswamy Kovil – A major Hindu temple with beautiful architecture.",
        "Casuarina Beach – A tranquil beach with clear waters, perfect for swimming.",
        "Jaffna Lagoon – A serene lagoon known for its fishing boats and picturesque views.",
        "Keerimalai Springs – A holy water spring, popular for religious visits."
      ],
      history: "Jaffna has a rich Tamil history and was an important center for Tamil culture and governance in Sri Lanka. The Jaffna Kingdom ruled the area from the 13th century until the 17th century. The region is home to many ancient temples and traditions still followed by the Tamil community.",
      tips: [
        "💡 Visit the Nallur Kandaswamy Kovil during the Nallur Festival for a vibrant cultural experience.",
        "💡 Try the local cuisine, especially the famous Jaffna crab curry and seafood.",
        "💡 Jaffna is best visited during the dry months from December to April."
      ]
    },
    'hikkaduwa': {
      overview: "Hikkaduwa is a bustling coastal town on the southwestern coast of Sri Lanka, known for its beautiful beaches, vibrant marine life, and laid-back beach town atmosphere. Hikkaduwa is a popular destination for beach lovers, divers, and surfers. The town is home to the Hikkaduwa Marine National Park, which is famous for its coral reefs and diverse marine life. Hikkaduwa's beaches are also a great place for enjoying water sports such as surfing, snorkeling, and diving.",
      highlights: [
        "Hikkaduwa Beach – A lively beach perfect for surfing, swimming, and relaxing by the sea.",
        "Hikkaduwa Marine National Park – A protected area known for its colorful coral reefs and marine life.",
        "Coral Gardens – A must-see spot for snorkeling and diving enthusiasts.",
        "Turtle Hatchery – Visit local turtle hatcheries to see and protect endangered sea turtles.",
        "Sunset Views – Beautiful views of the sunset over the Indian Ocean."
      ],
      history: "Hikkaduwa has been a popular destination for decades and has earned its reputation as one of Sri Lanka's top beach towns. The Hikkaduwa Marine National Park was declared a national park in 1979 to protect the area's coral reefs and marine species. The town is also famous for its vibrant atmosphere, making it a favorite among young travelers.",
      tips: [
        "💡 The best time to visit is between November and April when the weather is warm and dry.",
        "💡 Be mindful of the strong waves if you're swimming or surfing.",
        "💡 Always check the weather conditions before going diving or snorkeling.",
        "💡 If you're looking for a quieter experience, try visiting during the shoulder months (May to September)."
      ]
    },
    'polonnaruwa': {
      overview: "Polonnaruwa is one of the best-preserved archaeological sites in Sri Lanka, once the capital of the island's medieval kingdom. The city, which flourished from the 11th to the 13th century, is home to remarkable ruins, including temples, palaces, and stunning stone sculptures. The Polonnaruwa Ancient City is a UNESCO World Heritage Site and a must-visit for history enthusiasts. The city is also surrounded by beautiful Parakrama Samudra (reservoirs), which highlight the ancient hydraulic engineering feats of Sri Lanka.",
      highlights: [
        "Royal Palace – The remains of the majestic palace, including the Lanka's tallest stone structure.",
        "Gal Vihara – An incredible rock temple with four massive Buddha statues carved into stone.",
        "Vatadage – A circular structure with intricately carved stonework, said to have housed sacred relics.",
        "Parakrama Samudra – An ancient reservoir that showcases Sri Lanka's advanced water management systems.",
        "Kiri Vihara – A peaceful stupa built during the reign of King Parakramabahu."
      ],
      history: "Polonnaruwa was the capital of Sri Lanka during the reign of King Parakramabahu I, who is credited with many of the city's remarkable architectural achievements. The city thrived for several centuries until it was eventually abandoned in the 13th century due to invasions. Today, it stands as a testament to Sri Lanka's rich cultural heritage.",
      tips: [
        "💡 The best time to visit is from May to October to avoid the heavy rains.",
        "💡 Wear comfortable footwear, as the archaeological sites require a lot of walking.",
        "💡 Hire a local guide to learn more about the historical significance of the ruins.",
        "💡 Bring water and sun protection, as the area can get quite hot."
      ]
    },
    'wilpattu': {
      overview: "Wilpattu National Park is Sri Lanka's largest and one of its oldest national parks, known for its unique 'Willus' (natural lakes) and incredible wildlife diversity. The park is famous for its leopard population, Sri Lankan elephants, sloth bears, and diverse birdlife. Wilpattu offers visitors an authentic wilderness experience with its dense forest cover, open grasslands, and serene lakes that attract wildlife throughout the year.",
      highlights: [
        "Leopard Spotting – One of the best places in Sri Lanka to see leopards in their natural habitat.",
        "Natural Lakes (Willus) – Over 60 natural lakes that serve as watering holes for wildlife.",
        "Elephant Herds – Regular sightings of Sri Lankan elephants roaming through the park.",
        "Sloth Bear Encounters – Opportunities to spot the elusive Sri Lankan sloth bear.",
        "Birdwatching Paradise – Home to numerous endemic and migratory bird species.",
        "Ancient Ruins – Historical sites including Kali Villu and ancient Buddhist temples."
      ],
      history: "Wilpattu was designated as a national park in 1938, making it one of Sri Lanka's first protected wildlife areas. The park has a rich history dating back centuries, with evidence of ancient civilizations found within its boundaries. The name 'Wilpattu' comes from the natural lakes or 'villus' that are characteristic features of the park's landscape.",
      tips: [
        "💡 Best time to visit is from February to October when the weather is dry.",
        "💡 Early morning safaris (6 AM) offer the best wildlife viewing opportunities.",
        "💡 Bring binoculars for birdwatching and distant wildlife spotting.",
        "💡 Wear neutral-colored clothing and bring sun protection.",
        "💡 Book your safari with experienced guides who know leopard territories."
      ]
    },
    'yala': {
      overview: "Yala National Park is Sri Lanka's most visited and second-largest national park, world-renowned for having the highest density of leopards on the planet. Located in the southeast region, Yala offers exceptional wildlife viewing opportunities with its diverse ecosystems ranging from dense jungles to open grasslands and coastal lagoons. The park is home to 44 mammal species and over 215 bird species, making it a paradise for wildlife enthusiasts.",
      highlights: [
        "Highest Leopard Density – The best place in the world to spot leopards in the wild.",
        "Sri Lankan Elephants – Large herds frequently seen throughout the park.",
        "Sloth Bears – Regular sightings of this charismatic species.",
        "Diverse Wildlife – Including crocodiles, wild buffaloes, spotted deer, and sambars.",
        "Coastal Habitats – Unique combination of jungle and coastal ecosystems.",
        "Ancient Rock Temples – Historical Buddhist sites like Sithulpawwa Rock Temple."
      ],
      history: "Yala was designated as a wildlife sanctuary in 1900 and became a national park in 1938, along with Wilpattu. The park has been a protected area for over a century and plays a crucial role in conserving Sri Lanka's wildlife heritage. The Sithulpawwa Rock Temple within the park dates back to the 2nd century BC.",
      tips: [
        "💡 Best time to visit is from February to July during the dry season.",
        "💡 Block 1 has the highest leopard concentration but can be crowded.",
        "💡 Consider visiting Blocks 2-5 for a more peaceful experience.",
        "💡 Early morning and late afternoon safaris offer the best wildlife viewing.",
        "💡 Book accommodations well in advance during peak season."
      ]
    },
    'gal-oya': {
      overview: "Gal Oya National Park offers a unique safari experience centered around the stunning Senanayake Samudraya reservoir, Sri Lanka's largest. Famous for its boat safaris where visitors can spot swimming elephants crossing between islands, Gal Oya provides an off-the-beaten-path wilderness adventure. The park is less visited than Yala or Wilpattu, offering an intimate experience with nature and wildlife.",
      highlights: [
        "Boat Safaris – Unique opportunity to watch elephants swimming between islands.",
        "Senanayake Samudraya – Sri Lanka's largest reservoir with scenic beauty.",
        "Elephant Herds – Regular sightings of elephants coming to drink and bathe.",
        "Diverse Wildlife – Leopards, sloth bears, water buffalo, and crocodiles.",
        "Birdwatching – Over 150 bird species including rare endemic species.",
        "Vedda Villages – Opportunity to meet indigenous Vedda communities."
      ],
      history: "Gal Oya National Park was established in 1954, primarily to protect the watershed of the Senanayake Samudraya reservoir. The area has been home to the indigenous Vedda people for thousands of years. The park represents one of Sri Lanka's most important conservation areas, protecting diverse ecosystems and wildlife corridors.",
      tips: [
        "💡 Best time to visit is from March to September for optimal weather.",
        "💡 Don't miss the boat safari for the swimming elephant experience.",
        "💡 Combine jeep safaris with boat tours for comprehensive wildlife viewing.",
        "💡 Visit Vedda villages for cultural insights into indigenous communities.",
        "💡 Bring waterproof bags and cameras for boat safaris."
      ]
    },
    'pasikuda': {
      overview: "Pasikuda is one of Sri Lanka's most pristine beach destinations on the east coast, famous for its incredibly calm, shallow bay that extends far into the ocean. The crystal-clear turquoise waters remain shallow for almost 100 meters, making it perfect for swimming, snorkeling, and water sports. Pasikuda offers a more relaxed and less commercialized beach experience compared to the south coast, with long stretches of golden sand and excellent beachfront resorts.",
      highlights: [
        "Shallow Bay – Calm waters extending 100+ meters, perfect for families and swimmers.",
        "Water Sports – Ideal conditions for snorkeling, kayaking, jet skiing, and windsurfing.",
        "Pristine Beaches – Long stretches of clean, golden sand with minimal crowds.",
        "Coral Reefs – Excellent snorkeling spots with vibrant marine life.",
        "Sunrise Views – Spectacular sunrise views over the Bay of Bengal.",
        "Beach Resorts – Range of accommodations from luxury resorts to budget guesthouses."
      ],
      history: "Pasikuda was once a quiet fishing village that remained relatively unknown until recent decades. The area was affected by the civil conflict but has since been revitalized and developed into one of Sri Lanka's premier beach destinations. The name 'Pasikuda' means 'green-gray' in Tamil, referring to the color of the bay's shallow waters.",
      tips: [
        "💡 Best time to visit is from April to October when the east coast has ideal weather.",
        "💡 The shallow bay makes it one of the safest beaches for children.",
        "💡 Try early morning or sunset beach walks for the best experience.",
        "💡 Combine your visit with nearby Batticaloa and its famous singing fish.",
        "💡 Book water sports activities through your resort for better prices."
      ]
    },
    'tangalle': {
      overview: "Tangalle is a laid-back coastal town in southern Sri Lanka, offering pristine beaches, tranquil lagoons, and a peaceful atmosphere away from tourist crowds. The area features several stunning beaches including Medaketiya, Goyambokka, and Rekawa, each with its own character. Tangalle is also famous for turtle nesting sites, ancient temples, and fresh seafood, making it an ideal destination for travelers seeking relaxation and authentic coastal experiences.",
      highlights: [
        "Rekawa Beach – Important sea turtle nesting site with conservation projects.",
        "Medaketiya Beach – Beautiful crescent-shaped bay with calm waters.",
        "Lagoons and Mangroves – Serene ecosystems perfect for boat tours and birdwatching.",
        "Mulkirigala Rock Temple – Ancient Buddhist temple carved into a massive rock.",
        "Blow Holes – Natural rock formations creating spectacular water spouts.",
        "Fresh Seafood – Excellent local restaurants serving fresh catches."
      ],
      history: "Tangalle has a long maritime history as an important port town. The area was influenced by Portuguese, Dutch, and British colonial powers, evident in the remaining colonial buildings and fort ruins. The town has maintained its authentic Sri Lankan character while slowly developing as a sustainable tourism destination.",
      tips: [
        "💡 Best time to visit is from November to April during the dry season.",
        "💡 Visit Rekawa Beach at night to witness turtle nesting (with guides).",
        "💡 Explore multiple beaches as each offers different experiences.",
        "💡 Rent a scooter or bicycle to explore the coastline at your own pace.",
        "💡 Try local seafood at beachside restaurants for authentic flavors."
      ]
    },
    'negombo': {
      overview: "Negombo is a vibrant coastal city located just 10 km from Bandaranaike International Airport, making it a convenient first or last stop for travelers. Known as 'Little Rome' due to its strong Catholic heritage, Negombo features beautiful churches, a bustling fish market, and colonial Dutch architecture. The city offers a perfect blend of beach relaxation, cultural exploration, and authentic local life with its lagoon, canals, and fishing traditions.",
      highlights: [
        "Negombo Fish Market – One of Sri Lanka's largest and most vibrant fish markets.",
        "Dutch Fort & Canal – Historical colonial heritage and scenic canal boat tours.",
        "St. Mary's Church – Impressive Catholic churches showcasing colonial architecture.",
        "Negombo Beach – Long sandy beaches perfect for sunset walks and swimming.",
        "Lagoon Boat Tours – Explore mangroves, islands, and fishing villages.",
        "Fresh Seafood – Excellent restaurants serving fresh catches from local fishermen."
      ],
      history: "Negombo has a rich history as a major port town controlled by Portuguese, Dutch, and British colonial powers. The Portuguese introduced Catholicism in the 16th century, which remains strong today. The Dutch built the canal system and fortifications, while the British developed it as a commercial hub. The city's fishing industry has thrived for centuries and remains central to local life.",
      tips: [
        "💡 Perfect as a first-day or last-day destination due to airport proximity.",
        "💡 Visit the fish market early morning (around 6-7 AM) for the most activity.",
        "💡 Take a canal boat tour to explore the scenic waterways and villages.",
        "💡 Try lagoon crab curry at local restaurants for an authentic experience.",
        "💡 Negombo Beach is great for relaxing but has strong currents – swim carefully."
      ]
    }
  };

  const info = destinationInfo[slug] || destinationInfo['trincomalee'];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-jungle-green mb-8 text-center">
            About This Destination
          </h2>
          <p className="text-lg text-slate-lavender/80 leading-relaxed text-center max-w-4xl mx-auto">
            {info.overview}
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-display font-bold text-jungle-green mb-6">
              Key Highlights
            </h3>
            <div className="space-y-4">
              {info.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 p-4 bg-neutral-sand rounded-xl hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-2 h-2 bg-sunset-gold rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-slate-lavender leading-relaxed">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* History & Tips */}
          <div className="space-y-8">
            {/* History */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-display font-bold text-jungle-green mb-4">
                History & Significance
              </h3>
              <p className="text-slate-lavender/80 leading-relaxed bg-gradient-to-r from-slate-lavender/5 to-jungle-green/5 p-6 rounded-xl">
                {info.history}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationInfo;