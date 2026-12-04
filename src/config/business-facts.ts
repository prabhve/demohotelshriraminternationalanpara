/**
 * Single Source of Truth & Approved Business Fact Registry Bridge
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Bridges all consumers of BUSINESS_FACTS_REGISTRY to the approved Central Property Fact Registry in src/data/hotel/*.
 */

import {
  APPROVED_TOTAL_FLOORS,
  APPROVED_TOTAL_ROOM_COUNT,
  HOTEL_HISTORY_FACTS,
  HOTEL_IDENTITY_FACTS,
  POLICY_FACTS,
  ROOM_INVENTORY_FACTS,
} from '../data/hotel';

export type VerificationStatus = 'VERIFIED' | 'DIRECT_ENQUIRY_QUOTE';

export interface VerifiedBusinessFact<T = string> {
  key: string;
  label: string;
  value: T;
  status: VerificationStatus;
  sourceNote: string;
}

export const BUSINESS_ENTITY_DISAMBIGUATION = {
  canonicalName: HOTEL_IDENTITY_FACTS.canonicalName.value,
  alternateDirectoryName: HOTEL_IDENTITY_FACTS.alternateDirectoryName.value,
  hindiName: HOTEL_IDENTITY_FACTS.hindiName.value,
  disambiguationStatement:
    'Hotel Shri Ram International is located at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra district, Uttar Pradesh 231225, India (Coordinates: 24.2076875, 82.7676875 · Plus Code: 6Q59+33M). Established in 2009, it is an independent three-storey, 40-room hospitality property in Anpara and is not affiliated with similarly named hotels in Varanasi, Coimbatore, Lucknow, or other cities.',
  hindiDisambiguationStatement:
    'होटल श्री राम इंटरनेशनल औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, जिला सोनभद्र, उत्तर प्रदेश 231225 (प्लस कोड: 6Q59+33M) में स्थित 40 कमरों वाला तीन मंजिला स्वतंत्र होटल है। यह वाराणसी, कोयंबटूर या लखनऊ के समान नाम वाले होटलों से पूर्णतः अलग है।',
} as const;

export const BUSINESS_FACTS_REGISTRY: Record<string, VerifiedBusinessFact> = {
  officialName: {
    key: 'officialName',
    label: 'Official Hotel Name',
    value: HOTEL_IDENTITY_FACTS.canonicalName.value,
    status: 'VERIFIED',
    sourceNote: HOTEL_IDENTITY_FACTS.canonicalName.ownerRequirementNote,
  },
  streetAddress: {
    key: 'streetAddress',
    label: 'Street Address & Landmark',
    value: HOTEL_IDENTITY_FACTS.streetAddress.value,
    status: 'VERIFIED',
    sourceNote: HOTEL_IDENTITY_FACTS.streetAddress.ownerRequirementNote,
  },
  localityAndPin: {
    key: 'localityAndPin',
    label: 'Locality, District, State & PIN Code',
    value: 'Anpara, Sonbhadra, Uttar Pradesh 231225, India',
    status: 'VERIFIED',
    sourceNote: 'Confirmed via India Post PIN 231225, Google Maps, and Tripadvisor.',
  },
  coordinates: {
    key: 'coordinates',
    label: 'Geographic Coordinates & Plus Code',
    value: '24.2076875, 82.7676875 (Plus Code: 6Q59+33M)',
    status: 'VERIFIED',
    sourceNote: 'Confirmed via Google Maps place coordinates and Plus Code 6Q59+33M.',
  },
  buildingElevation: {
    key: 'buildingElevation',
    label: 'Building Structure',
    value: `${APPROVED_TOTAL_FLOORS}-Storey Hospitality Building with Elevator & Power Backup at Auri More, NH-75`,
    status: 'VERIFIED',
    sourceNote:
      'Confirmed three-storey building with passenger elevator, gated forecourt, and Platinum Cafe ground-floor canopy.',
  },
  verifiedRoomCategory: {
    key: 'verifiedRoomCategory',
    label: 'Approved Room Categories',
    value:
      'Furnished Air-Conditioned Double Room · Corporate & Power-Project Executive Stay · Family & Event Group Multi-Room Stay',
    status: 'VERIFIED',
    sourceNote:
      'Approved room configurations across 40 air-conditioned guest rooms.',
  },
  propertyRoomCount: {
    key: 'propertyRoomCount',
    label: 'Total Room Inventory',
    value: `${APPROVED_TOTAL_ROOM_COUNT} Furnished Air-Conditioned Guest Rooms across ${APPROVED_TOTAL_FLOORS} Floors`,
    status: 'VERIFIED',
    sourceNote: ROOM_INVENTORY_FACTS.confirmedTotalRoomCount.ownerRequirementNote,
  },
  establishmentYear: {
    key: 'establishmentYear',
    label: 'Establishment Year',
    value: `Established in ${HOTEL_HISTORY_FACTS.directoryReportedEstablishmentYear.value}`,
    status: 'VERIFIED',
    sourceNote:
      HOTEL_HISTORY_FACTS.directoryReportedEstablishmentYear.ownerRequirementNote,
  },
  checkInCheckOut: {
    key: 'checkInCheckOut',
    label: 'Standard Check-In & Check-Out Schedule',
    value: `Check-In: ${POLICY_FACTS.checkInTime.value} · Check-Out: ${POLICY_FACTS.checkOutTime.value} (24-Hour Front Desk)`,
    status: 'VERIFIED',
    sourceNote:
      'Approved hotel reception schedule with 24-hour front desk support.',
  },
  onSiteVenues: {
    key: 'onSiteVenues',
    label: 'On-Site Dining, Cafe, Lounge & Banquet Venues',
    value:
      'Ground-Floor Platinum Cafe, In-House Multicuisine Restaurant, Hills Bar & Lounge, and Indoor Banquet & Conference Hall',
    status: 'VERIFIED',
    sourceNote:
      'Approved on-site hospitality, dining, refreshment, and event venues at Auri More, Anpara.',
  },
  primaryMobileAndWhatsApp: {
    key: 'primaryMobileAndWhatsApp',
    label: 'Primary Reception Mobile & WhatsApp Number',
    value: '+91 95986 14567',
    status: 'VERIFIED',
    sourceNote:
      'Official primary reception mobile and WhatsApp reservation desk number.',
  },
  landlineTelephone: {
    key: 'landlineTelephone',
    label: 'Reception Landline Number',
    value: '05446 274049',
    status: 'VERIFIED',
    sourceNote: 'Official reception landline telephone number (STD code 05446).',
  },
  contactEmail: {
    key: 'contactEmail',
    label: 'Reception Email Address',
    value: 'hotelsriraminternational2009@gmail.com',
    status: 'VERIFIED',
    sourceNote: 'Official reception correspondence and booking enquiry inbox.',
  },
  nightlyRoomTariffs: {
    key: 'nightlyRoomTariffs',
    label: 'Room Tariffs & Corporate Rates',
    value: 'Direct front-desk tariff quotation shared immediately via WhatsApp or telephone (configurable centrally in src/data/hotel/accommodation.ts)',
    status: 'DIRECT_ENQUIRY_QUOTE',
    sourceNote:
      'Centralized tariff architecture supports either direct reception quotes or fixed INR rate cards.',
  },
  banquetCapacityAndPackages: {
    key: 'banquetCapacityAndPackages',
    label: 'Banquet Hall & Event Packages',
    value: 'Tailored wedding, corporate conference, and family celebration packages (configurable centrally in src/data/hotel/banquet.ts)',
    status: 'DIRECT_ENQUIRY_QUOTE',
    sourceNote:
      'Custom event quotations based on guest count, seating layout, and menu selection.',
  },
};
