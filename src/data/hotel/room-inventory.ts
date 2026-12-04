/**
 * Central Room Inventory & Building Scale Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const APPROVED_TOTAL_FLOORS = 3;
export const APPROVED_TOTAL_ROOM_COUNT = 40;

export const ROOM_INVENTORY_FACTS = {
  verifiedBuildingFloors: {
    fieldName: 'verifiedBuildingFloors',
    value: APPROVED_TOTAL_FLOORS,
    source: 'Exterior Building Photography at Auri More, NH-75, Anpara',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Three-storey elevator-equipped hospitality structure at Auri More, NH-75.',
  } satisfies PropertyFactRecord<number>,

  confirmedTotalRoomCount: {
    fieldName: 'confirmedTotalRoomCount',
    value: APPROVED_TOTAL_ROOM_COUNT,
    source: 'Approved Hotel Management Property Inventory',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      '40 furnished air-conditioned guest rooms across 3 elevator-equipped floors.',
  } satisfies PropertyFactRecord<number>,
} as const;
