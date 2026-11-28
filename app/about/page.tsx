import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Utensils,
  Users,
  Car,
  ShieldCheck,
  MapPin,
  Train,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { HOTEL_CONFIG } from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';

export const metadata: Metadata = buildPageMetadata('about');

export default function AboutPage() {
  return (
    <SubpageLayout
      pageKey="about"
      eyebrow="Property Overview & Entity Identity"
      h1Title="About Hotel Shri Ram International — Auri More, Anpara, Sonbhadra"
      introSummary="Hotel Shri Ram International (also cataloged in travel directories as Hotel Sriram International) is an established three-storey hotel with 40 furnished air-conditioned guest rooms at Auri More, Near Police Station, along NH-75 in Anpara, Sonbhadra District, Uttar Pradesh 231225."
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
                An Established Hospitality Landmark in Anpara’s Industrial Corridor
              </h2>
              <p className="text-fluid-body text-[#5C554E]">
                Positioned at <strong className="text-[#292522]">Auri More</strong>,
                immediately adjacent to <strong className="text-[#292522]">Anpara Police Station</strong> along National Highway 75,{' '}
                <strong className="text-[#292522]">Hotel Shri Ram International</strong> serves corporate engineers, power-plant officials, project consultants, and travelling families visiting Anpara, Renusagar, Singrauli, and Sonbhadra district.
              </p>
              <p className="text-fluid-body text-[#5C554E]">
                The three-storey building houses <strong className="text-[#292522]">40 furnished air-conditioned guest rooms</strong> served by a passenger elevator and power backup generator. On the ground floor, the <strong className="text-[#292522]">Platinum Cafe</strong> entrance canopy welcomes guests to our in-house multicuisine restaurant (serving freshly prepared North Indian vegetarian/non-vegetarian meals and Chinese dishes), the indoor <strong className="text-[#292522]">Hills Bar &amp; Lounge</strong>, and a dedicated indoor banquet and conference hall.
              </p>

              {/* Verified Property Facts Table */}
              <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-5 sm:p-6 space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5B202B]">
                  Verified Property Fact Sheet (Auri More, Anpara – 231225)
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
                      24.2076875, 82.7676875 · 6Q59+J83 Anpara
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Building &amp; Rooms</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5">
                      3 Floors · 40 Furnished AC Guest Rooms
                    </dd>
                  </div>
                  <div className="p-3 bg-[#F6F1E8] rounded-md border border-[#E4D8C9]">
                    <dt className="text-[#73745F] font-medium">Standard Schedule</dt>
                    <dd className="text-[#292522] font-semibold mt-0.5 tabular-nums">
                      Check-In 11:00 AM · Check-Out 11:30 AM
                    </dd>
                  </div>
                </dl>

                <div className="p-3.5 bg-[#5B202B]/5 border border-[#5B202B]/25 rounded-md flex items-start gap-2.5 text-xs text-[#292522]">
                  <ShieldCheck className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                  <p>
                    <strong>Entity Disambiguation:</strong> This property is located in{' '}
                    <strong>Anpara, Sonbhadra District, Uttar Pradesh (PIN 231225)</strong> and is completely independent of any similarly named hotels in Varanasi or other cities.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/accommodation"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Explore 40 AC Guest Rooms</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8955E]" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                >
                  <span>Contact Reception &amp; Book</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    40 furnished AC rooms across 3 floors
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <Building2 className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    40 Furnished AC Rooms
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    Elevator access, generator backup, attached baths, and room service.
                  </p>
                </div>
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <Utensils className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    Dining &amp; Hills Bar
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    North Indian &amp; Chinese restaurant, Platinum Cafe canopy, and indoor lounge.
                  </p>
                </div>
                <div className="p-4 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl">
                  <Train className="w-5 h-5 text-[#5B202B] mb-2" />
                  <h3 className="text-xs font-semibold text-[#292522]">
                    1.0 km to Railway Station
                  </h3>
                  <p className="text-[11px] text-[#5C554E] mt-1">
                    3 minutes from Anpara Railway Station and 8–10 mins from thermal power hubs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
