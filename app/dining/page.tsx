import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Utensils,
  Coffee,
  Wine,
  CheckCircle2,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';
import {
  DINING_FACTS,
  DINING_OPERATING_HOURS,
  VERIFIED_HOTEL_MENU_ITEMS,
  BAR_LOUNGE_FACTS,
  BAR_LOUNGE_OPERATING_HOURS,
} from '../../src/data/hotel';

import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../../src/lib/imageLoader';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('dining');

export default function DiningPage() {
  const menuCategories = Array.from(
    new Set(VERIFIED_HOTEL_MENU_ITEMS.map((item) => item.category))
  );

  return (
    <SubpageLayout
      pageKey="dining"
      eyebrow="In-House Multicuisine Restaurant · Platinum Cafe · Hills Bar & Lounge"
      h1Title="Dining, Platinum Cafe & Hills Bar at Hotel Shri Ram International, Anpara"
      introSummary="Enjoy freshly prepared vegetarian and non-vegetarian meals at our in-house multicuisine restaurant, ground-floor Platinum Cafe refreshments, in-room dining service, and our indoor Hills Bar & Lounge at Auri More, NH-75, Anpara."
    >
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container space-y-10">
          {/* Top 2 Columns: Restaurant / Platinum Cafe + Hills Bar & Lounge */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* In-House Restaurant & Ground-Floor Platinum Cafe */}
            <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="relative aspect-16/10 bg-[#292522]">
                  <Image
                    src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                    alt="Ground-floor Platinum Cafe canopy and hotel entrance at Hotel Shri Ram International, Anpara"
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
                    Restaurant &amp; Ground-Floor Platinum Cafe
                  </div>
                </div>
                <div className="p-5 sm:p-7 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#5B202B] text-xs font-semibold uppercase tracking-wider">
                      <Utensils className="w-4 h-4" />
                      <span>In-House Multicuisine Dining &amp; Room Service</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#292522] bg-[#F6F1E8] px-2.5 py-1 rounded border border-[#E4D8C9]">
                      <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
                      <span>07:30 AM – 10:30 PM</span>
                    </span>
                  </div>
                  <h2
                    className="text-fluid-card font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    In-House Restaurant &amp; Ground-Floor Platinum Cafe
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                    {DINING_FACTS.restaurantFacility.ownerRequirementNote}{' '}
                    {DINING_FACTS.platinumCafeSignage.ownerRequirementNote}
                  </p>
                  <ul className="space-y-2 text-xs text-[#292522] pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                      <span>
                        <strong>In-House Restaurant:</strong> Breakfast{' '}
                        {DINING_OPERATING_HOURS.breakfast} · Lunch{' '}
                        {DINING_OPERATING_HOURS.lunch} · Dinner{' '}
                        {DINING_OPERATING_HOURS.dinner}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Coffee className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                      <span>
                        <strong>Platinum Cafe (Ground Floor):</strong>{' '}
                        {DINING_OPERATING_HOURS.platinumCafe}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                      <span>
                        <strong>Room Service:</strong>{' '}
                        {DINING_OPERATING_HOURS.roomService}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="px-5 sm:px-7 pb-6 pt-2">
                <a
                  href="#booking"
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                  <span>Submit Dining / Meal Enquiry</span>
                </a>
              </div>
            </div>

            {/* Hills Bar & Indoor Lounge */}
            <div className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="relative aspect-16/10 bg-[#292522]">
                  <Image
                    src="/assets/hotel/dining/hills-bar-lounge.jpg"
                    alt="Hills Bar and indoor lounge area at Hotel Shri Ram International, Anpara"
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
                    Indoor Hills Bar &amp; Lounge
                  </div>
                </div>
                <div className="p-5 sm:p-7 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#5B202B] text-xs font-semibold uppercase tracking-wider">
                      <Wine className="w-4 h-4" />
                      <span>Indoor Bar &amp; Evening Lounge</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#292522] bg-[#F6F1E8] px-2.5 py-1 rounded border border-[#E4D8C9]">
                      <Clock className="w-3.5 h-3.5 text-[#5B202B]" />
                      <span>{BAR_LOUNGE_OPERATING_HOURS}</span>
                    </span>
                  </div>
                  <h2
                    className="text-fluid-card font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Hills Bar &amp; Indoor Lounge Area
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                    {BAR_LOUNGE_FACTS.hillsBarBrandAndOperation.ownerRequirementNote}
                  </p>
                  <ul className="space-y-2 text-xs text-[#292522] pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                      <span>
                        Air-conditioned indoor bar counter and comfortable
                        booth seating
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                      <span>
                        Ideal for evening relaxation for corporate and business
                        travellers
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                      <span>
                        Direct service of appetizers and starters from our
                        in-house kitchen
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="px-5 sm:px-7 pb-6 pt-2">
                <a
                  href="#booking"
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                  <span>Enquire with Reception</span>
                </a>
              </div>
            </div>
          </div>

          {/* Restaurant & Platinum Cafe Menu Highlights */}
          <div className="p-5 sm:p-8 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-6 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4D8C9] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F6F1E8] border border-[#E4D8C9] flex items-center justify-center text-[#5B202B] shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className="text-xl sm:text-2xl font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Restaurant &amp; Platinum Cafe Menu Highlights
                  </h3>
                  <p className="text-xs text-[#5C554E]">
                    Popular vegetarian and non-vegetarian dishes prepared fresh
                    at our in-house kitchen
                  </p>
                </div>
              </div>
              <a
                href="#booking"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors self-start sm:self-center"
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
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B] pb-2 mb-3 border-b border-[#E4D8C9]">
                        {cat}
                      </h4>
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
                                    : dish.dietaryType === 'CAFE'
                                    ? 'bg-[#FFFFFF] text-[#5B202B] border border-[#E4D8C9]'
                                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                                }`}
                              >
                                {dish.dietaryType === 'VEG'
                                  ? 'Veg'
                                  : dish.dietaryType === 'CAFE'
                                  ? 'Cafe'
                                  : 'Non-Veg'}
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
