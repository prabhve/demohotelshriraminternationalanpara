'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Menu, X, Phone, ArrowRight, MessageSquare } from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';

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

  // Lock body scroll and support Escape key / resize while mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E8]/96 backdrop-blur-md border-b border-[#E4D8C9] shadow-2xs transition-colors">
      <div className="sri-container h-15 lg:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Authentic Monogram & Hotel Wordmark */}
        <a
          href="/#home"
          onClick={() => {
            setActiveNav('home');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 sm:gap-3 min-w-0 group py-1"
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
              className="block text-[15px] min-[375px]:text-base sm:text-lg lg:text-[21px] font-semibold tracking-tight text-[#292522] group-hover:text-[#5B202B] transition-colors truncate leading-tight"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              {HOTEL_CONFIG.name}
            </span>
            <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#73745F] font-medium leading-tight truncate">
              Auri More · Anpara, Sonbhadra
            </span>
          </div>
        </a>

        {/* Center Navigation (Desktop >= 1280px): All 9 Sections */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13px] font-medium text-[#292522]/85"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#5B202B] font-semibold'
                    : 'hover:text-[#5B202B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8955E]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Booking CTA (Always Accessible at All Widths) + Mobile/Tablet Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href="/#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#F6F1E8] bg-[#5B202B] hover:bg-[#45161F] border border-[#B8955E]/40 rounded-md transition-colors whitespace-nowrap shrink-0 shadow-2xs"
          >
            <Calendar className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
            <span className="hidden min-[380px]:inline">Book Your Stay</span>
            <span className="min-[380px]:hidden">Book</span>
            <ArrowRight className="hidden sm:inline w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="xl:hidden min-w-[40px] min-h-[40px] p-2 text-[#292522] hover:bg-[#E8DDD0] border border-[#E4D8C9] rounded-md transition-colors cursor-pointer flex items-center justify-center"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#5B202B]" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Out Navigation Drawer + Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="xl:hidden fixed inset-x-0 top-[60px] bottom-0 z-30 bg-[#292522]/45 backdrop-blur-[1px]"
          />
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Menu"
            className="xl:hidden relative z-40 bg-[#F6F1E8] border-b border-[#E4D8C9] shadow-xl animate-modal-enter max-h-[calc(100dvh-64px)] overflow-y-auto"
          >
            <div className="sri-container pt-3 pb-5">
              <nav
                aria-label="Mobile Navigation"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs sm:text-sm font-medium text-[#292522]"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`/#${item.id}`}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`min-h-[44px] px-3.5 py-2.5 rounded-md transition-colors border flex items-center justify-between ${
                        isActive
                          ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] font-semibold'
                          : 'bg-white/90 border-[#E4D8C9] hover:bg-[#E8DDD0]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 ${
                          isActive ? 'text-[#B8955E]' : 'text-[#73745F]'
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 pt-3.5 border-t border-[#E4D8C9] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href="/#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] py-2.5 px-4 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-center text-xs font-semibold rounded-md shadow-2xs inline-flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#B8955E]" />
                  <span>Book Your Stay</span>
                </a>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackConversionEvent('whatsapp_click', {
                      cta_location: 'mobile_drawer',
                    });
                    setMobileMenuOpen(false);
                  }}
                  className="min-h-[44px] py-2.5 px-4 bg-[#292522] hover:bg-[#1E1A18] text-[#F6F1E8] text-center text-xs font-semibold rounded-md inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#B8955E]" />
                  <span>WhatsApp Reception</span>
                </a>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  onClick={() => {
                    trackConversionEvent('phone_call_click', {
                      cta_location: 'mobile_drawer',
                      phone_type: 'mobile',
                    });
                    setMobileMenuOpen(false);
                  }}
                  className="min-h-[44px] py-2.5 px-4 bg-white border border-[#E4D8C9] text-[#292522] text-center text-xs font-semibold rounded-md inline-flex items-center justify-center gap-2 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#5B202B]" />
                  <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
