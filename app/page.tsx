import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  MessageSquare,
  Building2,
  Utensils,
  Coffee,
  Wine,
  Clock,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Mail,
  Users,
  Sparkles,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../src/config/hotelConfig';
import {
  buildPageMetadata,
  buildHotelEntityGraphJsonLd,
} from '../src/config/seo';
import {
  BANQUET_FACTS,
  BANQUET_EVENT_PACKAGES,
  BAR_LOUNGE_FACTS,
  BAR_LOUNGE_OPERATING_HOURS,
  DINING_FACTS,
  DINING_OPERATING_HOURS,
  VERIFIED_HOTEL_MENU_ITEMS,
  DISAMBIGUATION_WARNINGS,
  getApprovedPublicHistoryStatement,
  SUPPORTED_EVENT_ENQUIRY_TYPES,
  SUPPORTED_SEATING_ARRANGEMENTS,
} from '../src/data/hotel';
import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../src/lib/imageLoader';
import { HeaderNavClient } from '../src/components/HeaderNavClient';
import { HeroSlideshowClient } from '../src/components/HeroSlideshowClient';
import { RoomsShowcaseClient } from '../src/components/RoomsShowcaseClient';
import { PhotoGalleryClient } from '../src/components/PhotoGalleryClient';
import { LocationMapSection } from '../src/components/LocationMapSection';
import { GuestExperiencesSection } from '../src/components/GuestExperiencesSection';
import { FaqAccordionClient } from '../src/components/FaqAccordionClient';
import { WhatsAppBookingSection } from '../src/components/WhatsAppBookingSection';

export const dynamic = 'force-static';
export const metadata = buildPageMetadata('home');

export default function HomePage() {
  const jsonLd = buildHotelEntityGraphJsonLd({
    pageKey: 'home',
    includeFaqSchema: true,
    faqs: HOTEL_CONFIG.verifiedFaqs.map((f) => ({
      question: f.q,
      answer: f.a,
    })),
  });

  const historyStatement = getApprovedPublicHistoryStatement();

  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  const diningWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about dining / meal availability at your In-House Restaurant & Ground-Floor Platinum Cafe (Auri More, Near Police Station, Anpara - 231225).`
  );

  const banquetWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about your Indoor Air-Conditioned Banquet & Conference Hall for an upcoming function in Anpara. Please share availability and catering details.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#292522] pb-18 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Hospitality Bar (--sri-topbar-h) */}
      <div className="sri-first-screen-topbar bg-gradient-to-r from-[#3D121B] via-[#541C27] to-[#3D121B] text-[#FAF6F0] text-[11px] sm:text-xs border-b border-[#C8A66E]/45 safe-top">
        <div className="sri-container h-full py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#FAF6F0]/95 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#E5C68E] shrink-0" />
              <span className="truncate">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra – 231225
              </span>
            </span>
            <span className="hidden lg:inline text-[#E5C68E]/45">·</span>
            <span className="hidden lg:inline text-[11px] text-[#E5C68E] font-semibold whitespace-nowrap">
              Plus Code: 6Q59+33M
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto shrink-0">
            <span className="hidden md:inline text-[10px] uppercase tracking-[0.16em] text-[#E5C68E] font-semibold">
              24×7 Front Desk
            </span>
            <span className="text-[#E5C68E]/35 hidden md:inline">|</span>
            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              className="inline-flex items-center gap-1.5 text-[#FAF6F0] hover:text-[#E5C68E] transition-colors font-semibold tabular-nums py-0.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5C68E] shrink-0" />
              <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
            </a>
            <span className="text-[#E5C68E]/35 hidden sm:inline">|</span>
            <a
              href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#FAF6F0]/90 hover:text-[#E5C68E] transition-colors font-medium tabular-nums py-0.5"
            >
              <span>{HOTEL_CONFIG.contact.landlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header (--sri-header-h) */}
      <HeaderNavClient />

      {/* First-Screen Viewport-Responsive Hero Slideshow & Booking Bar */}
      <main id="main-content" className="flex-1">
        <HeroSlideshowClient />

        {/* Answer-First Property Identity & Key Facts Section */}
        <section
          id="about"
          className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
        >
          <div className="sri-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left 6 Columns: Narrative + Fact Grid */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#5B202B] uppercase mb-2">
                    Property Identity · Anpara, Sonbhadra (PIN 231225)
                  </p>
                  <h2
                    className="text-fluid-section font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {historyStatement.headline}
                  </h2>
                </div>

                <p className="text-fluid-body text-[#5C554E]">
                  Located directly at{' '}
                  <strong className="text-[#292522]">Auri More</strong>,
                  immediately adjacent to{' '}
                  <strong className="text-[#292522]">
                    Anpara Police Station
                  </strong>{' '}
                  along National Highway 75 (NH-75),{' '}
                  <strong className="text-[#292522]">
                    Hotel Shri Ram International
                  </strong>{' '}
                  (also listed on local signage as{' '}
                  <em>Hotel Sriram International</em>) is an established
                  three-storey, 40-room property serving corporate visitors to
                  Anpara Thermal Power Station, Renusagar, Bina, and Singrauli,
                  as well as families and wedding guests across Sonbhadra
                  District.
                </p>

                <p className="text-fluid-body text-[#5C554E]">
                  {historyStatement.body}
                </p>

                {/* Key Property Facts Grid */}
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-1">
                  <div className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                    <dt className="text-[#73745F] font-medium">Inventory</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      {HOTEL_CONFIG.totalRooms} AC Rooms ·{' '}
                      {HOTEL_CONFIG.totalFloors} Floors
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                    <dt className="text-[#73745F] font-medium">
                      Check-In / Out
                    </dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      {HOTEL_CONFIG.timings.checkIn} /{' '}
                      {HOTEL_CONFIG.timings.checkOut}
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                    <dt className="text-[#73745F] font-medium">Dining &amp; Bar</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      Restaurant, Platinum Cafe &amp; Hills Bar
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                    <dt className="text-[#73745F] font-medium">Banquet Venue</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      Indoor AC Hall &amp; Stage
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                    <dt className="text-[#73745F] font-medium">Railway Access</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      ~1.0 km from Anpara Station
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                    <dt className="text-[#73745F] font-medium">Plus Code</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      6Q59+33M Anpara
                    </dd>
                  </div>
                </dl>

                {/* Disambiguation Notice */}
                <div className="p-4 bg-[#5B202B]/5 border border-[#5B202B]/20 rounded-xl flex items-start gap-2.5 text-xs text-[#292522]">
                  <ShieldCheck className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                  <span>{DISAMBIGUATION_WARNINGS[0]}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/about"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                  >
                    <span>Read Full Property Profile</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B8955E]" />
                  </Link>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#5B202B]" />
                    <span>WhatsApp Reception</span>
                  </a>
                </div>
              </div>

              {/* Right 6 Columns: Authentic Exterior & Reception Photographs */}
              <div className="lg:col-span-6 space-y-4">
                <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden shadow-2xs">
                  <div className="relative aspect-16/10 bg-[#292522]">
                    <Image
                      src="/assets/hotel/exterior/hotel-facade-banner.jpg"
                      alt="Hotel Shri Ram International main facade and Platinum Cafe canopy at Auri More, Near Police Station, NH-75, Anpara"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={76}
                      placeholder="blur"
                      blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                      sizes={RESPONSIVE_IMAGE_SIZES.twoColumnCard}
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#292522]/85 text-[#F6F1E8] text-xs font-semibold">
                      Main Highway Facade · Auri More, NH-75, Anpara
                    </div>
                  </div>
                  <div className="p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C554E]">
                    <span>
                      Three-storey property with Ground-Floor Platinum Cafe
                      canopy
                    </span>
                    <span className="font-semibold text-[#5B202B] tabular-nums">
                      PIN 231225
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden shadow-2xs">
                    <div className="relative aspect-4/3 bg-[#292522]">
                      <Image
                        src="/assets/hotel/reception/platinum-cafe-tripadvisor.jpg"
                        alt="Three-storey building elevation and forecourt parking gate of Hotel Shri Ram International, Anpara"
                        fill
                        loading="lazy"
                        decoding="async"
                        quality={76}
                        placeholder="blur"
                        blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                        sizes={RESPONSIVE_IMAGE_SIZES.compactQuarterCard}
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-[#292522]">
                        Three-Storey Elevation &amp; Forecourt Gate
                      </p>
                      <p className="text-[11px] text-[#73745F]">
                        Free on-site vehicle parking off NH-75
                      </p>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] uppercase tracking-wider">
                        <Clock className="w-3.5 h-3.5" />
                        <span>24-Hour Front Desk</span>
                      </span>
                      <h3
                        className="text-lg font-semibold text-[#292522]"
                        style={{
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        Direct Reception Assistance
                      </h3>
                      <p className="text-xs text-[#5C554E] leading-relaxed">
                        Speak directly with our Anpara front desk for daily room
                        tariffs, corporate project stay quotations, or banquet
                        hall availability.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#E4D8C9] space-y-1 text-xs">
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accommodation & Stay Purposes Showcase */}
        <RoomsShowcaseClient />

        {/* Dining, Ground-Floor Platinum Cafe & Hills Bar Section */}
        <section
          id="dining"
          className="sri-section bg-[#FFFFFF] border-b border-[#E4D8C9]"
        >
          <div className="sri-container space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#5B202B] uppercase mb-2">
                  On-Site Culinary Venues · Anpara, Sonbhadra
                </p>
                <h2
                  className="text-fluid-section font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  In-House Restaurant, Platinum Cafe &amp; Hills Bar
                </h2>
                <p className="text-fluid-body text-[#5C554E] mt-2 max-w-2xl">
                  From early-morning tea and breakfast before power-plant shifts
                  to family dinners and evening refreshments, our property offers
                  three distinct on-site food and beverage settings.
                </p>
              </div>
              <Link
                href="/dining"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors self-start md:self-auto shrink-0"
              >
                <span>View Full Dining &amp; Menu Page</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#5B202B]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Restaurant & Platinum Cafe Card */}
              <div className="bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="relative aspect-16/10 bg-[#292522]">
                    <Image
                      src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                      alt="Ground-floor Platinum Cafe canopy and hotel entrance at Hotel Shri Ram International, Anpara"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={76}
                      placeholder="blur"
                      blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                      sizes={RESPONSIVE_IMAGE_SIZES.twoColumnCard}
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#292522]/85 text-[#F6F1E8] text-xs font-semibold">
                      In-House Restaurant &amp; Platinum Cafe
                    </div>
                  </div>
                  <div className="p-5 sm:p-7 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                        <Utensils className="w-4 h-4" />
                        <span>Multicuisine Dining &amp; Room Service</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#292522] bg-[#FFFFFF] px-2.5 py-1 rounded border border-[#E4D8C9]">
                        <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
                        <span>07:30 AM – 10:30 PM</span>
                      </span>
                    </div>
                    <h3
                      className="text-fluid-card font-semibold text-[#292522]"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      In-House Restaurant &amp; Ground-Floor Platinum Cafe
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                      {DINING_FACTS.restaurantFacility.ownerRequirementNote}{' '}
                      {DINING_FACTS.platinumCafeSignage.ownerRequirementNote}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#292522] pt-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <span>
                          <strong>Restaurant Hours:</strong> Breakfast{' '}
                          {DINING_OPERATING_HOURS.breakfast} · Lunch{' '}
                          {DINING_OPERATING_HOURS.lunch} · Dinner{' '}
                          {DINING_OPERATING_HOURS.dinner}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Coffee className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <span>
                          <strong>Platinum Cafe:</strong>{' '}
                          {DINING_OPERATING_HOURS.platinumCafe}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <span>
                          <strong>Room Service:</strong>{' '}
                          {DINING_OPERATING_HOURS.roomService}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="px-5 sm:px-7 pb-6 pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={diningWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                    <span>Enquire for Table / Group Meal</span>
                  </a>
                  <Link
                    href="/dining"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                  >
                    <span>Explore Menu Highlights</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5B202B]" />
                  </Link>
                </div>
              </div>

              {/* Hills Bar & Indoor Lounge Card */}
              <div className="bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="relative aspect-16/10 bg-[#292522]">
                    <Image
                      src="/assets/hotel/dining/hills-bar-lounge.jpg"
                      alt="Hills Bar and indoor lounge area at Hotel Shri Ram International, Anpara"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={76}
                      placeholder="blur"
                      blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                      sizes={RESPONSIVE_IMAGE_SIZES.twoColumnCard}
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#292522]/85 text-[#F6F1E8] text-xs font-semibold">
                      Indoor Hills Bar &amp; Lounge
                    </div>
                  </div>
                  <div className="p-5 sm:p-7 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                        <Wine className="w-4 h-4" />
                        <span>Indoor Bar &amp; Evening Lounge</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#292522] bg-[#FFFFFF] px-2.5 py-1 rounded border border-[#E4D8C9]">
                        <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
                        <span>{BAR_LOUNGE_OPERATING_HOURS}</span>
                      </span>
                    </div>
                    <h3
                      className="text-fluid-card font-semibold text-[#292522]"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      Hills Bar &amp; Indoor Lounge Area
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                      {BAR_LOUNGE_FACTS.hillsBarBrandAndOperation.ownerRequirementNote}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#292522] pt-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <span>
                          Air-conditioned indoor bar counter and comfortable
                          booth seating
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <span>
                          Ideal for evening relaxation for corporate and
                          business visitors
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <span>
                          Hot appetizers and snacks served directly from the
                          in-house kitchen
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="px-5 sm:px-7 pb-6 pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#booking"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                    <span>Enquire with Reception</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Signature Menu Preview Strip */}
            <div className="p-5 sm:p-6 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#292522]">
                    Popular Dishes from Our In-House Kitchen &amp; Platinum Cafe
                  </h3>
                  <p className="text-xs text-[#5C554E]">
                    Fresh vegetarian &amp; non-vegetarian North Indian, Tandoor,
                    Indo-Chinese, and cafe selections
                  </p>
                </div>
                <Link
                  href="/dining"
                  className="text-xs font-semibold text-[#5B202B] hover:underline inline-flex items-center gap-1"
                >
                  <span>
                    See All {VERIFIED_HOTEL_MENU_ITEMS.length} Featured Dishes
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {VERIFIED_HOTEL_MENU_ITEMS.slice(0, 6).map((dish) => (
                  <div
                    key={dish.id}
                    className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-lg flex flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-[#292522]">
                        {dish.name}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                          dish.dietaryType === 'VEG'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : dish.dietaryType === 'CAFE'
                            ? 'bg-[#F6F1E8] text-[#5B202B] border border-[#E4D8C9]'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                        }`}
                      >
                        {dish.dietaryType === 'VEG'
                          ? 'Veg'
                          : dish.dietaryType === 'CAFE'
                          ? 'Cafe'
                          : 'Non-Veg'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C554E] leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Indoor Banquet & Conference Hall + 9 Property Facilities Section */}
        <section
          id="facilities"
          className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
        >
          <div className="sri-container space-y-12">
            {/* Banquet & Conference Hall Spotlight */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden shadow-2xs">
                  <div className="relative aspect-16/10 bg-[#292522]">
                    <Image
                      src="/assets/hotel/facilities/banquet-conference-hall.jpg"
                      alt="Indoor air-conditioned banquet and conference hall at Hotel Shri Ram International, Anpara"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={76}
                      placeholder="blur"
                      blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                      sizes={RESPONSIVE_IMAGE_SIZES.twoColumnCard}
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#292522]/85 text-[#F6F1E8] text-xs font-semibold">
                      Indoor Air-Conditioned Banquet &amp; Conference Hall
                    </div>
                  </div>
                  <div className="p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C554E]">
                    <span>
                      Decorated stage dais, warm chandelier lighting &amp;
                      cushioned seating
                    </span>
                    <span className="font-semibold text-[#5B202B]">
                      Auri More, Anpara
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                    Available Seating &amp; Stage Layouts
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUPPORTED_SEATING_ARRANGEMENTS.map((layout) => (
                      <span
                        key={layout}
                        className="px-2.5 py-1 bg-[#F6F1E8] border border-[#E4D8C9] rounded text-xs text-[#292522] font-medium"
                      >
                        {layout}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                  <Users className="w-4 h-4" />
                  <span>Weddings, Family Receptions &amp; Corporate Seminars</span>
                </div>
                <h2
                  className="text-fluid-section font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Indoor Air-Conditioned Banquet &amp; Conference Hall
                </h2>
                <p className="text-fluid-body text-[#5C554E]">
                  {BANQUET_FACTS.indoorFunctionVenue.ownerRequirementNote}{' '}
                  {
                    BANQUET_FACTS.conflictingThirdPartyCapacityAndPricing
                      .ownerRequirementNote
                  }
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SUPPORTED_EVENT_ENQUIRY_TYPES.map((evt) => (
                    <div
                      key={evt}
                      className="p-2.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-md flex items-center gap-2 text-xs font-medium text-[#292522]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>{evt}</span>
                    </div>
                  ))}
                </div>

                {/* Event Packages Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {BANQUET_EVENT_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="p-3.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-1"
                    >
                      <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B202B]">
                        <Sparkles className="w-3 h-3 shrink-0" />
                        <span>{pkg.priceLabel}</span>
                      </div>
                      <h3 className="text-xs font-semibold text-[#292522]">
                        {pkg.title}
                      </h3>
                      <p className="text-[11px] text-[#73745F]">
                        {pkg.seatingStyles}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={banquetWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                    <span>Enquire for Banquet Hall Availability</span>
                  </a>
                  <Link
                    href="/facilities"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                  >
                    <span>View Banquet Packages &amp; All Facilities</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5B202B]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* All 9 Property Facilities Grid */}
            <div className="space-y-5 pt-4 border-t border-[#E4D8C9]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-1">
                    Complete On-Site Infrastructure
                  </p>
                  <h3
                    className="text-2xl sm:text-3xl font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    9 Property Facilities &amp; Guest Services
                  </h3>
                </div>
                <Link
                  href="/facilities"
                  className="text-xs font-semibold text-[#5B202B] hover:underline inline-flex items-center gap-1"
                >
                  <span>Full Facilities Overview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {HOTEL_CONFIG.verifiedFacilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="w-9 h-9 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] mb-3">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <h4
                        className="text-lg font-semibold text-[#292522] mb-1.5"
                        style={{
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {fac.title}
                      </h4>
                      <p className="text-xs text-[#5C554E] leading-relaxed">
                        {fac.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-2.5 border-t border-[#E4D8C9] flex items-center justify-between text-[11px] text-[#73745F]">
                      <span>{fac.category}</span>
                      <span className="font-semibold text-[#5B202B]">
                        {fac.statusLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Authentic Property Photo Gallery */}
        <PhotoGalleryClient lang="en" />

        {/* Location, NH-75 Map & Nearby Landmarks */}
        <LocationMapSection lang="en" />

        {/* Guest Reviews & Public Directory Presence */}
        <GuestExperiencesSection />

        {/* Frequently Asked Questions Section */}
        <section
          id="faq"
          className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
        >
          <div className="sri-container max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#5B202B] uppercase mb-2">
                  Direct Property Guidance · Anpara, Sonbhadra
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
              </div>
              <Link
                href="/faq"
                className="text-xs font-semibold text-[#5B202B] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Standalone FAQ Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <FaqAccordionClient />
          </div>
        </section>

        {/* Unified Multi-Category Server-Validated Enquiry & WhatsApp Desk */}
        <WhatsAppBookingSection lang="en" />
      </main>

      {/* Footer */}
      <footer className="bg-[#292522] text-[#E8DDD0] border-t border-[#B8955E]/30">
        <div className="sri-container py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-[#B8955E]/20">
            {/* Brand & Disambiguation */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-[#5B202B] border border-[#B8955E] flex items-center justify-center shrink-0">
                  <Image
                    src="/assets/hotel/branding/sri-monogram.svg"
                    alt="Hotel Shri Ram International Monogram"
                    width={40}
                    height={40}
                    className="w-9 h-9"
                  />
                </div>
                <div>
                  <span
                    className="block text-xl font-bold text-[#F6F1E8]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Hotel Shri Ram International
                  </span>
                  <span className="block text-xs text-[#B8955E]">
                    {HOTEL_CONFIG.hindiName} · Anpara, Sonbhadra
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#E8DDD0]/85 leading-relaxed max-w-md">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar
                Pradesh 231225, India. Offering {HOTEL_CONFIG.totalRooms}{' '}
                air-conditioned rooms across {HOTEL_CONFIG.totalFloors} floors,
                in-house restaurant, ground-floor Platinum Cafe, Hills Bar &amp;
                Lounge, and an indoor air-conditioned banquet &amp; conference
                hall.
              </p>

              <div className="p-3.5 rounded-md bg-[#1E1B18] border border-[#B8955E]/25 text-[11px] text-[#E8DDD0]/80 leading-relaxed">
                <strong className="text-[#B8955E]">
                  Property Disambiguation:
                </strong>{' '}
                {DISAMBIGUATION_WARNINGS[0]}
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#B8955E]">
                Explore Our Property
              </h3>
              <ul className="space-y-2 text-xs">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About Our Anpara Property' },
                  { href: '/accommodation', label: 'Rooms & Accommodation' },
                  { href: '/dining', label: 'Restaurant, Platinum Cafe & Bar' },
                  { href: '/facilities', label: 'Banquet Hall & Facilities' },
                  { href: '/gallery', label: 'Authentic Photo Gallery' },
                  { href: '/location', label: 'Location, Map & Directions' },
                  { href: '/faq', label: 'Frequently Asked Questions' },
                  { href: '/contact', label: 'Contact & WhatsApp Booking' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#E8DDD0]/85 hover:text-[#B8955E] transition-colors inline-flex items-center gap-1.5 py-0.5"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Reception NAP */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#B8955E]">
                Reception &amp; Reservations
              </h3>
              <ul className="space-y-2.5 text-xs text-[#E8DDD0]/90">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B8955E] shrink-0 mt-0.5" />
                  <span>
                    Auri More, Near Police Station, NH-75, Anpara, Sonbhadra,
                    Uttar Pradesh 231225 (Plus Code: 6Q59+33M)
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B8955E] shrink-0" />
                  <div className="flex flex-wrap items-center gap-2 tabular-nums">
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="hover:text-[#B8955E] underline font-semibold"
                    >
                      {HOTEL_CONFIG.contact.mobileDisplay}
                    </a>
                    <span>·</span>
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                      className="hover:text-[#B8955E] underline"
                    >
                      {HOTEL_CONFIG.contact.landlineDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#B8955E] shrink-0" />
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="hover:text-[#B8955E] underline break-all"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#B8955E] shrink-0" />
                  <span className="tabular-nums">
                    Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out:{' '}
                    {HOTEL_CONFIG.timings.checkOut}
                  </span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#B8955E] hover:bg-[#A6834C] text-[#292522] text-xs font-semibold rounded-md transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E1B18] hover:bg-[#352F2B] text-[#F6F1E8] border border-[#B8955E]/30 text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B8955E]" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E8DDD0]/70">
            <p>
              © {new Date().getFullYear()} Hotel Shri Ram International, Anpara,
              Sonbhadra (PIN 231225). All rights reserved.
            </p>
            <p>
              Coordinates: 24.2076875, 82.7676875 · National Highway 75 (NH-75)
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#292522]/95 backdrop-blur-md border-t border-[#B8955E]/35 px-3 py-2 safe-bottom">
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md bg-[#1E1B18] text-[#F6F1E8] border border-[#B8955E]/30 text-xs font-semibold"
          >
            <Phone className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
            <span>Call Desk</span>
          </a>
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md bg-[#5B202B] text-[#F6F1E8] border border-[#B8955E]/40 text-xs font-semibold"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
            <span>WhatsApp</span>
          </a>
          <a
            href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md bg-[#B8955E] text-[#292522] text-xs font-semibold"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
}
