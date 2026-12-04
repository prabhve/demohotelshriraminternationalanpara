/**
 * Room Inventory & Accommodation Capacity Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Editable Single Source of Truth for Total Room Count & Room Inventory Breakdown.
 * Future updates to total rooms or floor distribution only require editing `APPROVED_TOTAL_ROOM_COUNT` below.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const APPROVED_TOTAL_ROOM_COUNT = 40;
export const APPROVED_TOTAL_FLOORS = 3;

export const ROOM_INVENTORY_FACTS = {
  confirmedTotalRoomCount: {
    fieldName: 'confirmedTotalRoomCount',
    value: APPROVED_TOTAL_ROOM_COUNT,
    source: 'Approved Hotel Management Inventory Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Hotel Shri Ram International features 40 furnished air-conditioned guest rooms arranged across 3 floors with passenger elevator access, 24-hour front desk service, and backup power support.',
  } satisfies PropertyFactRecord<number>,

  confirmedRoomCategoryBreakdown: {
    fieldName: 'confirmedRoomCategoryBreakdown',
    value:
      '40 Air-Conditioned Guest Rooms across 3 Floors (Furnished Air-Conditioned Double Room, Corporate & Business Stay Configuration, and Family & Group Multi-Room Stay Options)',
    source: 'Approved Hotel Management Inventory Configuration',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'All guest rooms are air-conditioned and equipped with double beds, attached private bathrooms with hot & cold water, flat-screen television, bedside telephone/intercom, wardrobe storage, complimentary Wi-Fi, and room service.',
  } satisfies PropertyFactRecord<string>,
} as const;

export const EXCLUDED_EXTERNAL_ROOM_CATEGORIES = [
  'Economy 2 Person Room',
  '1 Bed Family Room',
  '3 Bed Family Room',
  'Big Family Room',
] as const;

export const OWNER_REQUIRED_ROOM_ATTRIBUTES = [
  '40 Air-Conditioned Guest Rooms across 3 Floors',
  'Double Bed Configuration with Fresh Linens & Pillows',
  'Split / Window Air Conditioning & Ceiling Fan',
  'Attached Bathroom with Hot & Cold Running Water',
  'In-Room Television & Bedside Intercom Telephone',
  'Complimentary Wi-Fi & In-Room Dining Service',
] as const;
