/**
 * Categorized Facilities & Services Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * FUTURE EDITABILITY:
 * Add, edit, or reorder property amenities in `FACILITIES_CATALOG` below.
 * All homepage and subpage facility grids and Schema.org `amenityFeature` arrays read directly from this list.
 */

import {
  FactVerificationStatus,
  KNOWN_PROPERTY_SOURCES,
  RESEARCH_DATE,
} from './source-registry';
import { EnquiryCategory } from '../../config/enquiry-config';

export type FacilityCategoryGroup =
  | 'ACCOMMODATION'
  | 'GUEST CONVENIENCE'
  | 'DINING'
  | 'EVENTS'
  | 'BUSINESS';

export interface CatalogFacilityItem {
  id: string;
  title: string;
  hindiTitle: string;
  categoryGroup: FacilityCategoryGroup;
  category: string;
  verificationStatus: FactVerificationStatus;
  statusBadgeLabel: string;
  description: string;
  hindiDescription: string;
  source: string;
  sourceUrl: string | null;
  photoSrc?: string;
  enquiryType: EnquiryCategory;
  enquiryActionLabel: string;
  ownerConfirmationNote: string;
  lastResearchedDate: string;
}

export const FACILITIES_CATALOG: CatalogFacilityItem[] = [
  {
    id: 'ac-rooms',
    title: '40 Air-Conditioned Guest Rooms (3 Floors)',
    hindiTitle: '40 वातानुकूलित अतिथि कमरे (3 मंजिल)',
    categoryGroup: 'ACCOMMODATION',
    category: 'Accommodation',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified Property Facility',
    description:
      '40 well-appointed air-conditioned guest rooms across three floors equipped with double beds, television, bedside intercom, wardrobe storage, and attached bathrooms with hot and cold water.',
    hindiDescription:
      'डबल बेड, टेलीविज़न, इंटरकॉम और अटैच्ड बाथरूम (गर्म व ठंडा पानी) से सुसज्जित 40 वातानुकूलित अतिथि कमरे।',
    source: 'Approved Hotel Management Configuration & Room Photography',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    photoSrc: '/assets/hotel/rooms/guest-room-main.jpg',
    enquiryType: 'ROOM_BOOKING',
    enquiryActionLabel: 'Enquire About Rooms',
    ownerConfirmationNote: 'Verified 40 air-conditioned rooms across 3 floors.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'room-service',
    title: 'In-Room Dining & Room Service',
    hindiTitle: 'रूम सर्विस एवं इन-रूम डाइनिंग',
    categoryGroup: 'ACCOMMODATION',
    category: 'Accommodation',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified Guest Service',
    description:
      'Prompt in-room dining service delivering freshly prepared breakfast, North Indian & Chinese meals, snacks, and beverages directly to resident guest rooms via bedside intercom.',
    hindiDescription:
      'ठहरे हुए मेहमानों के लिए बेडसाइड इंटरकॉम के माध्यम से कमरे में ही ताज़ा नाश्ता, भोजन और पेय पदार्थों की सुविधा।',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    enquiryType: 'ROOM_BOOKING',
    enquiryActionLabel: 'Book Your Stay',
    ownerConfirmationNote: 'Available daily from 07:30 AM to 10:30 PM.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'elevator-backup',
    title: 'Passenger Elevator & 24-Hour Power Backup',
    hindiTitle: 'यात्री लिफ्ट एवं 24 घंटे पावर बैकअप',
    categoryGroup: 'GUEST CONVENIENCE',
    category: 'Guest Convenience',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified Building Infrastructure',
    description:
      'Passenger elevator connecting all three floors for effortless luggage and senior guest mobility, supported by 24-hour generator power backup for uninterrupted comfort.',
    hindiDescription:
      'तीनों मंजिलों को जोड़ने वाली यात्री लिफ्ट और निर्बाध बिजली आपूर्ति के लिए 24 घंटे जनरेटर पावर बैकअप।',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    photoSrc: '/assets/hotel/exterior/hotel-exterior-main.jpg',
    enquiryType: 'ROOM_BOOKING',
    enquiryActionLabel: 'Enquire with Reception',
    ownerConfirmationNote: 'Verified elevator and DG backup support.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'front-desk',
    title: '24-Hour Front Desk & Guest Reception',
    hindiTitle: '24 घंटे फ्रंट डेस्क एवं अतिथि रिसेप्शन',
    categoryGroup: 'GUEST CONVENIENCE',
    category: 'Guest Convenience',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Open 24 Hours · 7 Days',
    description:
      'Round-the-clock reception desk at Auri More, Anpara assisting with check-in (11:00 AM), check-out (11:30 AM), luggage assistance, corporate billing, and local travel guidance.',
    hindiDescription:
      'औड़ी मोड़, अनपरा में चेक-इन (11:00 AM), चेक-आउट (11:30 AM) और अतिथि सहायता के लिए 24 घंटे खुला रिसेप्शन डेस्क।',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    photoSrc: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
    enquiryType: 'GENERAL_CONTACT',
    enquiryActionLabel: 'Contact Reception',
    ownerConfirmationNote: '24/7 front desk service.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'parking',
    title: 'Complimentary On-Site Forecourt Parking',
    hindiTitle: 'परिसर में निःशुल्क वाहन पार्किंग',
    categoryGroup: 'GUEST CONVENIENCE',
    category: 'Guest Convenience',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Complimentary Gated Forecourt',
    description:
      'Complimentary on-site vehicle parking within our gated forecourt driveway directly off National Highway 75 at Auri More, Anpara.',
    hindiDescription:
      'एनएच-75 पर औड़ी मोड़ स्थित होटल के मुख्य गेटेड फोरकोर्ट परिसर में मेहमानों के वाहनों के लिए निःशुल्क पार्किंग।',
    source: 'Approved Hotel Management Configuration & Exterior Photography',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    photoSrc: '/assets/hotel/exterior/hotel-exterior-main.jpg',
    enquiryType: 'GENERAL_CONTACT',
    enquiryActionLabel: 'Get Directions & Parking Info',
    ownerConfirmationNote: 'Verified gated forecourt parking on NH-75.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'wifi',
    title: 'Complimentary High-Speed Wi-Fi',
    hindiTitle: 'निःशुल्क हाई-स्पीड वाई-फाई इंटरनेट',
    categoryGroup: 'BUSINESS',
    category: 'Business & Connectivity',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Complimentary for Guests',
    description:
      'Complimentary Wi-Fi internet connectivity across guest rooms and public areas so corporate travellers and families stay connected throughout their visit.',
    hindiDescription:
      'व्यावसायिक यात्रियों और परिवारों के लिए अतिथि कमरों और परिसर में निःशुल्क वाई-फाई इंटरनेट सुविधा।',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    enquiryType: 'CORPORATE_STAY',
    enquiryActionLabel: 'Enquire for Corporate Stay',
    ownerConfirmationNote: 'Complimentary Wi-Fi for resident guests.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'laundry',
    title: 'Full-Service Laundry & Station Cab Assistance',
    hindiTitle: 'लॉन्ड्री सेवा एवं रेलवे स्टेशन कैब सहायता',
    categoryGroup: 'GUEST CONVENIENCE',
    category: 'Guest Convenience',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified Guest Service',
    description:
      'Same-day laundry and pressing service for extended corporate stays, plus local taxi and pickup/drop coordination for Anpara Railway Station (~1.0 km).',
    hindiDescription:
      'लंबे ठहराव के लिए लॉन्ड्री व आयरनिंग सेवा और अनपरा रेलवे स्टेशन (~1.0 किमी) के लिए स्थानीय कैब समन्वय।',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    enquiryType: 'GENERAL_CONTACT',
    enquiryActionLabel: 'Request Transit / Laundry Help',
    ownerConfirmationNote: 'Verified laundry and local cab desk coordination.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'dining',
    title: 'Multicuisine Restaurant & Platinum Cafe',
    hindiTitle: 'मल्टीकुज़ीन रेस्तरां एवं प्लैटिनम कैफे',
    categoryGroup: 'DINING',
    category: 'Dining',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified On-Site Venue',
    description:
      'Ground-floor Platinum Cafe frontage and in-house multicuisine restaurant serving freshly prepared North Indian, Tandoor, and Chinese vegetarian & non-vegetarian dishes, morning breakfast, and group meals.',
    hindiDescription:
      'ग्राउंड-फ्लोर प्लैटिनम कैफे और इन-हाउस मल्टीकुज़ीन रेस्तरां जहाँ उत्तर भारतीय, तंदूर और चाइनीज़ शाकाहारी व मांसाहारी भोजन उपलब्ध है।',
    source: 'Approved Hotel Management Configuration & Entrance Photography',
    sourceUrl: KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    photoSrc: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
    enquiryType: 'DINING_ENQUIRY',
    enquiryActionLabel: 'Reserve Dining / Group Meal',
    ownerConfirmationNote: 'Verified on-site restaurant and Platinum Cafe.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'bar-lounge',
    title: 'Hills Bar & Indoor Lounge',
    hindiTitle: 'हिल्स बार एवं इनडोर लाउंज (Hills Bar & Lounge)',
    categoryGroup: 'DINING',
    category: 'Lounge',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified On-Site Venue',
    description:
      'Dedicated indoor Hills Bar & Lounge counter offering a comfortable evening setting with beverages, refreshments, and starter pairings from our kitchen.',
    hindiDescription:
      'शाम के विश्राम और जलपान के लिए परिसर के भीतर स्थित हिल्स बार एवं इनडोर लाउंज।',
    source: 'Approved Hotel Management Configuration & Interior Photograph',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    photoSrc: '/assets/hotel/dining/hills-bar-lounge.jpg',
    enquiryType: 'DINING_ENQUIRY',
    enquiryActionLabel: 'Enquire About Lounge',
    ownerConfirmationNote: 'Verified indoor Hills Bar & Lounge.',
    lastResearchedDate: RESEARCH_DATE,
  },
  {
    id: 'banquet',
    title: 'Indoor Air-Conditioned Banquet & Conference Hall',
    hindiTitle: 'इनडोर वातानुकूलित बैंक्वेट एवं कॉन्फ्रेंस हॉल',
    categoryGroup: 'EVENTS',
    category: 'Events & Business',
    verificationStatus: 'VERIFIED_OWNER',
    statusBadgeLabel: 'Verified Event Venue',
    description:
      'Spacious indoor air-conditioned banquet and conference hall with a raised stage platform, recessed ceiling lighting, flexible seating layouts, and full in-house event catering for weddings, parties, and corporate meetings.',
    hindiDescription:
      'विवाह, सगाई, जन्मदिन और कॉर्पोरेट बैठकों के लिए स्टेज, लाइटिंग और कैटरिंग सुविधा से युक्त इनडोर वातानुकूलित बैंक्वेट हॉल।',
    source: 'Approved Hotel Management Configuration & Hall Photograph',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    photoSrc: '/assets/hotel/facilities/banquet-conference-hall.jpg',
    enquiryType: 'BANQUET_EVENT',
    enquiryActionLabel: 'Request Event Quotation',
    ownerConfirmationNote: 'Verified indoor banquet and conference hall.',
    lastResearchedDate: RESEARCH_DATE,
  },
];

export const EXCLUDED_UNVERIFIED_FACILITIES = [
  'Swimming Pool',
  'Hot Tub / Jacuzzi',
  'Fitness Center / Gym',
  'Spa & Wellness Center',
] as const;
