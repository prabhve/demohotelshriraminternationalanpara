'use client';

import React, { useState } from 'react';
import { Calendar, BedDouble, Users, ArrowRight } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

export const HeroQuickEnquiryClient: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState<string>(todayStr);
  const [checkOut, setCheckOut] = useState<string>(tomorrowStr);
  const [roomId, setRoomId] = useState<string>(
    HOTEL_CONFIG.roomPreferences[0].id
  );
  const [adults, setAdults] = useState<number>(2);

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
      className="bg-[#11231A]/95 border border-[#C5A059]/40 rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end shadow-lg"
    >
      <div>
        <label
          htmlFor="hero-checkin"
          className="block text-xs font-medium text-[#E6C98F] mb-1.5"
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Check-In Date
          </span>
        </label>
        <input
          id="hero-checkin"
          type="date"
          min={todayStr}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059] tabular-nums"
          required
        />
      </div>

      <div>
        <label
          htmlFor="hero-checkout"
          className="block text-xs font-medium text-[#E6C98F] mb-1.5"
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Check-Out Date
          </span>
        </label>
        <input
          id="hero-checkout"
          type="date"
          min={checkIn || todayStr}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059] tabular-nums"
          required
        />
      </div>

      <div>
        <label
          htmlFor="hero-room"
          className="block text-xs font-medium text-[#E6C98F] mb-1.5"
        >
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5" />
            Room Preference
          </span>
        </label>
        <select
          id="hero-room"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059]"
        >
          {HOTEL_CONFIG.roomPreferences.map((rp) => (
            <option key={rp.id} value={rp.id}>
              {rp.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="hero-guests"
          className="block text-xs font-medium text-[#E6C98F] mb-1.5"
        >
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            Guests (Adults)
          </span>
        </label>
        <select
          id="hero-guests"
          value={adults}
          onChange={(e) => setAdults(parseInt(e.target.value, 10) || 2)}
          className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059]"
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? 'Adult' : 'Adults'}
            </option>
          ))}
        </select>
      </div>

      <div>
        <button
          type="submit"
          className="w-full py-2.5 px-4 bg-[#C5A059] hover:bg-[#B58F47] text-[#14241B] font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer h-[42px] whitespace-nowrap"
        >
          <span>Check Availability</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
