import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Building2,
  CheckCircle2,
  MessageSquare,
  Users,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { HOTEL_CONFIG } from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';
import {
  BANQUET_FACTS,
  BANQUET_EVENT_PACKAGES,
  SUPPORTED_EVENT_ENQUIRY_TYPES,
  SUPPORTED_SEATING_ARRANGEMENTS,
} from '../../src/data/hotel';

import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../../src/lib/imageLoader';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('facilities');

export default function FacilitiesPage() {
  return (
    <SubpageLayout
      pageKey="facilities"
      eyebrow="Indoor Banquet & Conference Hall · 9 Property Facilities"
      h1Title="Banquet Hall & Property Facilities at Hotel Shri Ram International, Anpara"
      introSummary="Host weddings, receptions, birthday celebrations, and corporate meetings in our air-conditioned indoor banquet & conference hall, supported by 40 AC rooms across 3 elevator-served floors, 24-hour power backup, free on-site parking, and in-house multicuisine catering."
    >
      {/* Indoor Banquet & Conference Hall Section */}
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container space-y-12">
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
                <div className="p-4 sm:p-5 bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C554E]">
                  <span>
                    Stage dais, warm chandelier lighting &amp; upholstered event
                    seating
                  </span>
                  <span className="font-semibold text-[#5B202B]">
                    Auri More, NH-75, Anpara
                  </span>
                </div>
              </div>

              {/* Supported Seating Arrangements */}
              <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B]">
                  Available Seating &amp; Stage Configurations
                </h3>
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
                <span>Weddings, Receptions &amp; Corporate Seminars</span>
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

              {/* Supported Event Enquiry Categories */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#292522]">
                  Events Hosted at Our Anpara Venue:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SUPPORTED_EVENT_ENQUIRY_TYPES.map((eventType) => (
                    <div
                      key={eventType}
                      className="p-2.5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-md flex items-center gap-2 text-xs font-medium text-[#292522]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>{eventType}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#booking"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                  <span>Request Tailored Banquet &amp; Event Quotation</span>
                </a>
              </div>
            </div>
          </div>

          {/* Banquet & Event Packages */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-1">
                  Tailored Function Arrangements
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#292522]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Banquet &amp; Conference Packages
                </h3>
              </div>
              <a
                href="#booking"
                className="text-xs font-semibold text-[#5B202B] hover:underline inline-flex items-center gap-1"
              >
                <span>Enquire for Custom Package Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {BANQUET_EVENT_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-5 sm:p-6 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between space-y-4 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B]">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>{pkg.priceLabel}</span>
                    </div>
                    <h4
                      className="text-xl font-semibold text-[#292522]"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {pkg.title}
                    </h4>
                    <p className="text-xs text-[#5C554E] leading-relaxed">
                      {pkg.idealFor}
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

                  <div className="pt-3 border-t border-[#E4D8C9] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#73745F]">
                      {pkg.seatingStyles}
                    </span>
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B202B] hover:underline shrink-0"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All 9 Property Facilities Grid */}
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-1">
                On-Site Amenities · Anpara, Sonbhadra
              </p>
              <h2
                className="text-fluid-section font-semibold text-[#292522]"
                style={{
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                }}
              >
                Complete Property Facilities &amp; Guest Services
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {HOTEL_CONFIG.verifiedFacilities.map((fac) => (
                <div
                  key={fac.id}
                  className="p-5 sm:p-6 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-9 h-9 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] mb-3.5">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <h3
                      className="text-fluid-card font-semibold text-[#292522] mb-1.5"
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {fac.title}
                    </h3>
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

      <WhatsAppBookingSection lang="en" initialEnquiryType="BANQUET_EVENT" />
    </SubpageLayout>
  );
}
