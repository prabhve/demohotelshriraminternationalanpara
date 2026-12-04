/**
 * Central Facilities & Amenities Catalog
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 */

import { FactVerificationStatus } from './source-registry';

export type FacilityCategoryGroup =
  | 'Accommodation'
  | 'Dining & Refreshments'
  | 'Events & Meetings'
  | 'Connectivity & Convenience'
  | 'Guest Support & Safety';

export interface CategorizedFacilityItem {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  hindiDescription: string;
  category: string;
  categoryGroup: FacilityCategoryGroup;
  verificationStatus: FactVerificationStatus;
  statusLabel: string;
  canAppearPublicly: boolean;
  enquiryType:
    | 'ROOM_BOOKING'
    | 'DINING_ENQUIRY'
    | 'BANQUET_EVENT'
    | 'CORPORATE_STAY'
    | 'GENERAL_CONTACT';
  enquiryCtaLabel: string;
}

export const FACILITIES_CATALOG: CategorizedFacilityItem[] = [
  {
    id: 'ac-rooms',
    title: '40 Furnished Air-Conditioned Guest Rooms',
    hindiTitle: '40 सुसज्जित वातानुकूलित अतिथि कमरे',
    description:
      '40 furnished air-conditioned guest rooms across 3 elevator-equipped floors with split AC, attached private bathroom, flat-screen TV, and daily housekeeping.',
    hindiDescription:
      'लिफ्ट युक्त 3 मंजिला भवन में स्प्लिट एसी, अटैच्ड बाथरूम और टीवी के साथ 40 वातानुकूलित कमरे।',
    category: 'Stay Comfort',
    categoryGroup: 'Accommodation',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: '40 AC Rooms',
    canAppearPublicly: true,
    enquiryType: 'ROOM_BOOKING',
    enquiryCtaLabel: 'Check Room Availability',
  },
  {
    id: 'dining-restaurant',
    title: 'In-House Multicuisine Restaurant & Room Service',
    hindiTitle: 'इन-हाउस मल्टीकुज़ीन रेस्तरां एवं रूम सर्विस',
    description:
      'On-site multicuisine restaurant serving freshly prepared North Indian, Tandoor, and Chinese vegetarian and non-vegetarian meals along with in-room dining.',
    hindiDescription:
      'उत्तर भारतीय, तंदूर और चाइनीज़ शाकाहारी व मांसाहारी भोजन तथा रूम सर्विस।',
    category: 'Dining',
    categoryGroup: 'Dining & Refreshments',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: 'Daily 07:30 AM – 10:30 PM',
    canAppearPublicly: true,
    enquiryType: 'DINING_ENQUIRY',
    enquiryCtaLabel: 'Reserve Dining / Group Meal',
  },
  {
    id: 'platinum-cafe',
    title: 'Ground-Floor Platinum Cafe Canopy',
    hindiTitle: 'ग्राउंड-फ्लोर प्लैटिनम कैफे',
    description:
      'Ground-floor cafe entrance at Auri More serving freshly brewed masala tea, hot coffee, cold beverages, and quick refreshments.',
    hindiDescription:
      'औड़ी मोड़ मुख्य प्रवेश द्वार पर चाय, कॉफी और हल्के जलपान के लिए प्लैटिनम कैफे।',
    category: 'Cafe & Refreshments',
    categoryGroup: 'Dining & Refreshments',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: 'Ground-Floor Frontage',
    canAppearPublicly: true,
    enquiryType: 'DINING_ENQUIRY',
    enquiryCtaLabel: 'Enquire About Refreshments',
  },
  {
    id: 'hills-bar-lounge',
    title: 'Hills Bar & Indoor Lounge',
    hindiTitle: 'हिल्स बार एवं इनडोर लाउंज',
    description:
      'Climate-controlled indoor bar and lounge counter paired with tandoori and Indo-Chinese starters for evening relaxation.',
    hindiDescription:
      'शाम के विश्राम के लिए वातानुकूलित इनडोर हिल्स बार एवं लाउंज।',
    category: 'Lounge',
    categoryGroup: 'Dining & Refreshments',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: '11:00 AM – 11:00 PM',
    canAppearPublicly: true,
    enquiryType: 'DINING_ENQUIRY',
    enquiryCtaLabel: 'Enquire with Lounge Desk',
  },
  {
    id: 'banquet-conference-hall',
    title: 'Indoor Air-Conditioned Banquet & Conference Hall',
    hindiTitle: 'इनडोर वातानुकूलित बैंक्वेट एवं कॉन्फ्रेंस हॉल',
    description:
      'Indoor event venue with raised stage, air conditioning, upholstered seating, and in-house buffet catering for weddings, engagements, birthdays, and seminars.',
    hindiDescription:
      'विवाह, सगाई, जन्मदिन और कॉर्पोरेट सेमिनार के लिए स्टेज और कैटरिंग युक्त इनडोर बैंक्वेट हॉल।',
    category: 'Events & Conferences',
    categoryGroup: 'Events & Meetings',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: 'Stage & In-House Catering',
    canAppearPublicly: true,
    enquiryType: 'BANQUET_EVENT',
    enquiryCtaLabel: 'Request Banquet Quote',
  },
  {
    id: 'elevator-power-backup',
    title: 'Passenger Elevator & 24-Hour Power Backup',
    hindiTitle: 'यात्री लिफ्ट एवं 24 घंटे जनरेटर पावर बैकअप',
    description:
      'Passenger elevator connecting all three floors alongside 24-hour generator backup for uninterrupted air conditioning, lighting, and event operations.',
    hindiDescription:
      'तीनों मंजिलों को जोड़ने वाली यात्री लिफ्ट और निर्बाध बिजली के लिए 24 घंटे जनरेटर बैकअप।',
    category: 'Infrastructure',
    categoryGroup: 'Guest Support & Safety',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: '3 Floors · 24×7 Backup',
    canAppearPublicly: true,
    enquiryType: 'ROOM_BOOKING',
    enquiryCtaLabel: 'Book Your Stay',
  },
  {
    id: 'front-desk-laundry',
    title: '24-Hour Front Desk, Laundry & Corporate Billing',
    hindiTitle: '24 घंटे फ्रंट डेस्क, लॉन्ड्री एवं कॉर्पोरेट बिलिंग',
    description:
      'Round-the-clock reception desk (Check-In 11:00 AM · Check-Out 11:30 AM) offering same-day laundry service and GST invoicing for corporate stays.',
    hindiDescription:
      '24 घंटे रिसेप्शन डेस्क, लॉन्ड्री सेवा और कॉर्पोरेट यात्रियों के लिए जीएसटी बिलिंग सहायता।',
    category: 'Reception & Business',
    categoryGroup: 'Guest Support & Safety',
    verificationStatus: 'VERIFIED_OWNER',
    statusLabel: '24×7 Front Desk',
    canAppearPublicly: true,
    enquiryType: 'CORPORATE_STAY',
    enquiryCtaLabel: 'Corporate Stay Enquiry',
  },
  {
    id: 'free-parking',
    title: 'Complimentary On-Site Forecourt Parking',
    hindiTitle: 'निःशुल्क ऑन-साइट वाहन पार्किंग',
    description:
      'Free on-site vehicle parking within our gated forecourt at Auri More, directly accessible off National Highway 75.',
    hindiDescription:
      'औड़ी मोड़ (एनएच-75) स्थित होटल परिसर में मेहमानों के वाहनों के लिए निःशुल्क पार्किंग।',
    category: 'Arrival & Transit',
    categoryGroup: 'Connectivity & Convenience',
    verificationStatus: 'VERIFIED_PUBLIC',
    statusLabel: 'Free On-Site Parking',
    canAppearPublicly: true,
    enquiryType: 'ROOM_BOOKING',
    enquiryCtaLabel: 'Get Directions & Book',
  },
  {
    id: 'free-wifi',
    title: 'Complimentary High-Speed Wi-Fi',
    hindiTitle: 'निःशुल्क हाई-स्पीड वाई-फाई',
    description:
      'Complimentary wireless internet connectivity across guest rooms and public areas for corporate and leisure travellers.',
    hindiDescription:
      'अतिथि कमरों और परिसर में व्यावसायिक व पारिवारिक यात्रियों के लिए निःशुल्क वाई-फाई।',
    category: 'Connectivity',
    categoryGroup: 'Connectivity & Convenience',
    verificationStatus: 'VERIFIED_PUBLIC',
    statusLabel: 'Free Wi-Fi',
    canAppearPublicly: true,
    enquiryType: 'CORPORATE_STAY',
    enquiryCtaLabel: 'Enquire for Business Stay',
  },
];
