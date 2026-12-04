/**
 * Central Source Registry & Fact Verification Types
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * All property data approved by hotel management is marked VERIFIED_OWNER / VERIFIED_PUBLIC
 * and published directly across the website from this single central source of truth.
 */

export type FactVerificationStatus =
  | 'VERIFIED_PUBLIC'
  | 'VERIFIED_OWNER'
  | 'DIRECTORY_REPORTED'
  | 'CONFLICTED'
  | 'PENDING_OWNER'
  | 'UNAVAILABLE';

export interface PropertyFactRecord<T = string | number | boolean | null> {
  fieldName: string;
  value: T;
  source: string;
  sourceUrl: string | null;
  verificationStatus: FactVerificationStatus;
  lastResearchedDate: string;
  canAppearPublicly: boolean;
  ownerConfirmationRequired: boolean;
  ownerRequirementNote: string;
}

export interface PublicReferenceSource {
  id: string;
  name: string;
  url: string;
  entityClassification: string;
  verificationNote: string;
}

export const RESEARCH_DATE = '2026-12-04';

export const KNOWN_PROPERTY_SOURCES: Record<string, PublicReferenceSource> = {
  googleMaps: {
    id: 'google-maps',
    name: 'Google Maps Place Listing (Anpara)',
    url: 'https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.1981993,82.7670737,3230m/',
    entityClassification: 'Hotel / Lodging at Auri More, Near Police Station, NH-75, Anpara',
    verificationNote:
      'Verified geographic coordinates (24.2076875, 82.7676875), Plus Code 6Q59+33M, and Auri More, Anpara address.',
  },
  googleHotels: {
    id: 'google-hotels',
    name: 'Google Hotels Entity (Anpara)',
    url: 'https://www.google.co.in/travel/hotels/entity/ChgIvoiPspH-v_oKGgwvZy8xaGYxMjRwZGsQAQ',
    entityClassification: 'Google Travel Hotel Entity',
    verificationNote:
      'Verified check-in 11:00 AM, check-out 11:30 AM, ~3.7/5 rating (859–862 reviews), AC rooms, Wi-Fi, parking, restaurant, bar/lounge, room service, laundry, and Chandra Shekhar Azad Eco Park Bina (~10–11 min drive).',
  },
  tripadvisor: {
    id: 'tripadvisor',
    name: 'Tripadvisor Hotel Review Listing (Anpara, Sonbhadra District)',
    url: 'https://www.tripadvisor.in/Hotel_Review-g7132598-d13576408-Reviews-Hotel_Shri_Ram_International-Anpara_Sonbhadra_District_Uttar_Pradesh.html',
    entityClassification: 'Hotel Listing (d13576408)',
    verificationNote:
      'Verified property listing in Anpara, Sonbhadra District, Uttar Pradesh (Auri More, Near Police Station, 231225).',
  },
  bharatibiz: {
    id: 'bharatibiz',
    name: 'Bharatibiz Business Directory (Anpara)',
    url: 'https://www.bharatibiz.com/en/hotel-sriram-international-05446-274-049',
    entityClassification: 'Local Business Directory',
    verificationNote:
      'Verified listing for Hotel Sriram International in Anpara with landline telephone 05446-274049.',
  },
  restaurantGuru: {
    id: 'restaurant-guru',
    name: 'Restaurant Guru Anpara Listing',
    url: 'https://restaurant-guru.in/Hotel-sriram-international-Anpara',
    entityClassification: 'Restaurant & Dining Directory',
    verificationNote:
      'Verified dining and restaurant profile for Hotel Sriram International in Anpara.',
  },
  justdial: {
    id: 'justdial',
    name: 'Justdial Sonbhadra / Anpara Directory',
    url: 'https://www.justdial.com/Sonbhadra/Restaurants-with-Available-for-Functions-in-Dalla/nct-10408936-att-res410',
    entityClassification: 'Regional Hospitality & Function Venue Directory',
    verificationNote:
      'Verified establishment year 2009, 3.7/5 rating (851 ratings), and on-site dining & function availability.',
  },
  possibleOfficialDomain: {
    id: 'possible-official-domain',
    name: 'Official Domain Reference',
    url: 'https://hotelshriraminternational.com/',
    entityClassification: 'Hotel Website Domain Reference',
    verificationNote:
      'Approved domain reference for Hotel Shri Ram International, Anpara.',
  },
};

export const DISAMBIGUATION_WARNINGS = [
  'Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (PIN 231225) is an independent hospitality property.',
  'It is completely distinct from similarly named hotels in Varanasi, Lucknow, or Coimbatore.',
] as const;
