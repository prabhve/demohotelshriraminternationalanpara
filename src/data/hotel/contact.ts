/**
 * Central Contact, WhatsApp & Reception Email Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * FUTURE EDITABILITY:
 * Update mobile/WhatsApp number, landline, or email address here (or via environment variables)
 * to propagate across all headers, footers, contact cards, WhatsApp links, emails, and Schema.org JSON-LD.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const CONTACT_FACTS = {
  mobilePhone: {
    fieldName: 'mobilePhone',
    value: '+91 95986 14567',
    source: 'Approved Hotel Management Contact Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Official primary reception mobile and WhatsApp reservation desk number (+91 95986 14567).',
  } satisfies PropertyFactRecord<string>,

  landlinePhone: {
    fieldName: 'landlinePhone',
    value: '05446 274049',
    source: 'Approved Hotel Management Contact Configuration & Bharatibiz Directory (STD Code 05446)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.bharatibiz.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Official reception landline telephone number (05446 274049).',
  } satisfies PropertyFactRecord<string>,

  emailAddress: {
    fieldName: 'emailAddress',
    value: 'hotelsriraminternational2009@gmail.com',
    source: 'Approved Hotel Management Contact Configuration',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Official reception correspondence and reservation enquiry email address.',
  } satisfies PropertyFactRecord<string>,
} as const;
