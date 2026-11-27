'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  BedDouble,
  ThermometerSun,
  CheckCircle2,
  Eye,
  MessageSquare,
  X,
} from 'lucide-react';
import { HOTEL_CONFIG, RoomPreferenceOption } from '../config/hotelConfig';

const ROOM_CATEGORIES = [
  'All',
  'Guest Rooms',
  'Business & Corporate',
  'Family & Group',
];

export const RoomsShowcaseClient: React.FC = () => {
  const [roomCategoryFilter, setRoomCategoryFilter] = useState<string>('All');
  const [activeRoomModal, setActiveRoomModal] =
    useState<RoomPreferenceOption | null>(null);

  const filteredRooms =
    roomCategoryFilter === 'All'
      ? HOTEL_CONFIG.roomPreferences
      : HOTEL_CONFIG.roomPreferences.filter(
          (room) => room.categoryTag === roomCategoryFilter
        );

  const handleSelectRoomForEnquiry = (prefId: string, purpose?: string) => {
    window.dispatchEvent(
      new CustomEvent('sri:prefill-booking', {
        detail: {
          roomPreference: prefId,
          stayPurpose: purpose || HOTEL_CONFIG.stayPurposes[0].id,
          timestamp: Date.now(),
        },
      })
    );
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
            Rooms & Accommodation
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            Comfortable Stays Tailored to Your Visit
          </h2>
          <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
            Our three-storey property features 40 well-furnished guest rooms equipped with air conditioning, seasonal heating, attached bathrooms with hot and cold water, wardrobes, and room service. Select your stay preference below to enquire for live availability and current tariffs directly from our front desk.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {ROOM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setRoomCategoryFilter(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                roomCategoryFilter === cat
                  ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                  : 'bg-[#FAF8F5] text-[#4A5550] border-[#D5CFC4] hover:text-[#1C2420]'
              }`}
            >
              {cat === 'All' ? 'All Stay Options' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition-colors rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs"
          >
            <div>
              <div className="relative h-56 bg-[#13281E] overflow-hidden">
                <Image
                  src={room.imageSrc}
                  alt={room.imageAlt}
                  width={960}
                  height={660}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-medium text-[#E6C98F]">
                    {room.categoryTag}
                  </span>
                  <span>{room.occupancy}</span>
                </div>
              </div>

              <div className="p-6">
                <h3
                  className="text-2xl font-semibold text-[#1C2420]"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {room.label}
                </h3>
                <p className="text-xs font-medium text-[#1B3B2B] mt-1">
                  {room.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4A5550] mt-3 pb-4 border-b border-[#E5E0D8]">
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-[#1B3B2B]" />
                    {room.bedding}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ThermometerSun className="w-3.5 h-3.5 text-[#1B3B2B]" />
                    {room.climateControl}
                  </span>
                </div>

                <p className="text-sm text-[#4A5550] mt-4 leading-relaxed">
                  {room.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {room.inclusions.map((inc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#1C2420]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3B2B] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 bg-white border-t border-[#E5E0D8] grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActiveRoomModal(room)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5 text-[#1B3B2B]" />
                <span>Room Details</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectRoomForEnquiry(room.id)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Room Details Modal */}
      {activeRoomModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeRoomModal.label}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveRoomModal(null)}
        >
          <div
            className="bg-white border border-[#E5E0D8] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#152D21] text-[#FAF8F5] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#E6C98F] font-medium">
                  {activeRoomModal.categoryTag}
                </span>
                <h3
                  className="text-xl font-semibold"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {activeRoomModal.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRoomModal(null)}
                aria-label="Close room details"
                className="p-1.5 text-[#D5CFC4] hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="h-60 bg-[#13281E] rounded-xl overflow-hidden">
                <Image
                  src={activeRoomModal.imageSrc}
                  alt={activeRoomModal.imageAlt}
                  width={960}
                  height={660}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                  <span className="text-[#4A5550] block">Occupancy</span>
                  <strong className="text-[#1C2420] mt-0.5 block">
                    {activeRoomModal.occupancy}
                  </strong>
                </div>
                <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                  <span className="text-[#4A5550] block">Bedding</span>
                  <strong className="text-[#1C2420] mt-0.5 block">
                    {activeRoomModal.bedding}
                  </strong>
                </div>
                <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                  <span className="text-[#4A5550] block">Climate Control</span>
                  <strong className="text-[#1C2420] mt-0.5 block">
                    {activeRoomModal.climateControl}
                  </strong>
                </div>
              </div>

              <p className="text-sm text-[#4A5550] leading-relaxed">
                {activeRoomModal.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B] mb-2.5">
                  Room Amenities & Inclusions
                </h4>
                <ul className="space-y-2">
                  {activeRoomModal.inclusions.map((inc, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs text-[#1C2420]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveRoomModal(null)}
                  className="px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeRoomModal.id;
                    setActiveRoomModal(null);
                    handleSelectRoomForEnquiry(id);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                  <span>Enquire Availability on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
