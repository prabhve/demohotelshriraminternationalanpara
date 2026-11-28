import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { RoomsShowcaseClient } from '../../src/components/RoomsShowcaseClient';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';

export const metadata: Metadata = buildPageMetadata('accommodation');

export default function AccommodationPage() {
  return (
    <SubpageLayout
      pageKey="accommodation"
      eyebrow="40 Furnished Air-Conditioned Guest Rooms · 3 Floors"
      h1Title="Accommodation & Guest Rooms at Hotel Shri Ram International, Anpara"
      introSummary="Explore 40 furnished air-conditioned guest rooms across 3 floors at Auri More, Near Police Station, Anpara (PIN 231225) — tailored for solo travellers, corporate power-project engineers, and families."
    >
      {/* Answer-First Accommodation Specification Bar */}
      <section className="bg-[#FFFFFF] border-b border-[#E4D8C9] py-6">
        <div className="sri-container flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#292522]">
              Verified Room Inventory &amp; Check-In Policy
            </h2>
            <p className="text-xs text-[#5C554E]">
              40 furnished AC rooms across 3 floors with double beds, seasonal heaters, attached hot/cold water bathrooms, television, wardrobe, free Wi-Fi, elevator access, and generator backup.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F6F1E8] border border-[#E4D8C9] font-semibold text-[#292522] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
              Check-In: 11:00 AM · Check-Out: 11:30 AM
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
