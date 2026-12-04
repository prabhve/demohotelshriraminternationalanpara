import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  MessageSquare,
  Phone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';
import {
  BANQUET_EVENT_PACKAGES,
  BANQUET_FACTS,
  SUPPORTED_EVENT_ENQUIRY_TYPES,
  SUPPORTED_SEATING_ARRANGEMENTS,
} from '../../src/data/hotel';

export const metadata: Metadata = buildPageMetadata('facilities');

export default function FacilitiesPage() {
  const banquetWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about the Indoor Banquet & Conference Hall at your property (Auri More, Near Police Station, Anpara) for an upcoming event. Please share availability, seating layout advice, and catering details.`
  );

  return (
    <SubpageLayout
      pageKey="facilities"
      eyebrow="Indoor Banquet & Conference Hall · Verified Hotel Amenities"
      h1Title="Banquet Hall & Property Facilities at Hotel Shri Ram International, Anpara"
      introSummary="Host memorable weddings, engagement ceremonies, birthday celebrations, and corporate seminars in our air-conditioned indoor banquet & conference hall, supported by 40 air-conditioned guest rooms, elevator access, 24-hour power backup, and in-house multicuisine catering at Auri More, NH-75, Anpara."
    >
      <section className="sri-section bg-[#FFFFFF] border-b border-[#E4D8C9]">
        <div className="sri-container space-y-10">
          {/* Indoor Banquet & Conference Hall Spotlight */}
          <div className="bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
            <div className="lg:col-span-6 bg-[#292522] aspect-16/10 lg:aspect-auto lg:min-h-[360px] overflow-hidden relative">
              <Image
                src="/assets/hotel/facilities/banquet-conference-hall.jpg"
                alt="Indoor Banquet and Conference Hall at Hotel Shri Ram International, Anpara"
                width={2560}
                height={1536}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded bg-[#292522]/90 border border-[#B8955E]/40 text-[11px] font-semibold text-[#F6F1E8]">
                Verified Event Venue · Raised Stage &amp; AC Hall
              </div>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
              <div>
                <span className="inline-block px-3 py-1 rounded bg-[#5B202B] text-[#F6F1E8] text-xs font-semibold mb-3">
                  Weddings · Engagements · Birthdays · Corporate Meetings
                </span>
                <h2
                  className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Indoor Air-Conditioned Banquet &amp; Conference Hall
                </h2>
                <p className="text-sm text-[#5C554E] leading-relaxed mb-4">
                  {BANQUET_FACTS.indoorFunctionVenue.ownerRequirementNote}{' '}
                  {
                    BANQUET_FACTS.conflictingThirdPartyCapacityAndPricing
                      .ownerRequirementNote
                  }
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#292522]">
                  <div>
                    <p className="font-semibold text-[#5B202B] uppercase tracking-wider text-[11px] mb-1.5">
                      Supported Event Occasions
                    </p>
                    <ul className="space-y-1">
                      {SUPPORTED_EVENT_ENQUIRY_TYPES.map((ev) => (
                        <li key={ev} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                          <span>{ev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#5B202B] uppercase tracking-wider text-[11px] mb-1.5">
                      Seating Arrangement Options
                    </p>
                    <ul className="space-y-1">
                      {SUPPORTED_SEATING_ARRANGEMENTS.map((layout) => (
                        <li key={layout} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                          <span>{layout}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4D8C9] flex flex-wrap items-center gap-3">
                <a
                  href="#booking"
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#B8955E]" />
                  <span>Enquire About Banquet</span>
                </a>
                <a
                  href={banquetWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#5B202B] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Request an Event Quotation</span>
                </a>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#5B202B]" />
                  <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Data-Driven Event & Banquet Packages (Editable in src/data/hotel/banquet.ts) */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-1">
                  Tailored Banquet &amp; Conference Packages
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Event Packages for Weddings, Corporate Seminars &amp; Parties
                </h2>
              </div>
              <a
                href="#booking"
                className="text-xs font-semibold text-[#5B202B] hover:underline inline-flex items-center gap-1"
              >
                <span>Request Custom Event Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {BANQUET_EVENT_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-5 sm:p-6 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl flex flex-col justify-between space-y-4 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B]">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>{pkg.priceLabel}</span>
                    </div>
                    <h3
                      className="text-xl font-semibold text-[#292522]"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-[#5C554E] leading-relaxed">
                      <strong className="text-[#292522]">Ideal For:</strong>{' '}
                      {pkg.idealFor}
                    </p>
                    <p className="text-xs text-[#5C554E]">
                      <strong className="text-[#292522]">
                        Seating Layouts:
                      </strong>{' '}
                      {pkg.seatingStyles}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-[#E4D8C9]">
                      {pkg.inclusions.map((inc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#292522]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#E4D8C9]">
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                    >
                      <span>Select Package in Banquet Form</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Categorized Facilities Grid (ACCOMMODATION, GUEST CONVENIENCE, DINING, EVENTS, BUSINESS) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOTEL_CONFIG.verifiedFacilities.map((amenity, idx) => (
              <div
                key={amenity.id}
                className="p-5 sm:p-6 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B202B]">
                      {amenity.categoryGroup}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E4D8C9] text-[10px] font-semibold text-[#292522]">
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

                <div className="mt-4 pt-3 border-t border-[#E4D8C9] flex items-center justify-between gap-2">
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

          <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl">
            <p className="text-xs sm:text-sm text-[#292522] font-medium">
              Planning a wedding function, corporate meeting, or family
              celebration at Auri More, Anpara?
            </p>
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
            >
              <span>Request an Event Quotation Below</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <WhatsAppBookingSection lang="en" initialEnquiryType="BANQUET_EVENT" />
    </SubpageLayout>
  );
}
