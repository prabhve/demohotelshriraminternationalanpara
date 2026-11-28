'use client';

import React, { useState } from 'react';
import { Calendar, BedDouble, Users, ArrowRight } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

function getNextDayStr(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export const HeroQuickEnquiryClient: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = getNextDayStr(todayStr);

  const [checkIn, setCheckIn] = useState<string>(todayStr);
  const [checkOut, setCheckOut] = useState<string>(tomorrowStr);
  const [roomId, setRoomId] = useState<string>(
    HOTEL_CONFIG.roomPreferences[0].id
  );
  const [adults, setAdults] = useState<number>(2);

  const handleCheckInChange = (newCheckIn: string) => {
    setCheckIn(newCheckIn);
    if (checkOut <= newCheckIn) {
      setCheckOut(getNextDayStr(newCheckIn));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent('sri:prefill-booking', {
        detail: {
          checkIn,
          checkOut,
          adults,
          roomPreference: roomId,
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
            Check-In Date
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
            Check-Out Date
          </span>
        </label>
        <input
          id="hero-checkout"
          type="date"
          min={getNextDayStr(checkIn || todayStr)}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full min-h-[42px] px-3 py-1.5 bg-[#1E1A18] border border-[#E4D8C9]/30 rounded-md text-base sm:text-[13px] text-[#F6F1E8] focus:outline-none focus:border-[#B8955E] tabular-nums"
          required
        />
      </div>

      <div className="min-w-0">
        <label
          htmlFor="hero-room"
          className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-[#E8DDD0] mb-1"
        >
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-[#B8955E]" />
            Accommodation
          </span>
        </label>
        <select
          id="hero-room"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full min-h-[42px] px-3 py-1.5 bg-[#1E1A18] border border-[#E4D8C9]/30 rounded-md text-base sm:text-[13px] text-[#F6F1E8] focus:outline-none focus:border-[#B8955E] truncate"
        >
          {HOTEL_CONFIG.roomPreferences.map((rp) => (
            <option key={rp.id} value={rp.id}>
              {rp.label}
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
            Guests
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
          <span>Check Availability</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
};
