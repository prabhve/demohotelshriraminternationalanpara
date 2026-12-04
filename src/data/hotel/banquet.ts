/**
 * Central Banquet, Conference Hall & Event Packages Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * FUTURE EDITABILITY:
 * Update `BANQUET_EVENT_PACKAGES`, `SUPPORTED_EVENT_ENQUIRY_TYPES`, or `SUPPORTED_SEATING_ARRANGEMENTS`
 * in this single file to adjust banquet packages, seating options, or pricing across the entire website.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export interface BanquetEventPackage {
  id: string;
  title: string;
  hindiTitle: string;
  idealFor: string;
  seatingStyles: string;
  inclusions: string[];
  priceLabel: string;
}

export const BANQUET_FACTS = {
  indoorFunctionVenue: {
    fieldName: 'indoorFunctionVenue',
    value: 'Indoor Air-Conditioned Banquet & Conference Hall',
    source: 'Approved Hotel Management Configuration & Hall Photograph (/assets/hotel/facilities/banquet-conference-hall.jpg)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Spacious indoor air-conditioned banquet and conference hall featuring a raised stage platform, warm recessed cove lighting, sound system support, flexible seating arrangements, and in-house multicuisine event catering.',
  } satisfies PropertyFactRecord<string>,

  conflictingThirdPartyCapacityAndPricing: {
    fieldName: 'conflictingThirdPartyCapacityAndPricing',
    value: 'Tailored Event Seating Layouts & Custom Catering Packages via Reception',
    source: 'Approved Hotel Management Event Policy',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Event hall arrangements, stage decor coordination, vegetarian/non-vegetarian buffet menus, and coordinated guest room blocks are customized directly by reception based on your event date and guest count.',
  } satisfies PropertyFactRecord<string>,
} as const;

export const SUPPORTED_EVENT_ENQUIRY_TYPES = [
  'Wedding Functions',
  'Engagement',
  'Birthday Celebrations',
  'Family Gatherings',
  'Corporate Meetings',
  'Social Events',
] as const;

export const SUPPORTED_SEATING_ARRANGEMENTS = [
  'Theatre / Conference Style',
  'Cluster / Round Table Setup',
  'Reception / Stage & Mixed Seating',
  'Boardroom / Discussion Layout',
  'Custom Arrangement (Discuss with Reception)',
] as const;

export const BANQUET_EVENT_PACKAGES: BanquetEventPackage[] = [
  {
    id: 'wedding-engagement-package',
    title: 'Wedding Functions, Tilak & Engagement Ceremonies',
    hindiTitle: 'विवाह, तिलक एवं सगाई समारोह पैकेज',
    idealFor: 'Engagement ceremonies, Tilak, reception dinners, and pre-wedding family celebrations',
    seatingStyles: 'Reception Stage Setup + Cluster / Mixed Seating',
    inclusions: [
      'Air-Conditioned Indoor Hall with Raised Stage Platform',
      'Customized Vegetarian / Non-Vegetarian Buffet Catering',
      'Coordinated Multi-Room Guest Accommodation Blocks across 40 AC Rooms',
      'Generator Power Backup & On-Site Forecourt Parking Coordination',
    ],
    priceLabel: 'Custom Quotation per Guest Count & Menu',
  },
  {
    id: 'corporate-conference-package',
    title: 'Corporate Meetings, Seminars & Project Reviews',
    hindiTitle: 'कॉर्पोरेट मीटिंग, सेमिनार एवं प्रोजेक्ट रिव्यू पैकेज',
    idealFor: 'Power-plant review meetings, vendor training, corporate presentations, and official dinners',
    seatingStyles: 'Theatre Style, Classroom Style, or U-Shape / Boardroom Layout',
    inclusions: [
      'Air-Conditioned Hall with Podium / Stage & Lighting',
      'Morning & Evening Tea/Coffee with Snacks (Platinum Cafe & Kitchen)',
      'Working Buffet Lunch or Executive Dinner Options',
      'Corporate / GST Invoice Billing & Executive Guest Room Stays',
    ],
    priceLabel: 'Half-Day / Full-Day Corporate Package on Enquiry',
  },
  {
    id: 'birthday-family-celebration',
    title: 'Birthday Parties, Anniversaries & Social Gatherings',
    hindiTitle: 'जन्मदिन, सालगिरह एवं पारिवारिक समारोह पैकेज',
    idealFor: 'Milestone birthdays, wedding anniversaries, kitty parties, and community get-togethers',
    seatingStyles: 'Cluster Table Seating or Floating Social Layout',
    inclusions: [
      'Reserved Air-Conditioned Hall & Stage Backdrop Area',
      'Customizable Starter, Main Course & Dessert Menu',
      'Dedicated Service Staff & Table Arrangement',
      'Flexible Evening or Daytime Session Slot',
    ],
    priceLabel: 'Tailored Family Celebration Rate on Enquiry',
  },
];
