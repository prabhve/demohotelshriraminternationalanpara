import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Utensils,
  ShieldCheck,
  MapPin,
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

export const metadata: Metadata = buildPageMetadata('about');

export default function AboutPage() {
  const historyStatement = getApprovedPublicHistoryStatement();

  return (
    <SubpageLayout
      pageKey="about"
      eyebrow="Property Overview, Heritage & Verified Specifications"
      h1Title="About Hotel Shri Ram International — Auri More, NH-75, Anpara, Sonbhadra"
      introSummary="Established in 2009, Hotel Shri Ram International (also indexed as Hotel Sriram International) is a three-storey, 40-room hospitality property located at Auri More, Near Police Station, along NH-75 in Anpara, Sonbhadra District, Uttar Pradesh 231225 (Coordinates: 24.2076875, 82.7676875 · Plus Code: 6Q59+33M)."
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
                serves corporate engineers, power-plant officials, project
                consultants, and travelling families visiting Anpara, Renusagar,
                Bina, and Sonbhadra district.
              </p>
              <p className="text-fluid-body text-[#5C554E]">
                {historyStatement.body}
              </p>

              {/* Establishment & Hospitality Milestone Card */}
              <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2 text-xs text-[#5C554E]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#5B202B] uppercase tracking-wider">
                    Establishment &amp; Hospitality Scale
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-[#5B202B] text-[#F6F1E8] text-[11px] font-semibold">
                    Established {HOTEL_CONFIG.establishedYear} · {HOTEL_CONFIG.totalRooms} AC Guest Rooms
                  </span>
                </div>
                <p className="leading-relaxed">
                  Operating continuously from Auri More, NH-75 since{' '}
                  <strong className="text-[#292522]">
                    {HOTEL_CONFIG.establishedYear}
                  </strong>
                  , the hotel combines {HOTEL_CONFIG.totalRooms} furnished
                  air-conditioned guest rooms across {HOTEL_CONFIG.totalFloors}{' '}
                  elevator-equipped floors with an in-house multicuisine
                  restaurant, ground-floor Platinum Cafe, Hills Bar &amp;
                  Lounge, and an indoor air-conditioned banquet &amp; conference
                  hall.
                </p>
              </div>

              {/* Central Property Fact Sheet */}
              <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5B202B]">
                  Central Property Fact Sheet (Auri More, Anpara – 231225)
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Canonical Name</dt>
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
                    <dt className="text-[#73745F] font-medium">Street Address</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      {HOTEL_CONFIG.address.full}
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">GPS &amp; Plus Code</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      24.2076875, 82.7676875 · 6Q59+33M Anpara
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Building &amp; Room Inventory</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      {HOTEL_CONFIG.totalFloors} Floors · {HOTEL_CONFIG.totalRooms} Air-Conditioned Guest Rooms
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Check-In &amp; Check-Out</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      Check-In {HOTEL_CONFIG.timings.checkIn} · Check-Out {HOTEL_CONFIG.timings.checkOut} (24-Hr Desk)
                    </dd>
                  </div>
                </dl>

                <div className="p-3.5 bg-[#5B202B]/5 border border-[#5B202B]/25 rounded-md space-y-2 text-xs text-[#292522]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <p>
                      <strong>Entity Disambiguation:</strong> This property is
                      located in{' '}
                      <strong>
                        Anpara, Sonbhadra District, Uttar Pradesh (PIN 231225)
                      </strong>
                      :
                    </p>
                  </div>
                  <ul className="list-disc pl-6 space-y-1 text-[11px] text-[#5C554E]">
                    {DISAMBIGUATION_WARNINGS.map((warning, i) => (
                      <li key={i}>{warning}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/accommodation"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Explore Guest Room Categories</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8955E]" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Contact Reception &amp; Enquire</span>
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
                      width={1536}
                      height={1480}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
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
                      width={768}
                      height={868}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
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
                    {HOTEL_CONFIG.totalRooms} AC Rooms · {HOTEL_CONFIG.totalFloors} Floors
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    Furnished air-conditioned rooms with passenger elevator,
                    24-hour generator backup, and 24-hour front desk.
                  </p>
                </div>
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <Utensils className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    Restaurant, Cafe &amp; Bar
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    In-house multicuisine restaurant, ground-floor Platinum
                    Cafe, room service, and Hills Bar &amp; Lounge.
                  </p>
                </div>
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <MapPin className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    NH-75, Rail &amp; Eco Park
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    Adjacent to Anpara Police Station, ~1.0 km from Anpara
                    Railway Station, and ~10–11 min from Bina Eco Park.
                  </p>
                </div>
              </div>

              {/* Guest Policies & Payment Acceptance Card */}
              <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl text-xs text-[#5C554E] space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                  Standard House Policies &amp; Payment Modes
                </h3>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292522]">Reception Desk:</strong>{' '}
                      {POLICY_FACTS.receptionOperatingHours.value} (Standard Check-In: {POLICY_FACTS.checkInTime.value} · Check-Out: {POLICY_FACTS.checkOutTime.value}).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292522]">House Rules &amp; Payments:</strong>{' '}
                      {POLICY_FACTS.cancellationAndPaymentPolicies.value}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#292522]">GST Invoicing:</strong>{' '}
                      Corporate and GST billing support available for company
                      stays and banquet functions.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Known Public Reference Links */}
              <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                  Public Directory Profiles (Anpara Entity)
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
