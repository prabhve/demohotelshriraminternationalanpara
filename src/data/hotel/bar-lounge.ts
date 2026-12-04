/**
 * Central Bar & Lounge Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const BAR_LOUNGE_OPERATING_HOURS = '11:00 AM – 11:00 PM Daily';

export const BAR_LOUNGE_FACTS = {
  directoryListedBarLounge: {
    fieldName: 'directoryListedBarLounge',
    value: 'Hills Bar & Indoor Lounge',
    source: 'Google Hotels, Tripadvisor & Interior Property Photography',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Hills Bar & Indoor Lounge provides a climate-controlled indoor lounge environment featuring an illuminated display counter, wood-finish bar front, and comfortable table seating for resident guests and evening visitors.',
  } satisfies PropertyFactRecord<string>,

  hillsBarBrandAndOperation: {
    fieldName: 'hillsBarBrandAndOperation',
    value: 'Hills Bar Counter & Evening Lounge Service',
    source: 'Interior Bar Counter Signage ("Hills Bar") & Approved Property Data',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Guests can unwind after a day at Anpara or Renusagar project sites with refreshments and beverages paired with freshly prepared tandoori and Indo-Chinese starters from our kitchen.',
  } satisfies PropertyFactRecord<string>,
} as const;
