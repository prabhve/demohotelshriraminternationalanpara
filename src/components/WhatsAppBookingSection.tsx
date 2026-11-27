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
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  BookingEnquiryFormValues,
  buildWhatsAppEnquiryMessage,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';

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

  // Quick add-on toggles selectively integrated from the previous website's booking flow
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

  // Compute stay nights dynamically for clear UX summary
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

    // Preserve booking details locally in browser storage for guest convenience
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

  return (
    <section
      id="booking"
      className="py-16 md:py-24 bg-[#F3EFEA] border-y border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-7 bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="border-b border-[#E5E0D8] pb-5 mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-1">
                  {lang === 'hi'
                    ? 'प्रत्यक्ष व्हाट्सएप आरक्षण पूछताछ'
                    : 'Direct Reception Enquiry · No Upfront Payment Gateway'}
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'व्हाट्सएप पर कमरे की उपलब्धता और किराया जानें'
                    : 'Enquire About Room Availability & Tariff on WhatsApp'}
                </h2>
                <p className="text-sm text-[#4A5550] mt-2 leading-relaxed">
                  {lang === 'hi'
                    ? 'अपनी यात्रा की तिथियां और आवश्यकताएं भरें। यह फॉर्म होटल श्री राम इंटरनेशनल (अनपरा) के रिसेप्शन के लिए आपका व्हाट्सएप संदेश तैयार करेगा।'
                    : 'Complete your stay requirements below to generate a pre-filled WhatsApp enquiry directly to Hotel Shri Ram International reception (+91 95986 14567).'}
                </p>
              </div>
              <div className="px-3 py-1.5 bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg text-xs font-mono text-[#1B3B2B] shrink-0 tabular-nums">
                {stayNights} {stayNights === 1 ? 'Night' : 'Nights'} ·{' '}
                {formValues.rooms} {formValues.rooms === 1 ? 'Room' : 'Rooms'}
              </div>
            </div>

            {validationError && (
              <div
                role="alert"
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-900 text-sm"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guestName"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    {lang === 'hi' ? 'अतिथि का पूरा नाम *' : 'Full Name *'}
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="e.g. Rajesh Kumar Verma"
                    value={formValues.guestName}
                    onChange={(e) =>
                      setFormValues({ ...formValues, guestName: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    required
                    maxLength={25}
                    placeholder="e.g. +91 98765 43210"
                    value={formValues.mobile}
                    onChange={(e) =>
                      setFormValues({ ...formValues, mobile: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    {lang === 'hi'
                      ? 'ईमेल पता (वैकल्पिक)'
                      : 'Email Address (Optional)'}
                  </label>
                  <input
                    id="email"
                    type="email"
                    maxLength={150}
                    placeholder="name@company.com"
                    value={formValues.email}
                    onChange={(e) =>
                      setFormValues({ ...formValues, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkIn"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#1B3B2B]" />
                      {lang === 'hi' ? 'चेक-इन तिथि *' : 'Check-in Date *'}
                    </span>
                  </label>
                  <input
                    id="checkIn"
                    type="date"
                    required
                    min={todayStr}
                    value={formValues.checkIn}
                    onChange={(e) =>
                      setFormValues({ ...formValues, checkIn: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkOut"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#1B3B2B]" />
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="adults"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#1B3B2B]" />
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="children"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rooms"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="roomPreference"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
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
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                  >
                    {HOTEL_CONFIG.stayPurposes.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        {sp.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quick Corporate & Transit Assistance Toggles (Integrated from Old Booking Flow) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <label
                  className={`flex items-center gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                    requireGstInvoice
                      ? 'bg-[#1B3B2B]/5 border-[#1B3B2B] text-[#1C2420] font-medium'
                      : 'bg-[#FAF8F5] border-[#D5CFC4] text-[#4A5550]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={requireGstInvoice}
                    onChange={(e) => setRequireGstInvoice(e.target.checked)}
                    className="rounded border-[#D5CFC4] text-[#1B3B2B] focus:ring-[#1B3B2B]"
                  />
                  <FileText className="w-3.5 h-3.5 text-[#1B3B2B] shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'कॉर्पोरेट बिलिंग / इनवॉइस पूछताछ'
                      : 'Corporate Billing / Tax Invoice Enquiry'}
                  </span>
                </label>

                <label
                  className={`flex items-center gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                    requireStationTransfer
                      ? 'bg-[#1B3B2B]/5 border-[#1B3B2B] text-[#1C2420] font-medium'
                      : 'bg-[#FAF8F5] border-[#D5CFC4] text-[#4A5550]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={requireStationTransfer}
                    onChange={(e) =>
                      setRequireStationTransfer(e.target.checked)
                    }
                    className="rounded border-[#D5CFC4] text-[#1B3B2B] focus:ring-[#1B3B2B]"
                  />
                  <Train className="w-3.5 h-3.5 text-[#1B3B2B] shrink-0" />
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
                  className="block text-xs font-medium text-[#1C2420] mb-1.5"
                >
                  {lang === 'hi'
                    ? 'विशेष अनुरोध (आगमन का समय, भोजन प्राथमिकता)'
                    : 'Additional Notes (Expected arrival time, meal preference, group details)'}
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div className="pt-1">
                <label className="flex items-start gap-2.5 text-xs text-[#4A5550] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formValues.privacyConsent}
                    onChange={(e) =>
                      setFormValues({
                        ...formValues,
                        privacyConsent: e.target.checked,
                      })
                    }
                    className="mt-0.5 rounded border-[#D5CFC4] text-[#1B3B2B] focus:ring-[#1B3B2B]"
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
                  className="w-full py-3.5 px-6 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] font-medium text-sm rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#C5A059]" />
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
              <div className="mt-8 p-5 bg-[#FAF8F5] border border-[#C5A059] rounded-xl">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#1C2420]">
                      {lang === 'hi'
                        ? 'आपका व्हाट्सएप पूछताछ संदेश तैयार है'
                        : 'Your Pre-Filled WhatsApp Enquiry Is Ready'}
                    </h3>
                    <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                      {lang === 'hi'
                        ? 'महत्वपूर्ण: नीचे दिए गए बटन पर क्लिक करके व्हाट्सएप खोलें और संदेश भेजने के लिए व्हाट्सएप में Send बटन दबाएं। होटल रिसेप्शन (+91 95986 14567) उपलब्धता और किराया कन्फर्म करेगा।'
                        : 'Important: Opening WhatsApp does not automatically send the message or confirm a reservation. Click the button below, review your pre-filled details in WhatsApp, and press Send. Our reception team will reply with live room availability and rates.'}
                    </p>
                  </div>
                </div>

                <pre className="text-xs bg-white border border-[#E5E0D8] rounded-lg p-3.5 text-[#1C2420] whitespace-pre-wrap font-mono mb-4 max-h-56 overflow-y-auto">
                  {generatedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                    <span>
                      Open in WhatsApp ({HOTEL_CONFIG.contact.mobileDisplay})
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-white hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-medium rounded-lg transition-colors cursor-pointer"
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
            {/* Preserved Booking Enquiries (Client-side Local Storage, Zero Cloud DB Dependency) */}
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2.5 border-b border-[#E5E0D8] pb-4 mb-4">
                <History className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                <div>
                  <span className="text-xs font-medium text-[#1B3B2B]">
                    {lang === 'hi'
                      ? 'हाल की बुकिंग पूछताछ'
                      : 'Preserved Enquiry Details'}
                  </span>
                  <h3
                    className="text-xl font-semibold text-[#1C2420]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? 'आपके इस ब्राउज़र में सहेजी गई पूछताछ'
                      : 'Recent WhatsApp Enquiries on This Device'}
                  </h3>
                </div>
              </div>

              {recentEnquiries.length === 0 ? (
                <div className="p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg text-xs text-[#4A5550] leading-relaxed">
                  {lang === 'hi'
                    ? 'जब आप फॉर्म सबमिट करेंगे, तो आपकी बुकिंग का विवरण यहाँ सुरक्षित रहेगा ताकि आप किसी भी समय एक क्लिक में व्हाट्सएप चैट पुनः खोल सकें।'
                    : 'When you prepare a reservation enquiry, your stay dates and message are preserved locally in your browser so you can re-open your WhatsApp chat anytime with one click.'}
                </div>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {recentEnquiries.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-[#1C2420] tabular-nums">
                          {item.checkIn} → {item.checkOut}
                        </span>
                        <span className="text-[#4A5550] tabular-nums">
                          {item.createdAt}
                        </span>
                      </div>
                      <p className="text-[#4A5550] mb-2">
                        {item.guestName} · {item.roomPreference} · {item.rooms}{' '}
                        Room(s)
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E0D8]">
                        <a
                          href={buildWhatsAppClickToChatUrl(
                            item.whatsappMessage
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1B3B2B] font-semibold hover:underline"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Re-open in WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleClearRecent(item.id)}
                          className="inline-flex items-center gap-1 text-[#4A5550] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Booking Policy & Direct Reception Contacts */}
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#1B3B2B]">
                <Clock className="w-4 h-4 shrink-0" />
                <h3 className="text-sm font-semibold text-[#1C2420]">
                  Transparent Reservation Policy
                </h3>
              </div>
              <ul className="text-xs text-[#4A5550] space-y-2.5 leading-relaxed">
                <li>
                  1. <strong>Direct Front-Desk Quotation:</strong> We do not display fabricated room tariffs or artificial urgency counters. Room availability and applicable rates are shared directly by our Anpara reception team.
                </li>
                <li>
                  2. <strong>Verified Telephone Support:</strong> Prefer speaking directly with reception? Call our mobile desk at{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-[#1B3B2B] font-semibold underline tabular-nums"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>{' '}
                  or landline{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-[#1B3B2B] font-semibold underline tabular-nums"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                  .
                </li>
                <li>
                  3. <strong>Anpara Location Verification:</strong> Please ensure your travel plans are for{' '}
                  <strong>Auri More, Near Police Station, Anpara, Sonbhadra (231225)</strong>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
