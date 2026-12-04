import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Utensils,
  MapPin,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { HOTEL_CONFIG } from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import {
  DISAMBIGUATION_WARNINGS,
  getApprovedPublicHistoryStatement,
  KNOWN_PROPERTY_SOURCES,
  POLICY_FACTS,
} from '../../src/data/hotel';

import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../../src/lib/imageLoader';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('about');

export default function AboutPage() {
  const historyStatement = getApprovedPublicHistoryStatement();

  return (
    <SubpageLayout
      pageKey="about"
      eyebrow="About Our Anpara Property · Established Hospitality Landmark"
      h1Title="About Hotel Shri Ram International — Auri More, NH-75, Anpara"
      introSummary="Hotel Shri Ram International (also known locally as Hotel Sriram International) is an independent three-storey, 40-room hospitality property situated at Auri More, Near Police Station, along NH-75 in Anpara, Sonbhadra District, Uttar Pradesh 231225."
    >
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h2
                className="text-fluid-section font-semibold text-[#292522]"
                style={{
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                }}
              >
                {historyStatement.headline}
              </h2>
              <p className="text-fluid-body text-[#5C554E]">
                Positioned at <strong className="text-[#292522]">Auri More</strong>,
                immediately adjacent to{' '}
                <strong className="text-[#292522]">Anpara Police Station</strong>{' '}
                along National Highway 75,{' '}
                <strong className="text-[#292522]">
                  Hotel Shri Ram International
                </strong>{' '}
                provides comfortable, dependable accommodation and dining for
                corporate engineers, power-plant officials, project
                consultants, and families visiting Anpara, Renusagar, Bina, and
                the wider Sonbhadra industrial belt.
              </p>
              <p className="text-fluid-body text-[#5C554E]">
                {historyStatement.body}
              </p>

              {/* Central Property Fact Sheet */}
              <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5B202B]">
                  Property Fact Sheet (Auri More, Anpara – 231225)
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Property Name</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      Hotel Shri Ram International (Hotel Sriram International)
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Hindi Name</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      {HOTEL_CONFIG.hindiName} (अनपरा, सोनभद्र)
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Location</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      Auri More, Near Police Station, NH-75, Anpara – 231225
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">GPS &amp; Plus Code</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      24.2076875, 82.7676875 · 6Q59+33M
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Building &amp; Inventory</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      {HOTEL_CONFIG.totalFloors} Floors · {HOTEL_CONFIG.totalRooms}{' '}
                      Air-Conditioned Rooms
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Check-In &amp; Check-Out</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      Check-In {HOTEL_CONFIG.timings.checkIn} · Check-Out{' '}
                      {HOTEL_CONFIG.timings.checkOut}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Property Disambiguation Card */}
              <div className="p-4 sm:p-5 bg-[#5B202B]/5 border border-[#5B202B]/20 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-[#5B202B] font-semibold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Property Disambiguation Notice</span>
                </div>
                <p className="text-xs text-[#292522] leading-relaxed">
                  {DISAMBIGUATION_WARNINGS[0]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/accommodation"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Explore Guest Rooms</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8955E]" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Contact Reception</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden shadow-2xs">
                  <div className="relative aspect-4/3 bg-[#292522]">
                    <Image
                      src="/assets/hotel/exterior/hotel-facade-banner.jpg"
                      alt="Hotel Shri Ram International main facade and Platinum Cafe entrance at Auri More, Anpara"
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
                  <div className="p-3.5">
                    <p className="text-xs font-semibold text-[#292522]">
                      Main Facade &amp; Platinum Cafe Canopy
                    </p>
                    <p className="text-[11px] text-[#73745F]">
                      Auri More, Near Police Station, NH-75, Anpara
                    </p>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden shadow-2xs">
                  <div className="relative aspect-4/3 bg-[#292522]">
                    <Image
                      src="/assets/hotel/reception/platinum-cafe-tripadvisor.jpg"
                      alt="Three-storey building elevation and gated entrance of Hotel Shri Ram International, Anpara"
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
                  <div className="p-3.5">
                    <p className="text-xs font-semibold text-[#292522]">
                      Three-Storey Elevation &amp; Forecourt Gate
                    </p>
                    <p className="text-[11px] text-[#73745F]">
                      Plus Code: 6Q59+33M · Anpara, Sonbhadra – 231225
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <Building2 className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    40 Air-Conditioned Rooms
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    Furnished AC double rooms across 3 elevator-served floors
                    with 24-hour power backup.
                  </p>
                </div>
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <Utensils className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    Restaurant, Cafe &amp; Bar
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    Multicuisine restaurant, ground-floor Platinum Cafe, room
                    service, and Hills Bar &amp; Lounge.
                  </p>
                </div>
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <MapPin className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    NH-75 &amp; Railway Access
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    ~1.0 km from Anpara Railway Station and ~10–11 minutes drive
                    to Chandra Shekhar Azad Eco Park, Bina.
                  </p>
                </div>
              </div>

              {/* Guest Policies Card */}
              <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl text-xs text-[#5C554E] space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                  Standard House Policies
                </h3>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292522]">Reception Desk:</strong>{' '}
                      {POLICY_FACTS.receptionOperatingHours.value} (Check-In:{' '}
                      {POLICY_FACTS.checkInTime.value} · Check-Out:{' '}
                      {POLICY_FACTS.checkOutTime.value}).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292522]">
                        Reservations &amp; Payment:
                      </strong>{' '}
                      {POLICY_FACTS.cancellationAndPaymentPolicies.value}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292522]">
                        Corporate Billing:
                      </strong>{' '}
                      Company billing and stay invoicing available for business
                      travellers and events.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Public Reference Links */}
              <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                  Public Directory Profiles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {Object.values(KNOWN_PROPERTY_SOURCES)
                    .filter((s) => s.id !== 'possible-official-domain')
                    .map((source) => (
                      <a
                        key={source.id}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] border border-[#E4D8C9] rounded-md flex items-center justify-between gap-2 text-[#292522] font-medium transition-colors"
                      >
                        <span className="truncate">{source.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
