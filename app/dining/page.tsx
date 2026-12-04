import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  Utensils,
  Clock,
  Coffee,
  Wine,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';
import {
  BAR_LOUNGE_FACTS,
  BAR_LOUNGE_OPERATING_HOURS,
  DINING_FACTS,
  DINING_OPERATING_HOURS,
  VERIFIED_HOTEL_MENU_ITEMS,
} from '../../src/data/hotel';

export const metadata: Metadata = buildPageMetadata('dining');

export default function DiningPage() {
  const diningWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about dining / group meal arrangements at your in-house multicuisine restaurant and Platinum Cafe (Auri More, Anpara).`
  );

  const menuCategories = Array.from(
    new Set(VERIFIED_HOTEL_MENU_ITEMS.map((item) => item.category))
  );

  return (
    <SubpageLayout
      pageKey="dining"
      eyebrow="In-House Multicuisine Restaurant · Platinum Cafe · Hills Bar & Lounge"
      h1Title="Dining, Platinum Cafe & Hills Bar at Hotel Shri Ram International, Anpara"
      introSummary="Experience freshly prepared North Indian, Tandoor, and Chinese vegetarian and non-vegetarian dining at our in-house multicuisine restaurant, ground-floor Platinum Cafe refreshments, in-room dining service, and the indoor Hills Bar & Lounge at Auri More, NH-75, Anpara."
    >
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container space-y-10">
          {/* Dining Operating Hours Bar (Driven by DINING_OPERATING_HOURS) */}
          <div className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs shadow-2xs">
            <div className="flex items-start gap-2.5">
              <Coffee className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#292522]">
                  Morning Breakfast &amp; Cafe
                </p>
                <p className="text-[#5C554E] mt-0.5 tabular-nums">
                  {DINING_OPERATING_HOURS.breakfast}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Utensils className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#292522]">
                  Lunch &amp; Dinner Service
                </p>
                <p className="text-[#5C554E] mt-0.5 tabular-nums">
                  Lunch: {DINING_OPERATING_HOURS.lunch} · Dinner:{' '}
                  {DINING_OPERATING_HOURS.dinner}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#292522]">
                  Resident Room Service
                </p>
                <p className="text-[#5C554E] mt-0.5 tabular-nums">
                  {DINING_OPERATING_HOURS.roomService}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Wine className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#292522]">
                  Hills Bar &amp; Lounge
                </p>
                <p className="text-[#5C554E] mt-0.5 tabular-nums">
                  {BAR_LOUNGE_OPERATING_HOURS}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* 1. In-House Multicuisine Restaurant & Platinum Cafe */}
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
                  <div className="absolute top-3 left-3 px-3 py-1 rounded bg-[#5B202B] text-[#F6F1E8] text-[11px] font-semibold uppercase tracking-wider border border-[#B8955E]/40">
                    Multicuisine Restaurant &amp; Platinum Cafe Frontage
                  </div>
                </div>
                <div className="p-5 sm:p-8 space-y-4">
                  <h2
                    className="text-fluid-card font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    In-House Multicuisine Restaurant &amp; Platinum Cafe
                  </h2>
                  <p className="text-sm text-[#5C554E] leading-relaxed">
                    {DINING_FACTS.restaurantFacility.ownerRequirementNote}{' '}
                    {DINING_FACTS.platinumCafeSignage.ownerRequirementNote}
                  </p>
                  <div className="p-3.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-lg text-xs text-[#5C554E]">
                    <strong className="text-[#292522]">
                      Daily Meal &amp; Group Catering Service:
                    </strong>{' '}
                    {DINING_FACTS.breakfastAvailability.ownerRequirementNote}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#292522]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        North Indian, Tandoor &amp; Chinese Specialties
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        Ground-Floor Platinum Cafe Tea, Coffee &amp; Snacks
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        Fresh Vegetarian &amp; Non-Vegetarian Dishes
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        In-Room Dining &amp; Corporate Group Meal Plans
                      </span>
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
                  <span>Reserve a Table / Group Meal</span>
                </a>
                <a
                  href={diningWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                >
                  <span>WhatsApp Dining Desk</span>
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

            {/* 2. Hills Bar & Indoor Lounge */}
            <article className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="relative aspect-16/10 bg-[#292522] overflow-hidden">
                  <Image
                    src="/assets/hotel/dining/hills-bar-lounge.jpg"
                    alt="Hills Bar and indoor lounge counter inside Hotel Shri Ram International, Anpara"
                    width={2000}
                    height={1325}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded bg-[#292522]/90 text-[#F6F1E8] text-[11px] font-semibold uppercase tracking-wider border border-[#B8955E]/40">
                    Hills Bar &amp; Indoor Lounge
                  </div>
                </div>
                <div className="p-5 sm:p-8 space-y-4">
                  <h2
                    className="text-fluid-card font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Hills Bar &amp; Indoor Lounge
                  </h2>
                  <p className="text-sm text-[#5C554E] leading-relaxed">
                    {BAR_LOUNGE_FACTS.directoryListedBarLounge.ownerRequirementNote}
                  </p>
                  <div className="p-3.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-lg text-xs text-[#5C554E]">
                    <strong className="text-[#292522]">
                      Lounge Atmosphere &amp; Service:
                    </strong>{' '}
                    {BAR_LOUNGE_FACTS.hillsBarBrandAndOperation.ownerRequirementNote}
                  </div>
                  <div className="space-y-2.5 text-xs text-[#292522]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        Illuminated Indoor Lounge Counter &amp; Seating
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        Paired with Tandoori &amp; Indo-Chinese Starters
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>
                        Open {BAR_LOUNGE_OPERATING_HOURS}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-5 sm:px-8 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-3">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline"
                >
                  <span>Enquire with Reception</span>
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

          {/* Data-Driven Restaurant & Platinum Cafe Menu Highlights (Editable in src/data/hotel/dining.ts) */}
          <div className="p-5 sm:p-8 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-6 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4D8C9] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Restaurant &amp; Platinum Cafe Culinary Highlights
                  </h2>
                  <p className="text-xs text-[#73745F]">
                    Freshly Prepared North Indian, Tandoor, Chinese &amp;
                    Refreshment Selections
                  </p>
                </div>
              </div>
              <a
                href="#booking"
                className="min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors self-start sm:self-center"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B8955E]" />
                <span>Enquire for Group Meal / Buffet</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuCategories.map((cat) => {
                const items = VERIFIED_HOTEL_MENU_ITEMS.filter(
                  (item) => item.category === cat
                );
                return (
                  <div
                    key={cat}
                    className="p-4 sm:p-5 bg-[#F6F1E8]/75 border border-[#E4D8C9] rounded-xl flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B] pb-2 mb-3 border-b border-[#E4D8C9]">
                        {cat}
                      </h3>
                      <ul className="space-y-3">
                        {items.map((dish) => (
                          <li key={dish.id} className="space-y-0.5">
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs sm:text-sm font-semibold text-[#292522]">
                                {dish.name}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                                  dish.dietaryType === 'VEG'
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    : dish.dietaryType === 'NON_VEG'
                                    ? 'bg-amber-50 text-amber-900 border border-amber-200'
                                    : 'bg-[#FFFFFF] text-[#5B202B] border border-[#E4D8C9]'
                                }`}
                              >
                                {dish.dietaryType === 'VEG'
                                  ? 'VEG'
                                  : dish.dietaryType === 'NON_VEG'
                                  ? 'NON-VEG'
                                  : 'CAFE'}
                              </span>
                            </div>
                            <p className="text-xs text-[#5C554E] leading-relaxed">
                              {dish.description}
                            </p>
                            {typeof dish.priceInr === 'number' && (
                              <p className="text-xs font-semibold text-[#5B202B] tabular-nums pt-0.5">
                                ₹{dish.priceInr}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <WhatsAppBookingSection lang="en" initialEnquiryType="DINING_ENQUIRY" />
    </SubpageLayout>
  );
}
