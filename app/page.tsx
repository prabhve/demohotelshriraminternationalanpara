import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  PhoneCall,
  MapPin,
  MessageSquare,
  MessageCircle,
  Navigation,
  Clock,
  Utensils,
  Building2,
  Car,
  CheckCircle2,
  Mail,
  ExternalLink,
  Train,
  ShieldCheck,
  Users,
  Wifi,
  Sparkles,
  ThermometerSun,
  Wine,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../src/config/hotelConfig';
import { buildHotelEntityGraphJsonLd } from '../src/config/seo';
import { HeaderNavClient } from '../src/components/HeaderNavClient';
import { HeroSlideshowClient } from '../src/components/HeroSlideshowClient';
import { RoomsShowcaseClient } from '../src/components/RoomsShowcaseClient';
import { PhotoGalleryClient } from '../src/components/PhotoGalleryClient';
import { GuestExperiencesSection } from '../src/components/GuestExperiencesSection';
import { LocationMapSection } from '../src/components/LocationMapSection';
import { WhatsAppBookingSection } from '../src/components/WhatsAppBookingSection';
import { FaqAccordionClient } from '../src/components/FaqAccordionClient';

function renderFacilityIcon(facilityId: string) {
  switch (facilityId) {
    case 'ac-rooms':
      return <ThermometerSun className="w-4 h-4 text-[#5B202B]" />;
    case 'dining':
      return <Utensils className="w-4 h-4 text-[#5B202B]" />;
    case 'bar-lounge':
      return <Wine className="w-4 h-4 text-[#5B202B]" />;
    case 'banquet':
      return <Users className="w-4 h-4 text-[#5B202B]" />;
    case 'parking':
      return <Car className="w-4 h-4 text-[#5B202B]" />;
    case 'wifi':
      return <Wifi className="w-4 h-4 text-[#5B202B]" />;
    case 'laundry':
      return <Sparkles className="w-4 h-4 text-[#5B202B]" />;
    case 'elevator-backup':
      return <Building2 className="w-4 h-4 text-[#5B202B]" />;
    default:
      return <ShieldCheck className="w-4 h-4 text-[#5B202B]" />;
  }
}

export default function HomePage() {
  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  const banquetWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about the Indoor Banquet & Function Hall at your property (Auri More, Near Police Station, Anpara) for an upcoming corporate meeting / family gathering. Please share availability and catering details.`
  );

  const diningWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about dining / group meal arrangements at your in-house restaurant and Platinum Cafe (Auri More, Anpara).`
  );

  const homeJsonLd = buildHotelEntityGraphJsonLd({
    pageKey: 'home',
    includeFaqSchema: true,
    faqs: HOTEL_CONFIG.verifiedFaqs.map((f) => ({
      question: f.q,
      answer: f.a,
    })),
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#292522] pb-18 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#5B202B] focus:text-[#F6F1E8] focus:text-xs focus:font-semibold focus:rounded-md focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Top Hospitality Bar (Server Rendered) */}
      <div className="bg-[#292522] text-[#F6F1E8] text-[11px] sm:text-xs border-b border-[#B8955E]/30 safe-top">
        <div className="sri-container py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#E8DDD0] min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
              <span className="truncate">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra –
                231225
              </span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#E8DDD0]/80">
              <Train className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
              <span>Plus Code: 6Q59+33M · NH-75 Corridor</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto shrink-0">
            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              className="inline-flex items-center gap-1.5 hover:text-[#B8955E] transition-colors font-semibold tabular-nums py-0.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
              <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
            </a>
            <span className="text-[#B8955E]/40 hidden sm:inline">|</span>
            <a
              href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#E8DDD0] hover:text-[#B8955E] transition-colors tabular-nums py-0.5"
            >
              <span>{HOTEL_CONFIG.contact.landlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Responsive Header (Client Component) */}
      <HeaderNavClient />

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {/* HOMEPAGE HERO – AUTOMATIC 4-SECOND BACKGROUND IMAGE SLIDESHOW */}
        <HeroSlideshowClient />

        {/* Property Facts Strip */}
        <section
          aria-label="Key Property Facts"
          className="bg-[#FFFFFF] border-b border-[#E4D8C9] py-5 sm:py-7"
        >
          <div className="sri-container">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#73745F]">
                    Property Scale · Est. {HOTEL_CONFIG.establishedYear}
                  </p>
                  <p className="text-sm font-semibold text-[#292522] mt-0.5">
                    {HOTEL_CONFIG.totalRooms} AC Guest Rooms · {HOTEL_CONFIG.totalFloors} Floors
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#73745F]">
                    24-Hour Front Desk
                  </p>
                  <p className="text-sm font-semibold text-[#292522] mt-0.5 tabular-nums">
                    Check-in {HOTEL_CONFIG.timings.checkIn} · Check-out {HOTEL_CONFIG.timings.checkOut}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#73745F]">
                    On-Site Dining &amp; Events
                  </p>
                  <p className="text-sm font-semibold text-[#292522] mt-0.5">
                    Restaurant, Platinum Cafe, Hills Bar &amp; Banquet
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#73745F]">
                    Highway &amp; Rail Connectivity
                  </p>
                  <p className="text-sm font-semibold text-[#292522] mt-0.5">
                    Auri More, NH-75 · ~1.0 km to Railway Station
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1 – WELCOME / ABOUT (Editorial Hotel Introduction on Warm Ivory) */}
        <section
          id="about"
          className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
        >
          <div className="sri-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Authentic Exterior & Reception Entrance Photographs */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                <div className="group card-3d-hover sm:col-span-7 rounded-xl overflow-hidden border border-[#E4D8C9] bg-[#FFFFFF] shadow-xs flex flex-col justify-between">
                  <div className="relative aspect-4/3 sm:aspect-auto sm:flex-1 sm:min-h-[340px] overflow-hidden bg-[#292522]">
                    <Image
                      src="/assets/hotel/reception/platinum-cafe-tripadvisor.jpg"
                      alt="Hotel Shri Ram International building fascia, arched windows, and Platinum Cafe entrance gate at Auri More, Anpara"
                      width={768}
                      height={868}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 32vw"
                      className="img-zoom-subtle w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-3.5 border-t border-[#E4D8C9] bg-[#FFFFFF]">
                    <p className="text-xs font-semibold text-[#292522]">
                      Hotel Shri Ram International &amp; Gated Forecourt
                    </p>
                    <p className="text-[11px] text-[#73745F]">
                      Auri More, Near Anpara Police Station (NH-75)
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col justify-between gap-4">
                  <div className="group card-3d-hover rounded-xl overflow-hidden border border-[#E4D8C9] bg-[#FFFFFF] shadow-xs flex-1 flex flex-col justify-between">
                    <div className="relative aspect-16/10 sm:aspect-4/3 overflow-hidden bg-[#292522]">
                      <Image
                        src="/assets/hotel/exterior/hotel-exterior-main.jpg"
                        alt="Full three-storey building view of Hotel Shri Ram International at Auri More, Anpara"
                        width={1536}
                        height={2560}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                        className="img-zoom-subtle w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-3.5 border-t border-[#E4D8C9]">
                      <p className="text-xs font-semibold text-[#292522]">
                        Three-Storey Elevation
                      </p>
                      <p className="text-[11px] text-[#73745F]">
                        Verified exterior at Auri More, NH-75
                      </p>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl bg-[#5B202B] text-[#F6F1E8] border border-[#B8955E]/40 shadow-xs">
                    <p className="text-[11px] text-[#B8955E] uppercase tracking-[0.14em] font-semibold">
                      Regional Hospitality
                    </p>
                    <p
                      className="text-xl font-semibold text-[#F6F1E8] mt-1"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      Serving Anpara &amp; Sonbhadra
                    </p>
                    <p className="text-xs text-[#E8DDD0] mt-2 leading-relaxed">
                      Positioned at Auri More for engineers, project officials,
                      and families visiting Anpara Thermal Power Station,
                      Renusagar, and regional industrial projects.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Editorial Hotel Introduction */}
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase">
                  Welcome to Hotel Shri Ram International
                </p>
                <h2
                  className="text-fluid-section font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  A Dependable Hospitality Address at Auri More, Anpara
                </h2>
                <p className="text-fluid-body text-[#5C554E]">
                  <strong className="text-[#292522]">
                    Hotel Shri Ram International
                  </strong>{' '}
                  (also indexed as <em>Hotel Sriram International</em>, serving
                  Anpara since {HOTEL_CONFIG.establishedYear}) is a three-storey
                  hospitality property located directly at Auri More, Near
                  Police Station, along National Highway 75 in Anpara,
                  Sonbhadra district, Uttar Pradesh (PIN 231225 · Plus Code:
                  6Q59+33M).
                </p>
                <p className="text-fluid-body text-[#5C554E]">
                  Recognizable by its warm ivory and burgundy facade, arched
                  glass windows, and gated forecourt, the property features{' '}
                  <strong className="text-[#292522]">
                    {HOTEL_CONFIG.totalRooms} furnished air-conditioned guest
                    rooms
                  </strong>
                  , an in-house multicuisine restaurant, the ground-floor{' '}
                  <strong className="text-[#292522]">Platinum Cafe</strong>,{' '}
                  <strong className="text-[#292522]">
                    Hills Bar &amp; Lounge
                  </strong>
                  , and an indoor air-conditioned banquet &amp; conference hall.
                </p>

                {/* Editorial Key Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-lg flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#5B202B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#292522]">
                        {HOTEL_CONFIG.totalRooms} AC Rooms · 3 Floors
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                        Furnished air-conditioned guest rooms with passenger
                        elevator access, 24-hour generator backup, and 24-hour
                        front desk assistance.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-lg flex items-start gap-3">
                    <Utensils className="w-5 h-5 text-[#5B202B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#292522]">
                        Restaurant, Platinum Cafe &amp; Hills Bar
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                        North Indian, Tandoor, and Chinese dining, morning
                        breakfast, Platinum Cafe refreshments, room service, and
                        Hills Bar &amp; Lounge.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-lg flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#5B202B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#292522]">
                        Indoor Banquet &amp; Event Hall
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                        Air-conditioned function hall with raised stage for
                        weddings, engagements, birthdays, corporate meetings,
                        and family gatherings.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-lg flex items-start gap-3">
                    <Car className="w-5 h-5 text-[#5B202B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#292522]">
                        NH-75 Auri More &amp; Bina Eco Park
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                        Direct NH-75 highway access adjacent to Anpara Police
                        Station, ~1.0 km from Anpara Railway Station, and ~10–11
                        minutes from Bina Eco Park.
                      </p>
                    </div>
                  </div>
                </div>

                {/* GEO / AI Answer-First Entity & Disambiguation Summary Block */}
                <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                      Quick Property Facts (Anpara, Sonbhadra – PIN 231225)
                    </h3>
                    <Link
                      href="/about"
                      className="text-xs font-semibold text-[#5B202B] hover:underline"
                    >
                      Full Property Overview →
                    </Link>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <div>
                      <dt className="text-[#73745F] inline">Property Scale: </dt>
                      <dd className="font-semibold text-[#292522] inline">
                        {HOTEL_CONFIG.totalRooms} AC Rooms · {HOTEL_CONFIG.totalFloors} Floors (Est. {HOTEL_CONFIG.establishedYear})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#73745F] inline">Exact Location: </dt>
                      <dd className="font-semibold text-[#292522] inline">
                        Auri More, Near Police Station, NH-75, Anpara
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#73745F] inline">Plus Code &amp; GPS: </dt>
                      <dd className="font-semibold text-[#292522] inline tabular-nums">
                        6Q59+33M · 24.2076875, 82.7676875
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#73745F] inline">Check-In / Out: </dt>
                      <dd className="font-semibold text-[#292522] inline tabular-nums">
                        {HOTEL_CONFIG.timings.checkIn} / {HOTEL_CONFIG.timings.checkOut} (24-Hour Front Desk)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#73745F] inline">Rail &amp; Eco Park: </dt>
                      <dd className="font-semibold text-[#292522] inline">
                        ~1.0 km to Railway Station · ~10–11 Mins to Bina Eco Park
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#73745F] inline">Reservations: </dt>
                      <dd className="font-semibold text-[#292522] inline tabular-nums">
                        WhatsApp {HOTEL_CONFIG.contact.mobileDisplay} · {HOTEL_CONFIG.contact.landlineDisplay}
                      </dd>
                    </div>
                  </dl>
                  <p className="text-[11px] text-[#73745F] pt-1 border-t border-[#E4D8C9]">
                    Note: Independent hospitality property in Anpara, Sonbhadra District, Uttar Pradesh (PIN 231225) — distinct from any similarly named properties in Varanasi, Coimbatore, or Lucknow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 – ACCOMMODATION (Client Component) */}
        <RoomsShowcaseClient />

        {/* SECTION 3 – DINING EXPERIENCE (Editorial Layout on Warm Ivory) */}
        <section
          id="dining"
          className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
        >
          <div className="sri-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
                  Dining Experience · Multicuisine Restaurant, Platinum Cafe &amp; Hills Bar
                </p>
                <h2
                  className="text-fluid-section font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  In-House Multicuisine Restaurant, Platinum Cafe &amp; Hills Bar
                </h2>
                <p className="text-fluid-body text-[#5C554E] mt-3">
                  Savor freshly prepared North Indian, Tandoor, and Chinese
                  dishes at our in-house multicuisine restaurant, enjoy tea,
                  coffee, and refreshments at the ground-floor{' '}
                  <strong className="text-[#292522]">Platinum Cafe</strong>, or
                  unwind at the indoor{' '}
                  <strong className="text-[#292522]">
                    Hills Bar &amp; Lounge
                  </strong>
                  . Room service and corporate group meal packages are available
                  daily.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto shrink-0">
                <Link
                  href="/dining"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors shadow-2xs"
                >
                  <Utensils className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                  <span>Explore Menu &amp; Dining</span>
                </Link>
                <Link
                  href="/dining#booking"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors shadow-2xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
                  <span>Send Dining Enquiry</span>
                </Link>
              </div>
            </div>

            {/* Editorial Asymmetric Split Layout for Platinum Cafe / Restaurant & Bar Lounge */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Platinum Cafe Frontage & Multicuisine Restaurant Showcase */}
              <article className="group card-3d-hover lg:col-span-7 bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="relative aspect-16/10 bg-[#292522] overflow-hidden">
                    <Image
                      src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                      alt="Ground-floor Platinum Cafe entrance canopy at Hotel Shri Ram International, Anpara"
                      width={1536}
                      height={1080}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="img-zoom-subtle w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 px-3 py-1 rounded bg-[#5B202B] text-[#F6F1E8] text-[11px] font-semibold uppercase tracking-wider border border-[#B8955E]/40">
                      07:30 AM – 10:30 PM · Restaurant, Cafe &amp; Room Service
                    </div>
                  </div>
                  <div className="p-5 sm:p-8">
                    <h3
                      className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      In-House Multicuisine Restaurant &amp; Ground-Floor Platinum Cafe
                    </h3>
                    <p className="text-sm text-[#5C554E] leading-relaxed mb-5">
                      Our on-site multicuisine restaurant and ground-floor{' '}
                      <strong className="text-[#292522]">Platinum Cafe</strong>{' '}
                      serve freshly cooked North Indian curries, Tandoor breads
                      and kebabs, Indo-Chinese specialties, morning breakfast,
                      and quick refreshments for resident guests, highway
                      travellers, and families at Auri More.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#292522]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          North Indian, Tandoor &amp; Chinese (Veg &amp; Non-Veg)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          Ground-Floor Platinum Cafe Tea, Coffee &amp; Snacks
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          Morning Breakfast &amp; Executive Thali Meals
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          In-Room Dining &amp; Corporate Group Meal Plans
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-8 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/dining"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline py-1"
                  >
                    <Utensils className="w-3.5 h-3.5 shrink-0" />
                    <span>View Culinary Highlights &amp; Menu</span>
                  </Link>
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline tabular-nums py-1"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                  </a>
                </div>
              </article>

              {/* Bar & Lounge Showcase */}
              <article className="group card-3d-hover lg:col-span-5 bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="relative aspect-16/10 bg-[#292522] overflow-hidden">
                    <Image
                      src="/assets/hotel/dining/hills-bar-lounge.jpg"
                      alt="Hills Bar and Indoor Lounge counter inside Hotel Shri Ram International, Anpara"
                      width={2000}
                      height={1325}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="img-zoom-subtle w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 px-3 py-1 rounded bg-[#292522]/90 text-[#F6F1E8] text-[11px] font-semibold uppercase tracking-wider border border-[#B8955E]/40">
                      Hills Bar &amp; Lounge · 12:00 PM – 10:30 PM
                    </div>
                  </div>
                  <div className="p-5 sm:p-8">
                    <h3
                      className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      Hills Bar &amp; Indoor Lounge
                    </h3>
                    <p className="text-sm text-[#5C554E] leading-relaxed mb-5">
                      Relax after a workday or highway journey at our indoor{' '}
                      <strong className="text-[#292522]">
                        Hills Bar &amp; Lounge
                      </strong>
                      , featuring a contemporary illuminated counter,
                      air-conditioned lounge seating, beverages, and freshly
                      prepared tandoor and Chinese starters.
                    </p>

                    <div className="space-y-2.5 text-xs text-[#292522]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          Air-Conditioned Indoor Bar &amp; Lounge Counter
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          Tandoor Platters, Starters &amp; Lounge Refreshments
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>
                          Table Reservations &amp; Hospitality Support via Desk
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-8 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/dining"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline py-1"
                  >
                    <span>Explore Hills Bar &amp; Lounge</span>
                  </Link>
                  <a
                    href={diningWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline py-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 4 – FACILITIES & AMENITIES (Banquet Hall Spotlight + Structured Specification Matrix) */}
        <section
          id="facilities"
          className="sri-section bg-[#FFFFFF] border-b border-[#E4D8C9]"
        >
          <div className="sri-container">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
                Property Facilities &amp; Event Venue
              </p>
              <h2
                className="text-fluid-section font-semibold text-[#292522]"
                style={{
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                }}
              >
                Indoor Banquet Hall &amp; Verified Guest Amenities
              </h2>
              <p className="text-fluid-body text-[#5C554E] mt-3">
                From our spacious indoor banquet and conference hall to
                essential everyday facilities including elevator access,
                generator power backup, Wi-Fi, laundry, and on-site parking at
                Auri More, every service is structured for a dependable stay.
              </p>
            </div>

            {/* Indoor Banquet & Conference Hall Spotlight */}
            <div className="group card-3d-hover mb-12 sm:mb-14 bg-[#F6F1E8] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
              <div className="lg:col-span-6 bg-[#292522] aspect-16/10 lg:aspect-auto lg:min-h-[360px] overflow-hidden">
                <Image
                  src="/assets/hotel/facilities/banquet-conference-hall.jpg"
                  alt="Indoor Banquet and Conference Hall at Hotel Shri Ram International, Anpara"
                  width={2560}
                  height={1536}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="img-zoom-subtle w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded bg-[#5B202B] text-[#F6F1E8] text-xs font-semibold mb-3 border border-[#B8955E]/40">
                    Corporate Meetings · Receptions · Family Celebrations
                  </span>
                  <h3
                    className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Indoor Banquet &amp; Conference Hall
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C554E] leading-relaxed mb-6">
                    Host official review sessions, corporate seminars, birthday
                    gatherings, engagement ceremonies, and family receptions in
                    our air-conditioned indoor banquet hall featuring a raised
                    stage platform, warm cove lighting, and tailored seating
                    layouts.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#292522] mb-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Raised Stage &amp; Recessed Ceiling Lighting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Air-Conditioned Indoor Event Space</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>In-House Multicuisine Event Catering</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Coordinated Guest Room Blocks</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E4D8C9] flex flex-col min-[380px]:flex-row flex-wrap items-stretch min-[380px]:items-center gap-2.5 sm:gap-3">
                  <Link
                    href="/facilities#booking"
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors cursor-pointer shadow-2xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
                    <span>Enquire About Banquet</span>
                  </Link>
                  <a
                    href={banquetWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#5B202B] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                  >
                    <span>Request an Event Quotation</span>
                  </a>
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                    <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Structured Facilities Specification Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E4D8C9] rounded-xl overflow-hidden bg-[#F6F1E8]/50">
              {HOTEL_CONFIG.verifiedFacilities.map((amenity, idx) => (
                <div
                  key={amenity.id}
                  className="group p-5 sm:p-6 border-r border-b border-[#E4D8C9] flex flex-col justify-between hover:bg-[#F6F1E8] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0">
                          {renderFacilityIcon(amenity.id)}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#73745F]">
                          {amenity.categoryGroup}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E4D8C9] text-[10px] font-semibold text-[#5B202B] shrink-0">
                        {amenity.statusLabel}
                      </span>
                    </div>
                    <h3
                      className="text-xl font-semibold text-[#292522] mb-2"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {amenity.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E4D8C9]/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#73745F]">
                      0{idx + 1}
                    </span>
                    <Link
                      href={`/contact?type=${amenity.enquiryType}#booking`}
                      className="text-xs font-semibold text-[#5B202B] hover:underline"
                    >
                      {amenity.enquiryCtaLabel} →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 – GALLERY (Client Component) */}
        <PhotoGalleryClient />

        {/* SECTION 6 – REVIEWS (Client Component) */}
        <GuestExperiencesSection lang="en" />

        {/* SECTION 7 – LOCATION (Server Component) */}
        <LocationMapSection lang="en" />

        {/* SECTION 8 – BOOKING CTA & WHATSAPP RESERVATION FORM (Client Component) */}
        <WhatsAppBookingSection lang="en" />

        {/* SECTION 9 – CONTACT & FREQUENTLY ASKED QUESTIONS (Server Rendered + FAQ Client Island) */}
        <section
          id="contact"
          className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
        >
          <div className="sri-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 5 Columns: Direct Verified Contact Cards */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
                    Direct Reception Contact
                  </p>
                  <h2
                    className="text-fluid-section font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Connect With Hotel Shri Ram International
                  </h2>
                  <p className="text-fluid-body text-[#5C554E] mt-2.5">
                    Reach our front desk directly by phone, WhatsApp, or email
                    for room reservations, corporate project stays, or banquet
                    hall enquiries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  {/* Address Card */}
                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex items-start gap-3.5 shadow-2xs">
                    <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] text-[#5B202B] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#292522]">
                        Property Address
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                        {HOTEL_CONFIG.address.full}
                      </p>
                      <a
                        href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline py-0.5"
                      >
                        <span>Get Google Maps Directions</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>

                  {/* Telephone Card */}
                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex items-start gap-3.5 shadow-2xs">
                    <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] text-[#5B202B] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#292522]">
                        Reception Telephone
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1">
                        Mobile:{' '}
                        <a
                          href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                          className="font-semibold text-[#292522] hover:text-[#5B202B] underline tabular-nums"
                        >
                          {HOTEL_CONFIG.contact.mobileDisplay}
                        </a>
                      </p>
                      <p className="text-xs text-[#5C554E] mt-1">
                        Landline:{' '}
                        <a
                          href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                          className="font-semibold text-[#292522] hover:text-[#5B202B] underline tabular-nums"
                        >
                          {HOTEL_CONFIG.contact.landlineDisplay}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* WhatsApp Desk Card */}
                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex items-start gap-3.5 shadow-2xs">
                    <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] text-[#5B202B] flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#292522]">
                        WhatsApp Reservation Desk
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                        Message reception directly on WhatsApp at{' '}
                        <span className="font-semibold text-[#292522] tabular-nums">
                          {HOTEL_CONFIG.contact.mobileDisplay}
                        </span>
                        .
                      </p>
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline py-0.5"
                      >
                        <span>Start WhatsApp Chat</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>

                  {/* Email Card */}
                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex items-start gap-3.5 shadow-2xs">
                    <div className="w-10 h-10 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] text-[#5B202B] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#292522]">
                        Email &amp; Check-In Schedule
                      </h3>
                      <p className="text-xs text-[#5C554E] mt-1 break-all">
                        <a
                          href={`mailto:${HOTEL_CONFIG.contact.email}`}
                          className="font-medium text-[#5B202B] hover:underline"
                        >
                          {HOTEL_CONFIG.contact.email}
                        </a>
                      </p>
                      <p className="text-xs text-[#73745F] mt-1.5 tabular-nums">
                        Check-in: {HOTEL_CONFIG.timings.checkIn} · Check-out:{' '}
                        {HOTEL_CONFIG.timings.checkOut}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 7 Columns: Frequently Asked Questions */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
                    Guest Information &amp; FAQs
                  </p>
                  <h2
                    className="text-fluid-section font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Frequently Asked Questions
                  </h2>
                  <p className="text-fluid-body text-[#5C554E] mt-2">
                    Answers to common questions about our location at Auri More,
                    Anpara Railway Station transit, check-in timings, and
                    on-site facilities.
                  </p>
                </div>

                <FaqAccordionClient />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 10 – RICH BURGUNDY / WARM CHARCOAL FOOTER (Server Rendered) */}
      <footer className="bg-[#292522] text-[#E8DDD0] border-t-2 border-[#B8955E]/40">
        <div className="sri-container py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#E4D8C9]/15">
            {/* Column 1: Hotel Identity */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/hotel/branding/sri-monogram.svg"
                  alt="Hotel Shri Ram International Monogram"
                  width={42}
                  height={42}
                  referrerPolicy="no-referrer"
                  className="w-10.5 h-10.5 rounded-lg border border-[#B8955E]/50 shrink-0"
                />
                <div className="min-w-0">
                  <p
                    className="text-xl font-semibold text-[#F6F1E8] leading-tight"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Hotel Shri Ram International
                  </p>
                  <p className="text-xs text-[#B8955E]">
                    Auri More, Near Police Station, Anpara
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#E8DDD0]/85 leading-relaxed">
                Three-storey hospitality property (Est. {HOTEL_CONFIG.establishedYear}) offering{' '}
                {HOTEL_CONFIG.totalRooms} furnished air-conditioned guest rooms,
                in-house multicuisine restaurant, ground-floor Platinum Cafe,
                Hills Bar &amp; Lounge, and an indoor banquet &amp; conference
                hall at Auri More, Near Police Station, NH-75, Anpara,
                Sonbhadra, Uttar Pradesh – 231225.
              </p>
              <p className="text-xs text-[#B8955E]">
                होटल श्री राम इंटरनेशनल · औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा,
                सोनभद्र (उ.प्र.) – 231225
              </p>
            </div>

            {/* Column 2: Dedicated Pages & Section Navigation */}
            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8955E]">
                Explore Pages
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-xs">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About the Hotel' },
                  { href: '/accommodation', label: 'Accommodation' },
                  { href: '/dining', label: 'Dining & Lounge' },
                  { href: '/facilities', label: 'Banquet & Facilities' },
                  { href: '/gallery', label: 'Photo Gallery' },
                  { href: '/location', label: 'Map & Location' },
                  { href: '/contact', label: 'Contact & Booking' },
                  { href: '/faq', label: 'Guest FAQs' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#E8DDD0]/85 hover:text-[#B8955E] transition-colors inline-block py-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact & Address */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8955E]">
                Address &amp; Contact
              </h3>
              <ul className="space-y-2.5 text-xs text-[#E8DDD0]/85">
                <li>
                  Auri More, Near Police Station, NH-75, Anpara, Sonbhadra,
                  Uttar Pradesh 231225, India (Plus Code: 6Q59+33M)
                </li>
                <li className="tabular-nums">
                  Mobile / WhatsApp:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-[#F6F1E8] font-semibold hover:text-[#B8955E]"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>
                </li>
                <li className="tabular-nums">
                  Landline:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-[#F6F1E8] font-semibold hover:text-[#B8955E]"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                </li>
                <li className="break-all">
                  Email:{' '}
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="text-[#F6F1E8] underline hover:text-[#B8955E]"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Timings & Public Listings */}
            <div className="sm:col-span-2 lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8955E]">
                Timings &amp; Public Listings
              </h3>
              <p className="text-xs text-[#E8DDD0]/85 tabular-nums">
                Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out:{' '}
                {HOTEL_CONFIG.timings.checkOut}
              </p>
              <div className="pt-2 space-y-1.5 text-xs">
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Google Maps (~3.7/5)</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.googleMaps.googleHotelsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Google Hotels Entity Profile</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.justdial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Justdial Sonbhadra (3.7/5 · 851 Ratings)</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.tripadvisor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Tripadvisor Anpara Listing</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.bharatibiz.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Bharatibiz Directory Record</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.restaurantGuru.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Restaurant Guru Anpara</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DDD0]/75 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} Hotel Shri Ram International, Anpara
              (Sonbhadra, Uttar Pradesh – 231225). All rights reserved.
            </p>
            <p className="text-[11px] text-[#B8955E]">
              Located at Auri More, Near Police Station, NH-75, Anpara,
              Sonbhadra (231225) — independent of similarly named properties in
              Varanasi, Coimbatore, or Lucknow.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Desktop Quick Action Icon (PC / Desktop Mode) */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-center group">
        {/* Expandable Circular Call & WhatsApp Icons on Hover / Focus */}
        <div className="pb-3 flex flex-col items-center gap-2.5 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto transition-all duration-200">
          <a
            href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
            aria-label={`Call Hotel Reception (${HOTEL_CONFIG.contact.mobileDisplay})`}
            title={`Call ${HOTEL_CONFIG.contact.mobileDisplay}`}
            className="w-12 h-12 rounded-full bg-[#F6F1E8] hover:bg-[#FFFFFF] text-[#5B202B] border-2 border-[#B8955E]/70 shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105"
          >
            <Phone className="w-5 h-5 text-[#5B202B]" />
          </a>
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Reception"
            title="WhatsApp Reception"
            className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#FFFFFF] border-2 border-[#FFFFFF]/90 shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 text-[#FFFFFF]" />
          </a>
        </div>

        {/* Primary Floating Circular Trigger Icon */}
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Quick Contact: Call or WhatsApp Reception"
          title="Quick Contact: Call or WhatsApp Reception"
          className="w-13 h-13 rounded-full bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] border-2 border-[#B8955E]/70 shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none"
        >
          <PhoneCall className="w-5 h-5 text-[#B8955E]" />
        </a>
      </div>

      {/* Mobile & Tablet Sticky Bottom Action Bar with Safe-Area Inset */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F6F1E8]/98 backdrop-blur-md border-t border-[#E4D8C9] shadow-lg px-2.5 pt-2 safe-bottom grid grid-cols-3 gap-2">
        <a
          href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-1.5 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] text-[#292522] text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
          <span>Call Hotel</span>
        </a>
        <a
          href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-1.5 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] text-[#292522] text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap"
        >
          <Navigation className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
          <span>Directions</span>
        </a>
        <a
          href="#booking"
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-1.5 rounded-md bg-[#5B202B] text-[#F6F1E8] text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
