import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { HOTEL_CONFIG } from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { RoomsShowcaseClient } from '../../src/components/RoomsShowcaseClient';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('accommodation');

export default function AccommodationPage() {
  return (
    <SubpageLayout
      pageKey="accommodation"
      eyebrow={`${HOTEL_CONFIG.totalRooms} Air-Conditioned Rooms · ${HOTEL_CONFIG.totalFloors} Floors`}
      h1Title="Air-Conditioned Guest Rooms at Hotel Shri Ram International, Anpara"
      introSummary={`Stay in comfort across ${HOTEL_CONFIG.totalRooms} air-conditioned rooms on ${HOTEL_CONFIG.totalFloors} elevator-served floors at Hotel Shri Ram International, Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (PIN 231225) — tailored for corporate engineers, families, and event groups.`}
    >
      <section className="bg-[#FFFFFF] border-b border-[#E4D8C9] py-6">
        <div className="sri-container flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#292522]">
              40 Air-Conditioned Rooms Across 3 Floors &amp; Check-In Timings
            </h2>
            <p className="text-xs text-[#5C554E]">
              Every room features air conditioning, a double bed, attached
              private bathroom, flat-screen television, complimentary Wi-Fi,
              room service, elevator access, and 24-hour power backup.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] font-semibold text-[#292522] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
              Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out:{' '}
              {HOTEL_CONFIG.timings.checkOut}
            </span>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1 text-[#5B202B] font-semibold hover:underline"
            >
              <span>View All 9 Property Amenities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <RoomsShowcaseClient />

      <WhatsAppBookingSection lang="en" />
    </SubpageLayout>
  );
}
