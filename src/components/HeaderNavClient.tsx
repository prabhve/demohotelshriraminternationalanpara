'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Menu, X } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'rooms'
  | 'dining'
  | 'facilities'
  | 'gallery'
  | 'location'
  | 'contact';

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'dining', label: 'Dining' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

export const HeaderNavClient: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<NavSectionId>('home');

  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'home',
      'about',
      'rooms',
      'dining',
      'facilities',
      'gallery',
      'location',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveNav(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8] shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        {/* Left: Authentic Monogram Wordmark & Hotel Name */}
        <a
          href="#home"
          onClick={() => setActiveNav('home')}
          className="flex items-center gap-3 shrink-0 group"
        >
          <Image
            src="/assets/hotel/branding/sri-monogram.svg"
            alt="Hotel Shri Ram International Monogram"
            width={40}
            height={40}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#C5A059]/40 shrink-0"
          />
          <span
            className="text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight text-[#1C2420] group-hover:text-[#1B3B2B] transition-colors whitespace-nowrap"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            {HOTEL_CONFIG.name}
          </span>
        </a>

        {/* Center Navigation: Home, About, Rooms, Dining, Facilities, Gallery, Location, Contact */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#4A5550]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1B3B2B] font-semibold'
                    : 'hover:text-[#1C2420]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Book Your Stay Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-2xs"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Book Your Stay</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 text-[#1C2420] hover:bg-[#EAE4DC] rounded-lg transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E0D8] px-4 pt-3 pb-5 shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="grid grid-cols-2 gap-1.5 text-sm font-medium text-[#1C2420]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#1B3B2B]/10 text-[#1B3B2B] font-semibold'
                      : 'hover:bg-[#FAF8F5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-3 border-t border-[#E5E0D8]">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-3 px-4 bg-[#1B3B2B] text-[#FAF8F5] text-center text-xs font-semibold rounded-lg shadow-2xs"
            >
              Book Your Stay
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
