/**
 * Central Hotel Configuration for
 * Hotel Shri Ram International – Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 */

export interface RoomPreferenceOption {
  id: string;
  categoryTag: 'Guest Rooms' | 'Business & Corporate' | 'Family & Group';
  label: string;
  hindiLabel: string;
  subtitle: string;
  hindiSubtitle: string;
  occupancy: string;
  bedding: string;
  climateControl: string;
  verifiedFeatures: string;
  description: string;
  hindiDescription: string;
  imageSrc: string;
  imageAlt: string;
  inclusions: string[];
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  hindiSubtitle: string;
  src: string;
  category: 'Exterior' | 'Reception' | 'Guest Rooms' | 'Dining' | 'Facilities';
  width: number;
  height: number;
  aspectClass?: string;
}

export interface HeroSlideItem {
  id: string;
  src: string;
  alt: string;
  captionTitle: string;
  captionLocation: string;
  objectPosition?: string;
}

export const HOTEL_CONFIG = {
  name: 'Hotel Shri Ram International',
  alternateName: 'Hotel Sriram International',
  hindiName: 'होटल श्री राम इंटरनेशनल',
  tagline: 'An Elegant Stay in the Heart of Anpara',
  hindiTagline: 'अनपरा के केंद्र में एक सुखद और भव्य ठहराव',
  subTagline:
    'Discover a welcoming stay at Auri More, Anpara, Sonbhadra — featuring 40 furnished air-conditioned guest rooms, in-house multicuisine dining, Platinum Cafe, Hills Bar & Lounge, and an indoor banquet hall just 1.0 km from Anpara Railway Station.',
  hindiSubTagline:
    'औड़ी मोड़, अनपरा पुलिस स्टेशन के पास एक सुखद और आरामदायक ठहराव का अनुभव करें। अनपरा रेलवे स्टेशन से मात्र 1 किमी की दूरी पर सुसज्जित वातानुकूलित कमरे, मल्टी-कुज़ीन डाइनिंग और बैंक्वेट हॉल।',
  propertyFacts: {
    floors: '3 Floors',
    totalRooms: '40 Furnished Guest Rooms',
    railwayDistance: '1.0 km from Anpara Railway Station',
    busStandDistance: '2.0 km from Anpara Bus Stand',
  },
  address: {
    street: 'Auri More, Near Police Station, NH-75',
    locality: 'Anpara',
    district: 'Sonbhadra',
    state: 'Uttar Pradesh',
    postalCode: '231225',
    plusCode: '6Q59+J83 Anpara, Uttar Pradesh',
    country: 'India',
    full: 'Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh 231225, India',
    hindiFull:
      'औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा, सोनभद्र, उत्तर प्रदेश 231225, भारत',
  },
  coordinates: {
    lat: 24.2076875,
    lng: 82.7676875,
  },
  timings: {
    checkIn: '11:00 AM',
    checkOut: '11:30 AM',
    note: 'Standard check-in and check-out schedule (confirm flexible arrival or departure times directly with reception)',
    hindiNote: 'मानक चेक-इन और चेक-आउट समय (लचीले समय के लिए रिसेप्शन से संपर्क करें)',
  },
  heroSlides: [
    {
      id: 'hero-facade-banner',
      src: '/assets/hotel/exterior/hotel-facade-banner.jpg',
      alt: 'Hotel Shri Ram International exterior facade and Platinum Cafe entrance at Auri More, Anpara',
      captionTitle: 'Hotel Shri Ram International & Platinum Cafe Frontage',
      captionLocation: 'Auri More, Near Police Station, NH-75, Anpara',
      objectPosition: 'center center',
    },
    {
      id: 'hero-tripadvisor-entrance',
      src: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
      alt: 'Hotel Shri Ram International building fascia, arched glass windows, and wrought-iron gate at Auri More',
      captionTitle: 'Three-Storey Hotel Facade & Gated Forecourt',
      captionLocation: 'Auri More, Anpara, Sonbhadra – 231225',
      objectPosition: 'center 35%',
    },
    {
      id: 'hero-banquet-hall',
      src: '/assets/hotel/facilities/banquet-conference-hall.jpg',
      alt: 'Indoor Banquet and Conference Hall at Hotel Shri Ram International, Anpara',
      captionTitle: 'Indoor Banquet & Conference Hall',
      captionLocation: 'Meetings, Corporate Events & Family Celebrations',
      objectPosition: 'center center',
    },
    {
      id: 'hero-guest-room',
      src: '/assets/hotel/rooms/guest-room-main.jpg',
      alt: 'Furnished air-conditioned guest room interior at Hotel Shri Ram International, Anpara',
      captionTitle: '40 Furnished Air-Conditioned Guest Rooms',
      captionLocation: 'Across Three Floors with Elevator & Backup Power',
      objectPosition: 'center center',
    },
    {
      id: 'hero-hills-bar',
      src: '/assets/hotel/dining/hills-bar-lounge.jpg',
      alt: 'Hills Bar and Lounge interior at Hotel Shri Ram International, Anpara',
      captionTitle: 'In-House Multicuisine Dining & Hills Bar Lounge',
      captionLocation: 'Ground-Floor Platinum Cafe & Evening Refreshments',
      objectPosition: 'center center',
    },
  ] as HeroSlideItem[],
  ratingsAndSources: {
    googleMaps: {
      platform: 'Google Business Profile',
      rating: '3.7 / 5',
      note: 'Public guest rating on Google Maps for Auri More, Anpara',
      url: 'https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.1981993,82.7670737,3230m/',
    },
    justdial: {
      platform: 'Justdial Anpara',
      rating: '3.6 / 5',
      note: 'Local business & multicuisine dining directory listing in Anpara',
      url: 'https://www.justdial.com/Sonbhadra/Hotel-Sriram-International-Anpara/9999P5445-5445-170715150234-C5B4_BZDET',
      photosUrl:
        'https://www.justdial.com/Sonbhadra/Hotel-Sriram-International-Anpara/9999P5445-5445-170715150234-C5B4_BZDET/photos',
    },
    tripadvisor: {
      platform: 'Tripadvisor',
      rating: 'Listed Property',
      note: 'Hotel Shri Ram International — Anpara, Sonbhadra District',
      url: 'https://www.tripadvisor.in/Hotel_Review-g7132598-d13576408-Reviews-Hotel_Shri_Ram_International-Anpara_Sonbhadra_District_Uttar_Pradesh.html',
    },
  },
  contact: {
    whatsappNumberDigits:
      process.env.NEXT_PUBLIC_HOTEL_WHATSAPP_NUMBER || '919598614567',
    mobileDisplay: '+91 95986 14567',
    mobileTel: '+919598614567',
    landlineDisplay: process.env.NEXT_PUBLIC_HOTEL_LANDLINE || '05446 274049',
    landlineTel: '+915446274049',
    email:
      process.env.NEXT_PUBLIC_HOTEL_EMAIL ||
      'hotelsriraminternational2009@gmail.com',
    googleMapsPlaceUrl:
      'https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.1981993,82.7670737,3230m/',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=24.2076875,82.7676875',
  },
  verifiedProximity: [
    {
      landmark: 'Anpara Police Station (Auri More)',
      hindiLandmark: 'अनपरा पुलिस स्टेशन (औड़ी मोड़)',
      distance: 'Adjacent',
      driveTime: 'Walking distance',
      category: 'Civic Landmark',
      description: 'Immediate neighbourhood landmark at Auri More junction on NH-75.',
    },
    {
      landmark: 'Anpara Railway Station',
      hindiLandmark: 'अनपरा रेलवे स्टेशन',
      distance: '1.0 km',
      driveTime: '~3 mins drive',
      category: 'Rail Transit',
      description:
        'Nearest railway station connecting Anpara with Chopan, Singrauli, and regional rail routes.',
    },
    {
      landmark: 'Anpara Bus Stand & Diha Baba',
      hindiLandmark: 'अनपरा बस स्टैंड एवं डीहा बाबा',
      distance: '2.0 km',
      driveTime: '~5 mins drive',
      category: 'Road Transit',
      description: 'Convenient local bus transit point and neighbourhood temple landmark.',
    },
    {
      landmark: 'Anpara Market & Purana Shiv Mandir',
      hindiLandmark: 'अनपरा मार्केट एवं पुराना शिव मंदिर',
      distance: '3.0 km',
      driveTime: '~7 mins drive',
      category: 'Local Market & Temple',
      description: 'Main commercial market area and local temple in Anpara.',
    },
    {
      landmark: 'Sri Durasini Mata Mandir',
      hindiLandmark: 'श्री दुरासिनी माता मंदिर',
      distance: 'Nearby',
      driveTime: '~5 mins drive',
      category: 'Spiritual Landmark',
      description: 'Prominent local temple landmark in Anpara.',
    },
    {
      landmark: 'Renusagar Power Plant & Anpara Thermal Power Station',
      hindiLandmark: 'रेनुसागर पावर प्लांट एवं अनपरा थर्मल पावर स्टेशन',
      distance: '3.5 – 4.2 km',
      driveTime: '~8–10 mins drive',
      category: 'Industrial Corridor',
      description:
        'Major thermal power generation hubs frequently visited by corporate and engineering guests.',
    },
  ],
  verifiedFacilities: [
    {
      id: 'ac-rooms',
      title: 'Air-Conditioned Rooms & Seasonal Heating',
      hindiTitle: 'वातानुकूलित कमरे एवं रूम हीटर',
      description:
        '40 well-furnished guest rooms across three floors equipped with air conditioning, seasonal room heaters, wardrobes, television, and attached bathrooms with hot and cold running water.',
      hindiDescription:
        'तीन मंजिलों में 40 सुसज्जित कमरे, जिनमें एयर कंडीशनिंग, रूम हीटर, अलमारी, टीवी और गर्म/ठंडे पानी के साथ अटैच बाथरूम उपलब्ध हैं।',
      category: 'Accommodation',
    },
    {
      id: 'dining',
      title: 'Multicuisine Restaurant & Room Service',
      hindiTitle: 'मल्टी-कुज़ीन रेस्तरां एवं रूम सर्विस',
      description:
        'In-house restaurant serving freshly prepared North Indian vegetarian and non-vegetarian dishes alongside ground-floor Platinum Cafe frontage and room service.',
      hindiDescription:
        'ताज़ा उत्तर भारतीय शाकाहारी और मांसाहारी व्यंजन परोसने वाला इन-हाउस रेस्तरां और रूम सर्विस की सुविधा।',
      category: 'Dining',
    },
    {
      id: 'bar-lounge',
      title: 'Hills Bar & Lounge',
      hindiTitle: 'हिल्स बार एवं लाउंज',
      description:
        'Dedicated on-site bar and indoor lounge offering a relaxed evening setting for resident guests and visitors.',
      hindiDescription:
        'मेहमानों के लिए परिसर के भीतर शांत वातावरण वाला इन-हाउस बार और लाउंज।',
      category: 'Lounge',
    },
    {
      id: 'banquet',
      title: 'Banquet & Event Hall',
      hindiTitle: 'बैंक्वेट एवं समारोह हॉल',
      description:
        'Spacious indoor banquet facility suitable for family celebrations, receptions, community gatherings, and business meetings in Anpara.',
      hindiDescription:
        'पारिवारिक समारोहों, रिसेप्शन और व्यावसायिक बैठकों के लिए विशाल इनडोर बैंक्वेट हॉल।',
      category: 'Events',
    },
    {
      id: 'parking',
      title: 'On-Site Vehicle Parking',
      hindiTitle: 'परिसर में वाहन पार्किंग',
      description:
        'Convenient on-site parking at the Auri More property frontage with direct highway access along NH-75.',
      hindiDescription:
        'एनएच-75 औड़ी मोड़ पर मेहमानों के वाहनों के लिए सुविधाजनक ऑन-साइट पार्किंग।',
      category: 'Convenience',
    },
    {
      id: 'wifi',
      title: 'Free Internet & Wi-Fi Access',
      hindiTitle: 'निःशुल्क इंटरनेट एवं वाई-फाई',
      description:
        'Complimentary internet access enabling business travellers and families to stay connected during their visit.',
      hindiDescription:
        'व्यावसायिक यात्रियों और परिवारों के लिए निःशुल्क इंटरनेट और वाई-फाई कनेक्टिविटी।',
      category: 'Connectivity',
    },
    {
      id: 'laundry',
      title: 'Laundry & Daily Housekeeping',
      hindiTitle: 'लॉन्ड्री एवं दैनिक हाउसकीपिंग',
      description:
        'Prompt laundry support and daily room housekeeping tailored for both overnight transit stays and multi-week project visits.',
      hindiDescription:
        'अल्पकालिक और लंबे समय तक रुकने वाले मेहमानों के लिए लॉन्ड्री और दैनिक सफाई सेवा।',
      category: 'Guest Care',
    },
    {
      id: 'elevator-backup',
      title: 'Elevator & Power Backup Generator',
      hindiTitle: 'लिफ्ट (Elevator) एवं पावर बैकअप जनरेटर',
      description:
        'Three-storey building equipped with guest elevator access and backup power generator for uninterrupted comfort.',
      hindiDescription:
        'तीन मंजिला भवन में मेहमानों की सुविधा के लिए लिफ्ट और निर्बाध बिजली के लिए बैकअप जनरेटर।',
      category: 'Infrastructure',
    },
    {
      id: 'front-desk',
      title: 'Front Desk, Travel Counter & Luggage Storage',
      hindiTitle: 'फ्रंट डेस्क, ट्रैवल काउंटर एवं लगेज स्टोरेज',
      description:
        'Attentive reception desk assisting with check-ins, local Anpara Railway Station transit queries, and secure luggage storage.',
      hindiDescription:
        'चेक-इन, स्थानीय यात्रा सहायता और सुरक्षित सामान रखने के लिए समर्पित रिसेप्शन डेस्क।',
      category: 'Reception',
    },
  ],
  roomPreferences: [
    {
      id: 'Furnished AC Double Room',
      categoryTag: 'Guest Rooms',
      label: 'Furnished AC Double Room',
      hindiLabel: 'सुसज्जित एसी डबल रूम (AC Double Room)',
      subtitle: 'Comfortable Stay for Solo & Double Occupancy',
      hindiSubtitle: 'एकल और युगल ठहराव के लिए आरामदायक कमरा',
      occupancy: '1–2 Adults (Extra Bed on Request)',
      bedding: 'Double Bed with Fresh Linens',
      climateControl: 'Air Conditioning & Room Heater',
      verifiedFeatures:
        'Air Conditioning · Attached Bathroom · Wardrobe · Television · Room Service',
      description:
        'Well-furnished guest room featuring a comfortable double bed, air conditioning, seasonal room heater, wooden wardrobe, television, bedside telephone, bottled drinking water, and an attached bathroom with hot and cold water.',
      hindiDescription:
        'आरामदायक डबल बेड, एयर कंडीशनिंग, रूम हीटर, अलमारी, टेलीविज़न, इंटरकॉम और गर्म/ठंडे पानी के साथ अटैच बाथरूम से सुसज्जित कमरा।',
      imageSrc: '/assets/hotel/rooms/guest-room-main.jpg',
      imageAlt: 'Furnished guest room interior at Hotel Shri Ram International, Anpara',
      inclusions: [
        'Air Conditioner & Seasonal Room Heater',
        'Attached Bathroom with Hot & Cold Water & Toiletries',
        'Double Bed, Wardrobe & In-Room Television',
        'Free Internet Access & Room Service Support',
        'On-Site Vehicle Parking at Auri More',
      ],
    },
    {
      id: 'Corporate & Power-Project Visit Stay',
      categoryTag: 'Business & Corporate',
      label: 'Corporate & Power-Project Visit Stay',
      hindiLabel: 'कॉर्पोरेट एवं प्रोजेक्ट विज़िट आवास',
      subtitle: 'Tailored for Engineers, Executives & Official Travel',
      hindiSubtitle: 'इंजीनियरों और व्यावसायिक यात्रियों के लिए उपयुक्त',
      occupancy: '1–2 Corporate Guests',
      bedding: 'Double Bed Configuration',
      climateControl: 'Air Conditioning & Room Heater',
      verifiedFeatures:
        '1 km to Anpara Station · NH-75 Access · Laundry · Direct Billing Support',
      description:
        'Ideal accommodation for officials, engineers, and consultants visiting Anpara Thermal Power Station, Hindalco Renusagar, and NCL coal projects. Enjoy quick highway access at Auri More, laundry service, and prompt front-desk billing.',
      hindiDescription:
        'अनपरा थर्मल पावर स्टेशन, रेनुसागर और एनसीएल परियोजनाओं के दौरे पर आने वाले अधिकारियों और इंजीनियरों के लिए सुविधाजनक ठहराव।',
      imageSrc: '/assets/hotel/exterior/hotel-facade-banner.jpg',
      imageAlt: 'Hotel Shri Ram International exterior facade at Auri More on NH-75, Anpara',
      inclusions: [
        'Just 1.0 km (~3 mins) from Anpara Railway Station',
        'Direct Front-Desk Tariff Quotation & Billing Support',
        'Complimentary Wi-Fi, Laundry & Room Service',
        'Backup Generator & Elevator Access Across 3 Floors',
      ],
    },
    {
      id: 'Family & Multi-Room Group Stay',
      categoryTag: 'Family & Group',
      label: 'Family & Multi-Room Group Stay',
      hindiLabel: 'पारिवारिक एवं समूह ठहराव (Family & Group Stay)',
      subtitle: 'Multi-Guest & Event Accommodation at Auri More',
      hindiSubtitle: 'परिवार और सामूहिक यात्रा के लिए आवास',
      occupancy: '2–4 Guests or Multiple Rooms',
      bedding: 'Double Bed + Extra Bedding / Multi-Room Setup',
      climateControl: 'Air Conditioning & Room Heater',
      verifiedFeatures:
        'Near Police Station · In-House Restaurant · Banquet Hall · Free Parking',
      description:
        'Convenient stay for families travelling across Sonbhadra, visiting local temples, or attending family celebrations in our in-house banquet hall. Coordinate single or multiple rooms directly with our reception desk.',
      hindiDescription:
        'सोनभद्र यात्रा, स्थानीय मंदिर दर्शन या पारिवारिक समारोहों के लिए एक या अधिक कमरों की सुविधा।',
      imageSrc: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
      imageAlt: 'Hotel Shri Ram International building exterior and entrance at Auri More, Anpara',
      inclusions: [
        'Safe Auri More Location Adjacent to Anpara Police Station',
        'In-House Multicuisine Restaurant for Family Dining',
        'On-Site Banquet Hall for Celebrations & Gatherings',
        'Forecourt Parking & Luggage Storage Assistance',
      ],
    },
  ] as RoomPreferenceOption[],
  diningHighlights: [
    {
      title: 'In-House Multicuisine Restaurant',
      hindiTitle: 'इन-हाउस मल्टी-कुज़ीन रेस्तरां',
      desc: 'Enjoy freshly prepared North Indian vegetarian and non-vegetarian dishes, regional meals, and attentive in-room dining service during your stay.',
      hindiDesc:
        'अपने ठहराव के दौरान ताज़ा तैयार उत्तर भारतीय शाकाहारी और मांसाहारी व्यंजनों और रूम सर्विस का आनंद लें।',
      tag: 'Freshly Prepared Meals',
    },
    {
      title: 'Platinum Cafe Entrance Frontage',
      hindiTitle: 'प्लैटिनम कैफे (Platinum Cafe) ग्राउंड-फ्लोर प्रवेश',
      desc: 'The ground-floor entrance canopy at Auri More features the property’s Platinum Cafe frontage, welcoming resident guests and local visitors.',
      hindiDesc:
        'औड़ी मोड़ स्थित होटल के मुख्य प्रवेश द्वार पर ग्राउंड-फ्लोर प्लैटिनम कैफे मेहमानों का स्वागत करता है।',
      tag: 'Ground-Floor Frontage',
    },
    {
      title: 'Hills Bar & Indoor Lounge',
      hindiTitle: 'हिल्स बार एवं इनडोर लाउंज',
      desc: 'An on-site bar and lounge counter inside the hotel provides a comfortable evening setting for guests.',
      hindiDesc:
        'होटल परिसर के भीतर स्थित हिल्स बार और लाउंज शाम के समय विश्राम के लिए एक आरामदायक स्थान प्रदान करता है।',
      tag: 'On-Site Lounge',
    },
  ],
  galleryPhotos: [
    {
      id: 'exterior-facade',
      title: 'Hotel Shri Ram International — Main Facade & Entrance',
      hindiTitle: 'होटल श्री राम इंटरनेशनल — मुख्य भवन एवं प्रवेश द्वार',
      subtitle:
        'Actual exterior view at Auri More, Near Police Station, Anpara showing the main hotel signage, arched glass windows, and Platinum Cafe porch.',
      hindiSubtitle:
        'औड़ी मोड़, अनपरा पुलिस स्टेशन के पास स्थित होटल का वास्तविक बाहरी दृश्य।',
      src: '/assets/hotel/exterior/hotel-facade-banner.jpg',
      category: 'Exterior',
      width: 1536,
      height: 1480,
    },
    {
      id: 'reception-tripadvisor-view',
      title: 'Front Entrance Gate & Platinum Cafe Canopy',
      hindiTitle: 'मुख्य प्रवेश द्वार एवं प्लैटिनम कैफे कैनोपी',
      subtitle:
        'Street-level view of the gated driveway, maroon flag, cream and burgundy fascia, and Platinum Cafe porch at Auri More.',
      hindiSubtitle:
        'औड़ी मोड़ स्थित मुख्य द्वार और प्लैटिनम कैफे पोर्च का दृश्य।',
      src: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
      category: 'Reception',
      width: 768,
      height: 868,
    },
    {
      id: 'guest-room-interior',
      title: 'Furnished Air-Conditioned Guest Room',
      hindiTitle: 'सुसज्जित वातानुकूलित अतिथि कमरा',
      subtitle:
        'Guest room interior featuring a double bed, bedside intercom telephone, television, and wooden windows.',
      hindiSubtitle:
        'डबल बेड, टेलीविज़न और इंटरकॉम सुविधा से सुसज्जित अतिथि कमरा।',
      src: '/assets/hotel/rooms/guest-room-main.jpg',
      category: 'Guest Rooms',
      width: 960,
      height: 660,
    },
    {
      id: 'platinum-cafe-porch',
      title: 'Ground-Floor Reception Porch & Platinum Cafe',
      hindiTitle: 'ग्राउंड-फ्लोर रिसेप्शन पोर्च एवं प्लैटिनम कैफे',
      subtitle:
        'Close-up view of the hotel entrance canopy with Platinum Cafe signage, red entrance pillar, and forecourt greenery.',
      hindiSubtitle:
        'प्लैटिनम कैफे साइनेज और मुख्य प्रवेश द्वार का दृश्य।',
      src: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
      category: 'Dining',
      width: 1536,
      height: 1080,
    },
    {
      id: 'hills-bar-interior',
      title: 'Hills Bar & Lounge Counter',
      hindiTitle: 'हिल्स बार एवं लाउंज काउंटर',
      subtitle:
        'Interior view of the on-site Hills Bar counter and illuminated display shelves inside Hotel Shri Ram International.',
      hindiSubtitle:
        'होटल श्री राम इंटरनेशनल के भीतर स्थित हिल्स बार और लाउंज का आंतरिक दृश्य।',
      src: '/assets/hotel/dining/hills-bar-lounge.jpg',
      category: 'Dining',
      width: 2000,
      height: 1325,
    },
    {
      id: 'banquet-hall-interior',
      title: 'Indoor Banquet & Function Hall',
      hindiTitle: 'इनडोर बैंक्वेट एवं समारोह हॉल',
      subtitle:
        'Spacious indoor banquet and reception hall decorated for family events, weddings, and group gatherings.',
      hindiSubtitle:
        'पारिवारिक समारोहों, विवाह और बैठकों के लिए सुसज्जित इनडोर बैंक्वेट हॉल।',
      src: '/assets/hotel/facilities/banquet-conference-hall.jpg',
      category: 'Facilities',
      width: 2560,
      height: 1536,
    },
    {
      id: 'exterior-full-elevation',
      title: 'Three-Storey Building & Forecourt Driveway',
      hindiTitle: 'तीन मंजिला होटल भवन एवं मुख्य द्वार',
      subtitle:
        'Full vertical view of the three-storey hotel building, wrought-iron entrance gate, and landscaped garden border at Auri More.',
      hindiSubtitle:
        'औड़ी मोड़ स्थित तीन मंजिला होटल भवन और मुख्य प्रवेश द्वार का पूर्ण दृश्य।',
      src: '/assets/hotel/exterior/hotel-exterior-main.jpg',
      category: 'Exterior',
      width: 1536,
      height: 2560,
    },
  ] as GalleryPhotoItem[],
  verifiedFaqs: [
    {
      q: 'Where is Hotel Shri Ram International located?',
      hindiQ: 'होटल श्री राम इंटरनेशनल कहाँ स्थित है?',
      a: 'Hotel Shri Ram International is located at Auri More, Near Police Station, along NH-75 in Anpara, Sonbhadra District, Uttar Pradesh 231225, India. It is approximately 1.0 km from Anpara Railway Station and 2.0 km from Anpara Bus Stand.',
      hindiA:
        'होटल श्री राम इंटरनेशनल औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, जिला सोनभद्र, उत्तर प्रदेश 231225 में स्थित है। यह अनपरा रेलवे स्टेशन से लगभग 1 किमी की दूरी पर है।',
    },
    {
      q: 'Is Hotel Shri Ram International in Anpara different from similarly named hotels in Varanasi?',
      hindiQ: 'क्या अनपरा का होटल श्री राम इंटरनेशनल वाराणसी के इसी नाम के होटलों से अलग है?',
      a: 'Yes. Hotel Shri Ram International (also cataloged in local directories as Hotel Sriram International) is an independent three-storey property in Anpara, Sonbhadra District, Uttar Pradesh (PIN 231225), and is completely separate from any similarly named hotels in Varanasi or other cities.',
      hindiA:
        'हाँ, होटल श्री राम इंटरनेशनल (अनपरा, जिला सोनभद्र, पिन 231225) एक स्वतंत्र तीन मंजिला होटल है और वाराणसी या अन्य शहरों के समान नाम वाले होटलों से पूरी तरह अलग है।',
    },
    {
      q: 'How can I check room availability and current tariffs?',
      hindiQ: 'मैं कमरों की उपलब्धता और वर्तमान किराया कैसे जान सकता हूँ?',
      a: 'Room tariffs vary based on dates, occupancy, and room availability. Submit your check-in and check-out dates through our booking enquiry form to connect directly with our reception desk on WhatsApp (+91 95986 14567) or call 05446 274049 for an immediate front-desk quotation.',
      hindiA:
        'कमरों का किराया तिथियों और अतिथियों की संख्या के अनुसार होता है। हमारे बुकिंग फॉर्म के माध्यम से व्हाट्सएप (+91 95986 14567) पर पूछताछ भेजें या 05446 274049 पर कॉल करें।',
    },
    {
      q: 'Does sending a WhatsApp message automatically confirm a room reservation?',
      hindiQ: 'क्या व्हाट्सएप संदेश भेजने से कमरा स्वतः बुक हो जाता है?',
      a: 'No. Submitting the website booking form prepares a structured WhatsApp enquiry message for our front desk. Your reservation is confirmed only after you send the message in WhatsApp and our Anpara reception desk verifies live room availability and confirms your booking.',
      hindiA:
        'नहीं। वेबसाइट फॉर्म आपके लिए व्हाट्सएप पूछताछ संदेश तैयार करता है। रिसेप्शन द्वारा उपलब्धता की पुष्टि करने के बाद ही बुकिंग कन्फर्म होती है।',
    },
    {
      q: 'What are the check-in and check-out timings?',
      hindiQ: 'होटल में चेक-इन और चेक-आउट का समय क्या है?',
      a: 'Standard check-in is from 11:00 AM and standard check-out is until 11:30 AM. If you are arriving early by train at Anpara Railway Station or require a late check-out, please inform our front desk via WhatsApp or phone in advance.',
      hindiA:
        'मानक चेक-इन समय सुबह 11:00 बजे और चेक-आउट समय सुबह 11:30 बजे है। जल्दी आगमन या देर से चेक-आउट के लिए कृपया पहले से रिसेप्शन को सूचित करें।',
    },
    {
      q: 'How many guest rooms does Hotel Shri Ram International have and what amenities are included?',
      hindiQ: 'होटल श्री राम इंटरनेशनल में कितने कमरे हैं और उनमें क्या सुविधाएं उपलब्ध हैं?',
      a: 'The hotel comprises 40 furnished air-conditioned guest rooms across 3 floors. Rooms include double beds, air conditioning, seasonal room heaters, wooden wardrobes, television, bedside intercom, attached bathrooms with hot and cold running water, Wi-Fi access, and room service.',
      hindiA:
        'होटल की तीन मंजिलों में 40 सुसज्जित वातानुकूलित कमरे हैं, जिनमें डबल बेड, एसी, रूम हीटर, टीवी, अलमारी, वाई-फाई, रूम सर्विस और गर्म/ठंडे पानी के साथ अटैच बाथरूम उपलब्ध हैं।',
    },
    {
      q: 'How far is the hotel from Anpara Railway Station and Anpara Thermal Power Station?',
      hindiQ: 'यह होटल अनपरा रेलवे स्टेशन और अनपरा थर्मल पावर स्टेशन से कितनी दूर है?',
      a: 'Hotel Shri Ram International is approximately 1.0 km (~3 minutes drive) from Anpara Railway Station, 2.0 km from Anpara Bus Stand, and 3.5 to 4.2 km (~8–10 minutes drive along NH-75) from Anpara Thermal Power Station and Hindalco Renusagar Power Plant.',
      hindiA:
        'होटल अनपरा रेलवे स्टेशन से लगभग 1.0 किमी (~3 मिनट), अनपरा बस स्टैंड से 2.0 किमी और अनपरा थर्मल पावर स्टेशन व रेनुसागर पावर प्लांट से 3.5–4.2 किमी की दूरी पर है।',
    },
    {
      q: 'Does the hotel have an in-house restaurant, Platinum Cafe, and Hills Bar & Lounge?',
      hindiQ: 'क्या होटल में इन-हाउस रेस्तरां, प्लैटिनम कैफे और हिल्स बार उपलब्ध है?',
      a: 'Yes. The property features the ground-floor Platinum Cafe entrance frontage at Auri More, an in-house multicuisine restaurant serving freshly prepared North Indian vegetarian and non-vegetarian dishes and Chinese cuisine, room service, and the on-site Hills Bar & Lounge.',
      hindiA:
        'हाँ, होटल में ग्राउंड-फ्लोर प्लैटिनम कैफे प्रवेश, उत्तर भारतीय शाकाहारी/मांसाहारी और चाइनीज़ व्यंजन परोसने वाला इन-हाउस रेस्तरां, रूम सर्विस और हिल्स बार एवं लाउंज उपलब्ध है।',
    },
    {
      q: 'Is there a banquet hall and on-site vehicle parking at the property?',
      hindiQ: 'क्या होटल में बैंक्वेट हॉल और वाहन पार्किंग की सुविधा है?',
      a: 'Yes. Hotel Shri Ram International has an air-conditioned indoor banquet and conference hall with a raised stage for corporate meetings, receptions, and family celebrations, as well as on-site forecourt vehicle parking at Auri More on NH-75.',
      hindiA:
        'हाँ, व्यावसायिक बैठकों और पारिवारिक समारोहों के लिए वातानुकूलित इनडोर बैंक्वेट हॉल और औड़ी मोड़ (एनएच-75) पर ऑन-साइट वाहन पार्किंग की सुविधा उपलब्ध है।',
    },
    {
      q: 'Does the building have an elevator and power backup generator?',
      hindiQ: 'क्या होटल भवन में लिफ्ट और पावर बैकअप जनरेटर की सुविधा है?',
      a: 'Yes. The three-storey hotel building is equipped with a guest elevator connecting all floors, a power backup generator for uninterrupted electricity, laundry service, daily housekeeping, and front-desk luggage assistance.',
      hindiA:
        'हाँ, तीन मंजिला होटल भवन में सभी मंजिलों के लिए लिफ्ट, निर्बाध बिजली के लिए बैकअप जनरेटर, लॉन्ड्री और दैनिक हाउसकीपिंग की सुविधा है।',
    },
  ],
  stayPurposes: [
    { id: 'Room Reservation Enquiry', label: 'Room Reservation Enquiry' },
    { id: 'Business / Power Project Visit', label: 'Business / Power Project Visit' },
    { id: 'Family Stay', label: 'Family Stay' },
    { id: 'Group / Banquet Event Enquiry', label: 'Group / Banquet Event Enquiry' },
  ],
};

export interface BookingEnquiryFormValues {
  guestName: string;
  mobile: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  roomPreference: string;
  stayPurpose: string;
  specialRequests: string;
  privacyConsent: boolean;
}

/**
 * Dynamically constructs a clean, structured WhatsApp reservation enquiry message
 * tailored to the guest's exact form values and stay purpose.
 */
export function buildWhatsAppEnquiryMessage(values: BookingEnquiryFormValues): string {
  const purposeHeaderMap: Record<string, string> = {
    'Room Reservation Enquiry': 'I would like to enquire about a room reservation.',
    'Business / Power Project Visit':
      'I am visiting Anpara for official/business work and would like to enquire about room accommodation.',
    'Family Stay':
      'I am planning a family visit to Anpara and would like to enquire about family room options.',
    'Group / Banquet Event Enquiry':
      'I would like to enquire about a group stay / banquet event at your property.',
  };

  const introLine =
    purposeHeaderMap[values.stayPurpose] ||
    'I would like to enquire about a room reservation.';

  const lines: string[] = [
    'Hello Hotel Shri Ram International Team (Auri More, Anpara),',
    '',
    introLine,
    '',
    `Guest Name: ${values.guestName.trim()}`,
    `Phone Number: ${values.mobile.trim()}`,
  ];

  if (values.email.trim()) {
    lines.push(`Email: ${values.email.trim()}`);
  }

  lines.push(
    `Check-in Date: ${values.checkIn}`,
    `Check-out Date: ${values.checkOut}`,
    `Adults: ${values.adults}`,
    `Children: ${values.children}`,
    `Room Quantity: ${values.rooms}`,
    `Room Preference: ${values.roomPreference}`,
    `Purpose of Stay: ${values.stayPurpose}`
  );

  if (values.specialRequests.trim()) {
    lines.push('', 'Special Requests:', values.specialRequests.trim());
  }

  lines.push(
    '',
    'Kindly share the current room availability, applicable tariff, and reservation confirmation details.',
    '',
    'Thank you.'
  );

  return lines.join('\n');
}

/**
 * Generates the official WhatsApp Click-to-Chat URL using the central configured number.
 */
export function buildWhatsAppClickToChatUrl(message: string): string {
  const cleanDigits = HOTEL_CONFIG.contact.whatsappNumberDigits.replace(/[^0-9]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
