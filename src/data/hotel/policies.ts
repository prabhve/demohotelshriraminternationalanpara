/**
 * Central Timings, House Policies, Business Hours & Nearby Landmarks Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * FUTURE EDITABILITY:
 * Update check-in/check-out timings, payment policies, or local travel distances in this single file.
 */

import {
  FactVerificationStatus,
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const POLICY_FACTS = {
  checkInTime: {
    fieldName: 'checkInTime',
    value: '11:00 AM',
    source: 'Approved Hotel Management Schedule & Google Hotels',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Standard check-in time is 11:00 AM (early check-in subject to availability on request).',
  } satisfies PropertyFactRecord<string>,

  checkOutTime: {
    fieldName: 'checkOutTime',
    value: '11:30 AM',
    source: 'Approved Hotel Management Schedule & Google Hotels',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Standard check-out time is 11:30 AM (late check-out subject to availability on request).',
  } satisfies PropertyFactRecord<string>,

  receptionOperatingHours: {
    fieldName: 'receptionOperatingHours',
    value: '24-Hour Front Desk (Open 7 Days a Week)',
    source: 'Approved Hotel Management Schedule',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Hotel reception operates 24 hours a day, 7 days a week for check-ins, reservations, and guest assistance.',
  } satisfies PropertyFactRecord<string>,

  cancellationAndPaymentPolicies: {
    fieldName: 'cancellationAndPaymentPolicies',
    value:
      'Direct pay-at-hotel and corporate billing supported (UPI, Cash, Bank Transfer / NEFT, and Corporate Invoices). Valid Government Photo ID required for all guests at check-in. Smoke-free property; pets not permitted.',
    source: 'Approved Hotel Management House Rules',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Approved payment modes, government ID policy, and house rules.',
  } satisfies PropertyFactRecord<string>,
} as const;

export interface LocalTravelLandmark {
  id: string;
  landmark: string;
  hindiLandmark: string;
  distance: string;
  driveTime: string;
  category: string;
  verificationStatus: FactVerificationStatus;
  sourceNote: string;
  description: string;
}

export const VERIFIED_LOCAL_LANDMARKS: LocalTravelLandmark[] = [
  {
    id: 'auri-more-police-station',
    landmark: 'Anpara Police Station (Auri More, NH-75)',
    hindiLandmark: 'अनपरा पुलिस स्टेशन (औड़ी मोड़, एनएच-75)',
    distance: 'Immediate Landmark',
    driveTime: 'Auri More Junction',
    category: 'Civic & Address Landmark',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Verified primary address landmark on National Highway 75',
    description:
      'Primary address landmark directly adjacent to the hotel at Auri More junction along National Highway 75 in Anpara (Plus Code: 6Q59+33M).',
  },
  {
    id: 'anpara-railway-station',
    landmark: 'Anpara Railway Station',
    hindiLandmark: 'अनपरा रेलवे स्टेशन',
    distance: '~1.0 km',
    driveTime: '~3–5 min drive',
    category: 'Rail Transit',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Verified local railway connectivity for Anpara',
    description:
      'Closest railway station serving Anpara town and power project visitors. Contact reception for quick local auto/cab pickup assistance.',
  },
  {
    id: 'anpara-bus-stand',
    landmark: 'Anpara Bus Stand & Auri More Transit Point',
    hindiLandmark: 'अनपरा बस स्टैंड एवं औड़ी मोड़',
    distance: '~2.0 km',
    driveTime: '~5 min drive',
    category: 'Road Transit',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Verified NH-75 regional bus and road transit connectivity',
    description:
      'Convenient access for intercity buses and highway vehicles travelling along the Varanasi–Robertsganj–Singrauli NH-75 corridor.',
  },
  {
    id: 'eco-park-bina',
    landmark: 'Chandra Shekhar Azad Eco Park, Bina',
    hindiLandmark: 'चंद्रशेखर आज़ाद इको पार्क, बीना',
    distance: 'Bina Corridor',
    driveTime: '~10–11 min drive',
    category: 'Regional Landmark',
    verificationStatus: 'VERIFIED_PUBLIC',
    sourceNote: 'Verified nearby recreational landmark on the Anpara–Bina route',
    description:
      'Popular regional green park and recreational landmark located approximately a 10–11 minute drive along the Anpara–Bina road corridor.',
  },
  {
    id: 'anpara-thermal-power-station',
    landmark: 'Anpara Thermal Power Station & Industrial Belt',
    hindiLandmark: 'अनपरा थर्मल पावर स्टेशन एवं औद्योगिक क्षेत्र',
    distance: 'Anpara Township',
    driveTime: '~5–10 min drive',
    category: 'Corporate & Industrial Hub',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Primary corporate and engineering hub served by the hotel',
    description:
      'Quick road access to Anpara Thermal Power Project, Hindalco Renusagar power plant, and NCL Bina / Kakri coal project offices.',
  },
];
