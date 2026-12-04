/**
 * Central Accommodation Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 *
 * Editable room categories, room descriptions, room photographs, and room tariffs.
 */

import { FactVerificationStatus } from './source-registry';

export interface PublicAccommodationUnit {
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
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  amenities: string[];
  baseTariffInr: number | null;
  tariffNote: string;
  verificationStatus: FactVerificationStatus;
}

export const APPROVED_ACCOMMODATION_UNITS: PublicAccommodationUnit[] = [
  {
    id: 'ac-double-room',
    categoryTag: 'Guest Rooms',
    label: 'Furnished Air-Conditioned Double Room',
    hindiLabel: 'सुसज्जित वातानुकूलित डबल रूम (AC Double Room)',
    subtitle:
      'Primary AC Guest Room Across 3 Elevator-Equipped Floors (40 Rooms Total)',
    hindiSubtitle:
      'लिफ्ट युक्त 3 मंजिला भवन में सुसज्जित वातानुकूलित अतिथि कमरा (कुल 40 कमरे)',
    occupancy: '2 Adults (+1 Child / Extra Bedding on Request)',
    bedding: 'Upholstered Double Bed with Fresh Linens',
    climateControl: 'Split Air Conditioning with 24-Hour Generator Backup',
    verifiedFeatures:
      'Split AC · Attached Bathroom · Flat-Screen TV · Free Wi-Fi · Room Service · Elevator Access',
    description:
      'Well-appointed air-conditioned double room featuring an upholstered headboard, decorative wall panelling, warm ambient lighting, flat-screen television, work surface, seating chairs, and an attached private bathroom with hot/cold water. Ideal for solo travellers, couples, and highway transit guests at Auri More, NH-75.',
    hindiDescription:
      'स्प्लिट एसी, आरामदायक डबल बेड, फ्लैट-स्क्रीन टीवी, निःशुल्क वाई-फाई, अटैच्ड बाथरूम, रूम सर्विस और लिफ्ट सुविधा के साथ सुसज्जित कमरा।',
    image: '/assets/hotel/rooms/guest-room-main.jpg',
    imageAlt:
      'Furnished Air-Conditioned Double Room interior at Hotel Shri Ram International, Anpara',
    imageWidth: 960,
    imageHeight: 660,
    amenities: [
      'Split Air Conditioning',
      'Attached Private Bathroom (Hot & Cold Water)',
      'Flat-Screen Television',
      'Complimentary Wi-Fi Connectivity',
      'In-Room Dining (Room Service)',
      'Passenger Elevator Access',
      '24-Hour Generator Power Backup',
      'Daily Housekeeping & Laundry Service',
    ],
    baseTariffInr: null,
    tariffNote: 'Direct Reception Tariff · Best Rate on Enquiry',
    verificationStatus: 'VERIFIED_OWNER',
  },
  {
    id: 'corporate-executive-stay',
    categoryTag: 'Business & Corporate',
    label: 'Corporate & Power-Project Executive Stay',
    hindiLabel: 'कॉर्पोरेट एवं पावर-प्रोजेक्ट एग्जीक्यूटिव ठहराव',
    subtitle:
      'Tailored for Engineers & Officials Visiting Anpara, Renusagar & Bina Projects',
    hindiSubtitle:
      'अनपरा, रेणुसागर और बीना परियोजनाओं के इंजीनियरों व अधिकारियों के लिए विशेष व्यवस्था',
    occupancy: 'Single / Double Corporate Occupancy or Multi-Room Project Team',
    bedding: 'Air-Conditioned Double Room with Work Desk & Wi-Fi',
    climateControl: 'Split Air Conditioning with 24-Hour Generator Backup',
    verifiedFeatures:
      'GST Billing Support · Free Wi-Fi · Early Train Check-In Coordination · Laundry & Room Service',
    description:
      'Configured for engineers, auditors, consultants, and corporate teams visiting Anpara Thermal Power Station (~2.5 km), Renusagar Power Division (~4.5 km), and nearby NCL coal projects. Includes GST invoicing support, complimentary Wi-Fi, same-day laundry assistance, and flexible meal plans from our in-house restaurant.',
    hindiDescription:
      'अनपरा थर्मल पावर स्टेशन और रेणुसागर आने वाले इंजीनियरों व कॉर्पोरेट अधिकारियों के लिए जीएसटी बिलिंग, वाई-फाई, लॉन्ड्री और भोजन व्यवस्था के साथ उपयुक्त ठहराव।',
    image: '/assets/hotel/exterior/hotel-facade-banner.jpg',
    imageAlt:
      'Hotel Shri Ram International highway frontage at Auri More, NH-75, Anpara for corporate stays',
    imageWidth: 1440,
    imageHeight: 1388,
    amenities: [
      'Corporate & GST Invoice Support',
      'Complimentary High-Speed Wi-Fi',
      'Split Air Conditioning & 24-Hr Power Backup',
      'Same-Day Laundry & Pressing Service',
      'In-House Breakfast, Lunch & Dinner Options',
      'Free On-Site Forecourt Parking on NH-75',
      'Anpara Railway Station (~1.0 km) Transfer Guidance',
      '24-Hour Front Desk Check-In Support',
    ],
    baseTariffInr: null,
    tariffNote: 'Corporate & Extended-Stay Quotation via Reception',
    verificationStatus: 'VERIFIED_OWNER',
  },
  {
    id: 'family-group-room',
    categoryTag: 'Family & Group',
    label: 'Family & Travelling Group AC Room',
    hindiLabel: 'पारिवारिक एवं समूह यात्रा वातानुकूलित कमरा',
    subtitle:
      'Comfortable Family Stopover on NH-75 Near Bina Eco Park (~10–11 Mins)',
    hindiSubtitle:
      'एनएच-75 और बीना इको पार्क (~10–11 मिनट) के पास आरामदायक पारिवारिक ठहराव',
    occupancy: '2 Adults + Children (Adjacent Multi-Room Allocation Available)',
    bedding: 'Air-Conditioned Double Room with Extra Bedding Option',
    climateControl: 'Split Air Conditioning with 24-Hour Generator Backup',
    verifiedFeatures:
      'Passenger Elevator · Free On-Site Parking · Family Multicuisine Dining · 24-Hr Front Desk',
    description:
      'Welcoming accommodation for families and highway travellers along National Highway 75 at Auri More, adjacent to Anpara Police Station and just a 10–11 minute drive from Chandra Shekhar Azad Eco Park, Bina. Enjoy passenger elevator convenience, secure forecourt parking, and freshly prepared vegetarian and non-vegetarian family meals.',
    hindiDescription:
      'औड़ी मोड़ (एनएच-75) पर पुलिस स्टेशन के पास परिवारों के लिए सुरक्षित पार्किंग, लिफ्ट सुविधा और पारिवारिक रेस्तरां के साथ आरामदायक ठहराव।',
    image: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
    imageAlt:
      'Three-storey building elevation and gated entrance of Hotel Shri Ram International, Anpara',
    imageWidth: 768,
    imageHeight: 874,
    amenities: [
      'Adjacent / Same-Floor Room Allocation for Families',
      'Passenger Elevator Connecting All 3 Floors',
      'Complimentary On-Site Vehicle Parking',
      'In-House Family Restaurant & Platinum Cafe',
      'In-Room Dining Service',
      'Attached Bathroom with Hot & Cold Water',
      '24-Hour Front Desk & Security',
      '~10–11 Min Drive to Chandra Shekhar Azad Eco Park, Bina',
    ],
    baseTariffInr: null,
    tariffNote: 'Family & Multi-Room Tariff on Enquiry',
    verificationStatus: 'VERIFIED_OWNER',
  },
  {
    id: 'event-guest-room-block',
    categoryTag: 'Family & Group',
    label: 'Wedding & Event Guest Room Block',
    hindiLabel: 'विवाह एवं समारोह अतिथि रूम ब्लॉक (Multi-Room Block)',
    subtitle:
      'Coordinated Multi-Room Bookings Across Our 40 AC Rooms for Event Guests',
    hindiSubtitle:
      'विवाह, सगाई और बैंक्वेट समारोहों के मेहमानों के लिए 40 एसी कमरों में सामूहिक बुकिंग',
    occupancy: 'Custom Multi-Room Block (5 to 35+ Rooms Across 3 Floors)',
    bedding: 'Multiple Furnished Air-Conditioned Double Rooms',
    climateControl: 'Split Air Conditioning with 24-Hour Generator Backup',
    verifiedFeatures:
      '40 Total AC Rooms · Indoor Banquet Hall On-Site · Group Catering · Elevator & Parking',
    description:
      'Reserve a coordinated block of air-conditioned guest rooms for wedding barats, engagement ceremonies, family celebrations, or residential conferences hosted in our on-site indoor banquet hall. Keeps outstation relatives and event guests comfortably accommodated under one roof with dedicated catering and parking.',
    hindiDescription:
      'हमारे इनडोर बैंक्वेट हॉल में आयोजित विवाह, सगाई या सम्मेलनों में आने वाले मेहमानों के लिए एक ही छत के नीचे कई वातानुकूलित कमरों की सामूहिक बुकिंग।',
    image: '/assets/hotel/facilities/banquet-conference-hall.jpg',
    imageAlt:
      'Indoor Banquet and Conference Hall at Hotel Shri Ram International, Anpara for wedding and event room blocks',
    imageWidth: 1600,
    imageHeight: 960,
    amenities: [
      'Block Booking Across 40 Air-Conditioned Rooms',
      'Direct Access to Indoor Air-Conditioned Banquet Hall',
      'Custom Group Breakfast, Lunch & Dinner Packages',
      'Passenger Elevator for Senior Guests',
      '24-Hour Generator Power Backup',
      'On-Site Forecourt Parking at Auri More',
      'Dedicated Front-Desk Group Check-In Coordination',
      'Combined Room + Banquet Package Quotations',
    ],
    baseTariffInr: null,
    tariffNote: 'Custom Group & Event Block Quotation',
    verificationStatus: 'VERIFIED_OWNER',
  },
];
