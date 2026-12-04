'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageSquare, Calendar } from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';

const PRIMARY_NAV_LINKS = [
  { href: '/', label: 'Home', mobileLabel: 'Home' },
  { href: '/about', label: 'About', mobileLabel: 'About Property' },
  { href: '/accommodation', label: 'Rooms', mobileLabel: 'Accommodation' },
  { href: '/dining', label: 'Dining & Bar', mobileLabel: 'Dining & Bar' },
  { href: '/facilities', label: 'Banquet', mobileLabel: 'Banquet & Facilities' },
  { href: '/gallery', label: 'Gallery', mobileLabel: 'Photo Gallery' },
  { href: '/location', label: 'Location', mobileLabel: 'Location & Map' },
  { href: '/contact', label: 'Contact', mobileLabel: 'Contact & Booking' },
  { href: '/faq', label: 'FAQs', mobileLabel: 'Guest FAQs' },
];

export const HeaderNavClient: React.FC = () => {
  const pathname = usePathname() || '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 transition-shadow duration-200 bg-[#FAF6F0]/98 backdrop-blur-md border-b border-[#D8C6AE] py-2.5 safe-top ${
        isScrolled
          ? 'shadow-[0_10px_28px_rgba(41,37,34,0.12)]'
          : 'shadow-[0_4px_16px_rgba(41,37,34,0.06)]'
      }`}
    >
      <div className="sri-container grid grid-cols-[1fr_auto] xl:grid-cols-[auto_1fr_auto] items-center gap-4 xl:gap-6">
        {/* Zone 1: Brand Monogram & Heritage Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 min-w-0 shrink-0 group justify-self-start"
        >
          <div className="relative p-0.5 rounded-xl bg-gradient-to-b from-[#C8A66E] to-[#8C6B38] shadow-xs shrink-0">
            <Image
              src="/assets/hotel/branding/sri-monogram.svg"
              alt="Hotel Shri Ram International Monogram"
              width={40}
              height={40}
              referrerPolicy="no-referrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] block"
            />
          </div>
          <div className="min-w-0">
            <span
              className="block text-[18px] sm:text-[21px] font-bold tracking-[-0.01em] text-[#241E1B] group-hover:text-[#5B202B] transition-colors whitespace-nowrap truncate leading-none"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Hotel Shri Ram International
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#5B202B] whitespace-nowrap truncate">
              <span>Auri More · NH-75 · Anpara</span>
              <span className="text-[#B8955E]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#8A6A36]">Est. 2009</span>
            </span>
          </div>
        </Link>

        {/* Zone 2: Centered Luxury Navigation Capsule Rail */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center justify-center justify-self-center bg-[#F1EAE0] border border-[#DDD0BE] rounded-full p-1 shadow-[inset_0_1px_2px_rgba(41,37,34,0.05)]"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 2xl:px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#5B202B] text-[#FAF6F0] shadow-xs'
                    : 'text-[#292522]/85 hover:text-[#5B202B] hover:bg-[#FAF6F0]/85'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Quick Actions & Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0 justify-self-end">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_click', { cta_location: 'header' })
            }
            className="hidden md:inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-[#292522] bg-[#FFFFFF] hover:bg-[#F1EAE0] border border-[#D4C3AC] hover:border-[#B8955E] rounded-full shadow-2xs transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
            <span>WhatsApp Desk</span>
          </a>

          <Link
            href="/contact#booking"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 text-xs font-semibold text-[#FAF6F0] bg-gradient-to-b from-[#6E2735] to-[#5B202B] hover:from-[#7D2C3C] hover:to-[#45161F] border border-[#B8955E]/60 rounded-full shadow-[0_3px_10px_rgba(91,32,43,0.24)] transition-all whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-[#E5C68E] shrink-0" />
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
            className="xl:hidden min-w-[40px] min-h-[40px] p-2 text-[#292522] bg-[#FFFFFF] hover:bg-[#F1EAE0] border border-[#D4C3AC] rounded-lg transition-colors cursor-pointer flex items-center justify-center"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#5B202B]" />
            ) : (
              <Menu className="w-5 h-5 text-[#292522]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-[#FAF6F0] border-t border-[#D8C6AE] mt-2.5 pt-3.5 pb-5 shadow-xl"
        >
          <div className="sri-container space-y-3">
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold">
              {PRIMARY_NAV_LINKS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[42px] px-3.5 py-2.5 rounded-lg border flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#5B202B] border-[#5B202B] text-[#FAF6F0]'
                        : 'bg-[#FFFFFF] border-[#DFD1BE] text-[#292522] hover:border-[#5B202B]'
                    }`}
                  >
                    <span>{item.mobileLabel}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#DFD1BE] grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 bg-[#5B202B] text-[#FAF6F0] text-xs font-semibold rounded-lg flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#E5C68E]" />
                <span>WhatsApp Reception Desk</span>
              </a>
              <a
                href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 bg-[#FFFFFF] border border-[#D4C3AC] text-[#292522] text-xs font-semibold rounded-lg flex items-center justify-center gap-2 tabular-nums"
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
