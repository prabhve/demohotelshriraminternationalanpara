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
  Users,
  Briefcase,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { HOTEL_CONFIG, RoomPreferenceOption } from '../config/hotelConfig';
import {
  STAY_PURPOSE_OPTIONS,
  StayPurposeId,
  calculateServiceTariffQuote,
} from '../config/enquiry-config';
import {
  APPROVED_TOTAL_FLOORS,
  APPROVED_TOTAL_ROOM_COUNT,
  POLICY_FACTS,
} from '../data/hotel';

export const RoomsShowcaseClient: React.FC = () => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<
    'ALL' | 'Guest Rooms' | 'Business & Corporate' | 'Family & Group'
  >('ALL');
  const [selectedStayPurpose, setSelectedStayPurpose] = useState<StayPurposeId>(
    STAY_PURPOSE_OPTIONS[0].id
  );
  const [selectedRoomsCount, setSelectedRoomsCount] = useState<number>(1);
  const [selectedAdultsCount, setSelectedAdultsCount] = useState<number>(2);
  const [activeRoomModal, setActiveRoomModal] =
    useState<RoomPreferenceOption | null>(null);

  const verifiedRooms = HOTEL_CONFIG.roomPreferences;
  const filteredRooms =
    selectedCategoryFilter === 'ALL'
      ? verifiedRooms
      : verifiedRooms.filter((r) => r.categoryTag === selectedCategoryFilter);

  useEffect(() => {
    if (!activeRoomModal) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveRoomModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeRoomModal]);

  const handleSelectRoomForEnquiry = (
    roomId: string,
    purposeOverride?: StayPurposeId
  ) => {
    const chosenPurpose = purposeOverride || selectedStayPurpose;
    const enquiryType =
      chosenPurpose === 'Business / Corporate Stay' ||
      roomId === 'corporate-transit-room'
        ? 'CORPORATE_STAY'
        : 'ROOM_BOOKING';

    window.dispatchEvent(
      new CustomEvent('sri:prefill-booking', {
        detail: {
          enquiryType,
          roomPreference: roomId,
          stayPurpose: chosenPurpose,
          rooms: selectedRoomsCount,
          adults: selectedAdultsCount,
          timestamp: Date.now(),
        },
      })
    );

    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/contact?type=${enquiryType}&room=${encodeURIComponent(roomId)}&purpose=${encodeURIComponent(chosenPurpose)}#booking`;
    }
  };

  return (
    <section
      id="accommodation"
      className="sri-section bg-[#E8DDD0]/55 border-b border-[#E4D8C9]"
    >
      <div className="sri-container">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
              {APPROVED_TOTAL_ROOM_COUNT} Air-Conditioned Guest Rooms ·{' '}
              {APPROVED_TOTAL_FLOORS}-Storey Property with Elevator &amp; Power
              Backup
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#292522]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Air-Conditioned Guest Rooms &amp; Stay Configurations
            </h2>
            <p className="text-fluid-body text-[#5C554E] mt-3">
              Hotel Shri Ram International offers{' '}
              <strong>
                {APPROVED_TOTAL_ROOM_COUNT} furnished air-conditioned guest
                rooms
              </strong>{' '}
              arranged across {APPROVED_TOTAL_FLOORS} elevator-equipped floors
              at Auri More, Near Police Station, NH-75, Anpara. Select your stay
              purpose and room configuration below to request immediate
              availability and current tariffs from our 24-hour reception desk.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFFFF] border border-[#E4D8C9] rounded-md self-start lg:self-auto"
            role="tablist"
            aria-label="Filter room categories"
          >
            {(
              [
                { id: 'ALL', label: 'All Room Options (3)' },
                { id: 'Guest Rooms', label: 'AC Double Room' },
                { id: 'Business & Corporate', label: 'Corporate Stay' },
                { id: 'Family & Group', label: 'Family & Group' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selectedCategoryFilter === tab.id}
                onClick={() => setSelectedCategoryFilter(tab.id)}
                className={`min-h-[38px] px-3 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategoryFilter === tab.id
                    ? 'bg-[#5B202B] text-[#F6F1E8] shadow-2xs'
                    : 'text-[#5C554E] hover:text-[#292522]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Stay Purpose & Quick Guest Selector Bar */}
        <div className="mb-8 p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl shadow-2xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5B202B] block">
                1. Choose Your Purpose of Stay &amp; Room Quantity
              </span>
              <p className="text-xs text-[#5C554E] mt-0.5">
                Standard Check-In: {POLICY_FACTS.checkInTime.value} · Standard
                Check-Out: {POLICY_FACTS.checkOutTime.value} · 24-Hour Front Desk
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-2 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md px-3 py-1.5">
                <span className="text-[#5C554E] font-medium">Rooms:</span>
                <select
                  aria-label="Select number of rooms"
                  value={selectedRoomsCount}
                  onChange={(e) =>
                    setSelectedRoomsCount(
                      Math.max(1, parseInt(e.target.value, 10) || 1)
                    )
                  }
                  className="bg-transparent font-semibold text-[#292522] focus:outline-none tabular-nums"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Room' : 'Rooms'}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-2 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md px-3 py-1.5">
                <span className="text-[#5C554E] font-medium">Adults:</span>
                <select
                  aria-label="Select number of adults"
                  value={selectedAdultsCount}
                  onChange={(e) =>
                    setSelectedAdultsCount(
                      Math.max(1, parseInt(e.target.value, 10) || 2)
                    )
                  }
                  className="bg-transparent font-semibold text-[#292522] focus:outline-none tabular-nums"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
            role="radiogroup"
            aria-label="Select purpose of stay"
          >
            {STAY_PURPOSE_OPTIONS.map((purpose) => {
              const isSelected = selectedStayPurpose === purpose.id;
              return (
                <button
                  key={purpose.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedStayPurpose(purpose.id)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] shadow-2xs'
                      : 'bg-[#F6F1E8]/70 text-[#292522] border-[#E4D8C9] hover:bg-[#F6F1E8]'
                  }`}
                >
                  <span className="text-xs font-semibold block">
                    {purpose.label}
                  </span>
                  <span
                    className={`text-[11px] mt-1 block leading-snug ${
                      isSelected ? 'text-[#E8DDD0]' : 'text-[#5C554E]'
                    }`}
                  >
                    {purpose.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Approved Room & Stay Configuration Cards */}
        <div className="space-y-7">
          {filteredRooms.map((room) => {
            const tariffQuote = calculateServiceTariffQuote({
              serviceId: room.id,
              rooms: selectedRoomsCount,
              nights: 1,
            });

            return (
              <article
                key={room.id}
                className="group card-3d-hover bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs"
              >
                <div className="lg:col-span-5 relative aspect-16/11 sm:aspect-16/10 lg:aspect-auto lg:min-h-[360px] bg-[#292522] overflow-hidden">
                  <Image
                    src={room.imageSrc}
                    alt={room.imageAlt}
                    width={960}
                    height={660}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="img-zoom-subtle w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/85 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded bg-[#292522]/90 border border-[#B8955E]/50 text-[11px] font-semibold text-[#F6F1E8]">
                      {room.categoryTag}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#5B202B] text-[11px] font-semibold text-[#F6F1E8]">
                      {tariffQuote.displayBadge}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F6F1E8]">
                    <span className="font-semibold text-[#F6F1E8]">
                      40 AC Rooms · 3 Elevator-Equipped Floors
                    </span>
                    <span className="font-medium text-[#E8DDD0]">
                      {room.occupancy}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#73745F] mb-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#5B202B]">
                        <Building2 className="w-3.5 h-3.5 text-[#5B202B]" />
                        <span>{room.categoryTag}</span>
                      </span>
                      <span className="font-semibold text-[#292522] tabular-nums">
                        Tariff: {tariffQuote.displayBadge}
                      </span>
                    </div>

                    <h3
                      className="text-fluid-card font-semibold text-[#292522]"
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
                        <BedDouble className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>{room.bedding}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ThermometerSun className="w-4 h-4 text-[#5B202B] shrink-0" />
                        <span>{room.climateControl}</span>
                      </span>
                    </div>

                    <p className="text-sm text-[#5C554E] mt-4 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B202B] mb-2">
                        Approved Room Amenities &amp; Inclusions
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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

                  <div className="mt-6 pt-4 border-t border-[#E4D8C9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-[#5C554E]">
                      Selected Purpose:{' '}
                      <strong className="text-[#292522]">
                        {selectedStayPurpose}
                      </strong>{' '}
                      ·{' '}
                      <span className="tabular-nums">
                        {selectedRoomsCount}{' '}
                        {selectedRoomsCount === 1 ? 'Room' : 'Rooms'},{' '}
                        {selectedAdultsCount}{' '}
                        {selectedAdultsCount === 1 ? 'Adult' : 'Adults'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveRoomModal(room)}
                        className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
                        <span>Room Specifications</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectRoomForEnquiry(room.id)}
                        className="group/btn min-h-[42px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
                        <span>Enquire for Room Stay</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover/btn:translate-x-0.5 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Quick Purpose Shortcuts */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5B202B] mb-1.5">
                <Briefcase className="w-4 h-4" />
                <span>Corporate &amp; Power-Project Visits</span>
              </div>
              <p className="text-xs text-[#5C554E] leading-relaxed">
                Visiting Anpara Thermal Power Station, Hindalco Renusagar, or
                NCL coal projects? Prefill a Corporate Stay enquiry with company
                invoice billing and Anpara Railway Station (~1.0 km) transfer
                coordination.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleSelectRoomForEnquiry(
                  'corporate-transit-room',
                  'Business / Corporate Stay'
                )
              }
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline cursor-pointer self-start"
            >
              <span>Prefill Corporate Stay Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5B202B] mb-1.5">
                <Users className="w-4 h-4" />
                <span>Family &amp; Multi-Room Group Stays</span>
              </div>
              <p className="text-xs text-[#5C554E] leading-relaxed">
                Travelling with family or coordinating multiple air-conditioned
                rooms on the same floor? Prefill a Family or Group Stay enquiry
                for direct front-desk allocation.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleSelectRoomForEnquiry(
                  'family-group-stay-room',
                  'Family Stay'
                )
              }
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline cursor-pointer self-start"
            >
              <span>Prefill Family Stay Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5B202B] mb-1.5">
                <Calendar className="w-4 h-4" />
                <span>Event &amp; Banquet Guest Room Blocks</span>
              </div>
              <p className="text-xs text-[#5C554E] leading-relaxed">
                Hosting or attending a wedding, engagement, or celebration in
                our indoor banquet hall? Request coordinated guest room blocks
                across our 40-room property.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleSelectRoomForEnquiry(
                  'family-group-stay-room',
                  'Event Stay'
                )
              }
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline cursor-pointer self-start"
            >
              <span>Prefill Event Room Block Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Room Details Modal */}
      {activeRoomModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeRoomModal.label}
          className="fixed inset-0 z-50 bg-[#292522]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setActiveRoomModal(null)}
        >
          <div
            className="animate-modal-enter bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-6 py-4 bg-[#5B202B] text-[#F6F1E8] flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <span className="text-xs text-[#E8DDD0] font-medium block">
                  {activeRoomModal.categoryTag} · Hotel Shri Ram International,
                  Anpara
                </span>
                <h3
                  className="text-lg sm:text-xl font-semibold truncate"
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
                className="min-w-[40px] min-h-[40px] p-2 text-[#E8DDD0] hover:text-white rounded-md cursor-pointer flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
              <div className="aspect-16/10 bg-[#292522] rounded-lg overflow-hidden">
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
                  <span className="text-[#5C554E] block">Tariff Basis</span>
                  <strong className="text-[#292522] mt-0.5 block">
                    {activeRoomModal.tariffDisplay}
                  </strong>
                </div>
              </div>

              <p className="text-sm text-[#5C554E] leading-relaxed">
                {activeRoomModal.description}
              </p>

              <div className="p-3.5 bg-[#F6F1E8] border border-[#E4D8C9] rounded-md text-xs text-[#5C554E] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
                <span>{activeRoomModal.sourceNote}</span>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5B202B] mb-2.5">
                  Room Amenities &amp; Inclusions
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

              <div className="pt-4 border-t border-[#E4D8C9] flex flex-col sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setActiveRoomModal(null)}
                  className="min-h-[42px] px-4 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md cursor-pointer"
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
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8955E] shrink-0" />
                  <span>Proceed to Room Enquiry Form</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
