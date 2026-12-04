/**
 * Public Directory Ratings & Reputation Registry (Phase 2, Phase 3J & Phase 10)
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Strict Integrity Rules:
 * 1. Never merge review counts across different platforms.
 * 2. Never create fictional customer review quotations.
 * 3. Never publish the Google Hotels 5-star badge as an official five-star classification.
 * 4. Always attribute each directory rating to its specific source snapshot and link directly to the external listing.
 */

import {
  FactVerificationStatus,
  KNOWN_PROPERTY_SOURCES,
  RESEARCH_DATE,
} from './source-registry';

export interface ExternalReviewDirectoryRecord {
  id: string;
  platformName: string;
  hindiPlatformName: string;
  url: string;
  secondaryUrl?: string;
  secondaryUrlLabel?: string;
  reportedRating: string;
  reportedReviewCountNote: string;
  verificationStatus: FactVerificationStatus;
  lastResearchedDate: string;
  summaryDescription: string;
  hindiSummaryDescription: string;
  ctaLabel: string;
}

export const PUBLIC_REVIEW_DIRECTORIES: ExternalReviewDirectoryRecord[] = [
  {
    id: 'google-hotels-maps',
    platformName: 'Google Hotels & Google Maps',
    hindiPlatformName: 'गूगल होटल्स एवं गूगल मैप्स',
    url: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    secondaryUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    secondaryUrlLabel: 'View Google Hotels Entity',
    reportedRating: '~3.7 / 5 (Directory Snapshot)',
    reportedReviewCountNote:
      '859–862 reviews across retrieved Google Hotels snapshots (live count varies on Google)',
    verificationStatus: 'DIRECTORY_REPORTED',
    lastResearchedDate: RESEARCH_DATE,
    summaryDescription:
      'Google Hotels and Google Maps index Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara (Plus Code: 6Q59+33M) with a ~3.7/5 rating snapshot. Open Google Maps directly to read live, dated guest reviews.',
    hindiSummaryDescription:
      'गूगल होटल्स और गूगल मैप्स पर औड़ी मोड़, अनपरा स्थित होटल श्री राम इंटरनेशनल की ~3.7/5 रेटिंग सूचीबद्ध है। नवीनतम समीक्षाएं पढ़ने के लिए सीधे गूगल मैप्स खोलें।',
    ctaLabel: 'View Live Reviews on Google Maps',
  },
  {
    id: 'justdial-anpara',
    platformName: 'Justdial (Sonbhadra / Anpara)',
    hindiPlatformName: 'जस्टडायल (सोनभद्र / अनपरा)',
    url: KNOWN_PROPERTY_SOURCES.justdial.url,
    secondaryUrl: KNOWN_PROPERTY_SOURCES.bharatibiz.url,
    secondaryUrlLabel: 'View Bharatibiz Directory Record',
    reportedRating: '3.7 / 5 (Indexed Listing)',
    reportedReviewCountNote:
      '851 reviews reported in indexed Justdial listing snapshot',
    verificationStatus: 'DIRECTORY_REPORTED',
    lastResearchedDate: RESEARCH_DATE,
    summaryDescription:
      'Justdial indexes Hotel Sriram International in Anpara/Sonbhadra with a 3.7/5 rating across 851 indexed ratings and notes dining and function availability.',
    hindiSummaryDescription:
      'जस्टडायल की इंडेक्स्ड लिस्टिंग में होटल श्री राम इंटरनेशनल (अनपरा) की 3.7/5 रेटिंग (851 रेटिंग्स) दर्ज है।',
    ctaLabel: 'View Justdial Listing',
  },
  {
    id: 'tripadvisor-anpara',
    platformName: 'Tripadvisor (Anpara, Sonbhadra District)',
    hindiPlatformName: 'ट्रिपएडवाइजर (अनपरा, जिला सोनभद्र)',
    url: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    secondaryUrl: KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    secondaryUrlLabel: 'View Restaurant Guru Anpara Listing',
    reportedRating: 'Listed Property (No Written Reviews Yet)',
    reportedReviewCountNote:
      '0 written reviews or traveller photo gallery currently on Tripadvisor for the Anpara listing',
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    summaryDescription:
      'Tripadvisor maintains a dedicated property profile for Hotel Shri Ram International in Anpara, Sonbhadra District (d13576408). Have you stayed with us recently? You can be among the first guests to share a verified review on Tripadvisor.',
    hindiSummaryDescription:
      'ट्रिपएडवाइजर पर अनपरा, जिला सोनभद्र के लिए होटल की आधिकारिक लिस्टिंग उपलब्ध है, जहाँ वर्तमान में कोई लिखित समीक्षा नहीं है।',
    ctaLabel: 'View or Review on Tripadvisor',
  },
];
