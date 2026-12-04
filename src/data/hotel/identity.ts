/**
 * Central Property Identity & Disambiguation Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Editable Single Source of Truth for Hotel Identity, Address, Coordinates, and Building Scale.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const HOTEL_IDENTITY_FACTS = {
  canonicalName: {
    fieldName: 'canonicalName',
    value: 'Hotel Shri Ram International',
    source: 'Approved Hotel Management Configuration & Building Facade Signage',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Verified official property name at Auri More, Near Police Station, NH-75, Anpara.',
  } satisfies PropertyFactRecord<string>,

  alternateDirectoryName: {
    fieldName: 'alternateDirectoryName',
    value: 'Hotel Sriram International',
    source: 'Bharatibiz, Justdial & Restaurant Guru Anpara Listings',
    sourceUrl: KNOWN_PROPERTY_SOURCES.bharatibiz.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Approved alternate spelling used across regional business directories.',
  } satisfies PropertyFactRecord<string>,

  hindiName: {
    fieldName: 'hindiName',
    value: 'होटल श्री राम इंटरनेशनल',
    source: 'Approved Property Identity (Anpara, Sonbhadra)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Approved Devanagari representation of Hotel Shri Ram International.',
  } satisfies PropertyFactRecord<string>,

  streetAddress: {
    fieldName: 'streetAddress',
    value: 'Auri More, Near Police Station, NH-75',
    source: 'Approved Hotel Management Configuration & Google Maps',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Verified physical street location at Auri More junction on National Highway 75.',
  } satisfies PropertyFactRecord<string>,

  locality: {
    fieldName: 'locality',
    value: 'Anpara',
    source: 'Approved Hotel Management Configuration & India Post PIN Directory',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Verified town/locality in Sonbhadra district.',
  } satisfies PropertyFactRecord<string>,

  district: {
    fieldName: 'district',
    value: 'Sonbhadra',
    source: 'Approved Hotel Management Configuration & Tripadvisor',
    sourceUrl: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Verified administrative district in Uttar Pradesh.',
  } satisfies PropertyFactRecord<string>,

  state: {
    fieldName: 'state',
    value: 'Uttar Pradesh',
    source: 'Approved Hotel Management Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Verified state.',
  } satisfies PropertyFactRecord<string>,

  postalCode: {
    fieldName: 'postalCode',
    value: '231225',
    source: 'Approved Hotel Management Configuration & India Post',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Verified PIN code for Anpara, Sonbhadra.',
  } satisfies PropertyFactRecord<string>,

  plusCode: {
    fieldName: 'plusCode',
    value: '6Q59+33M',
    source: 'Google Maps Place Listing',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Verified Google Maps Open Location Code (Plus Code) for the property.',
  } satisfies PropertyFactRecord<string>,

  coordinates: {
    fieldName: 'coordinates',
    value: { lat: 24.2076875, lng: 82.7676875 },
    source: 'Google Maps Place Listing',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Verified GPS coordinates at Auri More, Anpara.',
  } satisfies PropertyFactRecord<{ lat: number; lng: number }>,

  buildingElevation: {
    fieldName: 'buildingElevation',
    value: 'Three-Storey Hotel Building (40 Air-Conditioned Guest Rooms)',
    source: 'Approved Hotel Management Configuration & Exterior Photography',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Verified three-storey hospitality property with 40 air-conditioned guest rooms, elevator access, ground-floor Platinum Cafe frontage, on-site restaurant, Hills Bar & Lounge, and indoor banquet hall.',
  } satisfies PropertyFactRecord<string>,

  officialStarClassification: {
    fieldName: 'officialStarClassification',
    value: null,
    source: 'Regional Business, Family & Event Hotel',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: false,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Operates as an established regional hospitality, corporate stay, dining, and banquet property at Auri More, Anpara.',
  } satisfies PropertyFactRecord<string | null>,

  possibleOfficialDomain: {
    fieldName: 'possibleOfficialDomain',
    value: 'https://hotelshriraminternational.com/',
    source: 'Approved Domain Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.possibleOfficialDomain.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Approved domain reference alongside the active Vercel deployment.',
  } satisfies PropertyFactRecord<string>,
} as const;

export const ENTITY_DISAMBIGUATION_STATEMENT =
  'Hotel Shri Ram International (also indexed as Hotel Sriram International) is located at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India (Coordinates: 24.2076875, 82.7676875; Plus Code: 6Q59+33M). Established in 2009, it is an independent 40-room, three-storey hospitality property and is completely distinct from similarly named hotels in Varanasi, Lucknow, or Coimbatore.';
