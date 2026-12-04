'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Calendar,
  Users,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Clock,
  AlertCircle,
  FileText,
  Train,
  Phone,
  ShieldCheck,
  Mail,
  Utensils,
  Building2,
  Briefcase,
  Loader2,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import {
  EnquiryCategory,
  getActiveEnquiryCategories,
  STAY_PURPOSE_OPTIONS,
  calculateServiceTariffQuote,
} from '../config/enquiry-config';
import {
  SUPPORTED_EVENT_ENQUIRY_TYPES,
  SUPPORTED_SEATING_ARRANGEMENTS,
} from '../data/hotel';
import {
  getTodayInIndiaDateString,
  addDaysToDateString,
  calculateStayNights,
  validateAndNormalizePhone,
  validateOptionalEmail,
  validateStayDates,
  validateSingleFutureOrTodayDate,
} from '../lib/enquiry-validation';
import {
  EnquiryApiResponse,
  EnquirySubmissionPayload,
} from '../lib/enquiry-schema';
import { trackConversionEvent } from '../lib/analytics';

const LEGACY_LOCAL_STORAGE_KEY = 'sri_anpara_recent_enquiries';

export interface PrefilledBookingDraft {
  enquiryType?: EnquiryCategory;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  rooms?: number;
  roomPreference?: string;
  stayPurpose?: string;
  diningDate?: string;
  eventDate?: string;
  eventType?: string;
  timestamp?: number;
}

export interface EnquiryFormProps {
  lang?: 'en' | 'hi';
  initialEnquiryType?: EnquiryCategory;
  preselectedRoomPreference?: string;
  prefilledDraft?: PrefilledBookingDraft | null;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  lang = 'en',
  initialEnquiryType = 'ROOM_BOOKING',
  preselectedRoomPreference,
  prefilledDraft,
}) => {
  const todayStr = getTodayInIndiaDateString();
  const tomorrowStr = addDaysToDateString(todayStr, 1);

  const activeCategories = getActiveEnquiryCategories();

  const [enquiryType, setEnquiryType] =
    useState<EnquiryCategory>(initialEnquiryType);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [websiteUrl, setWebsiteUrl] = useState<string>(''); // Honeypot

  // Room & Corporate fields
  const [roomCategory, setRoomCategory] = useState<string>(
    preselectedRoomPreference || HOTEL_CONFIG.roomPreferences[0].id
  );
  const [stayPurpose, setStayPurpose] = useState<string>(
    STAY_PURPOSE_OPTIONS[0].id
  );
  const [checkIn, setCheckIn] = useState<string>(todayStr);
  const [checkOut, setCheckOut] = useState<string>(tomorrowStr);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [rooms, setRooms] = useState<number>(1);
  const [companyName, setCompanyName] = useState<string>('');
  const [gstBillingRequired, setGstBillingRequired] = useState<boolean>(false);
  const [stationTransferRequired, setStationTransferRequired] =
    useState<boolean>(false);

  // Dining / Cafe fields
  const [diningDate, setDiningDate] = useState<string>(todayStr);
  const [requestedTime, setRequestedTime] = useState<string>('08:00 PM (Dinner)');
  const [guestCount, setGuestCount] = useState<number>(4);
  const [diningPreference, setDiningPreference] = useState<string>(
    'On-Site Restaurant'
  );
  const [dietaryRequests, setDietaryRequests] = useState<string>('');

  // Banquet & Event fields
  const [eventType, setEventType] = useState<string>(
    SUPPORTED_EVENT_ENQUIRY_TYPES[0]
  );
  const [eventDate, setEventDate] = useState<string>(tomorrowStr);
  const [expectedGuests, setExpectedGuests] = useState<number>(50);
  const [seatingArrangement, setSeatingArrangement] = useState<string>(
    SUPPORTED_SEATING_ARRANGEMENTS[0]
  );
  const [preferredVenue, setPreferredVenue] = useState<string>(
    'Indoor Air-Conditioned Banquet & Conference Hall'
  );
  const [requestedDuration, setRequestedDuration] = useState<string>(
    'Full Day Event'
  );
  const [cateringRequired, setCateringRequired] = useState<boolean>(true);
  const [roomBlockRequired, setRoomBlockRequired] = useState<boolean>(false);
  const [budgetRange, setBudgetRange] = useState<string>('');

  // Common fields
  const [preferredFollowUp, setPreferredFollowUp] = useState<
    'WhatsApp' | 'Phone Call' | 'Email'
  >('WhatsApp');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [privacyConsent, setPrivacyConsent] = useState<boolean>(false);
  const [showPrivacyDetails, setShowPrivacyDetails] = useState<boolean>(false);

  // Submission & response state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submissionResult, setSubmissionResult] =
    useState<EnquiryApiResponse | null>(null);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);

  // Part 11: Purge any legacy localStorage personal enquiry history on mount
  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_LOCAL_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Support URL query params (e.g. /contact?type=BANQUET_EVENT)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qType = params.get('type') as EnquiryCategory | null;
    const qRoom = params.get('room');
    const qPurpose = params.get('purpose');
    if (qType && activeCategories.some((c) => c.id === qType)) {
      setEnquiryType(qType);
    }
    if (qRoom) {
      setRoomCategory(qRoom);
    }
    if (qPurpose) {
      setStayPurpose(qPurpose);
    }
  }, [activeCategories]);

  useEffect(() => {
    if (preselectedRoomPreference) {
      setRoomCategory(preselectedRoomPreference);
    }
  }, [preselectedRoomPreference]);

  useEffect(() => {
    if (prefilledDraft) {
      if (prefilledDraft.enquiryType)
        setEnquiryType(prefilledDraft.enquiryType);
      if (prefilledDraft.checkIn) setCheckIn(prefilledDraft.checkIn);
      if (prefilledDraft.checkOut) setCheckOut(prefilledDraft.checkOut);
      if (prefilledDraft.adults !== undefined) setAdults(prefilledDraft.adults);
      if (prefilledDraft.rooms !== undefined) setRooms(prefilledDraft.rooms);
      if (prefilledDraft.roomPreference)
        setRoomCategory(prefilledDraft.roomPreference);
      if (prefilledDraft.stayPurpose)
        setStayPurpose(prefilledDraft.stayPurpose);
    }
  }, [prefilledDraft]);

  useEffect(() => {
    const handlePrefillEvent = (event: Event) => {
      const customEvent = event as CustomEvent<PrefilledBookingDraft>;
      const draft = customEvent.detail;
      if (!draft) return;
      if (draft.enquiryType) setEnquiryType(draft.enquiryType);
      if (draft.checkIn) setCheckIn(draft.checkIn);
      if (draft.checkOut) setCheckOut(draft.checkOut);
      if (draft.adults !== undefined) setAdults(draft.adults);
      if (draft.children !== undefined) setChildren(draft.children);
      if (draft.rooms !== undefined) setRooms(draft.rooms);
      if (draft.roomPreference) setRoomCategory(draft.roomPreference);
      if (draft.stayPurpose) setStayPurpose(draft.stayPurpose);
      if (draft.diningDate) setDiningDate(draft.diningDate);
      if (draft.eventDate) setEventDate(draft.eventDate);
      if (draft.eventType) setEventType(draft.eventType);
    };

    window.addEventListener('sri:prefill-booking', handlePrefillEvent);
    return () =>
      window.removeEventListener('sri:prefill-booking', handlePrefillEvent);
  }, []);

  const stayNights = Math.max(1, calculateStayNights(checkIn, checkOut) || 1);
  const tariffSummary = calculateServiceTariffQuote({
    serviceId: roomCategory,
    rooms,
    nights: stayNights,
  });

  const validateClientFields = (): boolean => {
    const errors: Record<string, string> = {};

    if (customerName.trim().length < 2) {
      errors.customerName =
        'Please enter your full name (at least 2 characters).';
    }

    const phoneCheck = validateAndNormalizePhone(phone);
    if (!phoneCheck.valid) {
      errors.phone =
        phoneCheck.error || 'Please enter a valid contact phone number.';
    }

    const emailCheck = validateOptionalEmail(email);
    if (!emailCheck.valid) {
      errors.email =
        emailCheck.error ||
        'Please enter a valid email address or leave the email field blank.';
    }

    if (enquiryType === 'ROOM_BOOKING' || enquiryType === 'CORPORATE_STAY') {
      const dateCheck = validateStayDates(checkIn, checkOut, todayStr);
      if (!dateCheck.valid) {
        errors.checkIn = dateCheck.error || 'Please select valid stay dates.';
      }
      if (enquiryType === 'CORPORATE_STAY' && companyName.trim().length < 2) {
        errors.companyName =
          'Please enter your company, organization, or project name.';
      }
    } else if (
      enquiryType === 'DINING_ENQUIRY' ||
      enquiryType === 'CAFE_ENQUIRY'
    ) {
      const dCheck = validateSingleFutureOrTodayDate(
        diningDate,
        'Preferred dining date',
        todayStr
      );
      if (!dCheck.valid) {
        errors.diningDate =
          dCheck.error || 'Please select a valid dining date.';
      }
    } else if (enquiryType === 'BANQUET_EVENT') {
      const eCheck = validateSingleFutureOrTodayDate(
        eventDate,
        'Preferred event date',
        todayStr
      );
      if (!eCheck.valid) {
        errors.eventDate = eCheck.error || 'Please select a valid event date.';
      }
      if (eventType.trim().length < 2) {
        errors.eventType = 'Please specify the type of event.';
      }
    } else if (enquiryType === 'GENERAL_CONTACT') {
      if (specialRequests.trim().length < 5) {
        errors.specialRequests =
          'Please enter a brief message or enquiry for our reception desk.';
      }
    }

    if (!privacyConsent) {
      errors.privacyConsent =
        'Please check the consent box to submit your enquiry.';
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setValidationError(Object.values(errors)[0]);
      return false;
    }

    setValidationError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionResult(null);

    if (!validateClientFields()) {
      return;
    }

    setIsSubmitting(true);
    setValidationError('');

    const payload: EnquirySubmissionPayload = {
      enquiryType,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      websiteUrl,
      privacyConsent,
      roomCategory,
      stayPurpose:
        enquiryType === 'CORPORATE_STAY'
          ? 'Business / Corporate Stay'
          : stayPurpose,
      checkIn,
      checkOut,
      adults,
      children,
      rooms,
      companyName: companyName.trim() || undefined,
      gstBillingRequired,
      stationTransferRequired,
      diningDate,
      requestedTime,
      guestCount,
      diningPreference,
      dietaryRequests: dietaryRequests.trim() || undefined,
      eventType: eventType.trim() || undefined,
      eventDate,
      expectedGuests,
      seatingArrangement,
      preferredVenue,
      requestedDuration,
      cateringRequired,
      roomBlockRequired,
      budgetRange: budgetRange.trim() || undefined,
      preferredFollowUp,
      specialRequests: specialRequests.trim() || undefined,
    };

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as EnquiryApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setValidationError(
          data.error ||
            'Unable to submit your enquiry right now. Please check your inputs or contact reception directly.'
        );
        setIsSubmitting(false);
        return;
      }

      setSubmissionResult(data);

      // Privacy-safe analytics event (zero guest PII!)
      trackConversionEvent('booking_form_submission', {
        section: enquiryType,
        room_preference: roomCategory,
        stay_purpose: stayPurpose,
        rooms_count: rooms,
        adults_count: adults,
        nights_count: stayNights,
      });

      // Part 6: Navigate directly to WhatsApp Click-to-Chat URL while preserving the page fallback
      if (data.whatsappUrl && typeof window !== 'undefined') {
        const anchor = document.createElement('a');
        anchor.href = data.whatsappUrl;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      }
    } catch {
      setValidationError(
        'Network error while connecting to the enquiry server. Please try again or reach reception directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!submissionResult?.whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(submissionResult.whatsappMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const directWhatsAppEnquiryUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI am planning a visit to Anpara and would like to enquire about accommodation and booking details at your property (Auri More, Near Police Station, Anpara - 231225).`
  );

  return (
    <section
      id="booking"
      className="bg-[#E8DDD0]/60 border-b border-[#E4D8C9]"
    >
      {/* Wide Heritage Burgundy Reservation & Enquiry Banner */}
      <div className="bg-[#5B202B] text-[#F6F1E8] border-b border-[#B8955E]/35 py-10 sm:py-14">
        <div className="sri-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#B8955E] uppercase mb-2">
              Central Reception Enquiry Desk · Anpara, Sonbhadra (PIN 231225)
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#F6F1E8]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Submit Your Room, Dining, Corporate or Banquet Enquiry
            </h2>
            <p className="text-fluid-body text-[#E8DDD0] mt-2.5">
              Submit the validated enquiry form below to generate an official
              enquiry reference, receive an optional email acknowledgement if
              you provide an email address, and open your structured WhatsApp
              message directly for reception.
            </p>
          </div>

          <div className="flex flex-col min-[380px]:flex-row flex-wrap items-stretch min-[380px]:items-center gap-3 shrink-0">
            <a
              href={directWhatsAppEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('whatsapp_click', {
                  cta_location: 'booking_banner',
                })
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-[#B8955E] hover:bg-[#A6834C] text-[#292522] text-xs sm:text-sm font-semibold rounded-md transition-colors shadow-md"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Direct WhatsApp Desk</span>
            </a>

            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              onClick={() =>
                trackConversionEvent('phone_call_click', {
                  cta_location: 'booking_banner',
                  phone_type: 'mobile',
                })
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#292522]/60 hover:bg-[#292522] text-[#F6F1E8] border border-[#E4D8C9]/30 text-xs sm:text-sm font-semibold rounded-md transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#B8955E] shrink-0" />
              <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Enquiry Form Container */}
      <div className="sri-container sri-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Columns: Unified Multi-Category Server-Validated Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-8 shadow-xs">
            {/* Enquiry Category Selector Tabs */}
            <div className="mb-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B202B] mb-2.5">
                Select Enquiry Category
              </label>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
                role="tablist"
                aria-label="Enquiry Category"
              >
                {activeCategories.map((cat) => {
                  const isActive = enquiryType === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setEnquiryType(cat.id);
                        setValidationError('');
                        setFieldErrors({});
                      }}
                      className={`min-h-[42px] px-3 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer text-center ${
                        isActive
                          ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] shadow-2xs'
                          : 'bg-[#F6F1E8] text-[#292522] border-[#E4D8C9] hover:bg-[#E8DDD0]'
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#5C554E] mt-2">
                {
                  activeCategories.find((c) => c.id === enquiryType)
                    ?.description
                }
              </p>
            </div>

            <div className="border-t border-b border-[#E4D8C9] py-4 mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3
                  className="text-fluid-card font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {
                    activeCategories.find((c) => c.id === enquiryType)
                      ?.label
                  }
                </h3>
                <p className="text-xs text-[#73745F] mt-0.5">
                  Timezone: India Standard Time (Asia/Kolkata) · Email is
                  optional
                </p>
              </div>

              {(enquiryType === 'ROOM_BOOKING' ||
                enquiryType === 'CORPORATE_STAY') && (
                <div className="px-3 py-1.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-xs font-semibold text-[#5B202B] shrink-0 tabular-nums">
                  {stayNights} {stayNights === 1 ? 'Night' : 'Nights'} · {rooms}{' '}
                  {rooms === 1 ? 'Room' : 'Rooms'}
                </div>
              )}
            </div>

            {validationError && (
              <div
                id="booking-form-error"
                role="alert"
                aria-live="assertive"
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md flex items-start gap-3 text-red-900 text-xs sm:text-sm"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              aria-describedby={
                validationError ? 'booking-form-error' : undefined
              }
              className="space-y-4 sm:space-y-5"
              noValidate
            >
              {/* Anti-Spam Honeypot Field (Hidden from visual and screen-reader users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="websiteUrl">Website</label>
                <input
                  id="websiteUrl"
                  name="websiteUrl"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>

              {/* Guest Identity & Contact Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    placeholder="e.g. Rajesh Kumar Verma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.customerName)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                  />
                  {fieldErrors.customerName && (
                    <p className="text-xs text-red-700 mt-1">
                      {fieldErrors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    maxLength={22}
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                  />
                  {fieldErrors.phone && (
                    <p className="text-xs text-red-700 mt-1">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Customer Email Row (Part 4: Explicitly Optional!) */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[#292522] mb-1"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#5B202B]" />
                    <span>
                      Email Address (Optional — Receive Automatic Enquiry
                      Acknowledgement)
                    </span>
                  </span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  maxLength={150}
                  placeholder="Leave blank if you only prefer WhatsApp, or enter name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                />
                {fieldErrors.email ? (
                  <p className="text-xs text-red-700 mt-1">
                    {fieldErrors.email}
                  </p>
                ) : (
                  <p className="text-[11px] text-[#73745F] mt-1">
                    If provided, we send an automatic enquiry receipt with your
                    reference ID. Leaving it blank goes straight to WhatsApp.
                  </p>
                )}
              </div>

              {/* Category-Specific Fields: ROOM_BOOKING & CORPORATE_STAY */}
              {(enquiryType === 'ROOM_BOOKING' ||
                enquiryType === 'CORPORATE_STAY') && (
                <>
                  {enquiryType === 'CORPORATE_STAY' && (
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-[#5B202B]" />
                          <span>
                            Company / Organization / Power Project Name *
                          </span>
                        </span>
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        required
                        maxLength={120}
                        placeholder="e.g. UPRVUNL Anpara / Hindalco Renusagar / Engineering Consultant"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.companyName)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      />
                      {fieldErrors.companyName && (
                        <p className="text-xs text-red-700 mt-1">
                          {fieldErrors.companyName}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkIn"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#5B202B]" />
                          Check-In Date (Standard 11:00 AM) *
                        </span>
                      </label>
                      <input
                        id="checkIn"
                        type="date"
                        required
                        min={todayStr}
                        value={checkIn}
                        onChange={(e) => {
                          const nextCheckIn = e.target.value;
                          let nextCheckOut = checkOut;
                          if (nextCheckIn && nextCheckOut <= nextCheckIn) {
                            nextCheckOut = addDaysToDateString(nextCheckIn, 1);
                          }
                          setCheckIn(nextCheckIn);
                          setCheckOut(nextCheckOut);
                        }}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkOut"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#5B202B]" />
                          Check-Out Date (Standard 11:30 AM) *
                        </span>
                      </label>
                      <input
                        id="checkOut"
                        type="date"
                        required
                        min={addDaysToDateString(checkIn || todayStr, 1)}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-3.5 sm:gap-4">
                    <div>
                      <label
                        htmlFor="adults"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#5B202B]" />
                          Adults *
                        </span>
                      </label>
                      <input
                        id="adults"
                        type="number"
                        min={1}
                        max={40}
                        required
                        value={adults}
                        onChange={(e) =>
                          setAdults(
                            Math.max(1, parseInt(e.target.value, 10) || 1)
                          )
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="children"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Children
                      </label>
                      <input
                        id="children"
                        type="number"
                        min={0}
                        max={20}
                        value={children}
                        onChange={(e) =>
                          setChildren(
                            Math.max(0, parseInt(e.target.value, 10) || 0)
                          )
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rooms"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Rooms *
                      </label>
                      <input
                        id="rooms"
                        type="number"
                        min={1}
                        max={35}
                        required
                        value={rooms}
                        onChange={(e) =>
                          setRooms(
                            Math.max(1, parseInt(e.target.value, 10) || 1)
                          )
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="roomCategory"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Verified Room Category
                      </label>
                      <select
                        id="roomCategory"
                        value={roomCategory}
                        onChange={(e) => setRoomCategory(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        {HOTEL_CONFIG.roomPreferences.map((rp) => (
                          <option key={rp.id} value={rp.id}>
                            {rp.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="stayPurpose"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Purpose of Stay
                      </label>
                      <select
                        id="stayPurpose"
                        value={stayPurpose}
                        onChange={(e) => setStayPurpose(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        {STAY_PURPOSE_OPTIONS.map((sp) => (
                          <option key={sp.id} value={sp.id}>
                            {sp.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Quick Corporate & Transit Assistance Toggles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <label
                      className={`min-h-[44px] flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                        gstBillingRequired
                          ? 'bg-[#5B202B]/5 border-[#5B202B] text-[#292522] font-semibold'
                          : 'bg-[#F6F1E8] border-[#E4D8C9] text-[#5C554E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={gstBillingRequired}
                        onChange={(e) =>
                          setGstBillingRequired(e.target.checked)
                        }
                        className="w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                      />
                      <FileText className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>Corporate Billing / Invoice Enquiry</span>
                    </label>

                    <label
                      className={`min-h-[44px] flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                        stationTransferRequired
                          ? 'bg-[#5B202B]/5 border-[#5B202B] text-[#292522] font-semibold'
                          : 'bg-[#F6F1E8] border-[#E4D8C9] text-[#5C554E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={stationTransferRequired}
                        onChange={(e) =>
                          setStationTransferRequired(e.target.checked)
                        }
                        className="w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                      />
                      <Train className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>Anpara Railway Station Transfer Enquiry</span>
                    </label>
                  </div>
                </>
              )}

              {/* Category-Specific Fields: DINING_ENQUIRY & CAFE_ENQUIRY */}
              {(enquiryType === 'DINING_ENQUIRY' ||
                enquiryType === 'CAFE_ENQUIRY') && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="diningDate"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="diningDate"
                        type="date"
                        required
                        min={todayStr}
                        value={diningDate}
                        onChange={(e) => setDiningDate(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="requestedTime"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Requested Time
                      </label>
                      <select
                        id="requestedTime"
                        value={requestedTime}
                        onChange={(e) => setRequestedTime(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        <option value="Breakfast / Morning">
                          Breakfast / Morning
                        </option>
                        <option value="01:00 PM (Lunch)">
                          01:00 PM (Lunch)
                        </option>
                        <option value="02:00 PM (Lunch)">
                          02:00 PM (Lunch)
                        </option>
                        <option value="05:00 PM (Evening Refreshments)">
                          05:00 PM (Evening Refreshments)
                        </option>
                        <option value="08:00 PM (Dinner)">
                          08:00 PM (Dinner)
                        </option>
                        <option value="09:00 PM (Dinner)">
                          09:00 PM (Dinner)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guestCount"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Number of Guests *
                      </label>
                      <input
                        id="guestCount"
                        type="number"
                        min={1}
                        max={150}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(
                            Math.max(1, parseInt(e.target.value, 10) || 2)
                          )
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="diningPreference"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Utensils className="w-3.5 h-3.5 text-[#5B202B]" />
                          Dining Setting Preference
                        </span>
                      </label>
                      <select
                        id="diningPreference"
                        value={diningPreference}
                        onChange={(e) => setDiningPreference(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        <option value="On-Site Restaurant">
                          On-Site Restaurant
                        </option>
                        <option value="Family / Group Dining Table">
                          Family / Group Dining Table
                        </option>
                        <option value="Corporate Group Lunch / Dinner">
                          Corporate Group Lunch / Dinner
                        </option>
                        <option value="Indoor Bar & Lounge Enquiry">
                          Indoor Bar &amp; Lounge Enquiry
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="dietaryRequests"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Dietary or Meal Preferences (Optional)
                      </label>
                      <input
                        id="dietaryRequests"
                        type="text"
                        maxLength={300}
                        placeholder="e.g. Vegetarian / Non-Veg / Group Meal Requirement"
                        value={dietaryRequests}
                        onChange={(e) => setDietaryRequests(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Category-Specific Fields: BANQUET_EVENT */}
              {enquiryType === 'BANQUET_EVENT' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        {SUPPORTED_EVENT_ENQUIRY_TYPES.map((typeOption) => (
                          <option key={typeOption} value={typeOption}>
                            {typeOption}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Preferred Event Date *
                      </label>
                      <input
                        id="eventDate"
                        type="date"
                        required
                        min={todayStr}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="expectedGuests"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Expected Guest Count *
                      </label>
                      <input
                        id="expectedGuests"
                        type="number"
                        min={5}
                        max={500}
                        required
                        value={expectedGuests}
                        onChange={(e) =>
                          setExpectedGuests(
                            Math.max(5, parseInt(e.target.value, 10) || 50)
                          )
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="seatingArrangement"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Seating Arrangement
                      </label>
                      <select
                        id="seatingArrangement"
                        value={seatingArrangement}
                        onChange={(e) => setSeatingArrangement(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        {SUPPORTED_SEATING_ARRANGEMENTS.map((layout) => (
                          <option key={layout} value={layout}>
                            {layout}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="requestedDuration"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        Requested Session / Duration
                      </label>
                      <select
                        id="requestedDuration"
                        value={requestedDuration}
                        onChange={(e) => setRequestedDuration(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                      >
                        <option value="Half-Day Morning Session">
                          Half-Day Morning Session
                        </option>
                        <option value="Half-Day Evening Reception">
                          Half-Day Evening Reception
                        </option>
                        <option value="Full Day Event">Full Day Event</option>
                        <option value="Multi-Day Event + Guest Rooms">
                          Multi-Day Event + Guest Rooms
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredVenue"
                        className="block text-xs font-semibold text-[#292522] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 text-[#5B202B]" />
                          Venue
                        </span>
                      </label>
                      <input
                        id="preferredVenue"
                        type="text"
                        readOnly
                        value={preferredVenue}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8]/70 border border-[#E4D8C9] rounded-md text-[#5C554E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <label
                      className={`min-h-[44px] flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                        cateringRequired
                          ? 'bg-[#5B202B]/5 border-[#5B202B] text-[#292522] font-semibold'
                          : 'bg-[#F6F1E8] border-[#E4D8C9] text-[#5C554E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={cateringRequired}
                        onChange={(e) => setCateringRequired(e.target.checked)}
                        className="w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                      />
                      <Utensils className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>Include In-House Event Catering Quote</span>
                    </label>

                    <label
                      className={`min-h-[44px] flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                        roomBlockRequired
                          ? 'bg-[#5B202B]/5 border-[#5B202B] text-[#292522] font-semibold'
                          : 'bg-[#F6F1E8] border-[#E4D8C9] text-[#5C554E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={roomBlockRequired}
                        onChange={(e) => setRoomBlockRequired(e.target.checked)}
                        className="w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                      />
                      <Building2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>Also Enquire for Guest Room Block</span>
                    </label>
                  </div>
                </>
              )}

              {/* Common Special Requests / Message Field */}
              <div>
                <label
                  htmlFor="specialRequests"
                  className="block text-xs font-semibold text-[#292522] mb-1.5"
                >
                  {enquiryType === 'GENERAL_CONTACT'
                    ? 'Your Message or Question for Reception *'
                    : 'Additional Requests (Expected arrival time, train details, special notes)'}
                </label>
                <textarea
                  id="specialRequests"
                  rows={3}
                  maxLength={600}
                  required={enquiryType === 'GENERAL_CONTACT'}
                  placeholder={
                    enquiryType === 'GENERAL_CONTACT'
                      ? 'Please enter your question regarding our Auri More, Anpara property...'
                      : 'e.g. Arriving at Anpara Railway Station around 10:30 AM; visiting Anpara Thermal Power Station.'
                  }
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                />
                {fieldErrors.specialRequests && (
                  <p className="text-xs text-red-700 mt-1">
                    {fieldErrors.specialRequests}
                  </p>
                )}
              </div>

              {/* Privacy Consent & Zero-LocalStorage Disclosure (Part 11) */}
              <div className="pt-1 space-y-2">
                <label className="flex items-start gap-2.5 text-xs text-[#5C554E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                  />
                  <span>
                    I consent to submit these details to{' '}
                    <strong>Hotel Shri Ram International (Anpara)</strong> to
                    process my enquiry, generate my WhatsApp message, and send
                    an optional acknowledgement email if I provided an email
                    address. I understand that submitting this form or opening
                    WhatsApp does not automatically confirm a reservation until
                    reception confirms live availability.
                  </span>
                </label>
                {fieldErrors.privacyConsent && (
                  <p className="text-xs text-red-700">
                    {fieldErrors.privacyConsent}
                  </p>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => setShowPrivacyDetails((prev) => !prev)}
                    className="text-[11px] font-semibold text-[#5B202B] hover:underline cursor-pointer"
                  >
                    {showPrivacyDetails
                      ? 'Hide Privacy & Data Protection Policy'
                      : 'View Privacy & Data Protection Policy'}
                  </button>
                  {showPrivacyDetails && (
                    <div className="mt-2 p-3.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-[11px] text-[#5C554E] space-y-1.5 leading-relaxed">
                      <p>
                        <strong>1. Purpose-Specific Collection:</strong> Your
                        name, contact phone, optional email, and enquiry
                        details are collected solely to prepare your reception
                        enquiry and optional email acknowledgement.
                      </p>
                      <p>
                        <strong>2. No Browser Personal-Data Storage:</strong> We
                        do not store your name, phone number, email, or enquiry
                        history in browser <code>localStorage</code>,{' '}
                        <code>sessionStorage</code>, or analytics payloads.
                      </p>
                      <p>
                        <strong>3. Reservation Confirmation:</strong> An
                        automatic email acknowledgement or pre-filled WhatsApp
                        chat is an enquiry receipt, not a confirmed room or
                        banquet reservation.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 px-5 bg-[#5B202B] hover:bg-[#45161F] disabled:opacity-65 text-[#F6F1E8] font-semibold text-xs sm:text-sm rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 text-[#B8955E] animate-spin shrink-0" />
                      <span>Processing Enquiry &amp; Opening WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4 text-[#B8955E] shrink-0" />
                      <span>Submit Enquiry &amp; Open WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Post-Submission Reference, Honest Email Status & WhatsApp Fallback Panel */}
            {submissionResult && submissionResult.ok && (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 p-4 sm:p-6 bg-[#F6F1E8] border-2 border-[#B8955E] rounded-xl space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#5B202B] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[#292522]">
                        Enquiry Registered · Ref:{' '}
                        <span className="font-mono text-[#5B202B]">
                          {submissionResult.enquiryReference}
                        </span>
                      </h4>
                      <span className="text-[11px] font-semibold text-[#73745F]">
                        Not a confirmed booking until reception verifies
                      </span>
                    </div>
                    <p className="text-xs text-[#5C554E] mt-1.5 leading-relaxed">
                      {submissionResult.statusMessage}
                    </p>
                  </div>
                </div>

                {/* Honest Email Delivery Status Report */}
                <div className="p-3 bg-[#FFFFFF] border border-[#E4D8C9] rounded-md text-xs space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#292522]">
                      Customer Email Acknowledgement Status:
                    </span>
                    <span className="font-mono font-semibold text-[#5B202B]">
                      {submissionResult.customerEmailStatus}
                    </span>
                  </div>
                  {submissionResult.customerEmailStatus ===
                    'SKIPPED_NO_CUSTOMER_EMAIL' && (
                    <p className="text-[11px] text-[#5C554E]">
                      You left the optional email field blank, so no email was
                      sent. Proceed via WhatsApp below.
                    </p>
                  )}
                  {submissionResult.customerEmailStatus === 'SENT' && (
                    <p className="text-[11px] text-[#5C554E]">
                      An automatic enquiry acknowledgement email with reference{' '}
                      <strong>{submissionResult.enquiryReference}</strong> has
                      been dispatched to your email address.
                    </p>
                  )}
                  {submissionResult.customerEmailStatus ===
                    'NOT_CONFIGURED' && (
                    <p className="text-[11px] text-[#5C554E]">
                      {submissionResult.ownerSetupPendingNote ||
                        'Email provider credentials (RESEND_API_KEY / EMAIL_FROM) are pending owner configuration. Your WhatsApp enquiry is ready below.'}
                    </p>
                  )}
                  {submissionResult.customerEmailStatus === 'FAILED' && (
                    <p className="text-[11px] text-amber-900">
                      Automatic email delivery could not be completed at this
                      moment, but your enquiry reference is active. Please use
                      the WhatsApp button below or call reception directly.
                    </p>
                  )}
                </div>

                <pre className="text-xs bg-[#FFFFFF] border border-[#E4D8C9] rounded-md p-3.5 text-[#292522] whitespace-pre-wrap break-words font-mono max-h-60 overflow-y-auto">
                  {submissionResult.whatsappMessage}
                </pre>

                <div className="p-3 bg-[#5B202B]/5 border border-[#5B202B]/20 rounded-md text-xs text-[#292522]">
                  <strong>Important Step Inside WhatsApp:</strong> If your
                  browser blocked the automatic WhatsApp window, click{' '}
                  <strong>Open in WhatsApp</strong> below, review the
                  pre-filled message, and press <strong>Send</strong> inside
                  WhatsApp.
                </div>

                <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-2.5 sm:gap-3">
                  {submissionResult.whatsappUrl && (
                    <a
                      href={submissionResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('whatsapp_click', {
                          cta_location: 'booking_form_ready_panel',
                        })
                      }
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors shadow-xs"
                    >
                      <MessageSquare className="w-4 h-4 text-[#B8955E] shrink-0" />
                      <span>
                        Open in WhatsApp ({HOTEL_CONFIG.contact.mobileDisplay})
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Enquiry Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Columns: Tariff Transparency, Reservation Policy & Direct Reception Contacts */}
          <div className="lg:col-span-5 space-y-6">
            {/* Tariff & Quotation Policy Card */}
            <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#E4D8C9] pb-3.5">
                <div className="flex items-center gap-2 text-[#5B202B]">
                  <Clock className="w-4 h-4 shrink-0" />
                  <h3 className="text-sm font-semibold text-[#292522]">
                    Tariff &amp; Quotation Policy
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#5B202B]">
                  {tariffSummary.displayBadge}
                </span>
              </div>

              <ul className="text-xs text-[#5C554E] space-y-2.5 leading-relaxed">
                <li>
                  1. <strong>Authentic Front-Desk Quotation:</strong> We never
                  publish fabricated nightly tariffs or misleading discount
                  timers. Live room rates and corporate or banquet quotes are
                  shared directly by our Anpara reception team.
                </li>
                <li>
                  2. <strong>Enquiry Acknowledgement vs. Confirmation:</strong>{' '}
                  Submitting this form generates a unique enquiry reference and
                  opens WhatsApp. A booking is confirmed only after reception
                  verifies availability for your dates.
                </li>
                <li>
                  3. <strong>Standard Check-In / Out Schedule:</strong>{' '}
                  Standard Check-In is <strong>11:00 AM</strong> and Check-Out
                  is <strong>11:30 AM</strong> (confirm early train arrivals
                  with reception).
                </li>
              </ul>
            </div>

            {/* Verified Direct Reception Contact & Disambiguation Card */}
            <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-[#5B202B]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <h3 className="text-sm font-semibold text-[#292522]">
                  Direct Reception Desk (Anpara – PIN 231225)
                </h3>
              </div>

              <div className="space-y-2.5 text-xs text-[#5C554E]">
                <p>
                  <strong>Address:</strong> {HOTEL_CONFIG.address.full}
                </p>
                <p className="tabular-nums">
                  <strong>Mobile / WhatsApp:</strong>{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-[#5B202B] font-semibold underline"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>
                </p>
                <p className="tabular-nums">
                  <strong>Landline:</strong>{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-[#5B202B] font-semibold underline"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                </p>
                <p className="break-all">
                  <strong>Email:</strong>{' '}
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="text-[#5B202B] font-semibold underline"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </p>
              </div>

              <div className="p-3 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-[11px] text-[#5C554E] leading-relaxed">
                <strong>Location Verification:</strong> Please ensure your
                travel plans are for{' '}
                <strong>
                  Auri More, Near Police Station, NH-75, Anpara, Sonbhadra,
                  Uttar Pradesh 231225
                </strong>{' '}
                (Coordinates: 24.2076875, 82.7676875 · Plus Code: 6Q59+33M) —
                independent of similarly named properties in Varanasi,
                Coimbatore, or Lucknow.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
