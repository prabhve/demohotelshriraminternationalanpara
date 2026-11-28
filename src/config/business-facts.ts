/**
 * Single Source of Truth & Three-Tier Fact Verification Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Status Definitions:
 * - VERIFIED: Confirmed via authoritative public mapping, property signage photography, or official directory convergence.
 * - PENDING: Research lead from public directories requiring explicit sign-off from hotel management before legal/billing reliance.
 * - UNAVAILABLE: Not publicly disclosed; must never be fabricated or estimated on the website.
 */

export type VerificationStatus = 'VERIFIED' | 'PENDING' | 'UNAVAILABLE';

export interface VerifiedBusinessFact<T = string> {
  key: string;
  label: string;
  value: T;
  status: VerificationStatus;
  sourceNote: string;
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
  propertyScale: {
    key: 'propertyScale',
    label: 'Building Scale & Room Inventory',
    value: '40 Furnished Air-Conditioned Guest Rooms Across 3 Floors',
    status: 'VERIFIED',
    sourceNote:
      'Confirmed via regional hospitality listings and exterior 3-storey architectural photography.',
  },
  checkInCheckOut: {
    key: 'checkInCheckOut',
    label: 'Standard Check-In & Check-Out Timings',
    value: 'Check-In: 11:00 AM · Check-Out: 11:30 AM',
    status: 'VERIFIED',
    sourceNote: 'Confirmed via regional travel directory specifications.',
  },
  onSiteVenues: {
    key: 'onSiteVenues',
    label: 'On-Site Dining & Function Venues',
    value:
      'Ground-Floor Platinum Cafe Canopy, In-House Multicuisine Restaurant (North Indian & Chinese), Hills Bar & Lounge, and Indoor Banquet Hall',
    status: 'VERIFIED',
    sourceNote:
      'Confirmed via property entrance signage photography (Platinum Cafe) and interior venue photography (Hills Bar & Banquet Hall).',
  },
  primaryMobileAndWhatsApp: {
    key: 'primaryMobileAndWhatsApp',
    label: 'Primary Reception Mobile & WhatsApp Number',
    value: '+91 95986 14567',
    status: 'PENDING',
    sourceNote:
      'Listed on public Anpara hospitality directories; active research lead requiring final owner confirmation.',
  },
  landlineTelephone: {
    key: 'landlineTelephone',
    label: 'Reception Landline Number',
    value: '05446 274049',
    status: 'PENDING',
    sourceNote:
      'Listed on regional STD 05446 directory records; requires owner confirmation.',
  },
  contactEmail: {
    key: 'contactEmail',
    label: 'Reception Email Address',
    value: 'hotelsriraminternational2009@gmail.com',
    status: 'PENDING',
    sourceNote:
      'Public directory contact email lead; requires owner confirmation.',
  },
  customDomainCandidate: {
    key: 'customDomainCandidate',
    label: 'Custom Domain Candidate',
    value: 'hotelshriraminternational.com',
    status: 'PENDING',
    sourceNote:
      'Potential custom domain candidate; current active deployment uses NEXT_PUBLIC_SITE_URL (defaulting to demohotelshriraminternationalanpara.vercel.app until owner connects custom domain).',
  },
  nightlyRoomTariffs: {
    key: 'nightlyRoomTariffs',
    label: 'Published Nightly Room Rates / Tariff Card',
    value: 'Shared directly by reception upon WhatsApp or telephone enquiry',
    status: 'UNAVAILABLE',
    sourceNote:
      'Seasonal and corporate tariffs are not publicly fixed; never publish fabricated room prices.',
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
