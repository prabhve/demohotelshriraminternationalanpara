'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Menu, X, Phone, ArrowRight } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'accommodation'
  | 'dining'
  | 'facilities'
  | 'gallery'
  | 'reviews'
  | 'location'
  | 'contact';

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'accommodation', label: 'Accommodation' },
  { id: 'dining', label: 'Dining' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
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
      'accommodation',
      'dining',
      'facilities',
      'gallery',
      'reviews',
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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E8]/96 backdrop-blur-md border-b border-[#E4D8C9] shadow-2xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-[62px] flex items-center justify-between gap-3 sm:gap-5">
        {/* Left: Authentic Monogram & Hotel Wordmark */}
        <a
          href="#home"
          onClick={() => {
            setActiveNav('home');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
        >
          <Image
            src="/assets/hotel/branding/sri-monogram.svg"
            alt="Hotel Shri Ram International Monogram"
            width={40}
            height={40}
            referrerPolicy="no-referrer"
            className="w-8.5 h-8.5 sm:w-9.5 sm:h-9.5 rounded-md border border-[#B8955E]/50 shrink-0 shadow-2xs"
          />
          <div className="min-w-0">
            <span
              className="block text-base sm:text-lg lg:text-[21px] font-semibold tracking-tight text-[#292522] group-hover:text-[#5B202B] transition-colors truncate leading-tight"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              {HOTEL_CONFIG.name}
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.14em] text-[#73745F] font-medium leading-tight">
              Auri More · Anpara, Sonbhadra
            </span>
          </div>
        </a>

        {/* Center Navigation: Home, About, Accommodation, Dining, Facilities, Gallery, Reviews, Location, Contact */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#292522]/85"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#5B202B] font-semibold'
                    : 'hover:text-[#5B202B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8955E] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Book Your Stay Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="#booking"
            className="group hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F6F1E8] bg-[#5B202B] hover:bg-[#45161F] border border-[#B8955E]/35 rounded-md transition-colors whitespace-nowrap shrink-0 shadow-2xs"
          >
            <Calendar className="w-3.5 h-3.5 text-[#B8955E]" />
            <span>Book Your Stay</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="xl:hidden p-2 text-[#292522] hover:bg-[#E8DDD0] border border-[#E4D8C9] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#5B202B]" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-[#F6F1E8] border-b border-[#E4D8C9] px-4 pt-3 pb-5 shadow-lg animate-modal-enter"
        >
          <nav
            aria-label="Mobile Navigation"
            className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs sm:text-sm font-medium text-[#292522]"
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
                  className={`px-3.5 py-2.5 rounded-md transition-colors border ${
                    isActive
                      ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] font-semibold'
                      : 'bg-white/80 border-[#E4D8C9] hover:bg-[#E8DDD0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-3 border-t border-[#E4D8C9] flex flex-col sm:flex-row gap-2.5">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 px-4 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-center text-xs font-semibold rounded-md shadow-2xs inline-flex items-center justify-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B8955E]" />
              <span>Book Your Stay</span>
            </a>
            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-4 bg-white border border-[#E4D8C9] text-[#292522] text-center text-xs font-semibold rounded-md inline-flex items-center justify-center gap-2 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#5B202B]" />
              <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
