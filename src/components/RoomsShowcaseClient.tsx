'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  BedDouble,
  ThermometerSun,
  CheckCircle2,
  Eye,
  MessageSquare,
  X,
  Building2,
  ArrowRight,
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

  useEffect(() => {
    if (!activeRoomModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveRoomModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRoomModal]);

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
    <section
      id="accommodation"
      className="py-16 md:py-24 bg-[#E8DDD0]/55 border-b border-[#E4D8C9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
              Accommodation · 40 Guest Rooms Across 3 Floors
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#292522] leading-tight"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Practical Comfort Tailored for Business &amp; Family Stays
            </h2>
            <p className="text-sm sm:text-base text-[#5C554E] mt-3 leading-relaxed">
              Our three-storey property at Auri More offers 40 furnished
              air-conditioned guest rooms equipped with seasonal room heating,
              attached bathrooms with hot and cold running water, wooden
              wardrobes, television, and room service. Select a stay preference
              below to enquire directly with our reception desk.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {ROOM_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setRoomCategoryFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  roomCategoryFilter === cat
                    ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#292522] border-[#E4D8C9] hover:bg-[#F6F1E8]'
                }`}
              >
                {cat === 'All' ? 'All Stay Options' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Varied Editorial Accommodation Showcase */}
        <div className="space-y-8">
          {filteredRooms.map((room, index) => {
            const isFeaturedLead = index === 0 && roomCategoryFilter === 'All';

            if (isFeaturedLead) {
              return (
                <article
                  key={room.id}
                  className="group card-3d-hover bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs"
                >
                  <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[350px] bg-[#292522] overflow-hidden">
                    <Image
                      src={room.imageSrc}
                      alt={room.imageAlt}
                      width={960}
                      height={660}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="img-zoom-subtle w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F6F1E8]">
                      <span className="px-2.5 py-1 rounded bg-[#5B202B] text-[#F6F1E8] font-semibold border border-[#B8955E]/40">
                        {room.categoryTag}
                      </span>
                      <span className="font-medium text-[#E8DDD0]">
                        {room.occupancy}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#73745F] mb-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#5B202B]" />
                        <span>Primary Room Configuration</span>
                      </div>
                      <h3
                        className="text-2xl sm:text-3xl font-semibold text-[#292522]"
                        style={{
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {room.label}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#5B202B] mt-1">
                        {room.subtitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C554E] mt-4 pb-4 border-b border-[#E4D8C9]">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="w-4 h-4 text-[#5B202B]" />
                          {room.bedding}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ThermometerSun className="w-4 h-4 text-[#5B202B]" />
                          {room.climateControl}
                        </span>
                      </div>

                      <p className="text-sm text-[#5C554E] mt-4 leading-relaxed">
                        {room.description}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {room.inclusions.map((inc, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-[#292522]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#73745F]">
                        Live availability &amp; tariff confirmed directly by
                        reception
                      </span>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveRoomModal(room)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#5B202B]" />
                          <span>View Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectRoomForEnquiry(room.id)}
                          className="group/btn inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#B8955E]" />
                          <span>Enquire for Stay</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return null;
          })}

          {/* Secondary 2-Column Editorial Cards for Corporate & Family/Group Stays */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredRooms
              .filter((_, idx) => !(idx === 0 && roomCategoryFilter === 'All'))
              .map((room) => (
                <article
                  key={room.id}
                  className="group card-3d-hover bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="relative h-60 bg-[#292522] overflow-hidden">
                      <Image
                        src={room.imageSrc}
                        alt={room.imageAlt}
                        width={960}
                        height={660}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="img-zoom-subtle h-full w-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs text-[#F6F1E8]">
                        <span className="px-2.5 py-1 rounded bg-[#5B202B] text-[#F6F1E8] font-semibold border border-[#B8955E]/40">
                          {room.categoryTag}
                        </span>
                        <span className="text-[#E8DDD0]">{room.occupancy}</span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3
                        className="text-2xl font-semibold text-[#292522]"
                        style={{
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        }}
                      >
                        {room.label}
                      </h3>
                      <p className="text-xs font-medium text-[#5B202B] mt-1">
                        {room.subtitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5C554E] mt-3.5 pb-3.5 border-b border-[#E4D8C9]">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="w-3.5 h-3.5 text-[#5B202B]" />
                          {room.bedding}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ThermometerSun className="w-3.5 h-3.5 text-[#5B202B]" />
                          {room.climateControl}
                        </span>
                      </div>

                      <p className="text-sm text-[#5C554E] mt-4 leading-relaxed">
                        {room.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {room.inclusions.map((inc, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-[#292522]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#5B202B] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 bg-[#F6F1E8]/70 border-t border-[#E4D8C9] grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveRoomModal(room)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FFFFFF] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#5B202B]" />
                      <span>Room Details</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectRoomForEnquiry(room.id)}
                      className="group/btn inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#B8955E]" />
                      <span>Enquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </div>

      {/* Room Details Modal */}
      {activeRoomModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeRoomModal.label}
          className="fixed inset-0 z-50 bg-[#292522]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveRoomModal(null)}
        >
          <div
            className="animate-modal-enter bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#5B202B] text-[#F6F1E8] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#E8DDD0] font-medium">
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
                className="p-1.5 text-[#E8DDD0] hover:text-white rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="h-60 bg-[#292522] rounded-lg overflow-hidden">
                <Image
                  src={activeRoomModal.imageSrc}
                  alt={activeRoomModal.imageAlt}
                  width={960}
                  height={660}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md">
                  <span className="text-[#5C554E] block">Occupancy</span>
                  <strong className="text-[#292522] mt-0.5 block">
                    {activeRoomModal.occupancy}
                  </strong>
                </div>
                <div className="p-3 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md">
                  <span className="text-[#5C554E] block">Bedding</span>
                  <strong className="text-[#292522] mt-0.5 block">
                    {activeRoomModal.bedding}
                  </strong>
                </div>
                <div className="p-3 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md">
                  <span className="text-[#5C554E] block">Climate Control</span>
                  <strong className="text-[#292522] mt-0.5 block">
                    {activeRoomModal.climateControl}
                  </strong>
                </div>
              </div>

              <p className="text-sm text-[#5C554E] leading-relaxed">
                {activeRoomModal.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B] mb-2.5">
                  Confirmed Room Amenities &amp; Inclusions
                </h4>
                <ul className="space-y-2">
                  {activeRoomModal.inclusions.map((inc, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs text-[#292522]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5B202B] shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E4D8C9] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveRoomModal(null)}
                  className="px-4 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md cursor-pointer"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8955E]" />
                  <span>Enquire Availability on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
