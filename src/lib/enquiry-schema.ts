/**
 * Central Typed Enquiry Schema & Server Validation (Zod)
 * Supports all 6 Enquiry Categories:
 * 1. ROOM_BOOKING
 * 2. DINING_ENQUIRY
 * 3. CAFE_ENQUIRY (only when cafeEnabled is confirmed)
 * 4. BANQUET_EVENT
 * 5. CORPORATE_STAY
 * 6. GENERAL_CONTACT
 *
 * Customer email is strictly OPTIONAL across every enquiry type.
 */

import { z } from 'zod';
import {
  EnquiryCategory,
  ENQUIRY_CATEGORIES,
  STAY_PURPOSE_OPTIONS,
} from '../config/enquiry-config';
import { HOTEL_CONFIG } from '../config/hotelConfig';
import {
  validateAndNormalizePhone,
  validateOptionalEmail,
  validateStayDates,
  validateSingleFutureOrTodayDate,
  sanitizeInputText,
} from './enquiry-validation';

export type CustomerEmailDeliveryStatus =
  | 'SENT'
  | 'SKIPPED_NO_CUSTOMER_EMAIL'
  | 'NOT_CONFIGURED'
  | 'FAILED';

export type HotelNotificationDeliveryStatus =
  | 'SENT'
  | 'NOT_CONFIGURED'
  | 'FAILED';

export interface EnquirySubmissionPayload {
  enquiryType: EnquiryCategory;
  customerName: string;
  phone: string;
  /** Strictly optional customer email */
  email?: string;
  /** Honeypot anti-spam field — must be empty */
  websiteUrl?: string;
  privacyConsent: boolean;

  // ROOM_BOOKING & CORPORATE_STAY fields
  roomCategory?: string;
  stayPurpose?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  rooms?: number;
  companyName?: string;
  gstBillingRequired?: boolean;
  stationTransferRequired?: boolean;

  // DINING_ENQUIRY & CAFE_ENQUIRY fields
  diningDate?: string;
  requestedTime?: string;
  guestCount?: number;
  diningPreference?: string;
  dietaryRequests?: string;

  // BANQUET_EVENT fields
  eventType?: string;
  eventDate?: string;
  expectedGuests?: number;
  seatingArrangement?: string;
  preferredVenue?: string;
  requestedDuration?: string;
  cateringRequired?: boolean;
  roomBlockRequired?: boolean;
  budgetRange?: string;

  // Common / GENERAL_CONTACT fields
  preferredFollowUp?: 'WhatsApp' | 'Phone Call' | 'Email';
  specialRequests?: string;
}

export interface ValidatedEnquiryRecord {
  enquiryReference: string;
  submittedAtIso: string;
  enquiryType: EnquiryCategory;
  enquiryTypeLabel: string;
  customerName: string;
  normalizedPhone: string;
  /** Empty string if customer chose not to provide an email */
  customerEmail: string;

  // Room & Corporate
  roomCategory?: string;
  roomCategoryLabel?: string;
  stayPurpose?: string;
  checkIn?: string;
  checkOut?: string;
  nights?: number;
  adults?: number;
  children?: number;
  rooms?: number;
  companyName?: string;
  gstBillingRequired?: boolean;
  stationTransferRequired?: boolean;

  // Dining & Cafe
  diningDate?: string;
  requestedTime?: string;
  guestCount?: number;
  diningPreference?: string;
  dietaryRequests?: string;

  // Banquet
  eventType?: string;
  eventDate?: string;
  expectedGuests?: number;
  seatingArrangement?: string;
  preferredVenue?: string;
  requestedDuration?: string;
  cateringRequired?: boolean;
  roomBlockRequired?: boolean;
  budgetRange?: string;

  // Common
  preferredFollowUp: 'WhatsApp' | 'Phone Call' | 'Email';
  specialRequests: string;
}

export interface EnquiryApiResponse {
  ok: boolean;
  enquiryReference?: string;
  enquiryType?: EnquiryCategory;
  whatsappUrl?: string;
  whatsappMessage?: string;
  customerEmailStatus?: CustomerEmailDeliveryStatus;
  hotelNotificationStatus?: HotelNotificationDeliveryStatus;
  statusMessage?: string;
  ownerSetupPendingNote?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

const rawEnquirySchema = z.object({
  enquiryType: z.enum([
    'ROOM_BOOKING',
    'DINING_ENQUIRY',
    'CAFE_ENQUIRY',
    'BANQUET_EVENT',
    'CORPORATE_STAY',
    'GENERAL_CONTACT',
  ]),
  customerName: z.string().min(1).max(120),
  phone: z.string().min(1).max(30),
  email: z.string().max(160).optional().or(z.literal('')),
  websiteUrl: z.string().max(200).optional(),
  privacyConsent: z.boolean(),

  roomCategory: z.string().max(120).optional(),
  stayPurpose: z.string().max(120).optional(),
  checkIn: z.string().max(20).optional(),
  checkOut: z.string().max(20).optional(),
  adults: z.number().int().min(1).max(50).optional(),
  children: z.number().int().min(0).max(30).optional(),
  rooms: z.number().int().min(1).max(40).optional(),
  companyName: z.string().max(150).optional(),
  gstBillingRequired: z.boolean().optional(),
  stationTransferRequired: z.boolean().optional(),

  diningDate: z.string().max(20).optional(),
  requestedTime: z.string().max(40).optional(),
  guestCount: z.number().int().min(1).max(200).optional(),
  diningPreference: z.string().max(150).optional(),
  dietaryRequests: z.string().max(400).optional(),

  eventType: z.string().max(120).optional(),
  eventDate: z.string().max(20).optional(),
  expectedGuests: z.number().int().min(5).max(1000).optional(),
  seatingArrangement: z.string().max(150).optional(),
  preferredVenue: z.string().max(150).optional(),
  requestedDuration: z.string().max(100).optional(),
  cateringRequired: z.boolean().optional(),
  roomBlockRequired: z.boolean().optional(),
  budgetRange: z.string().max(120).optional(),

  preferredFollowUp: z
    .enum(['WhatsApp', 'Phone Call', 'Email'])
    .optional(),
  specialRequests: z.string().max(800).optional(),
});

/**
 * Validates and sanitizes an incoming enquiry submission payload.
 * Enforces category enablement flags, phone normalization, optional email validation,
 * and India-local (Asia/Kolkata) date validation.
 */
export function validateEnquiryPayload(
  rawPayload: unknown,
  enquiryReference: string
): {
  success: boolean;
  data?: ValidatedEnquiryRecord;
  error?: string;
  fieldErrors?: Record<string, string>;
  isSpamHoneypot?: boolean;
} {
  const parsed = rawEnquirySchema.safeParse(rawPayload);
  if (!parsed.success) {
    return {
      success: false,
      error: 'Please check the highlighted form fields and try again.',
    };
  }

  const input = parsed.data;
  const fieldErrors: Record<string, string> = {};

  // 1. Honeypot check
  if (input.websiteUrl && input.websiteUrl.trim().length > 0) {
    return {
      success: false,
      isSpamHoneypot: true,
      error: 'Unable to process request.',
    };
  }

  // 2. Check if enquiry category is enabled
  const categoryMeta = ENQUIRY_CATEGORIES[input.enquiryType];
  if (!categoryMeta || !categoryMeta.enabled) {
    return {
      success: false,
      error: `The requested enquiry type (${input.enquiryType}) is not currently enabled.`,
    };
  }

  // 3. Consent validation
  if (!input.privacyConsent) {
    fieldErrors.privacyConsent =
      'Please check the consent box to submit your enquiry.';
  }

  // 4. Customer name validation
  const cleanName = sanitizeInputText(input.customerName, 100);
  if (cleanName.length < 2) {
    fieldErrors.customerName =
      'Please enter your full name (at least 2 characters).';
  }

  // 5. Phone validation
  const phoneResult = validateAndNormalizePhone(input.phone);
  if (!phoneResult.valid) {
    fieldErrors.phone =
      phoneResult.error || 'Please enter a valid contact phone number.';
  }

  // 6. Optional Email validation (never required!)
  const emailResult = validateOptionalEmail(input.email);
  if (!emailResult.valid) {
    fieldErrors.email =
      emailResult.error ||
      'Please enter a valid email address or leave the email field blank.';
  }

  const record: ValidatedEnquiryRecord = {
    enquiryReference,
    submittedAtIso: new Date().toISOString(),
    enquiryType: input.enquiryType,
    enquiryTypeLabel: categoryMeta.label,
    customerName: cleanName,
    normalizedPhone: phoneResult.normalized,
    customerEmail: emailResult.normalized,
    preferredFollowUp: input.preferredFollowUp || 'WhatsApp',
    specialRequests: sanitizeInputText(input.specialRequests, 600),
  };

  // 7. Category-specific validations
  if (
    input.enquiryType === 'ROOM_BOOKING' ||
    input.enquiryType === 'CORPORATE_STAY'
  ) {
    const checkIn = (input.checkIn || '').trim();
    const checkOut = (input.checkOut || '').trim();
    const dateCheck = validateStayDates(checkIn, checkOut);
    if (!dateCheck.valid) {
      fieldErrors.checkIn = dateCheck.error || 'Invalid stay dates.';
    }

    const matchedRoom =
      HOTEL_CONFIG.roomPreferences.find((r) => r.id === input.roomCategory) ||
      HOTEL_CONFIG.roomPreferences.find(
        (r) => r.label === input.roomCategory
      ) ||
      HOTEL_CONFIG.roomPreferences[0];

    const matchedPurpose =
      STAY_PURPOSE_OPTIONS.find((p) => p.id === input.stayPurpose)?.label ||
      (input.enquiryType === 'CORPORATE_STAY'
        ? 'Business / Corporate Stay'
        : STAY_PURPOSE_OPTIONS[0].label);

    const adults = typeof input.adults === 'number' ? input.adults : 2;
    const children = typeof input.children === 'number' ? input.children : 0;
    const rooms = typeof input.rooms === 'number' ? input.rooms : 1;

    if (adults < 1 || adults > 40) {
      fieldErrors.adults = 'Number of adults must be between 1 and 40.';
    }
    if (children < 0 || children > 20) {
      fieldErrors.children = 'Number of children must be between 0 and 20.';
    }
    if (rooms < 1 || rooms > 35) {
      fieldErrors.rooms = 'Number of rooms must be between 1 and 35.';
    }

    if (input.enquiryType === 'CORPORATE_STAY') {
      const cleanCompany = sanitizeInputText(input.companyName, 120);
      if (cleanCompany.length < 2) {
        fieldErrors.companyName =
          'Please enter your company, organization, or project name.';
      }
      record.companyName = cleanCompany;
    } else if (input.companyName) {
      record.companyName = sanitizeInputText(input.companyName, 120);
    }

    record.roomCategory = matchedRoom.id;
    record.roomCategoryLabel = matchedRoom.label;
    record.stayPurpose = matchedPurpose;
    record.checkIn = checkIn;
    record.checkOut = checkOut;
    record.nights = dateCheck.nights;
    record.adults = adults;
    record.children = children;
    record.rooms = rooms;
    record.gstBillingRequired = Boolean(input.gstBillingRequired);
    record.stationTransferRequired = Boolean(input.stationTransferRequired);
  } else if (
    input.enquiryType === 'DINING_ENQUIRY' ||
    input.enquiryType === 'CAFE_ENQUIRY'
  ) {
    const diningDate = (input.diningDate || '').trim();
    const dateCheck = validateSingleFutureOrTodayDate(
      diningDate,
      'Preferred dining date'
    );
    if (!dateCheck.valid) {
      fieldErrors.diningDate =
        dateCheck.error || 'Please select a valid dining date.';
    }

    const guestCount =
      typeof input.guestCount === 'number' ? input.guestCount : 2;
    if (guestCount < 1 || guestCount > 150) {
      fieldErrors.guestCount = 'Number of guests must be between 1 and 150.';
    }

    record.diningDate = diningDate;
    record.requestedTime =
      sanitizeInputText(input.requestedTime, 40) || 'To be confirmed with desk';
    record.guestCount = guestCount;
    record.diningPreference =
      sanitizeInputText(input.diningPreference, 120) ||
      'On-Site Restaurant';
    record.dietaryRequests = sanitizeInputText(input.dietaryRequests, 350);
  } else if (input.enquiryType === 'BANQUET_EVENT') {
    const eventDate = (input.eventDate || '').trim();
    const dateCheck = validateSingleFutureOrTodayDate(
      eventDate,
      'Preferred event date'
    );
    if (!dateCheck.valid) {
      fieldErrors.eventDate =
        dateCheck.error || 'Please select a valid event date.';
    }

    const cleanEventType = sanitizeInputText(input.eventType, 100);
    if (cleanEventType.length < 2) {
      fieldErrors.eventType =
        'Please specify the type of event (e.g. Wedding Function, Corporate Meeting, Family Gathering).';
    }

    const expectedGuests =
      typeof input.expectedGuests === 'number' ? input.expectedGuests : 50;
    if (expectedGuests < 5 || expectedGuests > 500) {
      fieldErrors.expectedGuests =
        'Expected guest count must be between 5 and 500.';
    }

    record.eventType = cleanEventType;
    record.eventDate = eventDate;
    record.expectedGuests = expectedGuests;
    record.seatingArrangement =
      sanitizeInputText(input.seatingArrangement, 120) ||
      'Custom Layout (Discuss with Reception)';
    record.preferredVenue =
      sanitizeInputText(input.preferredVenue, 120) ||
      'Indoor Air-Conditioned Banquet & Conference Hall';
    record.requestedDuration =
      sanitizeInputText(input.requestedDuration, 80) || 'Full Day / Custom Session';
    record.cateringRequired = Boolean(input.cateringRequired);
    record.roomBlockRequired = Boolean(input.roomBlockRequired);
    record.budgetRange = sanitizeInputText(input.budgetRange, 100);
  } else if (input.enquiryType === 'GENERAL_CONTACT') {
    if (!record.specialRequests || record.specialRequests.length < 5) {
      fieldErrors.specialRequests =
        'Please enter a brief message or question for our reception desk (at least 5 characters).';
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0];
    return {
      success: false,
      error: firstError,
      fieldErrors,
    };
  }

  return {
    success: true,
    data: record,
  };
}
