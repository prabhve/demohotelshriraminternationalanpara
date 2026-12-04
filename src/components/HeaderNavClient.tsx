'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Phone, MessageSquare, Calendar } from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';

const PRIMARY_NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/accommodation', label: 'Accommodation' },
  { href: '/dining', label: 'Dining & Bar' },
  { href: '/facilities', label: 'Banquet & Facilities' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/location', label: 'Location' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQs' },
];

export const HeaderNavClient: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E8]/96 backdrop-blur-md border-b border-[#E4D8C9] py-2.5 sm:py-3 safe-top">
      <div className="sri-container flex items-center justify-between gap-3">
        {/* Zone 1: Brand Monogram & Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 min-w-0 shrink-0 group"
        >
          <Image
            src="/assets/hotel/branding/sri-monogram.svg"
            alt="Hotel Shri Ram International Monogram"
            width={38}
            height={38}
            referrerPolicy="no-referrer"
            className="w-9 h-9 sm:w-9.5 sm:h-9.5 rounded-lg border border-[#B8955E]/50 shrink-0"
          />
          <div className="min-w-0">
            <span
              className="block text-base sm:text-xl font-semibold tracking-tight text-[#292522] group-hover:text-[#5B202B] transition-colors whitespace-nowrap truncate leading-tight"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Hotel Shri Ram International
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium text-[#73745F] truncate">
              Auri More, Near Police Station, NH-75, Anpara
            </span>
          </div>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-4 text-xs font-semibold text-[#292522]/85"
        >
          {PRIMARY_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-1.5 hover:text-[#5B202B] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Quick Actions & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_click', { cta_location: 'header' })
            }
            className="hidden md:inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#292522] bg-[#FFFFFF] hover:bg-[#E8DDD0] border border-[#E4D8C9] rounded-md transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
            <span>WhatsApp Desk</span>
          </a>

          <Link
            href="/contact#booking"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-[#F6F1E8] bg-[#5B202B] hover:bg-[#45161F] border border-[#B8955E]/50 rounded-md transition-colors whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
            <span>Book Stay</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="xl:hidden min-w-[42px] min-h-[42px] p-2 text-[#292522] hover:bg-[#E8DDD0] border border-[#E4D8C9] rounded-md transition-colors cursor-pointer flex items-center justify-center"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#5B202B]" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-[#F6F1E8] border-t border-[#E4D8C9] mt-2.5 pt-3 pb-5 shadow-lg"
        >
          <div className="sri-container space-y-3">
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold">
              {PRIMARY_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[42px] px-3.5 py-2.5 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] text-[#292522] hover:border-[#5B202B] flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E4D8C9] grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 bg-[#5B202B] text-[#F6F1E8] text-xs font-semibold rounded-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B8955E]" />
                <span>WhatsApp Reception Desk</span>
              </a>
              <a
                href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 bg-[#FFFFFF] border border-[#E4D8C9] text-[#292522] text-xs font-semibold rounded-md flex items-center justify-center gap-2 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#5B202B]" />
                <span>Call {HOTEL_CONFIG.contact.mobileDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
