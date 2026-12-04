/**
 * India-Local (Asia/Kolkata) Date Utilities, Phone Normalization & Input Validation
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 */

export const HOTEL_TIMEZONE = 'Asia/Kolkata';

/**
 * Returns today's date string in YYYY-MM-DD format strictly in Asia/Kolkata timezone.
 * Avoids UTC date-shift bugs caused by new Date().toISOString().split('T')[0].
 */
export function getTodayInIndiaDateString(now: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: HOTEL_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = formatter.formatToParts(now);
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback if Intl timezone fails
  }
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + istOffsetMs);
  return istDate.toISOString().split('T')[0];
}

/**
 * Parses a YYYY-MM-DD string into a UTC midnight Date object for pure calendar arithmetic.
 */
export function parseCalendarDateString(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [y, m, d] = dateStr.split('-').map((n) => parseInt(n, 10));
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    Number.isNaN(dt.getTime()) ||
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

/**
 * Adds `daysToAdd` calendar days to a YYYY-MM-DD date string without timezone drift.
 */
export function addDaysToDateString(
  dateStr: string,
  daysToAdd: number = 1
): string {
  const dt = parseCalendarDateString(dateStr);
  if (!dt) return dateStr;
  dt.setUTCDate(dt.getUTCDate() + daysToAdd);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Calculates the exact number of stay nights between two YYYY-MM-DD dates.
 */
export function calculateStayNights(checkIn: string, checkOut: string): number {
  const inDate = parseCalendarDateString(checkIn);
  const outDate = parseCalendarDateString(checkOut);
  if (!inDate || !outDate) return 0;
  const diffDays = Math.round(
    (outDate.getTime() - inDate.getTime()) / (24 * 60 * 60 * 1000)
  );
  return Math.max(0, diffDays);
}

/**
 * Validates check-in and check-out date strings against Asia/Kolkata current date.
 */
export function validateStayDates(
  checkIn: string,
  checkOut: string,
  todayIndia: string = getTodayInIndiaDateString()
): { valid: boolean; error?: string; nights: number } {
  const inDate = parseCalendarDateString(checkIn);
  if (!inDate) {
    return {
      valid: false,
      error: 'Please enter a valid check-in date (YYYY-MM-DD).',
      nights: 0,
    };
  }
  const outDate = parseCalendarDateString(checkOut);
  if (!outDate) {
    return {
      valid: false,
      error: 'Please enter a valid check-out date (YYYY-MM-DD).',
      nights: 0,
    };
  }
  if (checkIn < todayIndia) {
    return {
      valid: false,
      error: `Check-in date cannot be in the past (India current date: ${todayIndia}).`,
      nights: 0,
    };
  }
  if (checkOut <= checkIn) {
    return {
      valid: false,
      error: 'Check-out date must be at least 1 day after the check-in date.',
      nights: 0,
    };
  }
  const nights = calculateStayNights(checkIn, checkOut);
  if (nights < 1 || nights > 180) {
    return {
      valid: false,
      error: 'Stay duration must be between 1 and 180 nights.',
      nights,
    };
  }
  return { valid: true, nights };
}

/**
 * Validates a single event or dining date against Asia/Kolkata current date.
 */
export function validateSingleFutureOrTodayDate(
  dateStr: string,
  fieldLabel: string = 'Preferred date',
  todayIndia: string = getTodayInIndiaDateString()
): { valid: boolean; error?: string } {
  const dt = parseCalendarDateString(dateStr);
  if (!dt) {
    return {
      valid: false,
      error: `Please enter a valid ${fieldLabel.toLowerCase()} (YYYY-MM-DD).`,
    };
  }
  if (dateStr < todayIndia) {
    return {
      valid: false,
      error: `${fieldLabel} cannot be in the past (India current date: ${todayIndia}).`,
    };
  }
  return { valid: true };
}

export interface PhoneValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

/**
 * Validates and normalizes Indian mobile/landline and international phone numbers.
 * Rejects bogus repeating digits (e.g. 0000000000, 9999999999), sequential test digits,
 * or invalid Indian mobile prefixes.
 */
export function validateAndNormalizePhone(rawInput: string): PhoneValidationResult {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a contact phone number.',
    };
  }

  // Reject letters or unexpected symbols
  if (!/^\+?[0-9\s\-().]{7,22}$/.test(trimmed)) {
    return {
      valid: false,
      normalized: '',
      error:
        'Phone number may only contain digits, spaces, hyphens, and an optional leading + country code.',
    };
  }

  const hasPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '');

  // Reject all-identical repeating digits (e.g. 9999999999 or 0000000000) or obvious sequential dummy strings
  if (/^(\d)\1{6,}$/.test(digitsOnly) || digitsOnly.includes('123456789')) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a genuine, reachable telephone or mobile number.',
    };
  }

  // Case 1: 10-digit Indian mobile number (starts with 6, 7, 8, or 9)
  if (!hasPlus && digitsOnly.length === 10) {
    if (/^[6-9]\d{9}$/.test(digitsOnly)) {
      return {
        valid: true,
        normalized: `+91 ${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}`,
      };
    }
    return {
      valid: false,
      normalized: '',
      error:
        'A 10-digit Indian mobile number must begin with 6, 7, 8, or 9 (or include your STD/country code).',
    };
  }

  // Case 2: 11-digit Indian number with leading 0 (e.g. 09876543210 or STD landline 05446274049)
  if (!hasPlus && digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    const withoutZero = digitsOnly.slice(1);
    if (/^[6-9]\d{9}$/.test(withoutZero)) {
      return {
        valid: true,
        normalized: `+91 ${withoutZero.slice(0, 5)} ${withoutZero.slice(5)}`,
      };
    }
    if (/^[1-5]\d{9}$/.test(withoutZero)) {
      return {
        valid: true,
        normalized: `0${withoutZero}`,
      };
    }
  }

  // Case 3: Indian number with 91 prefix (12 digits total: 91 + 10-digit mobile or landline)
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    const national = digitsOnly.slice(2);
    if (/^[6-9]\d{9}$/.test(national)) {
      return {
        valid: true,
        normalized: `+91 ${national.slice(0, 5)} ${national.slice(5)}`,
      };
    }
    if (/^[1-5]\d{9}$/.test(national)) {
      return {
        valid: true,
        normalized: `+91 ${national}`,
      };
    }
    return {
      valid: false,
      normalized: '',
      error: 'Invalid 10-digit Indian number following +91 country code.',
    };
  }

  // Case 4: International E.164 number (+ followed by 8 to 15 digits, not starting with +0 or invalid +91 length)
  if (hasPlus && !digitsOnly.startsWith('91')) {
    if (/^[1-9]\d{7,14}$/.test(digitsOnly)) {
      return {
        valid: true,
        normalized: `+${digitsOnly}`,
      };
    }
    return {
      valid: false,
      normalized: '',
      error:
        'International phone numbers must include a valid country code and 8 to 15 digits.',
    };
  }

  return {
    valid: false,
    normalized: '',
    error:
      'Please enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210) or a full international number with + country code.',
  };
}

/**
 * Validates an OPTIONAL email address.
 * Empty string or undefined is always valid because email is strictly optional.
 */
export function validateOptionalEmail(rawEmail?: string | null): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = (rawEmail || '').trim();
  if (!trimmed) {
    return { valid: true, normalized: '' };
  }
  if (trimmed.length > 150) {
    return {
      valid: false,
      normalized: '',
      error: 'Email address must not exceed 150 characters.',
    };
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,24}$/;
  if (!emailRegex.test(trimmed) || trimmed.includes('..')) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a valid email address or leave the email field blank.',
    };
  }
  return { valid: true, normalized: trimmed.toLowerCase() };
}

/**
 * Strips control characters, HTML tags, and excessive whitespace from user text inputs.
 */
export function sanitizeInputText(
  input: string | undefined | null,
  maxLength: number = 500
): string {
  if (!input) return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Generates a unique, human-readable Enquiry Reference ID using Asia/Kolkata date.
 * Format: SRI-YYYYMMDD-XXXX (e.g. SRI-20261204-7K9M)
 */
export function generateEnquiryReference(now: Date = new Date()): string {
  const datePart = getTodayInIndiaDateString(now).replace(/-/g, '');
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let suffix = '';
  for (let i = 0; i < 5; i++) {
    const idx = Math.floor(Math.random() * alphabet.length);
    suffix += alphabet[idx];
  }
  return `SRI-${datePart}-${suffix}`;
}
