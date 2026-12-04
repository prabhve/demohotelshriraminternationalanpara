/**
 * Central Hotel Configuration for
 * Hotel Shri Ram International – Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Wired directly to the Central Property Fact Registry (src/data/hotel/*).
 * Any future edit to room categories, tariffs, facilities, dining, banquet packages,
 * contact numbers, or timings in src/data/hotel/* automatically updates the entire website.
 */

import {
  APPROVED_ACCOMMODATION_UNITS,
  APPROVED_TOTAL_FLOORS,
  APPROVED_TOTAL_ROOM_COUNT,
  CONTACT_FACTS,
  FACILITIES_CATALOG,
  HOTEL_HISTORY_FACTS,
  HOTEL_IDENTITY_FACTS,
  KNOWN_PROPERTY_SOURCES,
  POLICY_FACTS,
  PUBLIC_REVIEW_DIRECTORIES,
  VERIFIED_LOCAL_LANDMARKS,
  type FactVerificationStatus,
  type FacilityCategoryGroup,
} from '../data/hotel';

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
  tariffDisplay: string;
  verificationStatus: FactVerificationStatus;
  sourceNote: string;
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

export interface VerifiedFacilityConfigItem {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  hindiDescription: string;
  category: string;
  categoryGroup: FacilityCategoryGroup;
  verificationStatus: FactVerificationStatus;
  statusLabel: string;
  enquiryType:
    | 'ROOM_BOOKING'
    | 'DINING_ENQUIRY'
    | 'BANQUET_EVENT'
    | 'CORPORATE_STAY'
    | 'GENERAL_CONTACT';
  enquiryCtaLabel: string;
}

export const HOTEL_CONFIG = {
  name: HOTEL_IDENTITY_FACTS.canonicalName.value,
  alternateName: HOTEL_IDENTITY_FACTS.alternateDirectoryName.value,
  hindiName: HOTEL_IDENTITY_FACTS.hindiName.value,
  establishedYear: HOTEL_HISTORY_FACTS.directoryReportedEstablishmentYear.value,
  totalRooms: APPROVED_TOTAL_ROOM_COUNT,
  totalFloors: APPROVED_TOTAL_FLOORS,
  tagline: 'An Elegant Stay in the Heart of Anpara',
  hindiTagline: 'अनपरा के केंद्र में एक सुखद और भव्य ठहराव',
  subTagline:
    'Discover a welcoming stay at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra — featuring 40 air-conditioned guest rooms across a three-storey property with elevator access, ground-floor Platinum Cafe, in-house multicuisine restaurant, Hills Bar & Lounge, and an indoor banquet & conference hall.',
  hindiSubTagline:
    'औड़ी मोड़, अनपरा पुलिस स्टेशन के पास, एनएच-75 पर एक सुखद और आरामदायक ठहराव का अनुभव करें — तीन मंजिला होटल भवन में 40 वातानुकूलित अतिथि कमरे, प्लैटिनम कैफे, इन-हाउस मल्टीकुज़ीन रेस्तरां, हिल्स बार और इनडोर बैंक्वेट हॉल।',
  propertyFacts: {
    floors: `${APPROVED_TOTAL_FLOORS} Floors (Elevator Equipped)`,
    totalRooms: `${APPROVED_TOTAL_ROOM_COUNT} Air-Conditioned Guest Rooms`,
    railwayDistance: '~1.0 km from Anpara Railway Station',
    busStandDistance: '~2.0 km from Anpara Bus Stand · Auri More, NH-75',
    ecoParkDrive: '~10–11 Mins Drive to Chandra Shekhar Azad Eco Park, Bina',
  },
  address: {
    street: HOTEL_IDENTITY_FACTS.streetAddress.value,
    locality: HOTEL_IDENTITY_FACTS.locality.value,
    district: HOTEL_IDENTITY_FACTS.district.value,
    state: HOTEL_IDENTITY_FACTS.state.value,
    postalCode: HOTEL_IDENTITY_FACTS.postalCode.value,
    plusCode: `${HOTEL_IDENTITY_FACTS.plusCode.value} Anpara, Uttar Pradesh`,
    country: 'India',
    full: 'Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India',
    hindiFull:
      'औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, सोनभद्र, उत्तर प्रदेश 231225, भारत',
  },
  coordinates: {
    lat: HOTEL_IDENTITY_FACTS.coordinates.value.lat,
    lng: HOTEL_IDENTITY_FACTS.coordinates.value.lng,
  },
  timings: {
    checkIn: POLICY_FACTS.checkInTime.value,
    checkOut: POLICY_FACTS.checkOutTime.value,
    note: '24-Hour Front Desk · Early check-in or late check-out available on request subject to room availability',
    hindiNote:
      '24 घंटे फ्रंट डेस्क सुविधा · उपलब्धता के अनुसार जल्दी आगमन या देर से चेक-आउट की सुविधा',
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
      captionLocation: 'Auri More, Anpara, Sonbhadra – 231225 (Plus Code: 6Q59+33M)',
      objectPosition: 'center 35%',
    },
    {
      id: 'hero-banquet-hall',
      src: '/assets/hotel/facilities/banquet-conference-hall.jpg',
      alt: 'Indoor Banquet and Conference Hall at Hotel Shri Ram International, Anpara',
      captionTitle: 'Indoor Air-Conditioned Banquet & Conference Hall',
      captionLocation: 'Weddings, Corporate Meetings & Family Celebrations',
      objectPosition: 'center center',
    },
    {
      id: 'hero-guest-room',
      src: '/assets/hotel/rooms/guest-room-main.jpg',
      alt: 'Furnished Air-Conditioned Double Room interior at Hotel Shri Ram International, Anpara',
      captionTitle: '40 Furnished Air-Conditioned Guest Rooms',
      captionLocation: 'Three-Storey Property with Passenger Elevator & 24-Hour Power Backup',
      objectPosition: 'center center',
    },
    {
      id: 'hero-hills-bar',
      src: '/assets/hotel/dining/hills-bar-lounge.jpg',
      alt: 'Hills Bar and indoor lounge counter interior at Hotel Shri Ram International, Anpara',
      captionTitle: 'Multicuisine Restaurant, Platinum Cafe & Hills Bar',
      captionLocation: 'On-Site Dining, Refreshments & Indoor Evening Lounge',
      objectPosition: 'center center',
    },
  ] as HeroSlideItem[],
  ratingsAndSources: {
    googleMaps: {
      platform: 'Google Maps & Google Hotels',
      rating: '~3.7 / 5 (859–862 Reviews)',
      note: 'Public guest rating across Google Maps & Google Hotels for Auri More, Anpara',
      url: KNOWN_PROPERTY_SOURCES.googleMaps.url,
      googleHotelsUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    },
    justdial: {
      platform: 'Justdial Sonbhadra',
      rating: '3.7 / 5 (851 Ratings)',
      note: 'Verified Justdial rating (3.7/5 across 851 ratings · Established 2009)',
      url: KNOWN_PROPERTY_SOURCES.justdial.url,
      photosUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    },
    tripadvisor: {
      platform: 'Tripadvisor Anpara',
      rating: 'Listed Property (Anpara, Sonbhadra)',
      note: 'Hotel Shri Ram International — Anpara, Sonbhadra District (Location ID d13576408)',
      url: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    },
    bharatibiz: {
      platform: 'Bharatibiz Directory',
      rating: 'Verified Business Listing',
      note: 'Regional business listing referencing Hotel Sriram International (05446 274 049)',
      url: KNOWN_PROPERTY_SOURCES.bharatibiz.url,
    },
    restaurantGuru: {
      platform: 'Restaurant Guru',
      rating: 'Listed Dining Profile',
      note: 'Hospitality and dining record for Hotel Sriram International, Anpara',
      url: KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    },
  },
  publicReviewDirectories: PUBLIC_REVIEW_DIRECTORIES,
  contact: {
    whatsappNumberDigits:
      process.env.NEXT_PUBLIC_HOTEL_WHATSAPP_NUMBER ||
      CONTACT_FACTS.mobilePhone.value.replace(/[^0-9]/g, ''),
    mobileDisplay: CONTACT_FACTS.mobilePhone.value,
    mobileTel: `+${CONTACT_FACTS.mobilePhone.value.replace(/[^0-9]/g, '')}`,
    landlineDisplay:
      process.env.NEXT_PUBLIC_HOTEL_LANDLINE ||
      CONTACT_FACTS.landlinePhone.value,
    landlineTel: '+915446274049',
    email:
      process.env.NEXT_PUBLIC_HOTEL_EMAIL ||
      CONTACT_FACTS.emailAddress.value,
    googleMapsPlaceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=24.2076875,82.7676875',
  },
  verifiedProximity: VERIFIED_LOCAL_LANDMARKS.map((item) => ({
    landmark: item.landmark,
    hindiLandmark: item.hindiLandmark,
    distance: item.distance,
    driveTime: item.driveTime,
    category: item.category,
    description: item.description,
    verificationStatus: item.verificationStatus,
  })),
  verifiedFacilities: FACILITIES_CATALOG.map((facility) => ({
    id: facility.id,
    title: facility.title,
    hindiTitle: facility.hindiTitle,
    description: facility.description,
    hindiDescription: facility.hindiDescription,
    category:
      facility.categoryGroup === 'ACCOMMODATION'
        ? 'Accommodation'
        : facility.categoryGroup === 'GUEST CONVENIENCE'
        ? 'Guest Convenience'
        : facility.categoryGroup === 'DINING'
        ? 'Dining'
        : facility.categoryGroup === 'EVENTS'
        ? 'Events'
        : 'Business',
    categoryGroup: facility.categoryGroup,
    verificationStatus: facility.verificationStatus,
    statusLabel: facility.statusBadgeLabel,
    enquiryType: facility.enquiryType,
    enquiryCtaLabel: facility.enquiryActionLabel,
  })) as VerifiedFacilityConfigItem[],
  roomPreferences: APPROVED_ACCOMMODATION_UNITS.map((unit) => ({
    id: unit.id,
    categoryTag: unit.categoryTag,
    label: unit.label,
    hindiLabel: unit.hindiLabel,
    subtitle: unit.subtitle,
    hindiSubtitle: unit.hindiSubtitle,
    occupancy: unit.occupancy,
    bedding: unit.bedding,
    climateControl: unit.climateControl,
    verifiedFeatures: unit.verifiedFeatures,
    description: unit.description,
    hindiDescription: unit.hindiDescription,
    imageSrc: unit.imageSrc,
    imageAlt: unit.imageAlt,
    inclusions: unit.inclusions,
    tariffDisplay: unit.tariffStatusLabel,
    verificationStatus: unit.verificationStatus,
    sourceNote: unit.ownerVerificationNote,
  })) as RoomPreferenceOption[],
  diningHighlights: [
    {
      title: 'Platinum Cafe (Ground-Floor Entrance Frontage)',
      hindiTitle: 'प्लैटिनम कैफे (Platinum Cafe) ग्राउंड-फ्लोर प्रवेश',
      desc: 'Located directly at the main ground-floor entrance canopy at Auri More, Platinum Cafe welcomes resident guests and highway visitors for tea, coffee, cold beverages, and quick refreshments.',
      hindiDesc:
        'औड़ी मोड़ स्थित होटल के मुख्य प्रवेश द्वार पर ग्राउंड-फ्लोर प्लैटिनम कैफे में चाय, कॉफी, शीतल पेय और अल्पाहार उपलब्ध है।',
      tag: 'Verified On-Site Cafe',
    },
    {
      title: 'In-House Multicuisine Restaurant & Room Service',
      hindiTitle: 'इन-हाउस मल्टीकुज़ीन रेस्तरां एवं रूम सर्विस',
      desc: 'Our on-site restaurant serves freshly prepared North Indian, Tandoor, and Chinese vegetarian and non-vegetarian dishes, daily morning breakfast, corporate lunches, and in-room dining.',
      hindiDesc:
        'हमारे इन-हाउस रेस्तरां में उत्तर भारतीय, तंदूर और चाइनीज़ शाकाहारी व मांसाहारी भोजन, सुबह का नाश्ता और रूम सर्विस उपलब्ध है।',
      tag: 'Verified Restaurant & Room Service',
    },
    {
      title: 'Hills Bar & Indoor Lounge',
      hindiTitle: 'हिल्स बार एवं इनडोर लाउंज (Hills Bar & Lounge)',
      desc: 'Relax in our indoor Hills Bar & Lounge featuring an illuminated counter, comfortable seating, and freshly prepared starters and accompaniments from our kitchen.',
      hindiDesc:
        'शाम के विश्राम और जलपान के लिए परिसर के भीतर स्थित हिल्स बार एवं इनडोर लाउंज।',
      tag: 'Verified Indoor Lounge',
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
      title: 'Furnished Air-Conditioned Double Room',
      hindiTitle: 'सुसज्जित वातानुकूलित डबल रूम (AC Double Room)',
      subtitle:
        'Authentic guest room photograph showing double bed setup, bedside intercom telephone, television, and wooden windows.',
      hindiSubtitle:
        'डबल बेड, टेलीविज़न और इंटरकॉम सुविधा वाला सुसज्जित वातानुकूलित अतिथि कमरा।',
      src: '/assets/hotel/rooms/guest-room-main.jpg',
      category: 'Guest Rooms',
      width: 960,
      height: 660,
    },
    {
      id: 'platinum-cafe-porch',
      title: 'Ground-Floor Reception Porch & Platinum Cafe Signage',
      hindiTitle: 'ग्राउंड-फ्लोर रिसेप्शन पोर्च एवं प्लैटिनम कैफे साइनेज',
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
      title: 'Hills Bar & Indoor Lounge Counter',
      hindiTitle: 'इनडोर लाउंज एवं हिल्स बार काउंटर',
      subtitle:
        'Interior photograph showing the Hills Bar & Lounge counter and illuminated display shelves.',
      hindiSubtitle:
        'परिसर के भीतर स्थित हिल्स बार और लाउंज काउंटर का आंतरिक दृश्य।',
      src: '/assets/hotel/dining/hills-bar-lounge.jpg',
      category: 'Dining',
      width: 2000,
      height: 1325,
    },
    {
      id: 'banquet-hall-interior',
      title: 'Indoor Air-Conditioned Banquet & Conference Hall',
      hindiTitle: 'इनडोर वातानुकूलित बैंक्वेट एवं कॉन्फ्रेंस हॉल',
      subtitle:
        'Indoor air-conditioned banquet and function space with raised stage setup for weddings, family celebrations, corporate meetings, and events.',
      hindiSubtitle:
        'पारिवारिक समारोहों, विवाह और कॉर्पोरेट बैठकों के लिए इनडोर वातानुकूलित बैंक्वेट हॉल।',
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
        'Full vertical view of the three-storey, 40-room hotel building, wrought-iron entrance gate, and landscaped garden border at Auri More.',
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
      a: 'Hotel Shri Ram International is located at Auri More, Near Police Station, along NH-75 in Anpara, Sonbhadra District, Uttar Pradesh 231225, India (Coordinates: 24.2076875, 82.7676875 · Google Plus Code: 6Q59+33M), approximately 1.0 km from Anpara Railway Station.',
      hindiA:
        'होटल श्री राम इंटरनेशनल औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, जिला सोनभद्र, उत्तर प्रदेश 231225 (प्लस कोड: 6Q59+33M) में अनपरा रेलवे स्टेशन से लगभग 1.0 किमी की दूरी पर स्थित है।',
    },
    {
      q: 'Is Hotel Shri Ram International in Anpara different from similarly named hotels in Varanasi, Lucknow, or Coimbatore?',
      hindiQ:
        'क्या अनपरा का होटल श्री राम इंटरनेशनल वाराणसी या अन्य शहरों के समान नाम वाले होटलों से अलग है?',
      a: 'Yes. Established in 2009, Hotel Shri Ram International (also indexed as Hotel Sriram International) is an independent three-storey, 40-room property at Auri More, Anpara, Sonbhadra District, Uttar Pradesh (PIN 231225). It is completely unrelated to similarly named hotels in Varanasi, Coimbatore, or Lucknow.',
      hindiA:
        'हाँ, 2009 में स्थापित होटल श्री राम इंटरनेशनल (औड़ी मोड़, अनपरा, जिला सोनभद्र, पिन 231225) एक स्वतंत्र तीन मंजिला, 40 कमरों वाला होटल है और अन्य शहरों के समान नाम वाले होटलों से पूरी तरह अलग है।',
    },
    {
      q: 'How many guest rooms and what accommodation options are available?',
      hindiQ: 'होटल में कितने कमरे हैं और ठहरने के क्या विकल्प उपलब्ध हैं?',
      a: 'The hotel features 40 furnished air-conditioned guest rooms across 3 floors connected by a passenger elevator. Guests can book our Furnished Air-Conditioned Double Rooms for individual or couple stays, Corporate & Power-Project Executive Stays with invoice billing, or Family & Event Group Multi-Room blocks.',
      hindiA:
        'होटल की 3 मंजिलों में कुल 40 सुसज्जित वातानुकूलित (AC) अतिथि कमरे हैं जो लिफ्ट से जुड़े हैं। यहाँ व्यक्तिगत, पारिवारिक, कॉर्पोरेट और समारोह समूह ठहराव के लिए कमरे उपलब्ध हैं।',
    },
    {
      q: 'How can I check room availability and current tariffs?',
      hindiQ: 'मैं कमरों की उपलब्धता और वर्तमान किराया कैसे जान सकता हूँ?',
      a: 'Submit your check-in and check-out dates through our booking enquiry form to connect directly with our 24-hour reception desk on WhatsApp (+91 95986 14567) or call 05446 274049 for immediate room availability and current tariff rates.',
      hindiA:
        'हमारे बुकिंग फॉर्म के माध्यम से अपनी यात्रा तिथियों के साथ व्हाट्सएप (+91 95986 14567) पर पूछताछ भेजें या 05446 274049 पर कॉल करके तुरंत उपलब्धता और किराया जानें।',
    },
    {
      q: 'Does sending a WhatsApp message automatically confirm a room reservation?',
      hindiQ: 'क्या व्हाट्सएप संदेश भेजने से कमरा स्वतः बुक हो जाता है?',
      a: 'Submitting the website enquiry form generates an official enquiry reference ID and opens a structured WhatsApp message for our reception team. Your reservation is finalized once you send the message in WhatsApp and our Anpara front desk confirms your room allocation.',
      hindiA:
        'वेबसाइट फॉर्म आपके लिए एक संदर्भ संख्या (Reference ID) और व्हाट्सएप संदेश तैयार करता है। रिसेप्शन द्वारा पुष्टि करने के बाद आपकी बुकिंग कन्फर्म हो जाती है।',
    },
    {
      q: 'What are the standard check-in and check-out timings?',
      hindiQ: 'होटल में चेक-इन और चेक-आउट का समय क्या है?',
      a: 'Standard check-in is from 11:00 AM and standard check-out is until 11:30 AM, supported by our 24-hour front desk. If you require early arrival or late check-out for train schedules, please inform reception via WhatsApp or phone prior to arrival.',
      hindiA:
        'मानक चेक-इन समय सुबह 11:00 बजे और चेक-आउट समय सुबह 11:30 बजे है। ट्रेन के समय के अनुसार जल्दी आगमन या देर से चेक-आउट के लिए कृपया पहले से रिसेप्शन को सूचित करें।',
    },
    {
      q: 'What nearby landmarks and industrial projects are close to the property?',
      hindiQ: 'होटल के पास कौन-कौन से प्रमुख स्थल और औद्योगिक परियोजनाएं हैं?',
      a: 'The hotel is situated directly at Auri More, Near Police Station along NH-75 in Anpara, ~1.0 km from Anpara Railway Station, ~2.0 km from Anpara Bus Stand, ~5–10 minutes from Anpara Thermal Power Station, and ~10–11 minutes drive from Chandra Shekhar Azad Eco Park, Bina.',
      hindiA:
        'यह होटल एनएच-75 पर औड़ी मोड़ पुलिस स्टेशन के पास, अनपरा रेलवे स्टेशन से ~1.0 किमी, बस स्टैंड से ~2.0 किमी, अनपरा थर्मल पावर स्टेशन से ~5–10 मिनट और चंद्रशेखर आज़ाद इको पार्क (बीना) से ~10–11 मिनट की ड्राइव पर स्थित है।',
    },
    {
      q: 'What dining, café, and lounge facilities are available on-site?',
      hindiQ: 'होटल में डाइनिंग, कैफे और लाउंज की क्या व्यवस्था है?',
      a: 'Hotel Shri Ram International features the ground-floor Platinum Cafe for tea, coffee, and refreshments, an in-house multicuisine restaurant serving freshly prepared North Indian, Tandoor, and Chinese vegetarian and non-vegetarian meals, room service (07:30 AM – 10:30 PM), and the indoor Hills Bar & Lounge.',
      hindiA:
        'होटल में ग्राउंड-फ्लोर प्लैटिनम कैफे, उत्तर भारतीय, तंदूर और चाइनीज़ भोजन परोसने वाला इन-हाउस मल्टीकुज़ीन रेस्तरां, रूम सर्विस और इनडोर हिल्स बार एवं लाउंज उपलब्ध है।',
    },
    {
      q: 'Can I book the indoor banquet hall for weddings, corporate meetings, or family celebrations?',
      hindiQ: 'क्या मैं बैंक्वेट हॉल में विवाह, कॉर्पोरेट मीटिंग या पारिवारिक समारोह बुक कर सकता हूँ?',
      a: 'Yes. Our indoor air-conditioned banquet and conference hall features a raised stage platform, recessed cove lighting, flexible seating layouts (Theatre, Cluster, Boardroom, Reception), in-house buffet catering, and coordinated guest room blocks for weddings, engagements, birthdays, and corporate seminars.',
      hindiA:
        'हाँ, विवाह, सगाई, जन्मदिन और कॉर्पोरेट बैठकों के लिए स्टेज, एसी, सीटिंग लेआउट और इन-हाउस कैटरिंग से युक्त इनडोर बैंक्वेट एवं कॉन्फ्रेंस हॉल उपलब्ध है।',
    },
    {
      q: 'Are elevator access, power backup, Wi-Fi, and parking available at the hotel?',
      hindiQ: 'क्या होटल में लिफ्ट, पावर बैकअप, वाई-फाई और पार्किंग की सुविधा है?',
      a: 'Yes. The three-storey property is equipped with a passenger elevator, 24-hour generator power backup, complimentary high-speed Wi-Fi, complimentary gated forecourt parking at Auri More, same-day laundry service, and a 24-hour reception desk.',
      hindiA:
        'हाँ, तीन मंजिला होटल भवन में यात्री लिफ्ट, 24 घंटे जनरेटर पावर बैकअप, निःशुल्क वाई-फाई, गेटेड फोरकोर्ट पार्किंग, लॉन्ड्री सेवा और 24 घंटे रिसेप्शन सहायता उपलब्ध है।',
    },
  ],
  stayPurposes: [
    { id: 'Individual Stay', label: 'Individual Stay' },
    { id: 'Family Stay', label: 'Family Stay' },
    { id: 'Business / Corporate Stay', label: 'Business / Corporate Stay' },
    { id: 'Group Stay', label: 'Group Stay' },
    { id: 'Event Stay', label: 'Event Stay' },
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

export function buildWhatsAppClickToChatUrl(message: string): string {
  const cleanDigits = HOTEL_CONFIG.contact.whatsappNumberDigits.replace(/[^0-9]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
