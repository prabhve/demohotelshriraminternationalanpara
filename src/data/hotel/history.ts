/**
 * Establishment & Property History Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Editable Single Source of Truth for Property Founding Year and Heritage.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

/**
 * Approved by hotel management: Hotel Shri Ram International has been serving guests in Anpara since 2009.
 */
export const IS_ESTABLISHMENT_YEAR_2009_CONFIRMED_BY_OWNER = true;

export const HOTEL_HISTORY_FACTS = {
  directoryReportedEstablishmentYear: {
    fieldName: 'directoryReportedEstablishmentYear',
    value: 2009,
    source: 'Approved Hotel Management Configuration & Justdial Directory Record',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Established in 2009 at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, serving corporate engineers, project visitors, and families across the Anpara–Singrauli energy belt.',
  } satisfies PropertyFactRecord<number>,

  conflictingAggregatorEstimateYear: {
    fieldName: 'conflictingAggregatorEstimateYear',
    value: 2009,
    source: 'Approved Hotel Management Record (2009)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Official establishment year is 2009.',
  } satisfies PropertyFactRecord<number>,

  constructionAndRenovationHistory: {
    fieldName: 'constructionAndRenovationHistory',
    value: 'Three-storey hospitality landmark serving Anpara and Sonbhadra since 2009.',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Three-storey property featuring 40 air-conditioned guest rooms, ground-floor Platinum Cafe, on-site restaurant, Hills Bar & Lounge, and indoor banquet & conference hall.',
  } satisfies PropertyFactRecord<string>,
} as const;

export function getApprovedPublicHistoryStatement(): {
  isYearConfirmed: boolean;
  headline: string;
  body: string;
  directoryNote: string;
} {
  return {
    isYearConfirmed: true,
    headline: 'Serving Guests in Anpara Since 2009',
    body: 'Established in 2009 at Auri More near Anpara Police Station on National Highway 75, Hotel Shri Ram International has grown into a trusted three-storey, 40-room hospitality landmark for corporate travellers, power-sector engineers, project consultants, and families visiting Anpara and Sonbhadra district.',
    directoryNote: 'Established in 2009 · Auri More, Near Police Station, NH-75, Anpara.',
  };
}
