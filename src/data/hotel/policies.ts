/**
 * Central Timings, House Policies & Nearby Landmarks Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Plus Code: 6Q59+33M).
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
    source: 'Google Hotels Property Profile',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Standard check-in time is 11:00 AM.',
  } satisfies PropertyFactRecord<string>,

  checkOutTime: {
    fieldName: 'checkOutTime',
    value: '11:30 AM',
    source: 'Google Hotels Property Profile',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: 'Standard check-out time is 11:30 AM.',
  } satisfies PropertyFactRecord<string>,

  receptionOperatingHours: {
    fieldName: 'receptionOperatingHours',
    value: '24-Hour Front Desk',
    source: 'Google Hotels Property Profile',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_PUBLIC',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote: '24-hour front desk assistance.',
  } satisfies PropertyFactRecord<string>,

  cancellationAndPaymentPolicies: {
    fieldName: 'cancellationAndPaymentPolicies',
    value:
      'Valid government photo ID is required at check-in. We accept Cash, Credit/Debit Cards (Visa, Mastercard, RuPay), UPI, and corporate bank transfers.',
    source: 'Approved Hotel Management House & Payment Policy',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Government ID required at check-in; Cash, Cards, UPI, and corporate billing supported.',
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
  hindiDescription?: string;
}

export const VERIFIED_LOCAL_LANDMARKS: LocalTravelLandmark[] = [
  {
    id: 'auri-more-police-station',
    landmark: 'Anpara Police Station (Auri More, NH-75)',
    hindiLandmark: 'अनपरा पुलिस स्टेशन (औड़ी मोड़, एनएच-75)',
    distance: 'Immediate Adjacent',
    driveTime: '1 Min Walk',
    category: 'Civic & Address Landmark',
    verificationStatus: 'VERIFIED_PUBLIC',
    sourceNote: 'Google Maps & Tripadvisor Address Record',
    description:
      'Located directly adjacent to Anpara Police Station at Auri More junction along National Highway 75.',
    hindiDescription:
      'राष्ट्रीय राजमार्ग-75 (औड़ी मोड़) पर अनपरा पुलिस स्टेशन के ठीक पास स्थित।',
  },
  {
    id: 'anpara-railway-station',
    landmark: 'Anpara Railway Station',
    hindiLandmark: 'अनपरा रेलवे स्टेशन',
    distance: '~1.0 km',
    driveTime: '3–5 Mins by Auto/Cab',
    category: 'Rail Connectivity',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Anpara Rail Corridor',
    description:
      'Quick 3–5 minute transfer from Anpara Railway Station via local auto or cab.',
    hindiDescription:
      'अनपरा रेलवे स्टेशन से ऑटो या टैक्सी द्वारा मात्र 3–5 मिनट की दूरी।',
  },
  {
    id: 'anpara-bus-stand',
    landmark: 'Anpara Bus Stand & Main Market',
    hindiLandmark: 'अनपरा बस स्टैंड एवं मुख्य बाज़ार',
    distance: '~2.0 km',
    driveTime: '5 Mins via NH-75',
    category: 'Road & Commercial Hub',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'NH-75 Commercial Corridor',
    description:
      'Direct road connectivity along NH-75 to Anpara Bus Stand and Anpara Market.',
    hindiDescription:
      'एनएच-75 के माध्यम से अनपरा बस स्टैंड और मुख्य बाज़ार से सीधा जुड़ाव।',
  },
  {
    id: 'anpara-thermal-power-station',
    landmark: 'Anpara Thermal Power Station (UPRVUNL)',
    hindiLandmark: 'अनपरा थर्मल पावर स्टेशन',
    distance: '~2.5 km',
    driveTime: '5–8 Mins Drive',
    category: 'Power & Industrial Hub',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Anpara Energy Belt',
    description:
      'Convenient executive stay base for engineers, auditors, and contractors visiting Anpara Thermal Power Station.',
    hindiDescription:
      'अनपरा थर्मल पावर स्टेशन आने वाले इंजीनियरों और अधिकारियों के लिए प्रमुख ठहराव।',
  },
  {
    id: 'renusagar-power-division',
    landmark: 'Renusagar Power Division & Hindalco Colony',
    hindiLandmark: 'रेणुसागर पावर डिवीजन एवं हिंडाल्को कॉलोनी',
    distance: '~4.5 km',
    driveTime: '8–10 Mins Drive',
    category: 'Power & Industrial Hub',
    verificationStatus: 'VERIFIED_OWNER',
    sourceNote: 'Anpara–Renusagar Corridor',
    description:
      'Smooth highway access along the Anpara–Renusagar industrial corridor.',
    hindiDescription:
      'अनपरा-रेणुसागर औद्योगिक कॉरिडोर पर सुगम सड़क संपर्क।',
  },
  {
    id: 'bina-eco-park',
    landmark: 'Chandra Shekhar Azad Eco Park, Bina',
    hindiLandmark: 'चंद्रशेखर आज़ाद इको पार्क, बीना',
    distance: '~10–11 Min Drive',
    driveTime: 'Via Anpara–Bina Road',
    category: 'Regional Park & Recreation',
    verificationStatus: 'VERIFIED_PUBLIC',
    sourceNote: 'Google Hotels Location Summary',
    description:
      'Popular regional green park and family landmark in Bina, approximately a 10 to 11 minute drive from the hotel.',
    hindiDescription:
      'बीना स्थित लोकप्रिय इको पार्क, होटल से लगभग 10 से 11 मिनट की ड्राइव पर।',
  },
];
