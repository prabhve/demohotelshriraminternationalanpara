import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { HOTEL_CONFIG } from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { RoomsShowcaseClient } from '../../src/components/RoomsShowcaseClient';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';

export const metadata: Metadata = buildPageMetadata('accommodation');

export default function AccommodationPage() {
  return (
    <SubpageLayout
      pageKey="accommodation"
      eyebrow={`${HOTEL_CONFIG.totalRooms} Air-Conditioned Guest Rooms · ${HOTEL_CONFIG.totalFloors} Elevator-Equipped Floors`}
      h1Title="Accommodation & Guest Rooms at Hotel Shri Ram International, Anpara"
      introSummary={`Explore our ${HOTEL_CONFIG.totalRooms} furnished air-conditioned guest rooms across ${HOTEL_CONFIG.totalFloors} floors at Hotel Shri Ram International, Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (PIN 231225) — configured for individual travellers, corporate power-project engineers, families, and wedding or event groups.`}
    >
      {/* Answer-First Accommodation Specification Bar */}
      <section className="bg-[#FFFFFF] border-b border-[#E4D8C9] py-6">
        <div className="sri-container flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#292522]">
              {HOTEL_CONFIG.totalRooms} Furnished Air-Conditioned Guest Rooms &amp; Standard Timings
            </h2>
            <p className="text-xs text-[#5C554E]">
              Every room category includes split air conditioning, attached
              private bathroom, flat-screen TV, complimentary Wi-Fi, elevator
              access, 24-hour generator backup, room service, laundry service,
              and 24-hour front desk support.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] font-semibold text-[#292522] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
              Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out: {HOTEL_CONFIG.timings.checkOut} (24-Hr Front Desk)
            </span>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1 text-[#5B202B] font-semibold hover:underline"
            >
              <span>View All Property Amenities</span>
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
