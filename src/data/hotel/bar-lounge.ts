/**
 * Central Bar & Lounge Registry (Hills Bar & Lounge)
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Editable Single Source of Truth for Hills Bar & Lounge.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const BAR_LOUNGE_OPERATING_HOURS = '12:00 PM – 10:30 PM (Subject to State Excise Guidelines)';

export const BAR_LOUNGE_FACTS = {
  directoryListedBarLounge: {
    fieldName: 'directoryListedBarLounge',
    value: 'Hills Bar & Indoor Lounge Facility',
    source: 'Approved Hotel Management Configuration, Google Hotels & Property Photograph (/assets/hotel/dining/hills-bar-lounge.jpg)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Hotel Shri Ram International features the indoor Hills Bar & Lounge with a dedicated counter, ambient lighting, comfortable seating, and starter/snack pairing from our kitchen.',
  } satisfies PropertyFactRecord<string>,

  hillsBarBrandAndOperation: {
    fieldName: 'hillsBarBrandAndOperation',
    value: `Hills Bar & Lounge · Open ${BAR_LOUNGE_OPERATING_HOURS}`,
    source: 'Approved Hotel Management Configuration & Interior Photograph (/assets/hotel/dining/hills-bar-lounge.jpg)',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Hills Bar & Lounge provides a relaxed indoor lounge environment for resident guests and visitors at Auri More, Anpara.',
  } satisfies PropertyFactRecord<string>,
} as const;
