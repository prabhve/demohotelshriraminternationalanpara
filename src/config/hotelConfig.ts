/**
 * Central Verified Configuration & Single Source of Truth for
 * Hotel Shri Ram International – Anpara, Sonbhadra, Uttar Pradesh (231225).
 *
 * STRICT IDENTITY RULE:
 * Never substitute or blend contact numbers, addresses, or data from similarly named hotels in Varanasi.
 */

export const HOTEL_CONFIG = {
  name: 'Hotel Shri Ram International',
  alternateName: 'Hotel Sriram International',
  hindiName: 'होटल श्री राम इंटरनेशनल',
  tagline: 'Your Stay, Made Comfortable.',
  hindiTagline: 'आपका ठहराव, आरामदायक और विश्वसनीय।',
  address: {
    street: 'Auri More, Near Police Station, NH-75',
    locality: 'Anpara',
    district: 'Sonbhadra',
    state: 'Uttar Pradesh',
    postalCode: '231225',
    country: 'India',
    full: 'Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh – 231225, India',
    hindiFull: 'औड़ी मोड़, पुलिस स्टेशन के पास, एनएच-75, अनपरा, सोनभद्र, उत्तर प्रदेश – 231225, भारत',
  },
  coordinates: {
    lat: 24.2076875,
    lng: 82.7676875,
  },
  contact: {
    // Single configurable setting for WhatsApp booking destination
    whatsappNumberDigits:
      import.meta.env.VITE_HOTEL_WHATSAPP_NUMBER || '919598614567',
    mobileDisplay: '+91 95986 14567',
    mobileTel: '+919598614567',
    landlineDisplay: import.meta.env.VITE_HOTEL_LANDLINE || '05446 274049',
    landlineTel: '+915446274049',
    email:
      import.meta.env.VITE_HOTEL_EMAIL ||
      'hotelsriraminternational2009@gmail.com',
    officialWebsite: 'https://www.hotelshriraminternational.com/',
    googleMapsPlaceUrl:
      'https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.2076875,82.7676875,17z/',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=24.2076875,82.7676875',
  },
  verifiedProximity: [
    {
      landmark: 'Anpara Police Station (Auri More)',
      hindiLandmark: 'अनपरा पुलिस स्टेशन (औड़ी मोड़)',
      distance: 'Adjacent / Walking Distance',
      category: 'Civic Landmark',
    },
    {
      landmark: 'Anpara Railway Station',
      hindiLandmark: 'अनपरा रेलवे स्टेशन',
      distance: 'Approx. 1.0 km',
      category: 'Rail Transit',
    },
    {
      landmark: 'Sri Durasini Mata Mandir',
      hindiLandmark: 'श्री दुरासिनी माता मंदिर',
      distance: 'Nearby Local Landmark',
      category: 'Cultural & Spiritual',
    },
    {
      landmark: 'Anpara Thermal Power Station & NCL Projects',
      hindiLandmark: 'अनपरा थर्मल पावर स्टेशन एवं एनसीएल परियोजनाएं',
      distance: 'Direct NH-75 Corridor Access',
      category: 'Industrial Hub',
    },
  ],
  verifiedFacilities: [
    {
      id: 'ac-rooms',
      title: 'Air-Conditioned & Heated Rooms',
      hindiTitle: 'वातानुकूलित एवं हीटर युक्त कमरे',
      description:
        'Well-furnished guest rooms equipped with air conditioning for summer months and room heaters for winter stays in Sonbhadra.',
      hindiDescription:
        'गर्मी के लिए एयर कंडीशनिंग और सर्दियों के लिए रूम हीटर से सुसज्जित आरामदायक कमरे।',
      verificationStatus: 'Confirmed via Public Property Listings',
    },
    {
      id: 'attached-bath',
      title: 'Attached Bathroom with Hot & Cold Water',
      hindiTitle: 'गर्म और ठंडे पानी के साथ अटैच बाथरूम',
      description:
        'Private en-suite bathrooms in guest rooms with continuous hot and cold running water.',
      hindiDescription:
        'निरंतर गर्म और ठंडे पानी की सुविधा के साथ निजी अटैच बाथरूम।',
      verificationStatus: 'Confirmed via Public Property Listings',
    },
    {
      id: 'dining',
      title: 'On-Site Multicuisine Restaurant',
      hindiTitle: 'मल्टी-कुज़ीन रेस्तरां एवं डाइनिंग',
      description:
        'In-house multicuisine dining serving vegetarian and non-vegetarian North Indian and regional dishes with generous portions.',
      hindiDescription:
        'शाकाहारी और मांसाहारी उत्तर भारतीय व्यंजनों के साथ इन-हाउस मल्टी-कुज़ीन रेस्तरां।',
      verificationStatus: 'Confirmed via Public Property Listings',
    },
    {
      id: 'parking',
      title: 'On-Site Guest Parking & Security',
      hindiTitle: 'परिसर में पार्किंग और सुरक्षा',
      description:
        'Dedicated parking space at Auri More along NH-75 with property security for private and corporate vehicles.',
      hindiDescription:
        'एनएच-75 औड़ी मोड़ पर निजी और कॉर्पोरेट वाहनों के लिए सुरक्षित पार्किंग सुविधा।',
      verificationStatus: 'Confirmed via Public Property Listings',
    },
    {
      id: 'tv-entertainment',
      title: 'In-Room Television & Seating',
      hindiTitle: 'टेलीविज़न और बैठने की व्यवस्था',
      description:
        'Rooms feature television units and practical work/seating furniture for business and transit travellers.',
      hindiDescription:
        'व्यापारिक और पारिवारिक यात्रियों के लिए कमरों में टेलीविज़न और बैठने की सुविधा।',
      verificationStatus: 'Confirmed via Public Property Listings',
    },
    {
      id: 'events-bar',
      title: 'Ground-Floor Bar & Event Space',
      hindiTitle: 'ग्राउंड-फ्लोर बार एवं बैंक्वेट सुविधा',
      description:
        'Public directories document a ground-floor bar/lounge and banquet/event hosting capabilities (confirm availability directly via WhatsApp).',
      hindiDescription:
        'ग्राउंड-फ्लोर बार/लाउंज और बैंक्वेट/इवेंट की सुविधा (व्हाट्सएप के माध्यम से उपलब्धता सुनिश्चित करें)।',
      verificationStatus: 'Listed in Directories – Confirm Timing with Reception',
    },
  ],
  roomPreferences: [
    {
      id: 'Standard Air-Conditioned Room',
      label: 'Standard Air-Conditioned Room',
      hindiLabel: 'स्टैंडर्ड एसी रूम (Standard AC Room)',
      verifiedFeatures: 'Air Conditioning · Room Heater · TV · Attached Bath (Hot/Cold Water)',
      note: 'Tariff & availability shared directly via WhatsApp quotation.',
    },
    {
      id: 'Business / Executive Stay Enquiry',
      label: 'Business / Executive Stay Enquiry',
      hindiLabel: 'बिज़नेस / एग्जीक्यूटिव स्टे (Business Stay)',
      verifiedFeatures: 'Convenient NH-75 Access · On-Site Parking · Dining Support',
      note: 'Ideal for power project visitors, engineers, and corporate guests in Anpara.',
    },
    {
      id: 'Family / Multi-Guest Accommodation',
      label: 'Family / Multi-Guest Accommodation',
      hindiLabel: 'फैमिली / ग्रुप रूम (Family Accommodation)',
      verifiedFeatures: 'Spacious Furnished Setup · Multicuisine Restaurant Access · Parking',
      note: 'Enquire for interconnected or multi-bed room options.',
    },
    {
      id: 'General Room Availability Enquiry',
      label: 'General Room Availability Enquiry',
      hindiLabel: 'सामान्य कमरा पूछताछ (General Room Enquiry)',
      verifiedFeatures: 'Front Desk Recommends Best Available Option for Your Dates',
      note: 'Direct consultation with Hotel Shri Ram International reception.',
    },
  ],
  stayPurposes: [
    { id: 'Normal Room Booking', label: 'Normal Room Booking' },
    { id: 'Business / Power Project Visit', label: 'Business / Power Project Visit' },
    { id: 'Family Stay', label: 'Family Stay' },
    { id: 'Group / Event Booking Enquiry', label: 'Group / Event Booking Enquiry' },
    { id: 'General Accommodation Enquiry', label: 'General Accommodation Enquiry' },
  ],
};

export interface BookingEnquiryFormValues {
  guestName: string;
  mobile: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  roomPreference: string;
  stayPurpose: string;
  specialRequests: string;
  privacyConsent: boolean;
}

/**
 * Dynamically constructs a clean, structured WhatsApp reservation enquiry message
 * tailored to the guest's exact form values and stay purpose.
 */
export function buildWhatsAppEnquiryMessage(values: BookingEnquiryFormValues): string {
  const purposeHeaderMap: Record<string, string> = {
    'Normal Room Booking': 'I would like to enquire about a room reservation.',
    'Business / Power Project Visit':
      'I am visiting Anpara for official/business work and would like to enquire about corporate room accommodation.',
    'Family Stay':
      'I am planning a family visit to Anpara and would like to enquire about comfortable family room options.',
    'Group / Event Booking Enquiry':
      'I would like to enquire about a multi-room group stay / event accommodation at your property.',
    'General Accommodation Enquiry':
      'I would like to check general room availability and tariff details for an upcoming stay.',
  };

  const introLine =
    purposeHeaderMap[values.stayPurpose] ||
    'I would like to enquire about a room reservation.';

  const lines: string[] = [
    'Hello Hotel Shri Ram International Team (Auri More, Anpara),',
    '',
    introLine,
    '',
    `Guest Name: ${values.guestName.trim()}`,
    `Mobile: ${values.mobile.trim()}`,
  ];

  if (values.email.trim()) {
    lines.push(`Email: ${values.email.trim()}`);
  }

  lines.push(
    `Check-in Date: ${values.checkIn}`,
    `Check-out Date: ${values.checkOut}`,
    `Adults: ${values.adults}`,
    `Children: ${values.children}`,
    `Rooms Required: ${values.rooms}`,
    `Room Preference: ${values.roomPreference}`,
    `Purpose of Stay: ${values.stayPurpose}`
  );

  if (values.specialRequests.trim()) {
    lines.push('', 'Special Requests:', values.specialRequests.trim());
  }

  lines.push(
    '',
    'Kindly share the available room options, applicable rates, and booking confirmation details.',
    '',
    'Thank you.'
  );

  return lines.join('\n');
}

/**
 * Generates the official WhatsApp Click-to-Chat URL using the central configured number.
 */
export function buildWhatsAppClickToChatUrl(message: string): string {
  const cleanDigits = HOTEL_CONFIG.contact.whatsappNumberDigits.replace(/[^0-9]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
