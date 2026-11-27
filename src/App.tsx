import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Mail,
  Maximize2,
  X,
  CheckCircle2,
  Utensils,
  Car,
  Tv,
  ThermometerSun,
  Droplets,
  Building2,
  FileCheck2,
  Globe,
  Menu,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from './config/hotelConfig.ts';
import { WhatsAppBookingSection } from './components/WhatsAppBookingSection.tsx';
import { GuestExperiencesSection } from './components/GuestExperiencesSection.tsx';
import { LocationMapSection } from './components/LocationMapSection.tsx';
import { AiConciergeSection } from './components/AiConciergeSection.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';

interface LightboxItem {
  title: string;
  subtitle: string;
  src: string;
  category: string;
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedRoomPref, setSelectedRoomPref] = useState<string>(
    HOTEL_CONFIG.roomPreferences[0].id
  );
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [showAuditModal, setShowAuditModal] = useState<boolean>(false);

  const directWhatsAppUrl = buildWhatsAppClickToChatUrl(
    'Hello Hotel Shri Ram International Team (Auri More, Anpara),\n\nI would like to enquire about room availability and applicable tariffs for an upcoming stay.\n\nThank you.'
  );

  const handleSelectRoomForEnquiry = (prefId: string) => {
    setSelectedRoomPref(prefId);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const authorizedGalleryAssets: LightboxItem[] = [
    {
      title: 'Auri More Architectural Elevation Schematic',
      subtitle:
        'First-party architectural elevation reference for Hotel Shri Ram International (24.2076875° N, 82.7676875° E)',
      src: '/assets/hotel/exterior/auri-more-architectural-elevation.svg',
      category: 'Exterior Schematic',
    },
    {
      title: 'Hotel Shri Ram International Monogram Identity',
      subtitle:
        'Official typographic crest for the Auri More, Anpara property',
      src: '/assets/hotel/logo/sri-monogram.svg',
      category: 'Brand Identity',
    },
  ];

  const getFacilityIcon = (id: string) => {
    switch (id) {
      case 'ac-rooms':
        return <ThermometerSun className="w-5 h-5 text-[#1B3B2B]" />;
      case 'attached-bath':
        return <Droplets className="w-5 h-5 text-[#1B3B2B]" />;
      case 'dining':
        return <Utensils className="w-5 h-5 text-[#1B3B2B]" />;
      case 'parking':
        return <Car className="w-5 h-5 text-[#1B3B2B]" />;
      case 'tv-entertainment':
        return <Tv className="w-5 h-5 text-[#1B3B2B]" />;
      default:
        return <Building2 className="w-5 h-5 text-[#1B3B2B]" />;
    }
  };

  return (
    <ErrorBoundary>
      <div
        className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C2420]"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* Strict 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-[#E5E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single text element wordmark */}
            <a
              href="#top"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1C2420] whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {lang === 'hi' ? HOTEL_CONFIG.hindiName : HOTEL_CONFIG.name}
            </a>

            {/* Zone 2: 5 concise single-line navigation links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5550]">
              <a
                href="#about"
                className="hover:text-[#1C2420] transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'परिचय' : 'About'}
              </a>
              <a
                href="#rooms"
                className="hover:text-[#1C2420] transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'आवास' : 'Accommodation'}
              </a>
              <a
                href="#facilities"
                className="hover:text-[#1C2420] transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'सुविधाएं' : 'Facilities'}
              </a>
              <a
                href="#location"
                className="hover:text-[#1C2420] transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'स्थान' : 'Location'}
              </a>
              <a
                href="#concierge"
                className="hover:text-[#1C2420] transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'यात्रा सहायक' : 'Concierge'}
              </a>
            </nav>

            {/* Zone 3: 1 primary action on desktop, mobile menu button on small viewports */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#booking"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FAF8F5] bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {lang === 'hi'
                    ? 'व्हाट्सएप बुकिंग'
                    : 'Enquire on WhatsApp'}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Mobile Menu"
                className="md:hidden p-2 text-[#1C2420] hover:bg-[#EAE4DC] rounded-lg transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-b border-[#E5E0D8] px-4 py-4 space-y-3">
              <div className="flex flex-col space-y-2.5 text-sm font-medium text-[#1C2420]">
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi' ? 'होटल परिचय (About)' : 'About the Hotel'}
                </a>
                <a
                  href="#rooms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi'
                    ? 'कमरे एवं आवास (Accommodation)'
                    : 'Accommodation & Rooms'}
                </a>
                <a
                  href="#facilities"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi'
                    ? 'सत्यापित सुविधाएं (Facilities)'
                    : 'Facilities & Dining'}
                </a>
                <a
                  href="#gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi'
                    ? 'गैलरी और मीडिया (Gallery)'
                    : 'Verified Media Gallery'}
                </a>
                <a
                  href="#experiences"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi'
                    ? 'अतिथि अनुभव (Guest Experiences)'
                    : 'Guest Experiences & Reviews'}
                </a>
                <a
                  href="#location"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi'
                    ? 'स्थान और मैप (Location)'
                    : 'Location & Directions'}
                </a>
                <a
                  href="#concierge"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[#F3EFEA]"
                >
                  {lang === 'hi'
                    ? 'एआई यात्रा सहायक (AI Concierge)'
                    : 'Sonbhadra Travel Concierge'}
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5"
                >
                  {lang === 'hi' ? 'संपर्क करें (Contact)' : 'Contact Desk'}
                </a>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <a
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 px-4 bg-[#1B3B2B] text-[#FAF8F5] text-center text-xs font-semibold rounded-lg"
                >
                  {lang === 'hi'
                    ? 'व्हाट्सएप बुकिंग फॉर्म'
                    : 'Enquire on WhatsApp'}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLang(lang === 'en' ? 'hi' : 'en');
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-3 bg-[#FAF8F5] border border-[#D5CFC4] text-xs font-medium rounded-lg"
                >
                  {lang === 'en' ? 'हिन्दी' : 'English'}
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main id="top" className="flex-1">
          {/* HERO SECTION */}
          <section className="relative bg-[#152D21] text-[#FAF8F5] border-b border-[#C5A059]/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
              {/* Sub-header Utility Row: Regional Location Context & Bilingual Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10 text-xs text-[#D5CFC4]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#E6C98F] font-medium">
                    Auri More, Near Police Station
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>NH-75, Anpara, Sonbhadra, Uttar Pradesh – 231225</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    24.2076875° N, 82.7676875° E
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#C5A059]" />
                  <button
                    type="button"
                    onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                    className="text-xs font-medium text-[#FAF8F5] hover:text-[#E6C98F] underline cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'en'
                      ? 'हिन्दी में देखें (Switch to Hindi)'
                      : 'View in English'}
                  </button>
                </div>
              </div>

              {/* 2-Column Hero Split with items-stretch */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Column: Core Hospitality Proposition */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <p className="text-xs sm:text-sm font-medium text-[#E6C98F] tracking-wide">
                      {lang === 'hi'
                        ? 'होटल श्री राम इंटरनेशनल · अनपरा, सोनभद्र (उत्तर प्रदेश)'
                        : 'Hotel Shri Ram International · Anpara, Sonbhadra'}
                    </p>

                    <h1
                      className="font-semibold tracking-tight text-[#FAF8F5] leading-[1.12]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                        textWrap: 'balance',
                      }}
                    >
                      {lang === 'hi'
                        ? HOTEL_CONFIG.hindiTagline
                        : HOTEL_CONFIG.tagline}
                    </h1>

                    <p className="text-base sm:text-lg text-[#E2DDD5] max-w-2xl leading-relaxed">
                      {lang === 'hi'
                        ? 'औड़ी मोड़, अनपरा पुलिस स्टेशन के पास स्थित होटल श्री राम इंटरनेशनल में आपका स्वागत है। वातानुकूलित कमरे, इन-हाउस मल्टी-कुज़ीन रेस्तरां, सुरक्षित पार्किंग और अनपरा रेलवे स्टेशन (1 किमी) के करीब सुविधाजनक ठहराव।'
                        : 'Discover a welcoming, dependable stay at Hotel Shri Ram International, conveniently located at Auri More near Anpara Police Station on NH-75—serving business executives, power project visitors, and families across Sonbhadra.'}
                    </p>
                  </div>

                  {/* Primary WhatsApp CTA & Secondary Explore Action */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C5A059] hover:bg-[#B58F47] text-[#14241B] text-sm font-semibold rounded-lg transition-colors shadow-xs whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>
                        {lang === 'hi'
                          ? 'व्हाट्सएप पर कमरा बुक करें'
                          : 'Enquire About a Stay on WhatsApp'}
                      </span>
                    </a>

                    <a
                      href="#rooms"
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-[#FAF8F5] border border-white/20 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>
                        {lang === 'hi'
                          ? 'कमरे और सुविधाएं देखें'
                          : 'Explore Rooms & Facilities'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Unboxed Typographic Trust Metadata */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-3 text-xs text-[#D5CFC4]">
                    <span>~1 km from Anpara Railway Station</span>
                    <span aria-hidden="true">·</span>
                    <span>Air-Conditioned & Heated Rooms</span>
                    <span aria-hidden="true">·</span>
                    <span>On-Site Multicuisine Dining</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="text-[#E6C98F] font-medium hover:underline tabular-nums"
                    >
                      Reception: {HOTEL_CONFIG.contact.mobileDisplay}
                    </a>
                  </div>
                </div>

                {/* Right Column: Honest Architectural Elevation Card */}
                <div className="lg:col-span-5 flex flex-col">
                  <div className="flex-1 bg-[#11231A] border border-[#C5A059]/40 rounded-xl overflow-hidden flex flex-col justify-between">
                    <div className="relative flex-1 min-h-[240px] flex items-center justify-center p-3 bg-[#172E23]">
                      <img
                        src="/assets/hotel/exterior/auri-more-architectural-elevation.svg"
                        alt="Architectural elevation schematic of Hotel Shri Ram International at Auri More, Anpara"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem(authorizedGalleryAssets[0])
                        }
                        className="absolute top-5 right-5 p-2 bg-[#11231A]/85 hover:bg-[#11231A] text-[#FAF8F5] border border-[#C5A059]/40 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Inspect Schematic</span>
                      </button>
                    </div>

                    <div className="p-4 sm:p-5 border-t border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#E6C98F]">
                          Visual Honesty & First-Party Media Policy
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAuditModal(true)}
                          className="text-xs text-[#FAF8F5] underline hover:text-[#E6C98F] cursor-pointer"
                        >
                          View Media Audit
                        </button>
                      </div>
                      <p className="text-xs text-[#D5CFC4] leading-relaxed">
                        We never display generic stock hotel rooms or unverified third-party photos. Above is our architectural schematic for Auri More, Anpara while owner-authorized RAW photography is queued for publication.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FULL-WIDTH 4-COLUMN VERIFIED PROPERTY SUMMARY STRIP */}
          <section className="bg-white border-b border-[#E5E0D8]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
                <div className="pt-3 sm:pt-0 sm:px-4 first:pl-0">
                  <p className="text-xs text-[#4A5550]">Verified Location</p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    Auri More, Near Police Station
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5">
                    NH-75, Anpara, Sonbhadra – 231225
                  </p>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-4">
                  <p className="text-xs text-[#4A5550]">Rail & Road Access</p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5 tabular-nums">
                    ~1.0 km to Anpara Railway Station
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5">
                    Direct connectivity to Renukoot & Singrauli
                  </p>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-4">
                  <p className="text-xs text-[#4A5550]">
                    Confirmed Core Facilities
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    AC Rooms · Multicuisine Dining
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5">
                    On-site parking, room heaters & attached bath
                  </p>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-4">
                  <p className="text-xs text-[#4A5550]">
                    Direct Front-Desk Contact
                  </p>
                  <p className="text-sm font-semibold text-[#1B3B2B] mt-0.5 tabular-nums">
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5 tabular-nums">
                    Landline: {HOTEL_CONFIG.contact.landlineDisplay}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ABOUT THE HOTEL SECTION */}
          <section
            id="about"
            className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-medium tracking-wider text-[#1B3B2B]">
                    {lang === 'hi'
                      ? '01. होटल श्री राम इंटरनेशनल के बारे में'
                      : '01. About Hotel Shri Ram International'}
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? 'अनपरा के ऊर्जा और औद्योगिक केंद्र में विश्वसनीय आतिथ्य'
                      : 'Dependable Hospitality at the Crossroads of Anpara & Sonbhadra'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                    {lang === 'hi'
                      ? 'होटल श्री राम इंटरनेशनल (जिसे होटल श्रीराम इंटरनेशनल के नाम से भी जाना जाता है) उत्तर प्रदेश के सोनभद्र जिले के अनपरा में औड़ी मोड़ (पुलिस स्टेशन के पास, एनएच-75) पर स्थित एक स्थापित होटल और रेस्तरां है।'
                      : 'Hotel Shri Ram International (also widely known in regional directories as Hotel Sriram International) is an established accommodation and dining property situated at Auri More, right next to the Anpara Police Station on National Highway 75 in Sonbhadra district, Uttar Pradesh.'}
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                    {lang === 'hi'
                      ? 'अनपरा रेलवे स्टेशन से मात्र 1 किलोमीटर की दूरी पर और श्री दुरासिनी माता मंदिर तथा प्रमुख थर्मल पावर परियोजनाओं के निकट स्थित यह होटल व्यापारिक यात्रियों, इंजीनियरों और परिवारों को साफ-सुथरे वातानुकूलित कमरे और स्वादिष्ट भोजन प्रदान करता है।'
                      : 'Located approximately 1 kilometer from Anpara Railway Station and in close proximity to Sri Durasini Mata Mandir, Anpara Thermal Power Station, and Northern Coalfields Limited (NCL) projects, the hotel serves corporate engineers, transit travellers, and visiting families seeking practical comfort and straightforward front-desk service.'}
                  </p>

                  <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl">
                      <p className="text-xs font-semibold text-[#1B3B2B]">
                        Anpara Identity Guarantee
                      </p>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        Every detail on this portal corresponds strictly to the Auri More, Anpara (231225) property—completely distinct from any similarly named establishments in Varanasi.
                      </p>
                    </div>
                    <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl">
                      <p className="text-xs font-semibold text-[#1B3B2B]">
                        Verified Guest Feedback Summary
                      </p>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        Across public Indian directory listings, guests highlight our convenient NH-75 location, generous multicuisine restaurant portions, and on-site parking.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Quick Facts & Verification Table */}
                <div className="lg:col-span-5 bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 shadow-xs">
                  <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[#E5E0D8]">
                    <img
                      src="/assets/hotel/logo/sri-monogram.svg"
                      alt="Hotel Shri Ram International Monogram"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-[#1C2420]">
                        Verified Property Fact Sheet
                      </h3>
                      <p className="text-xs text-[#4A5550]">
                        Sourced from verified business listings
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-3.5 text-xs">
                    <div className="flex justify-between gap-4 pb-3 border-b border-[#F3EFEA]">
                      <dt className="text-[#4A5550]">Property Name</dt>
                      <dd className="font-semibold text-[#1C2420] text-right">
                        Hotel Shri Ram International
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pb-3 border-b border-[#F3EFEA]">
                      <dt className="text-[#4A5550]">Street & Junction</dt>
                      <dd className="font-medium text-[#1C2420] text-right">
                        Auri More, Near Police Station, NH-75
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pb-3 border-b border-[#F3EFEA]">
                      <dt className="text-[#4A5550]">Town & District</dt>
                      <dd className="font-medium text-[#1C2420] text-right">
                        Anpara, Sonbhadra, UP – 231225
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pb-3 border-b border-[#F3EFEA]">
                      <dt className="text-[#4A5550]">Nearest Railway</dt>
                      <dd className="font-medium text-[#1C2420] text-right tabular-nums">
                        Anpara Railway Station (~1.0 km)
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pb-3 border-b border-[#F3EFEA]">
                      <dt className="text-[#4A5550]">Check-in / Check-out</dt>
                      <dd className="font-medium text-[#1B3B2B] text-right">
                        Confirm flexible timing via WhatsApp
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4A5550]">Reservation Channel</dt>
                      <dd className="font-semibold text-[#1B3B2B] text-right tabular-nums">
                        WhatsApp (+91 95986 14567)
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* ACCOMMODATION / ROOMS SECTION */}
          <section
            id="rooms"
            className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-2">
                  {lang === 'hi'
                    ? '02. आवास और कमरे की श्रेणियां'
                    : '02. Accommodation & Room Enquiries'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'सुसज्जित वातानुकूलित कमरे — व्हाट्सएप पर तत्काल किराया जानें'
                    : 'Well-Furnished Accommodation Tailored to Your Stay'}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
                  {lang === 'hi'
                    ? 'हमारे कमरों में एयर कंडीशनिंग, सर्दियों के लिए रूम हीटर, टेलीविज़न और गर्म/ठंडे पानी के साथ अटैच बाथरूम उपलब्ध हैं। किसी भी श्रेणी के लिए वर्तमान उपलब्धता और किराया सीधे व्हाट्सएप पर प्राप्त करें।'
                    : 'Verified guest facilities include air-conditioned rooms, seasonal room heaters, television, and attached bathrooms with hot and cold water. Because room tariffs and inventory vary by date and occupancy, we provide honest, real-time quotations directly via WhatsApp.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {HOTEL_CONFIG.roomPreferences.map((room, index) => (
                  <div
                    key={room.id}
                    className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#4A5550] mb-2">
                        <span className="font-mono text-[#1B3B2B] font-semibold">
                          0{index + 1}. Accommodation Option
                        </span>
                        <span>Direct Front-Desk Quotation</span>
                      </div>

                      <h3
                        className="text-2xl font-semibold text-[#1C2420]"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {lang === 'hi' ? room.hindiLabel : room.label}
                      </h3>

                      <p className="text-xs text-[#1B3B2B] font-medium mt-2">
                        {room.verifiedFeatures}
                      </p>

                      <p className="text-sm text-[#4A5550] mt-3 leading-relaxed">
                        {room.note}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#4A5550]">
                        Authentic room photos pending owner upload
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectRoomForEnquiry(room.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>
                          {lang === 'hi'
                            ? 'इस कमरे के लिए पूछताछ करें'
                            : 'Enquire for This Room'}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FACILITIES & DINING SECTION */}
          <section
            id="facilities"
            className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-2">
                  {lang === 'hi'
                    ? '03. सत्यापित होटल सुविधाएं एवं डाइनिंग'
                    : '03. Verified Guest Facilities & Multicuisine Dining'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'आरामदायक ठहराव और इन-हाउस रेस्तरां'
                    : 'Essential Comforts for Business & Family Travellers'}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
                  Every facility listed below has been cross-checked against public property records for Hotel Shri Ram International at Auri More, Anpara.
                </p>
              </div>

              {/* Asymmetric Bento Grid of Verified Facilities */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {HOTEL_CONFIG.verifiedFacilities.map((fac, idx) => (
                  <div
                    key={fac.id}
                    className={`bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between ${
                      idx === 0 || idx === 2 ? 'md:col-span-2' : 'md:col-span-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-[#F3EFEA] flex items-center justify-center">
                          {getFacilityIcon(fac.id)}
                        </div>
                        <span className="text-xs text-[#4A5550]">
                          {fac.verificationStatus}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#1C2420]">
                        {lang === 'hi' ? fac.hindiTitle : fac.title}
                      </h3>
                      <p className="text-sm text-[#4A5550] mt-2 leading-relaxed">
                        {lang === 'hi' ? fac.hindiDescription : fac.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dining & Platinum Cafe Verification Callout */}
              <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#1B3B2B]">
                      <Utensils className="w-4 h-4" />
                      <span>
                        In-House Multicuisine Restaurant & Dining Verification
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-semibold text-[#1C2420]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {lang === 'hi'
                        ? 'मल्टी-कुज़ीन रेस्तरां एवं डाइनिंग सेवा'
                        : 'On-Site Multicuisine Dining at Auri More'}
                    </h3>
                    <p className="text-sm text-[#4A5550] leading-relaxed">
                      Public hospitality listings and verified patron reviews confirm an on-site multicuisine restaurant serving freshly prepared North Indian vegetarian and non-vegetarian dishes (including popular paneer and chicken preparations) alongside a ground-floor bar/lounge.
                    </p>
                    <p className="text-xs text-[#4A5550] leading-relaxed">
                      <strong>Verification Note on Exterior Signage:</strong> Street-level references at the building exterior also display <em>Platinum Cafe</em> signage. Until management confirms whether Platinum Cafe operates under hotel room-service billing or as an adjacent cafe tenant, we do not publish fabricated menu PDFs or stock food photos. Guests can enquire directly on WhatsApp for group meals and room dining timings.
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                    <a
                      href={buildWhatsAppClickToChatUrl(
                        'Hello Hotel Shri Ram International Team,\n\nI would like to enquire about your multicuisine restaurant timings and dining options during my stay in Anpara.\n\nThank you.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                      <span>Enquire About Dining on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* GALLERY & AUTHENTIC MEDIA MANIFEST SECTION */}
          <section
            id="gallery"
            className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-2">
                    04. Authentic Property Media & Visual Honesty
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Authorized Local Assets & Owner Media Registry
                  </h2>
                  <p className="text-sm text-[#4A5550] mt-2 leading-relaxed">
                    In strict compliance with copyright and visual honesty standards, we display only locally stored, authorized first-party graphics below and hide unverified photographic categories until the hotel owner supplies original RAW camera files.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAuditModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4 text-[#1B3B2B]" />
                  <span>Open Owner Verification & Missing Assets Checklist</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {authorizedGalleryAssets.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative h-64 bg-[#172E23] flex items-center justify-center p-4">
                      <img
                        src={item.src}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain rounded"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#11231A]/90 hover:bg-[#11231A] text-[#FAF8F5] text-xs font-medium rounded-lg border border-[#C5A059]/40 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Fullscreen Lightbox</span>
                      </button>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#1B3B2B] font-medium">
                        {item.category} · Locally Stored Authorized Asset
                      </p>
                      <h3 className="text-base font-semibold text-[#1C2420] mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* VERIFIED GUEST EXPERIENCES & CAROUSEL SECTION */}
          <GuestExperiencesSection lang={lang} />

          {/* WHATSAPP BOOKING ENGINE & FIRESTORE ENQUIRY HISTORY */}
          <WhatsAppBookingSection
            lang={lang}
            preselectedRoomPreference={selectedRoomPref}
          />

          {/* GOOGLE MAPS LOCATION SECTION */}
          <LocationMapSection lang={lang} />

          {/* SONBHADRA AI TRAVEL CONCIERGE & MEDIA STUDIO */}
          <AiConciergeSection />

          {/* CONTACT SECTION */}
          <section
            id="contact"
            className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-2">
                  {lang === 'hi'
                    ? '05. प्रत्यक्ष संपर्क सूत्र'
                    : '05. Verified Reception Contact Channels'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'होटल श्री राम इंटरनेशनल (अनपरा) से संपर्क करें'
                    : 'Connect Directly With Our Anpara Front Desk'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                  <div>
                    <Phone className="w-5 h-5 text-[#1B3B2B] mb-3" />
                    <p className="text-xs text-[#4A5550]">
                      Primary Mobile & WhatsApp
                    </p>
                    <p className="text-lg font-semibold text-[#1C2420] mt-1 tabular-nums">
                      {HOTEL_CONFIG.contact.mobileDisplay}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E5E0D8] flex items-center gap-3 text-xs font-semibold">
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="text-[#1B3B2B] hover:underline"
                    >
                      Call Mobile
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B3B2B] hover:underline"
                    >
                      WhatsApp Chat
                    </a>
                  </div>
                </div>

                <div className="p-6 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                  <div>
                    <Phone className="w-5 h-5 text-[#1B3B2B] mb-3" />
                    <p className="text-xs text-[#4A5550]">
                      Reception Landline (STD 05446)
                    </p>
                    <p className="text-lg font-semibold text-[#1C2420] mt-1 tabular-nums">
                      {HOTEL_CONFIG.contact.landlineDisplay}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E5E0D8] text-xs font-semibold">
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                      className="text-[#1B3B2B] hover:underline"
                    >
                      Dial Landline Desk
                    </a>
                  </div>
                </div>

                <div className="p-6 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                  <div>
                    <Mail className="w-5 h-5 text-[#1B3B2B] mb-3" />
                    <p className="text-xs text-[#4A5550]">
                      Listed Email Enquiry
                    </p>
                    <p className="text-sm font-semibold text-[#1C2420] mt-1 break-all">
                      {HOTEL_CONFIG.contact.email}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E5E0D8] text-xs font-semibold">
                    <a
                      href={`mailto:${HOTEL_CONFIG.contact.email}`}
                      className="text-[#1B3B2B] hover:underline"
                    >
                      Send Email Enquiry
                    </a>
                  </div>
                </div>

                <div className="p-6 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                  <div>
                    <MapPin className="w-5 h-5 text-[#1B3B2B] mb-3" />
                    <p className="text-xs text-[#4A5550]">
                      Verified Street Address
                    </p>
                    <p className="text-xs font-semibold text-[#1C2420] mt-1 leading-relaxed">
                      {HOTEL_CONFIG.address.full}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E5E0D8] text-xs font-semibold">
                    <a
                      href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B3B2B] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Google Maps Route</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* QUIET FOOTER */}
        <footer className="bg-[#14241B] text-[#D5CFC4] py-12 pb-24 sm:pb-12 border-t border-[#C5A059]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <p
                  className="text-2xl font-semibold text-[#FAF8F5]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {HOTEL_CONFIG.name}
                </p>
                <p className="text-xs text-[#D5CFC4] mt-1">
                  {HOTEL_CONFIG.address.full} · GPS:{' '}
                  {HOTEL_CONFIG.coordinates.lat}, {HOTEL_CONFIG.coordinates.lng}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs">
                <a href="#about" className="hover:text-white">
                  About
                </a>
                <a href="#rooms" className="hover:text-white">
                  Accommodation
                </a>
                <a href="#facilities" className="hover:text-white">
                  Facilities
                </a>
                <a href="#experiences" className="hover:text-white">
                  Guest Experiences
                </a>
                <a href="#booking" className="hover:text-white">
                  WhatsApp Booking
                </a>
                <a href="#location" className="hover:text-white">
                  Directions
                </a>
                <button
                  type="button"
                  onClick={() => setShowAuditModal(true)}
                  className="text-[#E6C98F] hover:underline cursor-pointer"
                >
                  Owner Verification & Asset Manifest
                </button>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9BA69E]">
              <p>
                © {new Date().getFullYear()} {HOTEL_CONFIG.name}, Anpara, Sonbhadra (UP – 231225). Independent property portal.
              </p>
              <p>
                Not affiliated with similarly named properties in Varanasi.
              </p>
            </div>
          </div>
        </footer>

        {/* STICKY MOBILE BOTTOM BOOKING BAR (Strictly <= 15% viewport height) */}
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#14241B] text-[#FAF8F5] border-t border-[#C5A059]/40 px-4 py-2.5 flex items-center justify-between gap-3">
          <a
            href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 rounded-lg text-xs font-medium whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Call Desk</span>
          </a>
          <a
            href="#booking"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-[#C5A059] text-[#14241B] rounded-lg text-xs font-semibold whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>

        {/* FULLSCREEN LIGHTBOX MODAL */}
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          >
            <div className="max-w-4xl w-full bg-[#14241B] border border-[#C5A059]/40 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#FAF8F5]">
                    {lightboxItem.title}
                  </p>
                  <p className="text-xs text-[#D5CFC4]">
                    {lightboxItem.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="p-1.5 text-[#D5CFC4] hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 bg-[#0E1A13] flex items-center justify-center max-h-[75vh]">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        )}

        {/* OWNER VERIFICATION & MISSING ASSETS CHECKLIST MODAL */}
        {showAuditModal && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="max-w-3xl w-full bg-white text-[#1C2420] border border-[#E5E0D8] rounded-xl overflow-hidden my-8">
              <div className="px-6 py-4 bg-[#1B3B2B] text-[#FAF8F5] flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold">
                    Owner Verification & Missing Assets Checklist
                  </h3>
                  <p className="text-xs text-[#D5CFC4]">
                    Phase 1, 2 & 10 Transparency Documentation for Hotel Shri Ram International (Anpara)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAuditModal(false)}
                  className="p-1.5 text-[#D5CFC4] hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs leading-relaxed">
                <div>
                  <h4 className="text-sm font-semibold text-[#1B3B2B] mb-2">
                    1. Owner Verification Checklist (Items Flagged for Confirmation)
                  </h4>
                  <ul className="space-y-2 text-[#4A5550]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0 mt-0.5" />
                      <span>
                        <strong>WhatsApp Booking Number (+91 95986 14567):</strong> Configured centrally in <code>VITE_HOTEL_WHATSAPP_NUMBER</code>. Confirm with the owner that this number is actively monitored on WhatsApp Business.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0 mt-0.5" />
                      <span>
                        <strong>Platinum Cafe Signage vs. Multicuisine Dining:</strong> Exterior street-level references display <em>Platinum Cafe</em> signage alongside public listings for an on-site multicuisine restaurant and ground-floor bar. Confirm whether Platinum Cafe is hotel-operated before publishing fixed menus.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0 mt-0.5" />
                      <span>
                        <strong>Official Room Tariffs & Check-in/Checkout Hours:</strong> No unverified tariffs or star ratings are advertised. Confirm official seasonal tariff slabs and standard check-in/out hours with management.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-[#E5E0D8] pt-4">
                  <h4 className="text-sm font-semibold text-[#1B3B2B] mb-2">
                    2. Missing First-Party Media Checklist (To Be Placed in /public/assets/hotel/)
                  </h4>
                  <p className="text-[#4A5550] mb-2">
                    Because hotelshriraminternational.com was unreachable during automated asset collection and third-party user photos on Google Maps / Tripadvisor / Justdial are copyright-restricted, the following original files are requested from the hotel owner:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-[#4A5550]">
                    <li>
                      <code>/public/assets/hotel/exterior/front-elevation-day.webp</code> – Daytime building exterior from NH-75 / Auri More.
                    </li>
                    <li>
                      <code>/public/assets/hotel/rooms/ac-room-primary.webp</code> – Authorized photographs of Standard & Executive AC rooms and attached bathrooms.
                    </li>
                    <li>
                      <code>/public/assets/hotel/reception/front-desk.webp</code> – Main reception desk and lobby seating area.
                    </li>
                    <li>
                      <code>/public/assets/hotel/restaurant/dining-hall.webp</code> – In-house multicuisine dining area and authentic dishes.
                    </li>
                    <li>
                      <code>/public/assets/hotel/videos/property-walkthrough.mp4</code> – Compressed 15–30s walkthrough clip with poster image.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
