/**
 * Central Enquiry Categories, Operational Feature Flags, Room & Stay Purpose Definitions,
 * and Owner-Editable Tariff Configuration
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Wired directly to `APPROVED_ACCOMMODATION_UNITS` in `src/data/hotel/accommodation.ts`.
 */

import { APPROVED_ACCOMMODATION_UNITS } from '../data/hotel';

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
}

export const HOTEL_SERVICE_FLAGS = {
  roomBookingEnabled: true,
  corporateStayEnabled: true,
  diningEnabled: true,
  diningReservationsEnabled: true,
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
      'Enquire about room availability and current tariff across our 40 air-conditioned guest rooms at Auri More, Anpara.',
    enabled: HOTEL_SERVICE_FLAGS.roomBookingEnabled,
  },
  CORPORATE_STAY: {
    id: 'CORPORATE_STAY',
    label: 'Corporate & Project Stay',
    hindiLabel: 'कॉर्पोरेट एवं प्रोजेक्ट ठहराव',
    shortLabel: 'Corporate Stay',
    description:
      'Multi-room or extended-stay enquiry with company billing for officials and engineers visiting Anpara Thermal Power Station, Renusagar, and NCL projects.',
    enabled: HOTEL_SERVICE_FLAGS.corporateStayEnabled,
  },
  DINING_ENQUIRY: {
    id: 'DINING_ENQUIRY',
    label: 'Dining, Cafe & Group Meal Enquiry',
    hindiLabel: 'डाइनिंग एवं समूह भोजन पूछताछ',
    shortLabel: 'Dining & Cafe',
    description:
      'Enquire regarding in-house multicuisine restaurant dining, Platinum Cafe refreshments, Hills Bar & Lounge, or group meal arrangements.',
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
      'Enquire regarding ground-floor Platinum Cafe refreshment service and group beverage orders.',
    enabled: HOTEL_SERVICE_FLAGS.cafeEnabled,
  },
  BANQUET_EVENT: {
    id: 'BANQUET_EVENT',
    label: 'Banquet & Event Hall Enquiry',
    hindiLabel: 'बैंक्वेट एवं समारोह हॉल पूछताछ',
    shortLabel: 'Banquet & Events',
    description:
      'Request availability and a tailored package quotation for our indoor air-conditioned banquet & conference hall.',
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
      'Send a general question, station pickup request, or callback message to our 24-hour front desk.',
    enabled: HOTEL_SERVICE_FLAGS.generalContactEnabled,
  },
};

export function getActiveEnquiryCategories(): EnquiryCategoryMeta[] {
  return (Object.values(ENQUIRY_CATEGORIES) as EnquiryCategoryMeta[]).filter(
    (cat) => cat.enabled
  );
}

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
    description: 'Family travel, local temple visits, or regional highway stay.',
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
    description: 'Coordinated multiple air-conditioned rooms for travelling groups.',
  },
  {
    id: 'Event Stay',
    label: 'Event Stay',
    hindiLabel: 'समारोह / बैंक्वेट अतिथि ठहराव',
    description:
      'Guest room blocks associated with a wedding, celebration, or banquet event.',
  },
];

export type TaxInclusionStatus = 'INCLUDED' | 'EXCLUDED' | 'UNCONFIRMED';

export interface ServicePricingConfig {
  serviceId: string;
  serviceName: string;
  category: EnquiryCategory;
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

/**
 * Automatically builds the pricing registry from `APPROVED_ACCOMMODATION_UNITS`
 * so updating `baseTariffInr` in `src/data/hotel/accommodation.ts` updates pricing everywhere.
 */
export const SERVICE_PRICING_CONFIG: Record<string, ServicePricingConfig> = {
  ...Object.fromEntries(
    APPROVED_ACCOMMODATION_UNITS.map((unit) => [
      unit.id,
      {
        serviceId: unit.id,
        serviceName: unit.label,
        category:
          unit.categoryTag === 'Business & Corporate'
            ? ('CORPORATE_STAY' as EnquiryCategory)
            : ('ROOM_BOOKING' as EnquiryCategory),
        amount: unit.baseTariffInr,
        currency: 'INR' as const,
        pricingUnit: 'PER_ROOM_PER_NIGHT' as const,
        pricingBasisLabel: 'Per Room / Per Night',
        taxStatus: 'EXCLUDED' as TaxInclusionStatus,
        taxRatePercent: 12,
        additionalFeesNote: null,
        validFrom: null,
        validUntil: null,
        isVerifiedPricingAvailable:
          typeof unit.baseTariffInr === 'number' && unit.baseTariffInr > 0,
      },
    ])
  ),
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

export function calculateServiceTariffQuote(params: {
  serviceId: string;
  rooms?: number;
  nights?: number;
}): TariffCalculationSummary {
  const config = SERVICE_PRICING_CONFIG[params.serviceId];
  const matchedUnit = APPROVED_ACCOMMODATION_UNITS.find(
    (u) => u.id === params.serviceId
  );

  if (
    !config ||
    !config.isVerifiedPricingAvailable ||
    typeof config.amount !== 'number' ||
    config.amount <= 0
  ) {
    return {
      isConfigured: false,
      displayBadge: matchedUnit?.tariffStatusLabel || 'Enquire for Current Tariff',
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
