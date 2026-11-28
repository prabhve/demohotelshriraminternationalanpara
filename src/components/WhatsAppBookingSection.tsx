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
  History,
  Trash2,
  FileText,
  Train,
  Phone,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  BookingEnquiryFormValues,
  buildWhatsAppEnquiryMessage,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';

interface LocalSavedEnquiry {
  id: string;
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
  whatsappMessage: string;
  createdAt: string;
}

const LOCAL_STORAGE_KEY = 'sri_anpara_recent_enquiries';

export interface PrefilledBookingDraft {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  roomPreference?: string;
  stayPurpose?: string;
  timestamp?: number;
}

interface WhatsAppBookingSectionProps {
  lang?: 'en' | 'hi';
  preselectedRoomPreference?: string;
  prefilledDraft?: PrefilledBookingDraft | null;
}

export const WhatsAppBookingSection: React.FC<WhatsAppBookingSectionProps> = ({
  lang = 'en',
  preselectedRoomPreference,
  prefilledDraft,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  const [formValues, setFormValues] = useState<BookingEnquiryFormValues>({
    guestName: '',
    mobile: '',
    email: '',
    checkIn: todayStr,
    checkOut: tomorrowStr,
    adults: 2,
    children: 0,
    rooms: 1,
    roomPreference:
      preselectedRoomPreference || HOTEL_CONFIG.roomPreferences[0].id,
    stayPurpose: HOTEL_CONFIG.stayPurposes[0].id,
    specialRequests: '',
    privacyConsent: false,
  });

  const [requireGstInvoice, setRequireGstInvoice] = useState<boolean>(false);
  const [requireStationTransfer, setRequireStationTransfer] =
    useState<boolean>(false);

  useEffect(() => {
    if (preselectedRoomPreference) {
      setFormValues((prev) => ({
        ...prev,
        roomPreference: preselectedRoomPreference,
      }));
    }
  }, [preselectedRoomPreference]);

  useEffect(() => {
    if (prefilledDraft) {
      setFormValues((prev) => ({
        ...prev,
        checkIn: prefilledDraft.checkIn || prev.checkIn,
        checkOut: prefilledDraft.checkOut || prev.checkOut,
        adults: prefilledDraft.adults ?? prev.adults,
        roomPreference: prefilledDraft.roomPreference || prev.roomPreference,
        stayPurpose: prefilledDraft.stayPurpose || prev.stayPurpose,
      }));
    }
  }, [prefilledDraft]);

  useEffect(() => {
    const handlePrefillEvent = (event: Event) => {
      const customEvent = event as CustomEvent<PrefilledBookingDraft>;
      const draft = customEvent.detail;
      if (!draft) return;
      setFormValues((prev) => ({
        ...prev,
        checkIn: draft.checkIn || prev.checkIn,
        checkOut: draft.checkOut || prev.checkOut,
        adults: draft.adults ?? prev.adults,
        roomPreference: draft.roomPreference || prev.roomPreference,
        stayPurpose: draft.stayPurpose || prev.stayPurpose,
      }));
    };

    window.addEventListener('sri:prefill-booking', handlePrefillEvent);
    return () =>
      window.removeEventListener('sri:prefill-booking', handlePrefillEvent);
  }, []);

  const [validationError, setValidationError] = useState<string>('');
  const [generatedMessage, setGeneratedMessage] = useState<string>('');
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);
  const [recentEnquiries, setRecentEnquiries] = useState<LocalSavedEnquiry[]>(
    []
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        setRecentEnquiries(JSON.parse(raw));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const stayNights = Math.max(
    1,
    Math.ceil(
      (new Date(formValues.checkOut).getTime() -
        new Date(formValues.checkIn).getTime()) /
        86400000
    ) || 1
  );

  const validateForm = (): string | null => {
    const trimmedName = formValues.guestName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 100) {
      return lang === 'hi'
        ? 'कृपया अपना पूरा नाम दर्ज करें (2–100 अक्षर)।'
        : 'Please enter your full name (2–100 characters).';
    }

    const cleanedMobile = formValues.mobile.trim();
    if (!/^[0-9+\-\s()]{7,25}$/.test(cleanedMobile)) {
      return lang === 'hi'
        ? 'कृपया एक मान्य मोबाइल नंबर दर्ज करें।'
        : 'Please enter a valid 10-digit mobile number (with optional country code).';
    }

    if (
      formValues.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())
    ) {
      return lang === 'hi'
        ? 'कृपया एक मान्य ईमेल पता दर्ज करें।'
        : 'Please enter a valid email address or leave it blank.';
    }

    if (!formValues.checkIn || !formValues.checkOut) {
      return lang === 'hi'
        ? 'कृपया चेक-इन और चेक-आउट तिथियां चुनें।'
        : 'Please select both check-in and check-out dates.';
    }

    if (formValues.checkIn < todayStr) {
      return lang === 'hi'
        ? 'चेक-इन तिथि आज या भविष्य की होनी चाहिए।'
        : 'Check-in date cannot be in the past.';
    }

    if (formValues.checkOut <= formValues.checkIn) {
      return lang === 'hi'
        ? 'चेक-आउट तिथि चेक-इन तिथि के बाद की होनी चाहिए।'
        : 'Check-out date must be after the check-in date.';
    }

    if (formValues.adults < 1 || formValues.adults > 30) {
      return 'Number of adults must be between 1 and 30.';
    }

    if (formValues.children < 0 || formValues.children > 20) {
      return 'Number of children must be between 0 and 20.';
    }

    if (formValues.rooms < 1 || formValues.rooms > 15) {
      return 'Number of rooms must be between 1 and 15.';
    }

    if (!formValues.privacyConsent) {
      return lang === 'hi'
        ? 'कृपया व्हाट्सएप के माध्यम से बुकिंग पूछताछ भेजने के लिए सहमति बॉक्स को चुनें।'
        : 'Please check the consent box to generate your WhatsApp reservation enquiry.';
    }

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const errorMsg = validateForm();
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    const requestAddons: string[] = [];
    if (requireGstInvoice) {
      requestAddons.push('Corporate Billing / Tax Invoice Enquiry');
    }
    if (requireStationTransfer) {
      requestAddons.push(
        'Anpara Railway Station (~1 km) Cab / Transfer Assistance Enquiry'
      );
    }
    if (formValues.specialRequests.trim()) {
      requestAddons.push(formValues.specialRequests.trim());
    }

    const combinedValues: BookingEnquiryFormValues = {
      ...formValues,
      specialRequests: requestAddons.join(' | '),
    };

    const message = buildWhatsAppEnquiryMessage(combinedValues);
    const url = buildWhatsAppClickToChatUrl(message);

    setGeneratedMessage(message);
    setWhatsappUrl(url);

    trackConversionEvent('booking_form_submission', {
      room_preference: formValues.roomPreference,
      stay_purpose: formValues.stayPurpose,
      rooms_count: Number(formValues.rooms),
      adults_count: Number(formValues.adults),
      nights_count: stayNights,
    });

    const entry: LocalSavedEnquiry = {
      id: `enq_${Date.now()}`,
      guestName: formValues.guestName.trim(),
      mobile: formValues.mobile.trim(),
      email: formValues.email.trim(),
      checkIn: formValues.checkIn,
      checkOut: formValues.checkOut,
      adults: Number(formValues.adults),
      children: Number(formValues.children),
      rooms: Number(formValues.rooms),
      roomPreference: formValues.roomPreference,
      stayPurpose: formValues.stayPurpose,
      specialRequests: combinedValues.specialRequests,
      whatsappMessage: message,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [entry, ...recentEnquiries].slice(0, 5);
    setRecentEnquiries(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const handleClearRecent = (id: string) => {
    const updated = recentEnquiries.filter((item) => item.id !== id);
    setRecentEnquiries(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const directWhatsAppEnquiryUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI am planning a stay in Anpara and would like to enquire about room accommodation and booking details at your property (Auri More, Near Police Station, Anpara - 231225).`
  );

  return (
    <section
      id="booking"
      className="bg-[#E8DDD0]/60 border-b border-[#E4D8C9]"
    >
      {/* Wide Heritage Burgundy Reservation Banner (Section 8) */}
      <div className="bg-[#5B202B] text-[#F6F1E8] border-b border-[#B8955E]/35 py-10 sm:py-14">
        <div className="sri-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#B8955E] uppercase mb-2">
              Direct Reception Reservations · Anpara, Sonbhadra
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#F6F1E8]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Planning Your Stay in Anpara?
            </h2>
            <p className="text-fluid-body text-[#E8DDD0] mt-2.5">
              Connect with our team to enquire about accommodation and booking
              details. Use the reservation form below to prepare a structured
              WhatsApp message or reach our reception desk directly.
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
              <span>Enquire on WhatsApp</span>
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

      {/* Main Booking Enquiry Form Container */}
      <div className="sri-container sri-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-8 shadow-xs">
            <div className="border-b border-[#E4D8C9] pb-5 mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#5B202B] uppercase mb-1">
                  {lang === 'hi'
                    ? 'प्रत्यक्ष व्हाट्सएप आरक्षण पूछताछ'
                    : 'Custom Stay Enquiry · Direct Front-Desk Confirmation'}
                </p>
                <h3
                  className="text-fluid-card font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {lang === 'hi'
                    ? 'व्हाट्सएप पर कमरे की उपलब्धता और किराया जानें'
                    : 'Prepare Your WhatsApp Reservation Enquiry'}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C554E] mt-2 leading-relaxed">
                  {lang === 'hi'
                    ? 'अपनी यात्रा की तिथियां और आवश्यकताएं भरें। यह फॉर्म होटल श्री राम इंटरनेशनल (अनपरा) के रिसेप्शन के लिए आपका व्हाट्सएप संदेश तैयार करेगा।'
                    : 'Enter your check-in dates and guest details below to generate a pre-filled WhatsApp enquiry for Hotel Shri Ram International reception (+91 95986 14567).'}
                </p>
              </div>
              <div className="px-3 py-1.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-xs font-semibold text-[#5B202B] shrink-0 tabular-nums">
                {stayNights} {stayNights === 1 ? 'Night' : 'Nights'} ·{' '}
                {formValues.rooms} {formValues.rooms === 1 ? 'Room' : 'Rooms'}
              </div>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guestName"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi' ? 'अतिथि का पूरा नाम *' : 'Full Name *'}
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    placeholder="e.g. Rajesh Kumar Verma"
                    value={formValues.guestName}
                    onChange={(e) =>
                      setFormValues({ ...formValues, guestName: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    required
                    autoComplete="tel"
                    maxLength={25}
                    placeholder="e.g. +91 98765 43210"
                    value={formValues.mobile}
                    onChange={(e) =>
                      setFormValues({ ...formValues, mobile: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi'
                      ? 'ईमेल पता (वैकल्पिक)'
                      : 'Email Address (Optional)'}
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    maxLength={150}
                    placeholder="name@company.com"
                    value={formValues.email}
                    onChange={(e) =>
                      setFormValues({ ...formValues, email: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkIn"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#5B202B]" />
                      {lang === 'hi' ? 'चेक-इन तिथि *' : 'Check-in Date *'}
                    </span>
                  </label>
                  <input
                    id="checkIn"
                    type="date"
                    required
                    min={todayStr}
                    value={formValues.checkIn}
                    onChange={(e) => {
                      const nextCheckIn = e.target.value;
                      let nextCheckOut = formValues.checkOut;
                      if (nextCheckIn && nextCheckOut <= nextCheckIn) {
                        const d = new Date(nextCheckIn);
                        if (!Number.isNaN(d.getTime())) {
                          d.setDate(d.getDate() + 1);
                          nextCheckOut = d.toISOString().split('T')[0];
                        }
                      }
                      setFormValues({
                        ...formValues,
                        checkIn: nextCheckIn,
                        checkOut: nextCheckOut,
                      });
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
                      {lang === 'hi' ? 'चेक-आउट तिथि *' : 'Check-out Date *'}
                    </span>
                  </label>
                  <input
                    id="checkOut"
                    type="date"
                    required
                    min={formValues.checkIn || todayStr}
                    value={formValues.checkOut}
                    onChange={(e) =>
                      setFormValues({ ...formValues, checkOut: e.target.value })
                    }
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
                      {lang === 'hi' ? 'वयस्क (Adults) *' : 'Adults *'}
                    </span>
                  </label>
                  <input
                    id="adults"
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={formValues.adults}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        adults: Math.max(1, parseInt(e.target.value, 10) || 1),
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="children"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi' ? 'बच्चे (Children)' : 'Children'}
                  </label>
                  <input
                    id="children"
                    type="number"
                    min={0}
                    max={20}
                    value={formValues.children}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        children: Math.max(
                          0,
                          parseInt(e.target.value, 10) || 0
                        ),
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rooms"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi' ? 'कमरे (Rooms) *' : 'Rooms *'}
                  </label>
                  <input
                    id="rooms"
                    type="number"
                    min={1}
                    max={15}
                    required
                    value={formValues.rooms}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        rooms: Math.max(1, parseInt(e.target.value, 10) || 1),
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="roomPreference"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi' ? 'कमरे की प्राथमिकता' : 'Room Preference'}
                  </label>
                  <select
                    id="roomPreference"
                    value={formValues.roomPreference}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        roomPreference: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                  >
                    {HOTEL_CONFIG.roomPreferences.map((rp) => (
                      <option key={rp.id} value={rp.id}>
                        {lang === 'hi' ? rp.hindiLabel : rp.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="stayPurpose"
                    className="block text-xs font-semibold text-[#292522] mb-1.5"
                  >
                    {lang === 'hi'
                      ? 'ठहरने का उद्देश्य (वैकल्पिक)'
                      : 'Purpose of Stay (Optional)'}
                  </label>
                  <select
                    id="stayPurpose"
                    value={formValues.stayPurpose}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        stayPurpose: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                  >
                    {HOTEL_CONFIG.stayPurposes.map((sp) => (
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
                    requireGstInvoice
                      ? 'bg-[#5B202B]/5 border-[#5B202B] text-[#292522] font-semibold'
                      : 'bg-[#F6F1E8] border-[#E4D8C9] text-[#5C554E]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={requireGstInvoice}
                    onChange={(e) => setRequireGstInvoice(e.target.checked)}
                    className="w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                  />
                  <FileText className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'कॉर्पोरेट बिलिंग / इनवॉइस पूछताछ'
                      : 'Corporate Billing / Tax Invoice Enquiry'}
                  </span>
                </label>

                <label
                  className={`min-h-[44px] flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                    requireStationTransfer
                      ? 'bg-[#5B202B]/5 border-[#5B202B] text-[#292522] font-semibold'
                      : 'bg-[#F6F1E8] border-[#E4D8C9] text-[#5C554E]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={requireStationTransfer}
                    onChange={(e) =>
                      setRequireStationTransfer(e.target.checked)
                    }
                    className="w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                  />
                  <Train className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'अनपरा रेलवे स्टेशन (1 किमी) कैब सहायता'
                      : 'Anpara Station (~1 km) Cab Assistance'}
                  </span>
                </label>
              </div>

              <div>
                <label
                  htmlFor="specialRequests"
                  className="block text-xs font-semibold text-[#292522] mb-1.5"
                >
                  {lang === 'hi'
                    ? 'विशेष अनुरोध (आगमन का समय, भोजन प्राथमिकता)'
                    : 'Special Requests (Expected arrival time, meal preference, group details)'}
                </label>
                <textarea
                  id="specialRequests"
                  rows={3}
                  maxLength={500}
                  placeholder="e.g. Arriving by Shaktipunj Express around 10:00 AM; visiting Anpara Thermal Power project."
                  value={formValues.specialRequests}
                  onChange={(e) =>
                    setFormValues({
                      ...formValues,
                      specialRequests: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F6F1E8] border border-[#E4D8C9] rounded-md focus:outline-none focus:border-[#5B202B]"
                />
              </div>

              <div className="pt-1">
                <label className="flex items-start gap-2.5 text-xs text-[#5C554E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formValues.privacyConsent}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        privacyConsent: e.target.checked,
                      })
                    }
                    className="mt-0.5 w-4 h-4 rounded border-[#E4D8C9] text-[#5B202B] focus:ring-[#5B202B] shrink-0"
                  />
                  <span>
                    {lang === 'hi'
                      ? 'मैं सहमत हूँ कि यह विवरण होटल श्री राम इंटरनेशनल (अनपरा) के साथ व्हाट्सएप आरक्षण पूछताछ के लिए साझा किया जाएगा। व्हाट्सएप खोलने से स्वतः बुकिंग कन्फर्म नहीं होती—कृपया व्हाट्सएप में Send दबाएं।'
                      : 'I consent to use these details to generate a WhatsApp reservation enquiry to Hotel Shri Ram International, Anpara. I understand that opening WhatsApp does not automatically confirm a reservation until the hotel confirms availability.'}
                  </span>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full min-h-[46px] py-3.5 px-5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] font-semibold text-xs sm:text-sm rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8955E] shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'व्हाट्सएप पूछताछ संदेश तैयार करें'
                      : 'Prepare & Open WhatsApp Reservation Enquiry'}
                  </span>
                </button>
              </div>
            </form>

            {/* Post-Submission Confirmation & Click-to-Chat Deep Link Panel */}
            {whatsappUrl && (
              <div className="mt-8 p-4 sm:p-5 bg-[#F6F1E8] border border-[#B8955E] rounded-xl">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[#5B202B] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#292522]">
                      {lang === 'hi'
                        ? 'आपका व्हाट्सएप पूछताछ संदेश तैयार है'
                        : 'Your Pre-Filled WhatsApp Enquiry Is Ready'}
                    </h4>
                    <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                      {lang === 'hi'
                        ? 'महत्वपूर्ण: नीचे दिए गए बटन पर क्लिक करके व्हाट्सएप खोलें और संदेश भेजने के लिए व्हाट्सएप में Send बटन दबाएं। होटल रिसेप्शन (+91 95986 14567) उपलब्धता और किराया कन्फर्म करेगा।'
                        : 'Important: Opening WhatsApp does not automatically send the message or confirm a reservation. Click the button below, review your pre-filled details in WhatsApp, and press Send. Our reception team will reply with live room availability and rates.'}
                    </p>
                  </div>
                </div>

                <pre className="text-xs bg-[#FFFFFF] border border-[#E4D8C9] rounded-md p-3.5 text-[#292522] whitespace-pre-wrap break-words font-mono mb-4 max-h-56 overflow-y-auto">
                  {generatedMessage}
                </pre>

                <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-2.5 sm:gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', {
                        cta_location: 'booking_form_ready_panel',
                      })
                    }
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#B8955E] shrink-0" />
                    <span>
                      Open in WhatsApp ({HOTEL_CONFIG.contact.mobileDisplay})
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Local Preserved Booking Drafts + Direct Reception Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 shadow-xs">
              <div className="flex items-center gap-2.5 border-b border-[#E4D8C9] pb-4 mb-4">
                <History className="w-4 h-4 text-[#5B202B] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#5B202B] uppercase tracking-wider">
                    {lang === 'hi'
                      ? 'हाल की बुकिंग पूछताछ'
                      : 'Saved Enquiry Drafts'}
                  </span>
                  <h3
                    className="text-xl font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? 'आपके इस ब्राउज़र में सहेजी गई पूछताछ'
                      : 'Recent WhatsApp Enquiries on This Device'}
                  </h3>
                </div>
              </div>

              {recentEnquiries.length === 0 ? (
                <div className="p-4 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-xs text-[#5C554E] leading-relaxed">
                  {lang === 'hi'
                    ? 'जब आप फॉर्म सबमिट करेंगे, तो आपकी बुकिंग का विवरण यहाँ सुरक्षित रहेगा ताकि आप किसी भी समय एक क्लिक में व्हाट्सएप चैट पुनः खोल सकें।'
                    : 'When you prepare a reservation enquiry, your stay dates and message are preserved locally in your browser so you can re-open your WhatsApp chat anytime with one click.'}
                </div>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {recentEnquiries.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-[#292522] tabular-nums">
                          {item.checkIn} → {item.checkOut}
                        </span>
                        <span className="text-[#73745F] tabular-nums">
                          {item.createdAt}
                        </span>
                      </div>
                      <p className="text-[#5C554E] mb-2 break-words">
                        {item.guestName} · {item.roomPreference} · {item.rooms}{' '}
                        Room(s)
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E4D8C9]">
                        <a
                          href={buildWhatsAppClickToChatUrl(
                            item.whatsappMessage
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#5B202B] font-semibold hover:underline py-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                          <span>Re-open in WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleClearRecent(item.id)}
                          className="inline-flex items-center gap-1 text-[#73745F] hover:text-red-700 cursor-pointer py-1"
                        >
                          <Trash2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Booking Policy & Direct Reception Contacts */}
            <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-[#5B202B]">
                <Clock className="w-4 h-4 shrink-0" />
                <h3 className="text-sm font-semibold text-[#292522]">
                  Transparent Reservation Policy
                </h3>
              </div>
              <ul className="text-xs text-[#5C554E] space-y-2.5 leading-relaxed">
                <li>
                  1. <strong>Direct Front-Desk Quotation:</strong> We do not
                  display fabricated room tariffs or artificial urgency
                  counters. Room availability and applicable rates are shared
                  directly by our Anpara reception team.
                </li>
                <li>
                  2. <strong>Verified Telephone Support:</strong> Prefer
                  speaking directly with reception? Call our mobile desk at{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-[#5B202B] font-semibold underline tabular-nums"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>{' '}
                  or landline{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-[#5B202B] font-semibold underline tabular-nums"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                  .
                </li>
                <li>
                  3. <strong>Anpara Location Verification:</strong> Please
                  ensure your travel plans are for{' '}
                  <strong>
                    Auri More, Near Police Station, Anpara, Sonbhadra (231225)
                  </strong>
                  .
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
