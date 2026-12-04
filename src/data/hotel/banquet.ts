/**
 * Central Banquet & Conference Hall Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 *
 * Future Editability:
 * Update BANQUET_EVENT_PACKAGES or seating styles here to reflect across the homepage, /facilities page, and banquet enquiry form.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const BANQUET_FACTS = {
  indoorFunctionVenue: {
    fieldName: 'indoorFunctionVenue',
    value: 'Indoor Air-Conditioned Banquet & Conference Hall',
    source: 'Justdial Function Availability & Interior Banquet Hall Photography',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Our air-conditioned indoor banquet and conference hall features a raised ceremonial/presentation stage, upholstered event seating, decorative ceiling lighting, and direct catering support from our in-house multicuisine kitchen.',
  } satisfies PropertyFactRecord<string>,

  conflictingThirdPartyCapacityAndPricing: {
    fieldName: 'conflictingThirdPartyCapacityAndPricing',
    value: 'Tailored Seating Layouts & Custom Event Quotations via Reception',
    source: 'Approved Hotel Management Banquet Policy',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Seating layouts and catering arrangements are customized to your guest count, event duration, and stage requirements.',
  } satisfies PropertyFactRecord<string>,
} as const;

export const SUPPORTED_EVENT_ENQUIRY_TYPES: readonly string[] = [
  'Wedding & Reception Function',
  'Engagement / Ring Ceremony / Tilak',
  'Birthday / Anniversary Celebration',
  'Corporate Seminar / Project Conference',
  'Social & Community Gathering',
] as const;

export const SUPPORTED_SEATING_ARRANGEMENTS: readonly string[] = [
  'Theatre / Conference Style',
  'Cluster / Round-Table Banquet',
  'Reception / Stage & Dining Layout',
  'U-Shape / Boardroom Discussion',
  'Custom Layout (Discuss with Reception)',
] as const;

export interface BanquetEventPackage {
  id: string;
  title: string;
  priceLabel: string;
  idealFor: string;
  seatingStyles: string;
  inclusions: string[];
}

export const BANQUET_EVENT_PACKAGES: BanquetEventPackage[] = [
  {
    id: 'wedding-engagement-package',
    title: 'Wedding, Reception & Engagement Function Package',
    priceLabel: 'Custom Event & Catering Quotation',
    idealFor:
      'Wedding receptions, ring ceremonies, tilak functions, and family celebrations at Auri More, Anpara.',
    seatingStyles: 'Reception Stage + Cluster Dining Layout',
    inclusions: [
      'Air-Conditioned Indoor Banquet Hall with Raised Stage',
      'Upholstered Guest Seating & Red-Carpet Stage Approach',
      'Customized Vegetarian / Non-Vegetarian Buffet Catering',
      'Coordinated Guest Room Block Options Across 40 AC Rooms',
      '24-Hour Generator Power Backup & On-Site Forecourt Parking',
    ],
  },
  {
    id: 'corporate-conference-package',
    title: 'Corporate Seminar, Training & Project Review Package',
    priceLabel: 'Half-Day / Full-Day Corporate Quote',
    idealFor:
      'Engineering reviews, vendor meetings, safety trainings, and official conferences for Anpara & Renusagar project teams.',
    seatingStyles: 'Theatre, Classroom, or Boardroom Setup',
    inclusions: [
      'Climate-Controlled Indoor Conference Hall & Podium Stage',
      'Morning & Evening Tea/Coffee with Platinum Cafe Refreshments',
      'Working Lunch / Buffet Dinner from In-House Restaurant',
      'Complimentary Wi-Fi & 24-Hour Power Backup',
      'Corporate / GST Invoice Support & Executive Room Stays',
    ],
  },
  {
    id: 'birthday-social-gathering-package',
    title: 'Birthday, Anniversary & Family Gathering Package',
    priceLabel: 'Flexible Evening / Day Session Quote',
    idealFor:
      'Milestone birthdays, wedding anniversaries, retirement functions, and community get-togethers in Anpara.',
    seatingStyles: 'Flexible Family Seating & Cake/Stage Table',
    inclusions: [
      'Dedicated Indoor Air-Conditioned Venue Space',
      'Custom Starter, Main Course & Dessert Menu Options',
      'Stage Area for Cake Cutting, Photography & Family Program',
      'Passenger Elevator Access for Senior Family Members',
      'Convenient NH-75 Location Adjacent to Anpara Police Station',
    ],
  },
];
