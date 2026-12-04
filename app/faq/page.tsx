import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { FaqAccordionClient } from '../../src/components/FaqAccordionClient';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('faq');

export default function FaqPage() {
  return (
    <SubpageLayout
      pageKey="faq"
      includeFaqSchema={true}
      eyebrow="Guest Information · Direct Property Guidance"
      h1Title="Frequently Asked Questions — Hotel Shri Ram International, Anpara"
      introSummary="Helpful answers to common guest questions about Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 — covering our location, check-in timings (11:00 AM / 11:30 AM), air-conditioned rooms, dining, Hills Bar & Lounge, banquet hall enquiries, and WhatsApp reservations."
    >
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container max-w-4xl">
          <div className="mb-8">
            <h2
              className="text-fluid-section font-semibold text-[#292522]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Property, Location &amp; Reservation Answers
            </h2>
            <p className="text-fluid-body text-[#5C554E] mt-2">
              Find clear answers for your upcoming stay, meal, or function at
              Hotel Shri Ram International in Anpara, Sonbhadra (PIN 231225).
            </p>
          </div>

          <FaqAccordionClient lang="en" />

          <div className="mt-10 p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#292522] font-medium">
              Have a specific question about room availability or banquet hall
              dates?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
            >
              <span>Message Reception on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
