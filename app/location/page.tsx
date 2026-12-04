import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Train, Navigation, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { HOTEL_CONFIG } from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { LocationMapSection } from '../../src/components/LocationMapSection';

export const metadata: Metadata = buildPageMetadata('location');

export default function LocationPage() {
  return (
    <SubpageLayout
      pageKey="location"
      eyebrow="Auri More, Near Police Station, NH-75 · PIN 231225 · Plus Code 6Q59+33M"
      h1Title="Location, Map & Directions — Hotel Shri Ram International, Anpara"
      introSummary="Find Hotel Shri Ram International at Auri More, Near Police Station, along NH-75 in Anpara, Sonbhadra District, Uttar Pradesh 231225 (Coordinates: 24.2076875, 82.7676875 · Plus Code: 6Q59+33M) — with direct highway frontage and ~10–11 minutes drive to Chandra Shekhar Azad Eco Park, Bina."
    >
      {/* Answer-First How to Reach Block */}
      <section className="bg-[#FFFFFF] border-b border-[#E4D8C9] py-6">
        <div className="sri-container grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl">
            <div className="flex items-center gap-2 font-semibold text-[#5B202B] mb-1">
              <Navigation className="w-4 h-4" />
              <span>Highway Frontage (Auri More, NH-75)</span>
            </div>
            <p className="text-[#5C554E] leading-relaxed">
              Situated directly along National Highway 75 at Auri More junction,
              immediately adjacent to Anpara Police Station with on-site
              forecourt vehicle parking.
            </p>
          </div>
          <div className="p-4 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl">
            <div className="flex items-center gap-2 font-semibold text-[#5B202B] mb-1">
              <MapPin className="w-4 h-4" />
              <span>Chandra Shekhar Azad Eco Park, Bina (~10–11 Mins)</span>
            </div>
            <p className="text-[#5C554E] leading-relaxed">
              Reported on Google Hotels at approximately a 10 to 11 minute drive
              from the property along the Anpara–Bina road corridor.
            </p>
          </div>
          <div className="p-4 bg-[#F6F1E8] border border-[#E4D8C9] rounded-xl">
            <div className="flex items-center gap-2 font-semibold text-[#5B202B] mb-1">
              <Train className="w-4 h-4" />
              <span>Anpara Railway Station (~1.0 km · 3–5 Mins)</span>
            </div>
            <p className="text-[#5C554E] leading-relaxed">
              Located approximately 1.0 km (~3–5 minutes by auto or taxi) from
              Anpara Railway Station and 5–10 minutes from Anpara Thermal Power
              Station.
            </p>
          </div>
        </div>
      </section>

      <LocationMapSection lang="en" />

      <section className="bg-[#F6F1E8] py-8 border-b border-[#E4D8C9]">
        <div className="sri-container flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#292522] font-medium">
            Need local station transfer guidance or front-desk directions at{' '}
            <span className="font-semibold">{HOTEL_CONFIG.address.full}</span>?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
          >
            <span>Contact Reception &amp; Book Your Stay</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </SubpageLayout>
  );
}
