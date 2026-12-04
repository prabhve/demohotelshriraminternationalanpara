/**
 * Establishment & Property Story Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const IS_ESTABLISHMENT_YEAR_2009_CONFIRMED_BY_OWNER = true;
export const APPROVED_ESTABLISHMENT_YEAR = 2009;

export const HOTEL_HISTORY_FACTS = {
  directoryReportedEstablishmentYear: {
    fieldName: 'directoryReportedEstablishmentYear',
    value: APPROVED_ESTABLISHMENT_YEAR,
    source: 'Approved Hotel Management Property Record (Est. 2009)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Established in 2009 at Auri More, Near Police Station, NH-75, Anpara.',
  } satisfies PropertyFactRecord<number>,
} as const;

export function getApprovedPublicHistoryStatement(): {
  isYearConfirmed: boolean;
  headline: string;
  body: string;
  directoryNote: string;
} {
  return {
    isYearConfirmed: true,
    headline:
      'Trusted Hospitality on the NH-75 Corridor at Auri More, Anpara Since 2009',
    body: 'Established in 2009 at Auri More near Anpara Police Station along National Highway 75, Hotel Shri Ram International (also indexed as Hotel Sriram International) combines 40 furnished air-conditioned guest rooms across three elevator-equipped floors with an in-house multicuisine restaurant, ground-floor Platinum Cafe, Hills Bar & Lounge, and an indoor air-conditioned banquet & conference hall.',
    directoryNote:
      'Operating continuously at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra – 231225 since 2009.',
  };
}
