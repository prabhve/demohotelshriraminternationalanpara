import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  MessageSquare,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';

export const metadata: Metadata = buildPageMetadata('facilities');

export default function FacilitiesPage() {
  const banquetWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about the Indoor Banquet & Function Hall at your property (Auri More, Near Police Station, Anpara) for an upcoming corporate meeting / family gathering. Please share availability and catering details.`
  );

  return (
    <SubpageLayout
      pageKey="facilities"
      eyebrow="Indoor Banquet Hall & Verified Guest Amenities"
      h1Title="Banquet Hall & Property Facilities at Hotel Shri Ram International, Anpara"
      introSummary="Discover our air-conditioned indoor banquet and conference hall, on-site forecourt vehicle parking on NH-75, passenger elevator across 3 floors, power backup generator, free Wi-Fi, and laundry service at Auri More, Anpara."
    >
      <section className="sri-section bg-[#FFFFFF] border-b border-[#E4D8C9]">
        <div className="sri-container">
          {/* Indoor Banquet & Conference Hall Spotlight */}
          <div className="mb-12 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
            <div className="lg:col-span-6 bg-[#292522] aspect-16/10 lg:aspect-auto lg:min-h-[340px] overflow-hidden">
              <Image
                src="/assets/hotel/facilities/banquet-conference-hall.jpg"
                alt="Indoor Banquet and Conference Hall at Hotel Shri Ram International, Anpara"
                width={2560}
                height={1536}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded bg-[#5B202B] text-[#F6F1E8] text-xs font-semibold mb-3">
                  Corporate Meetings · Receptions · Family Celebrations
                </span>
                <h2
                  className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  Indoor Banquet &amp; Conference Hall in Anpara
                </h2>
                <p className="text-sm text-[#5C554E] leading-relaxed mb-6">
                  Host corporate seminars, project review meetings, birthday celebrations, engagement ceremonies, and family receptions in our air-conditioned indoor banquet hall featuring a raised stage platform and in-house multicuisine catering.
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

          {/* All 9 Verified Facilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOTEL_CONFIG.verifiedFacilities.map((amenity, idx) => (
              <div
                key={amenity.id}
                className="p-5 sm:p-6 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B202B]">
                      {amenity.category}
                    </span>
                    <span className="text-xs font-mono text-[#B8955E]">
                      0{idx + 1}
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
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 p-5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl">
            <p className="text-xs sm:text-sm text-[#292522] font-medium">
              Planning a corporate stay or family event at Auri More, Anpara?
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
