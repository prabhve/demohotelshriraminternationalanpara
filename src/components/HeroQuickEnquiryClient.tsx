'use client';

import React, { useState } from 'react';
import { Calendar, BedDouble, Users, Compass, ArrowRight } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';
import { STAY_PURPOSE_OPTIONS, StayPurposeId } from '../config/enquiry-config';
import {
  getTodayInIndiaDateString,
  addDaysToDateString,
} from '../lib/enquiry-validation';

export const HeroQuickEnquiryClient: React.FC = () => {
  const todayStr = getTodayInIndiaDateString();
  const tomorrowStr = addDaysToDateString(todayStr, 1);

  const [checkIn, setCheckIn] = useState<string>(todayStr);
  const [checkOut, setCheckOut] = useState<string>(tomorrowStr);
  const [stayPurpose, setStayPurpose] = useState<StayPurposeId>(
    STAY_PURPOSE_OPTIONS[0].id
  );
  const [adults, setAdults] = useState<number>(2);

  const verifiedRoom = HOTEL_CONFIG.roomPreferences[0];

  const handleCheckInChange = (newCheckIn: string) => {
    setCheckIn(newCheckIn);
    if (checkOut <= newCheckIn) {
      setCheckOut(addDaysToDateString(newCheckIn, 1));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enquiryType =
      stayPurpose === 'Business / Corporate Stay'
        ? 'CORPORATE_STAY'
        : 'ROOM_BOOKING';

    window.dispatchEvent(
      new CustomEvent('sri:prefill-booking', {
        detail: {
          enquiryType,
          checkIn,
          checkOut,
          adults,
          roomPreference: verifiedRoom.id,
          stayPurpose,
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
    <form
      onSubmit={handleSubmit}
      aria-label="Quick Room Availability Enquiry"
      className="bg-[#292522]/94 backdrop-blur-md border border-[#B8955E]/40 rounded-lg p-3 sm:p-4 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-3.5 items-end shadow-xl"
    >
      <div className="min-w-0">
        <label
          htmlFor="hero-checkin"
          className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-[#E8DDD0] mb-1"
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#B8955E]" />
            Check-In (IST)
          </span>
        </label>
        <input
          id="hero-checkin"
          type="date"
          min={todayStr}
          value={checkIn}
          onChange={(e) => handleCheckInChange(e.target.value)}
          className="w-full min-h-[42px] px-3 py-1.5 bg-[#1E1A18] border border-[#E4D8C9]/30 rounded-md text-base sm:text-[13px] text-[#F6F1E8] focus:outline-none focus:border-[#B8955E] tabular-nums"
          required
        />
      </div>

      <div className="min-w-0">
        <label
          htmlFor="hero-checkout"
          className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-[#E8DDD0] mb-1"
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#B8955E]" />
            Check-Out (IST)
          </span>
        </label>
        <input
          id="hero-checkout"
          type="date"
          min={addDaysToDateString(checkIn || todayStr, 1)}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full min-h-[42px] px-3 py-1.5 bg-[#1E1A18] border border-[#E4D8C9]/30 rounded-md text-base sm:text-[13px] text-[#F6F1E8] focus:outline-none focus:border-[#B8955E] tabular-nums"
          required
        />
      </div>

      <div className="min-w-0">
        <label
          htmlFor="hero-purpose"
          className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-[#E8DDD0] mb-1"
        >
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#B8955E]" />
            Stay Purpose
          </span>
        </label>
        <select
          id="hero-purpose"
          value={stayPurpose}
          onChange={(e) => setStayPurpose(e.target.value as StayPurposeId)}
          className="w-full min-h-[42px] px-3 py-1.5 bg-[#1E1A18] border border-[#E4D8C9]/30 rounded-md text-base sm:text-[13px] text-[#F6F1E8] focus:outline-none focus:border-[#B8955E] truncate"
        >
          {STAY_PURPOSE_OPTIONS.map((sp) => (
            <option key={sp.id} value={sp.id}>
              {sp.label}
            </option>
          ))}
        </select>
      </div>

      <div className="min-w-0">
        <label
          htmlFor="hero-guests"
          className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-[#E8DDD0] mb-1"
        >
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#B8955E]" />
            Guests · {verifiedRoom.label.split(' ')[0]} AC Room
          </span>
        </label>
        <select
          id="hero-guests"
          value={adults}
          onChange={(e) => setAdults(parseInt(e.target.value, 10) || 2)}
          className="w-full min-h-[42px] px-3 py-1.5 bg-[#1E1A18] border border-[#E4D8C9]/30 rounded-md text-base sm:text-[13px] text-[#F6F1E8] focus:outline-none focus:border-[#B8955E]"
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? 'Adult' : 'Adults'}
            </option>
          ))}
        </select>
      </div>

      <div className="min-[480px]:col-span-2 lg:col-span-1">
        <button
          type="submit"
          className="group w-full min-h-[42px] px-4 bg-[#B8955E] hover:bg-[#A6834C] text-[#292522] font-semibold text-xs sm:text-[13px] rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-xs"
        >
          <BedDouble className="w-4 h-4 shrink-0" />
          <span>Enquire Room</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
};
