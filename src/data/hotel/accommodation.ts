/**
 * Central Accommodation Categories, Room Descriptions, Photographs & Tariff Configuration
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * FUTURE EDITABILITY:
 * To update room categories, descriptions, photographs, occupancy, inclusions, or nightly tariffs,
 * edit `APPROVED_ACCOMMODATION_UNITS` in this single file. All pages, modals, booking forms,
 * WhatsApp templates, emails, and Schema.org structured data read directly from this array.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export interface ApprovedAccommodationUnit {
  id: string;
  categoryTag: 'Guest Rooms' | 'Business & Corporate' | 'Family & Group';
  label: string;
  hindiLabel: string;
  subtitle: string;
  hindiSubtitle: string;
  verificationStatus: 'VERIFIED_PUBLIC' | 'VERIFIED_OWNER' | 'DIRECTORY_REPORTED';
  occupancy: string;
  bedding: string;
  climateControl: string;
  verifiedFeatures: string;
  description: string;
  hindiDescription: string;
  imageSrc: string;
  imageAlt: string;
  inclusions: string[];
  /**
   * Optional numeric base tariff in INR. Keep null when using seasonal/direct reception quotes,
   * or set a number (e.g. 1800) to automatically display fixed INR pricing across the site.
   */
  baseTariffInr: number | null;
  tariffStatusLabel: string;
  ownerVerificationNote: string;
}

export const ACCOMMODATION_FACTS = {
  airConditionedAccommodation: {
    fieldName: 'airConditionedAccommodation',
    value: '40 Furnished Air-Conditioned Guest Rooms across 3 Floors',
    source: 'Approved Hotel Management Configuration & Property Photography',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      '40 air-conditioned guest rooms across three floors served by passenger elevator, 24-hour front desk, and backup power.',
  } satisfies PropertyFactRecord<string>,

  roomTariffs: {
    fieldName: 'roomTariffs',
    value: 'Direct Front-Desk Tariff & Corporate Rate Card Available on Enquiry',
    source: 'Approved Hotel Management Tariff Policy',
    sourceUrl: null,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Seasonal, corporate long-stay, and multi-room event tariffs are shared directly by reception via WhatsApp (+91 95986 14567) or telephone (05446 274049).',
  } satisfies PropertyFactRecord<string>,
} as const;

export const APPROVED_ACCOMMODATION_UNITS: ApprovedAccommodationUnit[] = [
  {
    id: 'ac-double-room',
    categoryTag: 'Guest Rooms',
    label: 'Furnished Air-Conditioned Double Room',
    hindiLabel: 'सुसज्जित वातानुकूलित डबल रूम (AC Double Room)',
    subtitle:
      'Well-Appointed AC Guest Room · 40-Room Three-Storey Property with Elevator & 24-Hour Front Desk',
    hindiSubtitle:
      'औड़ी मोड़, अनपरा स्थित 40 कमरों वाले तीन मंजिला होटल में लिफ्ट और 24 घंटे रिसेप्शन के साथ सुसज्जित एसी डबल रूम',
    verificationStatus: 'VERIFIED_OWNER',
    occupancy: 'Up to 2 Adults & 1 Child (Extra Bed Available on Request)',
    bedding: 'Comfortable Double Bed with Fresh Linens & Pillows',
    climateControl: 'Air-Conditioned Room with Ceiling Fan & Ventilation',
    verifiedFeatures:
      'Double Bed · Air Conditioning · Television · Bedside Intercom · Attached Bathroom (Hot & Cold Water) · Free Wi-Fi · Room Service',
    description:
      'Designed for comfort and convenience at Auri More, NH-75, Anpara, our Furnished Air-Conditioned Double Rooms feature a spacious double bed, warm wood-trimmed windows with full curtains, in-room television, bedside intercom telephone, wardrobe storage, and an attached bathroom with hot and cold running water. Served by a passenger elevator across all three floors, complimentary Wi-Fi, 24-hour power backup, and in-room dining from our on-site kitchen.',
    hindiDescription:
      'औड़ी मोड़, एनएच-75, अनपरा में स्थित हमारे सुसज्जित वातानुकूलित डबल रूम में आरामदायक डबल बेड, टेलीविज़न, बेडसाइड इंटरकॉम टेलीफोन, अलमारी, अटैच्ड बाथरूम (गर्म और ठंडा पानी), निःशुल्क वाई-फाई और रूम सर्विस उपलब्ध है।',
    imageSrc: '/assets/hotel/rooms/guest-room-main.jpg',
    imageAlt:
      'Furnished Air-Conditioned Double Room interior at Hotel Shri Ram International, Anpara showing double bed, television, and bedside intercom',
    inclusions: [
      'Comfortable Double Bed with Fresh Linens & Cushioned Headboard',
      'Air Conditioning & Ceiling Fan with Power Backup Support',
      'In-Room Television & Direct Bedside Reception Intercom',
      'Attached Private Bathroom with Hot & Cold Running Water',
      'Complimentary Wi-Fi Internet & On-Site Forecourt Parking',
      'In-Room Dining (Room Service) & Same-Day Laundry Support',
    ],
    baseTariffInr: null,
    tariffStatusLabel: 'Direct Reception Tariff · Best Rate on Enquiry',
    ownerVerificationNote:
      'Approved room specification for Hotel Shri Ram International, Auri More, Anpara. Check-in: 11:00 AM · Check-out: 11:30 AM.',
  },
  {
    id: 'corporate-transit-room',
    categoryTag: 'Business & Corporate',
    label: 'Corporate & Power-Project Executive Stay (AC Room)',
    hindiLabel: 'कॉर्पोरेट एवं पावर-प्रोजेक्ट एग्जीक्यूटिव एसी रूम',
    subtitle:
      'Tailored for Engineers, Consultants & Officials Visiting Anpara Thermal Power Station, Renusagar & NCL Projects',
    hindiSubtitle:
      'अनपरा थर्मल पावर स्टेशन, रेनुसागर और एनसीएल परियोजनाओं के अधिकारियों व इंजीनियरों के लिए विशेष व्यवस्था',
    verificationStatus: 'VERIFIED_OWNER',
    occupancy: 'Single or Double Executive Occupancy (Multi-Room Project Blocks Available)',
    bedding: 'Double Bed Configuration with Bedside Intercom & Workspace Lighting',
    climateControl: 'Air-Conditioned Room with 24-Hour Generator Power Backup',
    verifiedFeatures:
      'AC Guest Room · High-Speed Wi-Fi · Corporate / GST Billing Support · Early Morning Breakfast & Laundry · Station Cab Coordination',
    description:
      'Ideal for engineers, auditors, vendor teams, and officials visiting Anpara Thermal Power Station, Hindalco Renusagar, Bina, and NCL coal projects. Guests enjoy quiet air-conditioned rooms across our three-storey elevator-equipped building, prompt laundry turnaround, early-morning breakfast and room service, corporate invoice billing support, and quick cab coordination to Anpara Railway Station (~1.0 km).',
    hindiDescription:
      'अनपरा पावर प्रोजेक्ट, रेनुसागर और एनसीएल आने वाले अधिकारियों व इंजीनियरों के लिए शांत एसी कमरे, तेज़ वाई-फाई, कॉर्पोरेट बिलिंग सहायता, लॉन्ड्री और रेलवे स्टेशन कैब सुविधा उपलब्ध है।',
    imageSrc: '/assets/hotel/rooms/guest-room-main.jpg',
    imageAlt:
      'Air-conditioned guest room for corporate and power project visitors at Hotel Shri Ram International, Anpara',
    inclusions: [
      'Furnished Air-Conditioned Room with Elevator Access across 3 Floors',
      'Corporate Invoice & Company Billing Support at Reception',
      'Complimentary Wi-Fi & Uninterrupted Power Backup',
      'Prompt Laundry & Ironing Service for Business Stays',
      'Early Breakfast & In-Room Dining from On-Site Restaurant',
      'Anpara Railway Station (~1.0 km) Pickup & Drop Coordination',
    ],
    baseTariffInr: null,
    tariffStatusLabel: 'Corporate & Long-Stay Tariff on Enquiry',
    ownerVerificationNote:
      'Approved corporate and extended project-stay configuration at Hotel Shri Ram International, Anpara.',
  },
  {
    id: 'family-group-stay-room',
    categoryTag: 'Family & Group',
    label: 'Family & Event Group Multi-Room Stay (AC Rooms)',
    hindiLabel: 'पारिवारिक एवं समारोह समूह ठहराव (Multi-Room AC Stay)',
    subtitle:
      'Coordinated Adjacent Air-Conditioned Rooms for Families, Wedding Guests & Group Travellers at Auri More',
    hindiSubtitle:
      'परिवारों, विवाह मेहमानों और समूह यात्रियों के लिए एक ही मंजिल पर समन्वित वातानुकूलित कमरे',
    verificationStatus: 'VERIFIED_OWNER',
    occupancy: 'Flexible Family & Multi-Room Group Allocation across 40 AC Rooms',
    bedding: 'Double Bed Rooms with Extra Mattress / Bedding Support on Request',
    climateControl: 'Full Air Conditioning & Elevator Access for Senior Family Members',
    verifiedFeatures:
      'Adjacent Room Allocation · Elevator Access · Gated Forecourt Parking · Group Dining & Banquet Coordination',
    description:
      'Travelling with family along NH-75 or hosting a wedding, engagement, or celebration in our indoor banquet hall? Our front desk coordinates adjacent air-conditioned rooms on the same floor across our 40-room inventory, complete with passenger elevator convenience for elders, gated forecourt parking, extra bedding on request, and customized group meal packages at our on-site restaurant.',
    hindiDescription:
      'पारिवारिक यात्रा या बैंक्वेट समारोहों के मेहमानों के लिए हमारे 40 वातानुकूलित कमरों में से एक ही मंजिल पर आसपास के कमरों का आवंटन, बुजुर्गों के लिए लिफ्ट सुविधा, सुरक्षित पार्किंग और समूह भोजन की व्यवस्था उपलब्ध है।',
    imageSrc: '/assets/hotel/rooms/guest-room-main.jpg',
    imageAlt:
      'Family and group air-conditioned room accommodation at Hotel Shri Ram International, Anpara',
    inclusions: [
      'Same-Floor / Adjacent Air-Conditioned Room Allocation for Families',
      'Passenger Elevator Access across All 3 Guest Floors',
      'Extra Bed / Mattress Arrangement Available on Request',
      'Child-Friendly Environment & Gated Forecourt Vehicle Parking',
      'Custom Group Breakfast, Lunch & Dinner Packages Available',
      'Direct Coordination with Indoor Banquet & Function Hall',
    ],
    baseTariffInr: null,
    tariffStatusLabel: 'Family & Group Block Rates on Enquiry',
    ownerVerificationNote:
      'Approved family and event group room-block option at Hotel Shri Ram International, Anpara.',
  },
];
