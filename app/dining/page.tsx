import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';

export const metadata: Metadata = buildPageMetadata('dining');

export default function DiningPage() {
  const diningWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about dining / group meal arrangements at your in-house restaurant and Platinum Cafe (Auri More, Anpara).`
  );

  return (
    <SubpageLayout
      pageKey="dining"
      eyebrow="In-House Restaurant · Platinum Cafe · Hills Bar & Lounge"
      h1Title="Dining at Hotel Shri Ram International — Multicuisine Restaurant, Platinum Cafe & Hills Bar"
      introSummary="Experience freshly prepared North Indian vegetarian and non-vegetarian dishes, Chinese cuisine, ground-floor Platinum Cafe hospitality, room service, and evening relaxation at Hills Bar & Lounge at Auri More, Anpara."
    >
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Platinum Cafe & Multicuisine Restaurant */}
            <article className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="relative aspect-16/10 bg-[#292522] overflow-hidden">
                  <Image
                    src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                    alt="Ground-floor Platinum Cafe entrance canopy at Hotel Shri Ram International, Anpara"
                    width={1536}
                    height={1080}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-8">
                  <h2
                    className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    In-House Multicuisine Restaurant &amp; Platinum Cafe
                  </h2>
                  <p className="text-sm text-[#5C554E] leading-relaxed mb-5">
                    Serving resident guests, corporate visitors, and local families at Auri More, our kitchen prepares fresh North Indian vegetarian and non-vegetarian meals, tandoori breads, and Chinese dishes with attentive table service and in-room dining support.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#292522]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Confirmed Cuisines: North Indian &amp; Chinese</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Vegetarian &amp; Non-Vegetarian Preparation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Ground-Floor Platinum Cafe Canopy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Room Service for Resident Hotel Guests</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-5 sm:px-8 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-3">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span>Send Dining Enquiry</span>
                </a>
                <a
                  href={diningWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                >
                  <span>Quick WhatsApp Group Meal Chat</span>
                </a>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                </a>
              </div>
            </article>

            {/* Hills Bar & Lounge */}
            <article className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="relative aspect-16/10 bg-[#292522] overflow-hidden">
                  <Image
                    src="/assets/hotel/dining/hills-bar-lounge.jpg"
                    alt="Hills Bar and Lounge counter inside Hotel Shri Ram International, Anpara"
                    width={2000}
                    height={1325}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-8">
                  <h2
                    className="text-fluid-card font-semibold text-[#292522] mb-2.5"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Hills Bar &amp; Indoor Lounge
                  </h2>
                  <p className="text-sm text-[#5C554E] leading-relaxed mb-5">
                    Located inside Hotel Shri Ram International, Hills Bar &amp; Lounge provides an air-conditioned indoor lounge and illuminated beverage counter for evening relaxation.
                  </p>
                  <div className="space-y-2.5 text-xs text-[#292522]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Dedicated Indoor Bar Counter &amp; Lounge Seating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>Evening Refreshments &amp; Accompaniments</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>On-Site Access for Resident Guests</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-5 sm:px-8 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-3">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                >
                  <span>Send Dining Enquiry</span>
                </a>
                <Link
                  href="/facilities"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                >
                  <span>Explore Banquet Catering</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <WhatsAppBookingSection lang="en" initialEnquiryType="DINING_ENQUIRY" />
    </SubpageLayout>
  );
}
