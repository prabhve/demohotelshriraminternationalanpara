/**
 * Central Hotel Configuration for
 * Hotel Shri Ram International – Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Plus Code: 6Q59+33M).
 *
 * Wired directly to the Central Property Fact Registry (src/data/hotel/*).
 */

import {
  APPROVED_ACCOMMODATION_UNITS,
  APPROVED_ESTABLISHMENT_YEAR,
  APPROVED_TOTAL_FLOORS,
  APPROVED_TOTAL_ROOM_COUNT,
  CONTACT_FACTS,
  FACILITIES_CATALOG,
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
  imageWidth: number;
  imageHeight: number;
  inclusions: string[];
  baseTariffInr: number | null;
  tariffDisplay: string;
  verificationStatus: FactVerificationStatus;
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
  establishedYear: APPROVED_ESTABLISHMENT_YEAR,
  totalRooms: APPROVED_TOTAL_ROOM_COUNT,
  totalFloors: APPROVED_TOTAL_FLOORS,
  tagline: 'An Elegant Stay in the Heart of Anpara.',
  hindiTagline: 'अनपरा के केंद्र में एक आरामदायक और भरोसेमंद ठहराव',
  subTagline:
    'Situated on National Highway 75 adjacent to Anpara Police Station at Auri More (Plus Code: 6Q59+33M), our three-storey elevator-equipped hospitality property features 40 air-conditioned guest rooms, an in-house multicuisine restaurant, ground-floor Platinum Cafe, Hills Bar & Lounge, and an indoor banquet & conference hall.',
  hindiSubTagline:
    'राष्ट्रीय राजमार्ग-75 (औड़ी मोड़), अनपरा पुलिस स्टेशन के पास स्थित — 40 वातानुकूलित कमरे, इन-हाउस रेस्तरां, प्लैटिनम कैफे, हिल्स बार एवं लाउंज और इनडोर बैंक्वेट हॉल।',
  propertyFacts: {
    floors: `${APPROVED_TOTAL_FLOORS} Elevator-Equipped Floors`,
    totalRooms: `${APPROVED_TOTAL_ROOM_COUNT} Air-Conditioned Guest Rooms`,
    railwayDistance: '~1.0 km from Anpara Railway Station (3–5 Mins)',
    busStandDistance: '~2.0 km from Anpara Bus Stand',
    ecoParkDrive: '~10–11 min drive to Chandra Shekhar Azad Eco Park, Bina',
  },
  address: {
    street: HOTEL_IDENTITY_FACTS.streetAddress.value,
    locality: HOTEL_IDENTITY_FACTS.locality.value,
    district: HOTEL_IDENTITY_FACTS.district.value,
    state: HOTEL_IDENTITY_FACTS.state.value,
    postalCode: HOTEL_IDENTITY_FACTS.postalCode.value,
    plusCode: HOTEL_IDENTITY_FACTS.plusCode.value,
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
    note: '24-Hour Front Desk · Early check-in or late check-out on request subject to availability',
    hindiNote:
      '24 घंटे फ्रंट डेस्क · उपलब्धता के अनुसार जल्दी चेक-इन या देर से चेक-आउट की सुविधा',
  },
  heroSlides: [
    {
      id: 'hero-facade-banner',
      src: '/assets/hotel/exterior/hotel-facade-banner.jpg',
      alt: 'Hotel Shri Ram International main facade and Platinum Cafe entrance at Auri More, Near Police Station, NH-75, Anpara',
      captionTitle: 'Main Highway Facade & Platinum Cafe Canopy',
      captionLocation:
        'Auri More, Near Police Station, NH-75, Anpara (Plus Code: 6Q59+33M)',
      objectPosition: 'center center',
    },
    {
      id: 'hero-guest-room',
      src: '/assets/hotel/rooms/guest-room-main.jpg',
      alt: 'Furnished Air-Conditioned Double Room at Hotel Shri Ram International, Anpara',
      captionTitle: 'Furnished Air-Conditioned Double Room (40 AC Rooms)',
      captionLocation:
        'Split AC · Attached Bathroom · Flat-Screen TV · Free Wi-Fi · Elevator',
      objectPosition: 'center center',
    },
    {
      id: 'hero-banquet-hall',
      src: '/assets/hotel/facilities/banquet-conference-hall.jpg',
      alt: 'Indoor Air-Conditioned Banquet and Conference Hall at Hotel Shri Ram International, Anpara',
      captionTitle: 'Indoor Air-Conditioned Banquet & Conference Hall',
      captionLocation:
        'Weddings · Engagements · Birthdays · Corporate Seminars in Anpara',
      objectPosition: 'center center',
    },
    {
      id: 'hero-platinum-cafe',
      src: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
      alt: 'Ground-floor Platinum Cafe entrance canopy and in-house dining at Hotel Shri Ram International, Anpara',
      captionTitle: 'In-House Multicuisine Restaurant & Platinum Cafe',
      captionLocation:
        'North Indian, Tandoor & Chinese · Ground-Floor Cafe Frontage',
      objectPosition: 'center center',
    },
    {
      id: 'hero-hills-bar',
      src: '/assets/hotel/dining/hills-bar-lounge.jpg',
      alt: 'Hills Bar and indoor lounge counter inside Hotel Shri Ram International, Anpara',
      captionTitle: 'Hills Bar & Indoor Lounge Counter',
      captionLocation:
        'Climate-Controlled Indoor Lounge · Open 11:00 AM – 11:00 PM',
      objectPosition: 'center center',
    },
    {
      id: 'hero-building-elevation',
      src: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
      alt: 'Three-storey building elevation and forecourt entrance of Hotel Shri Ram International at Auri More, Anpara',
      captionTitle: 'Three-Storey Building Elevation & Forecourt Gate',
      captionLocation:
        'Established 2009 · Free On-Site Parking · 24-Hour Front Desk',
      objectPosition: 'center top',
    },
  ] as HeroSlideItem[],
  ratingsAndSources: {
    googleMaps: {
      platform: 'Google Maps & Google Hotels',
      rating: '~3.7 / 5 (859–862 Reviews)',
      note: 'Attributed public rating on Google Maps & Google Hotels for Auri More, Anpara',
      url: KNOWN_PROPERTY_SOURCES.googleMaps.url,
      googleHotelsUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    },
    justdial: {
      platform: 'Justdial Sonbhadra',
      rating: '3.7 / 5 (851 Ratings)',
      note: 'Attributed rating on Justdial Sonbhadra directory',
      url: KNOWN_PROPERTY_SOURCES.justdial.url,
      photosUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    },
    tripadvisor: {
      platform: 'Tripadvisor Anpara',
      rating: 'Listed Property (Anpara, Sonbhadra)',
      note: 'Hotel Shri Ram International — Anpara, Sonbhadra District',
      url: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    },
    bharatibiz: {
      platform: 'Bharatibiz Directory',
      rating: 'Business Directory Record',
      note: 'Regional directory listing (05446 274 049)',
      url: KNOWN_PROPERTY_SOURCES.bharatibiz.url,
    },
    restaurantGuru: {
      platform: 'Restaurant Guru',
      rating: 'Dining Directory Profile',
      note: 'Restaurant Guru listing for Anpara',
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
    hindiDescription: item.hindiDescription,
    verificationStatus: item.verificationStatus,
  })),
  verifiedFacilities: FACILITIES_CATALOG.map((facility) => ({
    id: facility.id,
    title: facility.title,
    hindiTitle: facility.hindiTitle,
    description: facility.description,
    hindiDescription: facility.hindiDescription,
    category: facility.category,
    categoryGroup: facility.categoryGroup,
    verificationStatus: facility.verificationStatus,
    statusLabel: facility.statusLabel,
    enquiryType: facility.enquiryType,
    enquiryCtaLabel: facility.enquiryCtaLabel,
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
    imageSrc: unit.image,
    imageAlt: unit.imageAlt,
    imageWidth: unit.imageWidth,
    imageHeight: unit.imageHeight,
    inclusions: unit.amenities,
    baseTariffInr: unit.baseTariffInr,
    tariffDisplay: unit.tariffNote,
    verificationStatus: unit.verificationStatus,
  })) as RoomPreferenceOption[],
  diningHighlights: [
    {
      title: 'In-House Multicuisine Restaurant & Room Service',
      hindiTitle: 'इन-हाउस मल्टीकुज़ीन रेस्तरां एवं रूम सर्विस',
      desc: 'Freshly prepared North Indian, Tandoor, and Chinese vegetarian and non-vegetarian dishes served in our dining hall or delivered to your guest room.',
      hindiDesc:
        'हमारे डाइनिंग हॉल में या सीधे आपके कमरे में परोसा जाने वाला ताज़ा उत्तर भारतीय, तंदूर और चाइनीज़ भोजन।',
      tag: 'Daily 07:30 AM – 10:30 PM',
    },
    {
      title: 'Platinum Cafe (Ground-Floor Entrance Canopy)',
      hindiTitle: 'प्लैटिनम कैफे (ग्राउंड-फ्लोर प्रवेश)',
      desc: 'Ground-floor cafe entrance at Auri More welcoming resident guests and highway travellers for masala tea, hot coffee, cold beverages, and snacks.',
      hindiDesc:
        'औड़ी मोड़ स्थित मुख्य प्रवेश द्वार पर चाय, कॉफी और हल्के जलपान के लिए प्लैटिनम कैफे।',
      tag: 'Ground-Floor Frontage',
    },
    {
      title: 'Hills Bar & Indoor Lounge',
      hindiTitle: 'हिल्स बार एवं इनडोर लाउंज',
      desc: 'Climate-controlled indoor bar and lounge setting paired with tandoori and Indo-Chinese starters.',
      hindiDesc:
        'शाम के विश्राम के लिए वातानुकूलित इनडोर हिल्स बार एवं लाउंज।',
      tag: 'Open 11:00 AM – 11:00 PM',
    },
  ],
  galleryPhotos: [
    {
      id: 'exterior-facade',
      title: 'Main Highway Facade & Platinum Cafe Canopy (Auri More, NH-75)',
      hindiTitle: 'मुख्य भवन एवं प्लैटिनम कैफे प्रवेश द्वार (औड़ी मोड़, एनएच-75)',
      subtitle:
        'Three-storey hotel facade, illuminated signage, and ground-floor Platinum Cafe canopy at Auri More, Near Police Station, Anpara.',
      hindiSubtitle:
        'औड़ी मोड़, अनपरा पुलिस स्टेशन के पास स्थित तीन मंजिला होटल भवन और प्लैटिनम कैफे।',
      src: '/assets/hotel/exterior/hotel-facade-banner.jpg',
      category: 'Exterior',
      width: 1440,
      height: 1388,
    },
    {
      id: 'guest-room-interior',
      title: 'Furnished Air-Conditioned Double Room',
      hindiTitle: 'सुसज्जित वातानुकूलित डबल रूम (AC Double Room)',
      subtitle:
        'Air-conditioned double room featuring upholstered headboard, decorative wall panelling, flat-screen TV, attached bathroom, and free Wi-Fi.',
      hindiSubtitle:
        'स्प्लिट एसी, अटैच्ड बाथरूम, टीवी और निःशुल्क वाई-फाई के साथ सुसज्जित डबल रूम।',
      src: '/assets/hotel/rooms/guest-room-main.jpg',
      category: 'Guest Rooms',
      width: 960,
      height: 660,
    },
    {
      id: 'banquet-hall-interior',
      title: 'Indoor Air-Conditioned Banquet & Conference Hall',
      hindiTitle: 'इनडोर वातानुकूलित बैंक्वेट एवं कॉन्फ्रेंस हॉल',
      subtitle:
        'Indoor event hall with raised stage, upholstered seating, and in-house catering for weddings, engagements, birthdays, and corporate seminars.',
      hindiSubtitle:
        'विवाह, सगाई, जन्मदिन और कॉर्पोरेट सेमिनार के लिए स्टेज युक्त इनडोर बैंक्वेट हॉल।',
      src: '/assets/hotel/facilities/banquet-conference-hall.jpg',
      category: 'Facilities',
      width: 1600,
      height: 960,
    },
    {
      id: 'restaurant-platinum-cafe',
      title: 'Platinum Cafe Entrance & In-House Multicuisine Dining',
      hindiTitle: 'प्लैटिनम कैफे प्रवेश एवं इन-हाउस रेस्तरां',
      subtitle:
        'Ground-floor Platinum Cafe archway and entrance leading to our in-house multicuisine restaurant and 24-hour reception desk.',
      hindiSubtitle:
        'इन-हाउस मल्टीकुज़ीन रेस्तरां और ग्राउंड-फ्लोर प्लैटिनम कैफे प्रवेश द्वार।',
      src: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
      category: 'Dining',
      width: 1439,
      height: 1012,
    },
    {
      id: 'hills-bar-interior',
      title: 'Hills Bar & Indoor Lounge Counter',
      hindiTitle: 'हिल्स बार एवं इनडोर लाउंज काउंटर',
      subtitle:
        'Illuminated indoor bar display counter and climate-controlled lounge seating inside Hotel Shri Ram International.',
      hindiSubtitle:
        'वातानुकूलित इनडोर हिल्स बार काउंटर और लाउंज सीटिंग।',
      src: '/assets/hotel/dining/hills-bar-lounge.jpg',
      category: 'Dining',
      width: 1440,
      height: 957,
    },
    {
      id: 'reception-forecourt-elevation',
      title: 'Three-Storey Building Elevation & Forecourt Gate',
      hindiTitle: 'तीन मंजिला भवन एवं मुख्य फोरकोर्ट गेट',
      subtitle:
        'Full three-storey exterior elevation, gated forecourt parking area, and ground-floor entrance at Auri More, NH-75.',
      hindiSubtitle:
        'औड़ी मोड़ (एनएच-75) पर तीन मंजिला भवन और निःशुल्क पार्किंग परिसर।',
      src: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
      category: 'Reception',
      width: 768,
      height: 874,
    },
    {
      id: 'exterior-highway-view',
      title: 'Auri More Highway Approach & Forecourt Parking',
      hindiTitle: 'औड़ी मोड़ राजमार्ग दृश्य एवं पार्किंग',
      subtitle:
        'Direct highway access off National Highway 75 adjacent to Anpara Police Station (Plus Code: 6Q59+33M).',
      hindiSubtitle:
        'अनपरा पुलिस स्टेशन के पास राष्ट्रीय राजमार्ग-75 पर सीधा प्रवेश।',
      src: '/assets/hotel/exterior/hotel-exterior-main.jpg',
      category: 'Exterior',
      width: 1200,
      height: 2000,
    },
  ] as GalleryPhotoItem[],
  verifiedFaqs: [
    {
      q: 'Where exactly is Hotel Shri Ram International located in Anpara?',
      hindiQ: 'अनपरा में होटल श्री राम इंटरनेशनल कहाँ स्थित है?',
      a: 'Hotel Shri Ram International is located at Auri More, Near Police Station, along National Highway 75 (NH-75) in Anpara, Sonbhadra District, Uttar Pradesh 231225 (Coordinates: 24.2076875, 82.7676875 · Google Plus Code: 6Q59+33M). It is ~1.0 km from Anpara Railway Station and ~10–11 minutes drive from Chandra Shekhar Azad Eco Park, Bina.',
      hindiA:
        'होटल श्री राम इंटरनेशनल औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, जिला सोनभद्र, उत्तर प्रदेश 231225 (प्लस कोड: 6Q59+33M) पर स्थित है।',
    },
    {
      q: 'What are the standard check-in and check-out timings?',
      hindiQ: 'चेक-इन और चेक-आउट का मानक समय क्या है?',
      a: 'Standard check-in time is 11:00 AM and standard check-out time is 11:30 AM. Our front desk operates 24 hours a day; early check-in for morning train arrivals at Anpara Railway Station can be coordinated with reception subject to availability.',
      hindiA:
        'मानक चेक-इन समय सुबह 11:00 बजे और चेक-आउट समय सुबह 11:30 बजे है। हमारा फ्रंट डेस्क 24 घंटे खुला रहता है।',
    },
    {
      q: 'How many guest rooms and floors does the hotel have?',
      hindiQ: 'होटल में कितने कमरे और कितनी मंजिलें हैं?',
      a: 'Established in 2009, Hotel Shri Ram International comprises 40 furnished air-conditioned guest rooms across 3 elevator-equipped floors, supported by 24-hour generator power backup, free Wi-Fi, room service, laundry service, and complimentary on-site parking.',
      hindiA:
        '2009 में स्थापित इस तीन मंजिला लिफ्ट युक्त होटल में कुल 40 वातानुकूलित (AC) अतिथि कमरे हैं।',
    },
    {
      q: 'What accommodation categories and stay configurations are available?',
      hindiQ: 'ठहरने के लिए कौन-कौन से रूम विकल्प उपलब्ध हैं?',
      a: 'Guests can book our Furnished Air-Conditioned Double Rooms for individual or couple stays, Corporate & Power-Project Executive Stays (with GST billing support for visitors to Anpara Thermal Power Station and Renusagar), Family & Travelling Group AC Rooms, or coordinated Wedding & Event Guest Room Blocks.',
      hindiA:
        'यहाँ व्यक्तिगत ठहराव, कॉर्पोरेट एवं पावर-प्रोजेक्ट ठहराव (जीएसटी बिलिंग सहित), पारिवारिक ठहराव और विवाह/समारोह समूह रूम ब्लॉक की सुविधा उपलब्ध है।',
    },
    {
      q: 'Does the hotel have an in-house restaurant, Platinum Cafe, and Hills Bar?',
      hindiQ: 'क्या होटल में रेस्तरां, प्लैटिनम कैफे और हिल्स बार उपलब्ध है?',
      a: 'Yes. We operate an in-house multicuisine restaurant serving North Indian, Tandoor, and Chinese vegetarian and non-vegetarian dishes (07:30 AM – 10:30 PM), the ground-floor Platinum Cafe canopy for tea, coffee, and snacks (08:00 AM – 10:00 PM), in-room dining service, and the indoor Hills Bar & Lounge (11:00 AM – 11:00 PM).',
      hindiA:
        'हाँ, होटल में इन-हाउस मल्टीकुज़ीन रेस्तरां, ग्राउंड-फ्लोर प्लैटिनम कैफे, रूम सर्विस और इनडोर हिल्स बार एवं लाउंज उपलब्ध है।',
    },
    {
      q: 'Can we book the indoor banquet hall for weddings, birthdays, or corporate seminars?',
      hindiQ: 'क्या विवाह, जन्मदिन या सेमिनार के लिए बैंक्वेट हॉल बुक किया जा सकता है?',
      a: 'Yes. Our indoor air-conditioned Banquet & Conference Hall features a raised ceremonial/presentation stage, flexible seating layouts (Theatre, Cluster Banquet, Reception Stage, or Boardroom), 24-hour power backup, in-house buffet catering, and multi-room accommodation blocks across our 40 AC rooms.',
      hindiA:
        'हाँ, विवाह, सगाई, जन्मदिन और कॉर्पोरेट बैठकों के लिए स्टेज और इन-हाउस कैटरिंग युक्त वातानुकूलित इनडोर बैंक्वेट हॉल उपलब्ध है।',
    },
    {
      q: 'How do I check current room tariffs or confirm a booking on WhatsApp?',
      hindiQ: 'वर्तमान किराया जानने या व्हाट्सएप पर बुकिंग करने की प्रक्रिया क्या है?',
      a: 'You can submit the enquiry form on this website to generate an enquiry reference and open a pre-filled WhatsApp message to reception (+91 95986 14567), or call our 24-hour front desk directly at +91 95986 14567 / 05446 274049.',
      hindiA:
        'आप वेबसाइट पर फॉर्म भरकर या सीधे +91 95986 14567 पर व्हाट्सएप/कॉल अथवा लैंडलाइन 05446 274049 पर संपर्क कर सकते हैं।',
    },
    {
      q: 'Is this property affiliated with similarly named hotels in Varanasi, Coimbatore, or Lucknow?',
      hindiQ: 'क्या यह होटल वाराणसी, कोयंबटूर या लखनऊ के समान नाम वाले होटलों से जुड़ा है?',
      a: 'No. Hotel Shri Ram International (also indexed as Hotel Sriram International) is an independent property located exclusively at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra District, Uttar Pradesh 231225.',
      hindiA:
        'नहीं, यह औड़ी मोड़, अनपरा, जिला सोनभद्र (पिन 231225) में स्थित एक स्वतंत्र होटल है।',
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
  const lines: string[] = [
    'Hello Hotel Shri Ram International Team (Auri More, Anpara),',
    '',
    'I would like to enquire about room availability and current tariff.',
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
    `Rooms: ${values.rooms}`,
    `Room Type: ${values.roomPreference}`,
    `Stay Purpose: ${values.stayPurpose}`
  );

  if (values.specialRequests.trim()) {
    lines.push('', 'Special Requests:', values.specialRequests.trim());
  }

  lines.push(
    '',
    'Please share availability and applicable tariff details.',
    'Thank you.'
  );

  return lines.join('\n');
}

export function buildWhatsAppClickToChatUrl(message: string): string {
  const cleanDigits = HOTEL_CONFIG.contact.whatsappNumberDigits.replace(/[^0-9]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
