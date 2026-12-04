'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  BedDouble,
  CheckCircle2,
  MessageSquare,
  Phone,
  Users,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  RoomPreferenceOption,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';
import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../lib/imageLoader';

const ROOM_FILTER_TABS = [
  'All Categories',
  'Guest Rooms',
  'Business & Corporate',
  'Family & Group',
] as const;

export const RoomsShowcaseClient: React.FC<{ lang?: 'en' | 'hi' }> = () => {
  const [selectedCategoryTag, setSelectedCategoryTag] =
    useState<(typeof ROOM_FILTER_TABS)[number]>('All Categories');

  const filteredRooms: RoomPreferenceOption[] =
    selectedCategoryTag === 'All Categories'
      ? HOTEL_CONFIG.roomPreferences
      : HOTEL_CONFIG.roomPreferences.filter(
          (room) => room.categoryTag === selectedCategoryTag
        );

  const handleSelectRoomForEnquiry = (room: RoomPreferenceOption) => {
    const enquiryType =
      room.categoryTag === 'Business & Corporate'
        ? 'CORPORATE_STAY'
        : 'ROOM_BOOKING';

    window.dispatchEvent(
      new CustomEvent('sri:prefill-booking', {
        detail: {
          enquiryType,
          roomPreference: room.id,
          stayPurpose:
            room.id === 'corporate-executive-stay'
              ? 'Business / Corporate Stay'
              : room.id === 'family-group-room'
                ? 'Family Stay'
                : room.id === 'event-guest-room-block'
                  ? 'Event Stay'
                  : 'Individual Stay',
          timestamp: Date.now(),
        },
      })
    );

    trackConversionEvent('room_category_select', {
      room_id: room.id,
      room_label: room.label,
    });

    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="accommodation"
      className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
    >
      <div className="sri-container">
        {/* Section Heading & Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
              {HOTEL_CONFIG.totalRooms} Air-Conditioned Guest Rooms ·{' '}
              {HOTEL_CONFIG.totalFloors} Elevator-Equipped Floors
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#292522]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Accommodation &amp; Stay Configurations in Anpara
            </h2>
            <p className="text-fluid-body text-[#5C554E] mt-2.5">
              Choose from our furnished air-conditioned double rooms, corporate
              &amp; power-project executive stay arrangements, family rooms, or
              multi-room wedding and event blocks at Auri More, Near Police
              Station, NH-75, Anpara.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Filter accommodation categories"
          >
            {ROOM_FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selectedCategoryTag === tab}
                onClick={() => setSelectedCategoryTag(tab)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategoryTag === tab
                    ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#292522] border-[#E4D8C9] hover:bg-[#E8DDD0]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Accommodation Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {filteredRooms.map((room) => {
            const roomWhatsAppUrl = buildWhatsAppClickToChatUrl(
              `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about availability and current tariff for: ${room.label} at your Auri More, NH-75 property.`
            );

            return (
              <article
                key={room.id}
                className="bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs transition-colors"
              >
                <div>
                  {/* Room Photograph */}
                  <div className="relative aspect-16/10 bg-[#292522] overflow-hidden">
                    <Image
                      src={room.imageSrc}
                      alt={room.imageAlt}
                      width={room.imageWidth}
                      height={room.imageHeight}
                      loading="lazy"
                      decoding="async"
                      quality={76}
                      placeholder="blur"
                      blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                      sizes={RESPONSIVE_IMAGE_SIZES.twoColumnCard}
                      className="img-zoom-subtle w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/75 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded bg-[#5B202B]/95 text-[#F6F1E8] text-[11px] font-semibold uppercase tracking-wider border border-[#B8955E]/40">
                      {room.categoryTag}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#292522]/90 border border-[#B8955E]/40 text-[11px] font-semibold text-[#F6F1E8]">
                        <Sparkles className="w-3.5 h-3.5 text-[#B8955E]" />
                        <span>{room.tariffDisplay}</span>
                      </span>
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-5 sm:p-7 space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#5B202B]">
                        {room.subtitle}
                      </p>
                      <h3
                        className="text-fluid-card font-semibold text-[#292522] mt-1"
                        style={{
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {room.label}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                      {room.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-lg text-xs">
                      <div className="flex items-start gap-2">
                        <Users className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#292522] block">
                            Occupancy
                          </span>
                          <span className="text-[#5C554E]">
                            {room.occupancy}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <BedDouble className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#292522] block">
                            Bedding &amp; AC
                          </span>
                          <span className="text-[#5C554E]">{room.bedding}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B202B] mb-2">
                        Key Room &amp; Stay Inclusions
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#292522]">
                        {room.inclusions.map((inc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 sm:px-7 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectRoomForEnquiry(room)}
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    <span>Select &amp; Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B8955E]" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={roomWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#5B202B] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
