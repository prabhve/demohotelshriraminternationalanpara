/**
 * Central Property Identity & Disambiguation Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Plus Code: 6Q59+33M).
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
    source: 'Google Maps & Tripadvisor Anpara Property Profile',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Canonical property name at Auri More, Near Police Station, NH-75, Anpara.',
  } satisfies PropertyFactRecord<string>,

  alternateDirectoryName: {
    fieldName: 'alternateDirectoryName',
    value: 'Hotel Sriram International',
    source: 'Facade Signage & Justdial / Bharatibiz / Restaurant Guru Listings',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Alternate spelling referenced on exterior signage and regional directories.',
  } satisfies PropertyFactRecord<string>,

  hindiName: {
    fieldName: 'hindiName',
    value: 'होटल श्री राम इंटरनेशनल',
    source: 'Hindi Property Identity (Anpara, Sonbhadra)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Devanagari representation of Hotel Shri Ram International.',
  } satisfies PropertyFactRecord<string>,

  streetAddress: {
    fieldName: 'streetAddress',
    value: 'Auri More, Near Police Station, NH-75',
    source: 'Google Maps & Tripadvisor Address Record',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Physical street location at Auri More junction on National Highway 75.',
  } satisfies PropertyFactRecord<string>,

  locality: {
    fieldName: 'locality',
    value: 'Anpara',
    source: 'Google Maps & India Post PIN 231225',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Town/locality in Sonbhadra district.',
  } satisfies PropertyFactRecord<string>,

  district: {
    fieldName: 'district',
    value: 'Sonbhadra',
    source: 'Tripadvisor & India Post',
    sourceUrl: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Administrative district in Uttar Pradesh.',
  } satisfies PropertyFactRecord<string>,

  state: {
    fieldName: 'state',
    value: 'Uttar Pradesh',
    source: 'Google Maps & India Post',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'State in India.',
  } satisfies PropertyFactRecord<string>,

  postalCode: {
    fieldName: 'postalCode',
    value: '231225',
    source: 'Google Maps & India Post',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'PIN code for Anpara, Sonbhadra.',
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
    ownerRequirementNote: 'Google Maps Plus Code for the property.',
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
    ownerRequirementNote: 'GPS coordinates at Auri More, Anpara.',
  } satisfies PropertyFactRecord<{ lat: number; lng: number }>,

  buildingElevation: {
    fieldName: 'buildingElevation',
    value: 'Three-Storey Elevator-Equipped Building (40 AC Guest Rooms)',
    source: 'Exterior Property Architecture',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Three-storey elevator-equipped hotel property at Auri More, NH-75, Anpara.',
  } satisfies PropertyFactRecord<string>,

  officialStarClassification: {
    fieldName: 'officialStarClassification',
    value: null,
    source: 'No official star rating claimed',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: false,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'No 4-star or 5-star claims are published.',
  } satisfies PropertyFactRecord<string | null>,

  possibleOfficialDomain: {
    fieldName: 'possibleOfficialDomain',
    value: 'https://hotelshriraminternational.com',
    source: 'NEXT_PUBLIC_SITE_URL Default',
    sourceUrl: KNOWN_PROPERTY_SOURCES.possibleOfficialDomain.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Canonical domain reference.',
  } satisfies PropertyFactRecord<string>,
} as const;

export const ENTITY_DISAMBIGUATION_STATEMENT =
  'Independent property in Anpara, Sonbhadra (PIN 231225) — not affiliated with similarly named hotels in Varanasi, Coimbatore, or Lucknow.';
