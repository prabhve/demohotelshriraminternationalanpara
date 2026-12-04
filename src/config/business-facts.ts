/**
 * Single Source of Truth & Three-Tier Fact Verification Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Status Definitions:
 * - VERIFIED: Confirmed via authoritative public mapping, property signage photography, or official directory convergence.
 * - PENDING_OWNER_CONFIRMATION: Research lead from public directories requiring explicit sign-off from hotel management before production communication/billing reliance.
 * - UNAVAILABLE: Not publicly disclosed; must never be fabricated or estimated on the website.
 */

export type VerificationStatus =
  | 'VERIFIED'
  | 'PENDING_OWNER_CONFIRMATION'
  | 'UNAVAILABLE';

export interface VerifiedBusinessFact<T = string> {
  key: string;
  label: string;
  value: T;
  status: VerificationStatus;
  sourceNote: string;
  ownerActionRequired?: string;
}

export const BUSINESS_ENTITY_DISAMBIGUATION = {
  canonicalName: 'Hotel Shri Ram International',
  alternateDirectoryName: 'Hotel Sriram International',
  hindiName: 'होटल श्री राम इंटरनेशनल',
  disambiguationStatement:
    'Hotel Shri Ram International is located at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra district, Uttar Pradesh 231225, India. It is an independent hospitality property in Anpara and is not affiliated with similarly named hotels in Varanasi or other cities.',
  hindiDisambiguationStatement:
    'होटल श्री राम इंटरनेशनल औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, जिला सोनभद्र, उत्तर प्रदेश 231225 में स्थित है। यह वाराणसी या अन्य शहरों के समान नाम वाले होटलों से पूर्णतः स्वतंत्र है।',
} as const;

export const BUSINESS_FACTS_REGISTRY: Record<string, VerifiedBusinessFact> = {
  officialName: {
    key: 'officialName',
    label: 'Official Hotel Name',
    value: 'Hotel Shri Ram International',
    status: 'VERIFIED',
    sourceNote:
      'Confirmed via building roof fascia signage photography, Google Maps listing, and Tripadvisor Anpara listing.',
  },
  streetAddress: {
    key: 'streetAddress',
    label: 'Street Address & Landmark',
    value: 'Auri More, Near Police Station, NH-75',
    status: 'VERIFIED',
    sourceNote:
      'Confirmed via Google Maps place marker and Justdial Anpara directory listing.',
  },
  localityAndPin: {
    key: 'localityAndPin',
    label: 'Locality, District, State & PIN Code',
    value: 'Anpara, Sonbhadra, Uttar Pradesh 231225, India',
    status: 'VERIFIED',
    sourceNote: 'Confirmed via India Post PIN 231225 and Google Maps.',
  },
  coordinates: {
    key: 'coordinates',
    label: 'Geographic Coordinates',
    value: '24.2076875, 82.7676875 (Plus Code: 6Q59+J83)',
    status: 'VERIFIED',
    sourceNote: 'Confirmed via Google Maps place coordinates.',
  },
  buildingElevation: {
    key: 'buildingElevation',
    label: 'Building Structure',
    value: '3-Storey Hospitality Building at Auri More, NH-75',
    status: 'VERIFIED',
    sourceNote:
      'Confirmed via exterior architectural photography showing 3 floors, gated forecourt, and Platinum Cafe ground-floor canopy.',
  },
  verifiedRoomCategory: {
    key: 'verifiedRoomCategory',
    label: 'Verified Guest Room Category',
    value: 'Furnished Air-Conditioned Double Room',
    status: 'VERIFIED',
    sourceNote:
      'Confirmed via authentic interior room photograph (/assets/hotel/rooms/guest-room-main.jpg) showing double bed, television, bedside telephone, and wooden windows.',
    ownerActionRequired:
      'Confirm if additional distinct room categories (e.g. Twin, Deluxe, Suite) exist and provide authentic interior photographs.',
  },
  propertyRoomCount: {
    key: 'propertyRoomCount',
    label: 'Directory-Listed Room Inventory & Amenities',
    value: '40 Furnished Air-Conditioned Guest Rooms Across 3 Floors',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Reported across regional travel directory listings; exact current active room count, occupancy limits, and in-room amenity list require management sign-off.',
    ownerActionRequired:
      'Confirm exact operational guest room count and maximum adult/child occupancy per room.',
  },
  checkInCheckOut: {
    key: 'checkInCheckOut',
    label: 'Directory-Listed Check-In & Check-Out Schedule',
    value: 'Check-In: 11:00 AM · Check-Out: 11:30 AM',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Reported in regional travel directory specifications; confirm current front-desk check-in/out policy.',
    ownerActionRequired:
      'Confirm official standard check-in and check-out hours and early train arrival policy.',
  },
  onSiteVenues: {
    key: 'onSiteVenues',
    label: 'On-Site Dining, Cafe, Lounge & Banquet Venues',
    value:
      'Ground-Floor Platinum Cafe Canopy, In-House Multicuisine Restaurant, Hills Bar & Lounge, and Indoor Banquet Hall',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Confirmed visually via property entrance signage photography (Platinum Cafe) and interior venue photography (Hills Bar & Banquet Hall); current operating hours, Platinum Cafe tenancy vs. hotel management, and banquet seating capacity require owner confirmation.',
    ownerActionRequired:
      'Confirm whether Platinum Cafe is hotel-operated or an independent tenant, confirm Hills Bar & Lounge operating hours, and confirm banquet hall guest capacity.',
  },
  primaryMobileAndWhatsApp: {
    key: 'primaryMobileAndWhatsApp',
    label: 'Primary Reception Mobile & WhatsApp Number',
    value: '+91 95986 14567',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Listed on public Anpara hospitality directories; active research lead requiring final owner confirmation before production deployment.',
    ownerActionRequired:
      'Confirm that +91 95986 14567 is actively monitored by reception on WhatsApp.',
  },
  landlineTelephone: {
    key: 'landlineTelephone',
    label: 'Reception Landline Number',
    value: '05446 274049',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Listed on regional STD 05446 directory records; requires owner confirmation.',
    ownerActionRequired:
      'Confirm whether landline 05446 274049 is active at the reception desk.',
  },
  contactEmail: {
    key: 'contactEmail',
    label: 'Public Directory Email Lead',
    value: 'hotelsriraminternational2009@gmail.com',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Public directory contact email lead; must be confirmed by management before relying on it for automated HOTEL_BOOKING_NOTIFICATION_EMAIL alerts.',
    ownerActionRequired:
      'Confirm monitored reception inbox for HOTEL_BOOKING_NOTIFICATION_EMAIL.',
  },
  customDomainCandidate: {
    key: 'customDomainCandidate',
    label: 'Custom Domain Candidate',
    value: 'hotelshriraminternational.com',
    status: 'PENDING_OWNER_CONFIRMATION',
    sourceNote:
      'Potential custom domain candidate; current active deployment uses NEXT_PUBLIC_SITE_URL (defaulting to demohotelshriraminternationalanpara.vercel.app until owner connects custom domain).',
    ownerActionRequired:
      'Confirm official domain name and configure SPF/DKIM records for automated email sending.',
  },
  nightlyRoomTariffs: {
    key: 'nightlyRoomTariffs',
    label: 'Published Nightly Room Rates / Tariff Card',
    value: 'Shared directly by reception upon WhatsApp or telephone enquiry',
    status: 'UNAVAILABLE',
    sourceNote:
      'Seasonal and corporate tariffs are not publicly fixed; never publish fabricated room prices.',
  },
  diningMenuAndHours: {
    key: 'diningMenuAndHours',
    label: 'Official Dining Menu, Food Prices & Operating Hours',
    value: 'Confirmed directly with reception / dining desk upon enquiry',
    status: 'UNAVAILABLE',
    sourceNote:
      'No verified menu tariff card or fixed kitchen hours are publicly published; never invent food prices or menu items.',
  },
  banquetCapacityAndPackages: {
    key: 'banquetCapacityAndPackages',
    label: 'Banquet Hall Maximum Capacity & Event Package Rates',
    value: 'Custom quotation provided by reception based on event layout',
    status: 'UNAVAILABLE',
    sourceNote:
      'No verified guest capacity count or banquet package rates are publicly on file.',
  },
  starClassification: {
    key: 'starClassification',
    label: 'Official Ministry of Tourism Star Classification',
    value: 'Not claimed',
    status: 'UNAVAILABLE',
    sourceNote:
      'No official star classification certificate is on file; never claim 3-star, 4-star, or 5-star status.',
  },
  cancellationAndPaymentPolicy: {
    key: 'cancellationAndPaymentPolicy',
    label: 'Formal Cancellation & Online Prepayment Terms',
    value: 'Confirmed directly with reception during reservation enquiry',
    status: 'UNAVAILABLE',
    sourceNote:
      'No online payment gateway is used; reservation terms are confirmed directly by hotel management.',
  },
};
