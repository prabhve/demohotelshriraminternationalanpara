import React from 'react';
import Image from 'next/image';
import {
  Phone,
  MapPin,
  MessageSquare,
  Navigation,
  Clock,
  Utensils,
  Building2,
  Car,
  CheckCircle2,
  Mail,
  ExternalLink,
  Star,
  Train,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../src/config/hotelConfig';
import { HeaderNavClient } from '../src/components/HeaderNavClient';
import { HeroQuickEnquiryClient } from '../src/components/HeroQuickEnquiryClient';
import { RoomsShowcaseClient } from '../src/components/RoomsShowcaseClient';
import { PhotoGalleryClient } from '../src/components/PhotoGalleryClient';
import { GuestExperiencesSection } from '../src/components/GuestExperiencesSection';
import { LocationMapSection } from '../src/components/LocationMapSection';
import { WhatsAppBookingSection } from '../src/components/WhatsAppBookingSection';
import { FaqAccordionClient } from '../src/components/FaqAccordionClient';

export default function HomePage() {
  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  const banquetWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about the Indoor Banquet & Function Hall at your property (Auri More, Near Police Station, Anpara) for an upcoming corporate meeting / family gathering. Please share availability and catering details.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C2420] pb-16 lg:pb-0">
      {/* Top Location & Contact Bar (Server Rendered) */}
      <div className="bg-[#1B3B2B] text-[#FAF8F5] text-xs border-b border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra – 231225
              </span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#E5E0D8]">
              <Train className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>1.0 km from Anpara Railway Station</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              className="inline-flex items-center gap-1.5 hover:text-[#C5A059] transition-colors font-medium tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
            </a>
            <span className="text-[#C5A059]/40 hidden sm:inline">|</span>
            <a
              href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#C5A059] transition-colors tabular-nums"
            >
              <span>{HOTEL_CONFIG.contact.landlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header (Client Component for active section & mobile drawer) */}
      <HeaderNavClient />

      {/* Main Content (Server Rendered by default) */}
      <main id="main-content" className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative bg-[#14291F] text-[#FAF8F5] border-b border-[#C5A059]/30 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Hotel Welcome Copy & Direct Actions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 text-xs text-[#C5A059] font-medium tracking-wider uppercase">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Auri More · Near Anpara Police Station · Sonbhadra, UP
                  </span>
                </div>

                <h1
                  className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.12]"
                  style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                >
                  Comfortable Stays, In-House Dining &amp; Warm Hospitality in
                  Anpara
                </h1>

                <p className="text-base sm:text-lg text-[#E5E0D8] max-w-2xl leading-relaxed">
                  Welcome to <strong>Hotel Shri Ram International</strong>—an
                  established three-storey hotel with 40 guest rooms at Auri
                  More on National Highway 75. Located just 1.0 km from Anpara
                  Railway Station, we serve business travellers visiting Anpara
                  Thermal Power Station and NCL project sites, highway transit
                  guests, and families.
                </p>

                {/* Key Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/10">
                    <p className="text-xs text-[#C5A059] font-medium">
                      Accommodation
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      40 Guest Rooms · 3 Floors
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/10">
                    <p className="text-xs text-[#C5A059] font-medium">
                      In-House Dining
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Platinum Cafe &amp; Hills Bar
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
                    <p className="text-xs text-[#C5A059] font-medium">
                      Events &amp; Transit
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Banquet Hall · 1 km to Rail
                    </p>
                  </div>
                </div>

                {/* Primary CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="#booking"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C5A059] hover:bg-[#b58f47] text-[#14291F] text-sm font-semibold rounded-lg transition-colors shadow-sm cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Book or Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-medium rounded-lg transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C5A059]" />
                    <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                  </a>

                  <a
                    href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-transparent hover:bg-white/10 text-[#E5E0D8] border border-white/15 text-sm font-medium rounded-lg transition-colors"
                  >
                    <Navigation className="w-4 h-4 text-[#C5A059]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Authentic Property Exterior Photograph (Next.js Image with priority) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border-2 border-[#C5A059]/40 shadow-2xl bg-[#0F2318]">
                  <Image
                    src="/assets/hotel/exterior/hotel-facade-banner.jpg"
                    alt="Hotel Shri Ram International exterior and Platinum Cafe signage at Auri More, Anpara"
                    width={1536}
                    height={1480}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="w-full h-[360px] sm:h-[430px] object-cover object-center"
                  />
                  <div className="bg-[#0F2318]/95 border-t border-white/10 px-5 py-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Hotel Shri Ram International &amp; Platinum Cafe
                      </p>
                      <p className="text-[11px] text-[#C5A059]">
                        Auri More, Near Police Station, Anpara (NH-75)
                      </p>
                    </div>
                    <a
                      href="#gallery"
                      className="text-xs font-medium text-[#FAF8F5] hover:text-[#C5A059] underline shrink-0"
                    >
                      View Photos
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Check-In / Check-Out Availability Bar (Client Component) */}
            <HeroQuickEnquiryClient />
          </div>
        </section>

        {/* 2. QUICK PROPERTY HIGHLIGHTS BAR */}
        <section className="bg-white border-b border-[#E5E0D8] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#1B3B2B] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A5550]">
                    Standard Timings
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5 tabular-nums">
                    Check-in 11:00 AM · Check-out 11:30 AM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#1B3B2B] shrink-0">
                  <Train className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A5550]">
                    Rail &amp; Bus Access
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    1.0 km to Anpara Station · 2.0 km Bus Stand
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#1B3B2B] shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A5550]">
                    On-Site Dining &amp; Events
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    Platinum Cafe, Hills Bar &amp; Banquet Hall
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#1B3B2B] shrink-0">
                  <Star className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A5550]">
                    Public Guest Ratings
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    ~3.7 / 5 Google Maps · ~3.6 / 5 Justdial
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT HOTEL SHRI RAM INTERNATIONAL (Server Rendered with lazy next/image) */}
        <section
          id="about"
          className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Full 3-Storey Building Photograph & Ground-Floor Entrance */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                <div className="sm:col-span-7 rounded-xl overflow-hidden border border-[#E5E0D8] bg-white shadow-sm flex flex-col justify-between">
                  <Image
                    src="/assets/hotel/exterior/hotel-exterior-main.jpg"
                    alt="Full three-storey exterior view of Hotel Shri Ram International at Auri More, Anpara"
                    width={1536}
                    height={2560}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="w-full h-80 sm:h-[420px] object-cover object-top"
                  />
                  <div className="p-3.5 border-t border-[#E5E0D8] bg-white">
                    <p className="text-xs font-semibold text-[#1C2420]">
                      Three-Storey Hotel Facade
                    </p>
                    <p className="text-[11px] text-[#4A5550]">
                      Auri More, Near Anpara Police Station
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col justify-between gap-4">
                  <div className="rounded-xl overflow-hidden border border-[#E5E0D8] bg-white shadow-sm flex-1 flex flex-col justify-between">
                    <Image
                      src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                      alt="Ground-floor Platinum Cafe canopy and reception entrance at Hotel Shri Ram International"
                      width={1536}
                      height={1080}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 22vw"
                      className="w-full h-48 sm:h-56 object-cover"
                    />
                    <div className="p-3.5 border-t border-[#E5E0D8]">
                      <p className="text-xs font-semibold text-[#1C2420]">
                        Platinum Cafe &amp; Main Entrance
                      </p>
                      <p className="text-[11px] text-[#4A5550]">
                        Ground-floor reception &amp; dining porch
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] border border-[#C5A059]/30">
                    <p className="text-xs text-[#C5A059] uppercase tracking-wider font-medium">
                      Industrial Belt Hospitality
                    </p>
                    <p
                      className="text-xl font-semibold text-white mt-1"
                      style={{
                        fontFamily: 'var(--font-serif), Georgia, serif',
                      }}
                    >
                      Serving Anpara &amp; Sonbhadra Visitors
                    </p>
                    <p className="text-xs text-[#E5E0D8] mt-2 leading-relaxed">
                      Positioned at Auri More for engineers, consultants, and
                      families visiting Anpara Thermal Power Station, Renusagar,
                      and NCL coal belt projects.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Authentic Property Story */}
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase">
                  About Our Property
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420] leading-tight"
                  style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                >
                  A Dependable Address at Auri More, Near Anpara Police Station
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                  <strong>Hotel Shri Ram International</strong> (also listed
                  across travel portals as{' '}
                  <em>Hotel Sriram International</em>) is a three-storey hotel
                  situated directly at Auri More on National Highway 75 in
                  Anpara, Sonbhadra district, Uttar Pradesh (PIN 231225).
                </p>
                <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                  With <strong>40 furnished guest rooms</strong>, elevator
                  access, on-site generator power backup, and a gated front
                  forecourt, our property provides straightforward comfort for
                  corporate visitors, project contractors, and families
                  travelling through the Urjanchal power belt.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#1C2420]">
                        40 Rooms Across 3 Floors
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        Air-conditioned rooms and family configurations with
                        elevator access and 24-hour front desk support.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl flex items-start gap-3">
                    <Utensils className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#1C2420]">
                        In-House Restaurant &amp; Lounge
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        Freshly prepared North Indian and multicuisine meals,
                        Platinum Cafe, and Hills Bar &amp; Lounge.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#1C2420]">
                        Indoor Banquet &amp; Function Hall
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        Spacious indoor hall with stage and air-conditioning for
                        meetings, receptions, and family gatherings.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl flex items-start gap-3">
                    <Car className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#1C2420]">
                        Direct NH-75 &amp; Station Access
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        1.0 km from Anpara Railway Station and 2.0 km from
                        Anpara Bus Stand with on-site parking.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ROOMS & ACCOMMODATIONS SECTION (Client Component for interactive filters & modal) */}
        <RoomsShowcaseClient />

        {/* 5. DINING, PLATINUM CAFE & HILLS BAR SECTION (Server Rendered with lazy next/image) */}
        <section
          id="dining"
          className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                In-House Dining &amp; Refreshments
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
              >
                Multicuisine Restaurant, Platinum Cafe &amp; Hills Bar
              </h2>
              <p className="text-sm sm:text-base text-[#4A5550] mt-2.5 leading-relaxed">
                Enjoy freshly prepared North Indian vegetarian and
                non-vegetarian dishes, Chinese favourites, and evening
                refreshments right inside the hotel without stepping out after a
                long workday.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Platinum Cafe & Multicuisine Dining Card */}
              <div className="lg:col-span-6 bg-white border border-[#E5E0D8] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="relative h-64 sm:h-72 bg-[#1C2420] overflow-hidden">
                    <Image
                      src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                      alt="Platinum Cafe entrance at Hotel Shri Ram International, Anpara"
                      width={1536}
                      height={1080}
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-semibold text-[#1B3B2B] uppercase tracking-wider mb-1">
                      Ground Floor · Auri More Frontage
                    </p>
                    <h3
                      className="text-2xl font-semibold text-[#1C2420] mb-3"
                      style={{
                        fontFamily: 'var(--font-serif), Georgia, serif',
                      }}
                    >
                      In-House Multicuisine Restaurant &amp; Platinum Cafe
                    </h3>
                    <p className="text-sm text-[#4A5550] leading-relaxed mb-5">
                      Welcoming both resident guests and walk-in diners from
                      Anpara, our kitchen serves freshly cooked breakfast,
                      working lunches, and family dinners with attentive table
                      and room service.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#1C2420]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>North Indian Veg &amp; Non-Veg</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Tandoor, Paneer &amp; Dal Specialties</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Chinese Starters, Rice &amp; Noodles</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Tea, Coffee &amp; Room Service</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-[#FAF8F5] border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#4A5550]">
                    Group meal &amp; corporate dining enquiries welcome
                  </span>
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Hills Bar & Lounge Card */}
              <div className="lg:col-span-6 bg-white border border-[#E5E0D8] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="relative h-64 sm:h-72 bg-[#1C2420] overflow-hidden">
                    <Image
                      src="/assets/hotel/dining/hills-bar-lounge.jpg"
                      alt="Hills Bar and Lounge interior at Hotel Shri Ram International, Anpara"
                      width={2000}
                      height={1325}
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-semibold text-[#1B3B2B] uppercase tracking-wider mb-1">
                      In-House Lounge Facility
                    </p>
                    <h3
                      className="text-2xl font-semibold text-[#1C2420] mb-3"
                      style={{
                        fontFamily: 'var(--font-serif), Georgia, serif',
                      }}
                    >
                      Hills Bar &amp; Lounge
                    </h3>
                    <p className="text-sm text-[#4A5550] leading-relaxed mb-5">
                      Our on-site <strong>Hills Bar &amp; Lounge</strong>{' '}
                      provides a comfortable indoor counter and seating area for
                      resident guests and evening visitors looking to unwind
                      with beverages and starters.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#1C2420]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Air-Conditioned Indoor Seating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Beverage &amp; Refreshment Counter</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Paired Tandoori &amp; Crispy Starters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>Convenient On-Property Access</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-[#FAF8F5] border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#4A5550]">
                    Located inside Hotel Shri Ram International, Anpara
                  </span>
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire with Reception</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FACILITIES, AMENITIES & BANQUET HALL SECTION (Server Rendered with lazy next/image) */}
        <section
          id="facilities"
          className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                Property Facilities &amp; Event Venue
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
              >
                Banquet Hall &amp; Essential Hotel Amenities
              </h2>
              <p className="text-sm sm:text-base text-[#4A5550] mt-2.5 leading-relaxed">
                From our indoor banquet and meeting hall to practical everyday
                services like elevator access, generator power backup, and free
                parking, every amenity is designed for a smooth stay in Anpara.
              </p>
            </div>

            {/* Banquet & Function Hall Spotlight */}
            <div className="mb-12 bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xs">
              <div className="lg:col-span-6 bg-[#1C2420] min-h-[280px]">
                <Image
                  src="/assets/hotel/facilities/banquet-conference-hall.jpg"
                  alt="Indoor Banquet and Function Hall at Hotel Shri Ram International, Anpara"
                  width={2560}
                  height={1536}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-md bg-[#1B3B2B]/10 text-[#1B3B2B] text-xs font-semibold mb-3">
                    Meetings · Receptions · Family Celebrations
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-semibold text-[#1C2420] mb-3"
                    style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                  >
                    Indoor Banquet &amp; Conference Hall
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed mb-6">
                    Host corporate meetings, project review sessions, birthday
                    gatherings, engagement ceremonies, and family functions in
                    our air-conditioned indoor banquet hall featuring a
                    dedicated stage platform, recessed ceiling lighting, and
                    customizable seating arrangements.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1C2420] mb-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                      <span>Raised Stage &amp; Event Lighting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                      <span>Air-Conditioned Indoor Hall</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                      <span>In-House Multicuisine Catering</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                      <span>Room Packages for Outstation Guests</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-3">
                  <a
                    href={banquetWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Enquire About Banquet Hall</span>
                  </a>
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#1B3B2B]" />
                    <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Amenities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {HOTEL_CONFIG.verifiedFacilities.map((amenity) => (
                <div
                  key={amenity.id}
                  className="p-5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mb-3">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-semibold text-[#1C2420] mb-1.5">
                      {amenity.title}
                    </h3>
                    <p className="text-xs text-[#4A5550] leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. PHOTO GALLERY SECTION WITH LIGHTBOX (Client Component using next/image) */}
        <PhotoGalleryClient />

        {/* 8. GUEST REVIEWS & PUBLIC RATINGS SECTION (Client Component) */}
        <GuestExperiencesSection lang="en" />

        {/* 9. LOCATION & DIRECTIONS SECTION (Server Component) */}
        <LocationMapSection lang="en" />

        {/* 10. WHATSAPP BOOKING & AVAILABILITY ENQUIRY SECTION (Client Component) */}
        <WhatsAppBookingSection lang="en" />

        {/* 11. FREQUENTLY ASKED QUESTIONS (Client Component) */}
        <FaqAccordionClient />

        {/* 12. DIRECT CONTACT SECTION (Server Rendered) */}
        <section
          id="contact"
          className="py-16 md:py-20 bg-[#FAF8F5] border-b border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                Direct Reception Contact
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
              >
                Reach Hotel Shri Ram International, Anpara
              </h2>
              <p className="text-sm sm:text-base text-[#4A5550] mt-2 leading-relaxed">
                Contact our front desk directly by phone, WhatsApp, or email for
                room availability, long-stay corporate bookings, or banquet hall
                enquiries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Address Card */}
              <div className="p-6 bg-white border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1C2420]">
                    Hotel Address
                  </h3>
                  <p className="text-xs text-[#4A5550] mt-2 leading-relaxed">
                    {HOTEL_CONFIG.address.full}
                  </p>
                </div>
                <a
                  href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline"
                >
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Mobile & Landline Card */}
              <div className="p-6 bg-white border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mb-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1C2420]">
                    Reception Telephone
                  </h3>
                  <p className="text-xs text-[#4A5550] mt-2">
                    Mobile:{' '}
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="font-semibold text-[#1C2420] hover:text-[#1B3B2B] tabular-nums"
                    >
                      {HOTEL_CONFIG.contact.mobileDisplay}
                    </a>
                  </p>
                  <p className="text-xs text-[#4A5550] mt-1">
                    Landline:{' '}
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                      className="font-semibold text-[#1C2420] hover:text-[#1B3B2B] tabular-nums"
                    >
                      {HOTEL_CONFIG.contact.landlineDisplay}
                    </a>
                  </p>
                </div>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline"
                >
                  <span>Call Front Desk Now</span>
                </a>
              </div>

              {/* WhatsApp Card */}
              <div className="p-6 bg-white border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mb-4">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1C2420]">
                    WhatsApp Reservation Desk
                  </h3>
                  <p className="text-xs text-[#4A5550] mt-2 leading-relaxed">
                    Message our reception directly on WhatsApp at{' '}
                    <span className="font-semibold text-[#1C2420] tabular-nums">
                      {HOTEL_CONFIG.contact.mobileDisplay}
                    </span>{' '}
                    for fast availability and rate confirmation.
                  </p>
                </div>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline"
                >
                  <span>Start WhatsApp Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Email & Timings Card */}
              <div className="p-6 bg-white border border-[#E5E0D8] rounded-xl flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mb-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1C2420]">
                    Email &amp; Check-In Hours
                  </h3>
                  <p className="text-xs text-[#4A5550] mt-2 break-all">
                    <a
                      href={`mailto:${HOTEL_CONFIG.contact.email}`}
                      className="font-medium text-[#1C2420] hover:text-[#1B3B2B] underline"
                    >
                      {HOTEL_CONFIG.contact.email}
                    </a>
                  </p>
                  <p className="text-xs text-[#4A5550] mt-2 tabular-nums">
                    Check-in: {HOTEL_CONFIG.timings.checkIn} · Check-out:{' '}
                    {HOTEL_CONFIG.timings.checkOut}
                  </p>
                </div>
                <a
                  href={`mailto:${HOTEL_CONFIG.contact.email}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline"
                >
                  <span>Send Email Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 13. FULL-WIDTH FOOTER (Server Rendered) */}
      <footer className="bg-[#14291F] text-[#E5E0D8] border-t border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            {/* Column 1: Hotel Identity */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/hotel/branding/sri-monogram.svg"
                  alt="Hotel Shri Ram International Monogram"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-lg border border-[#C5A059]/40"
                />
                <div>
                  <p
                    className="text-lg font-semibold text-white leading-tight"
                    style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                  >
                    Hotel Shri Ram International
                  </p>
                  <p className="text-xs text-[#C5A059]">
                    Auri More, Near Police Station, Anpara
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#D5CFC4] leading-relaxed">
                Established three-storey hotel with 40 guest rooms, Platinum
                Cafe, in-house multicuisine restaurant, Hills Bar &amp; Lounge,
                and indoor banquet hall at Auri More, NH-75, Anpara, Sonbhadra,
                Uttar Pradesh – 231225.
              </p>
              <p className="text-xs text-[#C5A059]">
                होटल श्री राम इंटरनेशनल · औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा,
                सोनभद्र (उ.प्र.) – 231225
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                Quick Links
              </h3>
              <ul className="space-y-2 text-xs">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About the Hotel' },
                  { id: 'rooms', label: 'Rooms & Suites' },
                  { id: 'dining', label: 'Restaurant & Hills Bar' },
                  { id: 'facilities', label: 'Banquet & Facilities' },
                  { id: 'gallery', label: 'Photo Gallery' },
                  { id: 'location', label: 'Map & Directions' },
                  { id: 'booking', label: 'Book on WhatsApp' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-[#E5E0D8] hover:text-[#C5A059] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Direct Contact Details */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                Contact &amp; Location
              </h3>
              <ul className="space-y-2 text-xs text-[#E5E0D8]">
                <li>
                  Auri More, Near Police Station, NH-75, Anpara, Sonbhadra,
                  Uttar Pradesh 231225, India
                </li>
                <li className="tabular-nums">
                  Mobile / WhatsApp:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-white font-semibold hover:text-[#C5A059]"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>
                </li>
                <li className="tabular-nums">
                  Landline:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-white font-semibold hover:text-[#C5A059]"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                </li>
                <li className="break-all">
                  Email:{' '}
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="text-white underline hover:text-[#C5A059]"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Public Listings & Timings */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                Guest Timings &amp; Listings
              </h3>
              <p className="text-xs text-[#E5E0D8] tabular-nums">
                Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out:{' '}
                {HOTEL_CONFIG.timings.checkOut}
              </p>
              <div className="pt-2 space-y-2 text-xs">
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E5E0D8] hover:text-[#C5A059]"
                >
                  <span>Google Maps Listing (~3.7 / 5)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.justdial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E5E0D8] hover:text-[#C5A059]"
                >
                  <span>Justdial Anpara (~3.6 / 5)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.tripadvisor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E5E0D8] hover:text-[#C5A059]"
                >
                  <span>Tripadvisor Anpara Listing</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D5CFC4]">
            <p>
              © {new Date().getFullYear()} Hotel Shri Ram International, Anpara
              (Sonbhadra, Uttar Pradesh – 231225). All rights reserved.
            </p>
            <p className="text-[11px] text-[#C5A059]">
              Important: Located in Anpara, Sonbhadra (231225) — not affiliated
              with similarly named properties in Varanasi.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Desktop Quick Action Dock */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#D5CFC4] shadow-lg rounded-xl p-2">
        <a
          href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#E5E0D8] text-xs font-semibold transition-colors tabular-nums"
        >
          <Phone className="w-3.5 h-3.5 text-[#1B3B2B]" />
          <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
        </a>
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold transition-colors shadow-xs"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>WhatsApp Reception</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#D5CFC4] shadow-lg px-3 py-2 grid grid-cols-3 gap-2">
        <a
          href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#FAF8F5] border border-[#D5CFC4] text-[#1C2420] text-xs font-semibold"
        >
          <Phone className="w-3.5 h-3.5 text-[#1B3B2B]" />
          <span>Call Hotel</span>
        </a>
        <a
          href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#FAF8F5] border border-[#D5CFC4] text-[#1C2420] text-xs font-semibold"
        >
          <Navigation className="w-3.5 h-3.5 text-[#1B3B2B]" />
          <span>Directions</span>
        </a>
        <a
          href="#booking"
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
