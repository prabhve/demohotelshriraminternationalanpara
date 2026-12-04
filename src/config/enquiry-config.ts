/**
 * Central Enquiry Categories, Operational Feature Flags, Room & Stay Purpose Definitions,
 * and Optional Owner-Managed Tariff Configuration
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 */

export type EnquiryCategory =
  | 'ROOM_BOOKING'
  | 'DINING_ENQUIRY'
  | 'CAFE_ENQUIRY'
  | 'BANQUET_EVENT'
  | 'CORPORATE_STAY'
  | 'GENERAL_CONTACT';

export interface EnquiryCategoryMeta {
  id: EnquiryCategory;
  label: string;
  hindiLabel: string;
  shortLabel: string;
  description: string;
  enabled: boolean;
  requiresOwnerConfirmationNote?: string;
}

/**
 * Owner-Managed Service & Venue Feature Flags.
 * Note: Cafe-specific separate booking (CAFE_ENQUIRY) is kept disabled by default until
 * management confirms whether Platinum Cafe is hotel-operated or an independent tenant.
 */
export const HOTEL_SERVICE_FLAGS = {
  roomBookingEnabled: true,
  corporateStayEnabled: true,
  diningEnabled: true,
  diningReservationsEnabled: true,
  /**
   * Set cafeEnabled to true ONLY after management confirms Platinum Cafe is directly
   * operated by the hotel reception desk for online table enquiries.
   */
  cafeEnabled:
    process.env.NEXT_PUBLIC_PLATINUM_CAFE_ENQUIRY_ENABLED === 'true',
  barLoungeEnabled: true,
  banquetEnabled: true,
  eventEnquiriesEnabled: true,
  generalContactEnabled: true,
} as const;

export const ENQUIRY_CATEGORIES: Record<EnquiryCategory, EnquiryCategoryMeta> = {
  ROOM_BOOKING: {
    id: 'ROOM_BOOKING',
    label: 'Room Stay Enquiry',
    hindiLabel: 'कमरा आरक्षण पूछताछ',
    shortLabel: 'Room Stay',
    description:
      'Enquire about room availability and current tariff for individual, family, or transit stays at Auri More, Anpara.',
    enabled: HOTEL_SERVICE_FLAGS.roomBookingEnabled,
  },
  CORPORATE_STAY: {
    id: 'CORPORATE_STAY',
    label: 'Corporate & Project Stay',
    hindiLabel: 'कॉर्पोरेट एवं प्रोजेक्ट ठहराव',
    shortLabel: 'Corporate Stay',
    description:
      'Multi-room or extended-stay enquiry for officials and engineers visiting Anpara Thermal Power Station, Renusagar, and NCL projects.',
    enabled: HOTEL_SERVICE_FLAGS.corporateStayEnabled,
  },
  DINING_ENQUIRY: {
    id: 'DINING_ENQUIRY',
    label: 'Dining & Group Meal Enquiry',
    hindiLabel: 'डाइनिंग एवं समूह भोजन पूछताछ',
    shortLabel: 'Dining Enquiry',
    description:
      'Enquire with reception regarding in-house restaurant dining, group meals, or resident meal arrangements.',
    enabled:
      HOTEL_SERVICE_FLAGS.diningEnabled &&
      HOTEL_SERVICE_FLAGS.diningReservationsEnabled,
  },
  CAFE_ENQUIRY: {
    id: 'CAFE_ENQUIRY',
    label: 'Platinum Cafe Enquiry',
    hindiLabel: 'प्लैटिनम कैफे पूछताछ',
    shortLabel: 'Platinum Cafe',
    description:
      'Enquire regarding ground-floor Platinum Cafe refreshment service (active only when confirmed hotel-operated).',
    enabled: HOTEL_SERVICE_FLAGS.cafeEnabled,
    requiresOwnerConfirmationNote:
      'Pending owner confirmation on whether Platinum Cafe is directly hotel-operated or an independent tenant.',
  },
  BANQUET_EVENT: {
    id: 'BANQUET_EVENT',
    label: 'Banquet & Event Hall Enquiry',
    hindiLabel: 'बैंक्वेट एवं समारोह हॉल पूछताछ',
    shortLabel: 'Banquet & Events',
    description:
      'Request availability and custom quotation for the indoor air-conditioned banquet & conference hall.',
    enabled:
      HOTEL_SERVICE_FLAGS.banquetEnabled &&
      HOTEL_SERVICE_FLAGS.eventEnquiriesEnabled,
  },
  GENERAL_CONTACT: {
    id: 'GENERAL_CONTACT',
    label: 'General Reception Enquiry',
    hindiLabel: 'सामान्य रिसेप्शन पूछताछ',
    shortLabel: 'General Contact',
    description:
      'Send a general question, directions request, or callback message to the Hotel Shri Ram International front desk.',
    enabled: HOTEL_SERVICE_FLAGS.generalContactEnabled,
  },
};

export function getActiveEnquiryCategories(): EnquiryCategoryMeta[] {
  return (Object.values(ENQUIRY_CATEGORIES) as EnquiryCategoryMeta[]).filter(
    (cat) => cat.enabled
  );
}

/**
 * Distinct Stay Purpose options for Room & Corporate enquiries (Part 9).
 * These are stay purposes, NOT physical room categories.
 */
export type StayPurposeId =
  | 'Individual Stay'
  | 'Family Stay'
  | 'Business / Corporate Stay'
  | 'Group Stay'
  | 'Event Stay';

export interface StayPurposeOption {
  id: StayPurposeId;
  label: string;
  hindiLabel: string;
  description: string;
}

export const STAY_PURPOSE_OPTIONS: StayPurposeOption[] = [
  {
    id: 'Individual Stay',
    label: 'Individual Stay',
    hindiLabel: 'एकल / व्यक्तिगत ठहराव',
    description: 'Solo or couple travel stay at Auri More, Anpara.',
  },
  {
    id: 'Family Stay',
    label: 'Family Stay',
    hindiLabel: 'पारिवारिक ठहराव',
    description: 'Family travel, local temple visits, or regional transit stay.',
  },
  {
    id: 'Business / Corporate Stay',
    label: 'Business / Corporate Stay',
    hindiLabel: 'व्यावसायिक / कॉर्पोरेट ठहराव',
    description:
      'Official visit to Anpara Thermal Power Station, Renusagar, or NCL projects.',
  },
  {
    id: 'Group Stay',
    label: 'Group Stay',
    hindiLabel: 'समूह ठहराव (Multi-Room)',
    description: 'Coordinated multiple guest rooms for travelling groups.',
  },
  {
    id: 'Event Stay',
    label: 'Event Stay',
    hindiLabel: 'समारोह / बैंक्वेट अतिथि ठहराव',
    description:
      'Room accommodation associated with a family celebration or banquet event.',
  },
];

/**
 * Optional Central Pricing & Tariff Configuration (Part 8).
 * Strictly avoids fabricated room or banquet prices.
 * When `amount` is null or `isVerifiedPricingAvailable` is false, the UI displays
 * "Enquire for Current Tariff" and asks reception to provide a quotation.
 */
export type TaxInclusionStatus = 'INCLUDED' | 'EXCLUDED' | 'UNCONFIRMED';

export interface ServicePricingConfig {
  serviceId: string;
  serviceName: string;
  category: EnquiryCategory;
  /**
   * Set `amount` in INR only after hotel management provides an approved written tariff.
   * Keep `null` while tariffs are unconfirmed.
   */
  amount: number | null;
  currency: 'INR';
  pricingUnit: 'PER_ROOM_PER_NIGHT' | 'PER_EVENT' | 'PER_PERSON' | 'CUSTOM_QUOTE';
  pricingBasisLabel: string;
  taxStatus: TaxInclusionStatus;
  taxRatePercent?: number | null;
  additionalFeesNote?: string | null;
  validFrom?: string | null;
  validUntil?: string | null;
  isVerifiedPricingAvailable: boolean;
}

export const SERVICE_PRICING_CONFIG: Record<string, ServicePricingConfig> = {
  'ac-double-room': {
    serviceId: 'ac-double-room',
    serviceName: 'Furnished Air-Conditioned Double Room',
    category: 'ROOM_BOOKING',
    amount: null,
    currency: 'INR',
    pricingUnit: 'PER_ROOM_PER_NIGHT',
    pricingBasisLabel: 'Per Room / Per Night',
    taxStatus: 'UNCONFIRMED',
    taxRatePercent: null,
    additionalFeesNote: null,
    validFrom: null,
    validUntil: null,
    isVerifiedPricingAvailable: false,
  },
  'indoor-banquet-hall': {
    serviceId: 'indoor-banquet-hall',
    serviceName: 'Indoor Air-Conditioned Banquet & Conference Hall',
    category: 'BANQUET_EVENT',
    amount: null,
    currency: 'INR',
    pricingUnit: 'CUSTOM_QUOTE',
    pricingBasisLabel: 'Custom Event Quotation',
    taxStatus: 'UNCONFIRMED',
    taxRatePercent: null,
    additionalFeesNote: null,
    validFrom: null,
    validUntil: null,
    isVerifiedPricingAvailable: false,
  },
};

export interface TariffCalculationSummary {
  isConfigured: boolean;
  displayBadge: string;
  unitPriceFormatted?: string;
  subtotalFormatted?: string;
  taxNote?: string;
  totalFormatted?: string;
  validityNote?: string;
  quotationRequestLine: string;
}

/**
 * Computes an accurate INR tariff breakdown ONLY when approved pricing is configured.
 * Otherwise returns a transparent "Enquire for Current Tariff" summary.
 */
export function calculateServiceTariffQuote(params: {
  serviceId: string;
  rooms?: number;
  nights?: number;
}): TariffCalculationSummary {
  const config = SERVICE_PRICING_CONFIG[params.serviceId];
  if (
    !config ||
    !config.isVerifiedPricingAvailable ||
    typeof config.amount !== 'number' ||
    config.amount <= 0
  ) {
    return {
      isConfigured: false,
      displayBadge: 'Enquire for Current Tariff',
      quotationRequestLine:
        'Tariff Quotation: Please share current room availability and applicable tariff rates.',
    };
  }

  const rooms = Math.max(1, params.rooms || 1);
  const nights = Math.max(1, params.nights || 1);
  const unitPrice = config.amount;
  const subtotal =
    config.pricingUnit === 'PER_ROOM_PER_NIGHT'
      ? unitPrice * rooms * nights
      : unitPrice;

  const formatInr = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  let total = subtotal;
  let taxNote = 'Applicable taxes to be confirmed by reception';

  if (config.taxStatus === 'INCLUDED') {
    taxNote = 'Inclusive of applicable taxes';
  } else if (
    config.taxStatus === 'EXCLUDED' &&
    typeof config.taxRatePercent === 'number' &&
    config.taxRatePercent > 0
  ) {
    const taxAmount = Math.round((subtotal * config.taxRatePercent) / 100);
    total = subtotal + taxAmount;
    taxNote = `Plus ${config.taxRatePercent}% GST (${formatInr(taxAmount)})`;
  } else if (config.taxStatus === 'EXCLUDED') {
    taxNote = 'Taxes extra as applicable';
  }

  const validityNote =
    config.validFrom && config.validUntil
      ? `Tariff valid from ${config.validFrom} to ${config.validUntil}`
      : undefined;

  return {
    isConfigured: true,
    displayBadge: `${formatInr(unitPrice)} (${config.pricingBasisLabel})`,
    unitPriceFormatted: formatInr(unitPrice),
    subtotalFormatted: formatInr(subtotal),
    taxNote,
    totalFormatted: formatInr(total),
    validityNote,
    quotationRequestLine: `Configured Tariff Estimate: ${formatInr(unitPrice)} x ${rooms} Room(s) x ${nights} Night(s) = ${formatInr(total)} (${taxNote}). Kindly confirm final availability.`,
  };
}
