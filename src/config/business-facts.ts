/**
 * Single Source of Truth Business Fact Bridge
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 */

import {
  APPROVED_TOTAL_FLOORS,
  APPROVED_TOTAL_ROOM_COUNT,
  HOTEL_IDENTITY_FACTS,
  POLICY_FACTS,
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
    'Independent hotel at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Plus Code: 6Q59+33M) — not affiliated with similarly named properties in Varanasi, Coimbatore, or Lucknow.',
  hindiDisambiguationStatement:
    'औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, सोनभद्र, उत्तर प्रदेश 231225 (प्लस कोड: 6Q59+33M) स्थित स्वतंत्र होटल — वाराणसी, कोयंबटूर या लखनऊ के समान नाम वाले होटलों से अलग।',
} as const;

export const BUSINESS_FACTS_REGISTRY: Record<string, VerifiedBusinessFact> = {
  officialName: {
    key: 'officialName',
    label: 'Hotel Name',
    value: HOTEL_IDENTITY_FACTS.canonicalName.value,
    status: 'VERIFIED',
    sourceNote: HOTEL_IDENTITY_FACTS.canonicalName.ownerRequirementNote,
  },
  streetAddress: {
    key: 'streetAddress',
    label: 'Address',
    value: HOTEL_IDENTITY_FACTS.streetAddress.value,
    status: 'VERIFIED',
    sourceNote: HOTEL_IDENTITY_FACTS.streetAddress.ownerRequirementNote,
  },
  localityAndPin: {
    key: 'localityAndPin',
    label: 'Town, District & PIN',
    value: 'Anpara, Sonbhadra, Uttar Pradesh 231225, India',
    status: 'VERIFIED',
    sourceNote: 'Anpara, Sonbhadra – 231225.',
  },
  coordinates: {
    key: 'coordinates',
    label: 'Coordinates & Plus Code',
    value: '24.2076875, 82.7676875 (Plus Code: 6Q59+33M)',
    status: 'VERIFIED',
    sourceNote: 'Google Maps Plus Code 6Q59+33M.',
  },
  buildingElevation: {
    key: 'buildingElevation',
    label: 'Property Structure',
    value: `${APPROVED_TOTAL_FLOORS}-Storey Elevator-Equipped Hotel Building at Auri More, NH-75`,
    status: 'VERIFIED',
    sourceNote: 'Three-storey elevator-equipped structure at Auri More, NH-75.',
  },
  propertyRoomCount: {
    key: 'propertyRoomCount',
    label: 'Guest Rooms',
    value: `${APPROVED_TOTAL_ROOM_COUNT} Furnished Air-Conditioned Guest Rooms`,
    status: 'VERIFIED',
    sourceNote: '40 furnished air-conditioned guest rooms across 3 floors.',
  },
  checkInCheckOut: {
    key: 'checkInCheckOut',
    label: 'Check-In & Check-Out',
    value: `Check-In: ${POLICY_FACTS.checkInTime.value} · Check-Out: ${POLICY_FACTS.checkOutTime.value} (24-Hour Front Desk)`,
    status: 'VERIFIED',
    sourceNote: '24-hour front desk assistance.',
  },
};
