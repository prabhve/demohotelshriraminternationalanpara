import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Train,
  ExternalLink,
  ChevronRight,
  MessageSquare,
  Navigation,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import {
  PageKey,
  SITE_PAGES_SEO,
  buildHotelEntityGraphJsonLd,
} from '../config/seo';
import { HeaderNavClient } from './HeaderNavClient';

interface SubpageLayoutProps {
  pageKey: PageKey;
  eyebrow: string;
  h1Title: string;
  introSummary: string;
  includeFaqSchema?: boolean;
  children: React.ReactNode;
}

export const SubpageLayout: React.FC<SubpageLayoutProps> = ({
  pageKey,
  eyebrow,
  h1Title,
  introSummary,
  includeFaqSchema = false,
  children,
}) => {
  const pageConfig = SITE_PAGES_SEO[pageKey];
  const jsonLd = buildHotelEntityGraphJsonLd({
    pageKey,
    includeFaqSchema,
    faqs: includeFaqSchema
      ? HOTEL_CONFIG.verifiedFaqs.map((f) => ({
          question: f.q,
          answer: f.a,
        }))
      : [],
  });

  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#292522] pb-18 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Hospitality Bar */}
      <div className="bg-gradient-to-r from-[#3D121B] via-[#541C27] to-[#3D121B] text-[#FAF6F0] text-[11px] sm:text-xs border-b border-[#C8A66E]/45 safe-top">
        <div className="sri-container py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#FAF6F0]/95 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#E5C68E] shrink-0" />
              <span className="truncate">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra – 231225
              </span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#E5C68E]">
              <Train className="w-3.5 h-3.5 text-[#E5C68E] shrink-0" />
              <span>Plus Code: 6Q59+33M · NH-75 Corridor</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto shrink-0">
            <span className="hidden md:inline text-[10px] uppercase tracking-[0.16em] text-[#E5C68E] font-semibold">
              24×7 Front Desk
            </span>
            <span className="text-[#E5C68E]/35 hidden md:inline">|</span>
            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              className="inline-flex items-center gap-1.5 text-[#FAF6F0] hover:text-[#E5C68E] transition-colors font-semibold tabular-nums py-0.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5C68E] shrink-0" />
              <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
            </a>
            <span className="text-[#E5C68E]/35 hidden sm:inline">|</span>
            <a
              href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#FAF6F0]/90 hover:text-[#E5C68E] transition-colors font-medium tabular-nums py-0.5"
            >
              <span>{HOTEL_CONFIG.contact.landlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Responsive Header */}
      <HeaderNavClient />

      {/* Subpage Editorial Hero Header + Breadcrumbs + Single H1 */}
      <section className="bg-[#292522] text-[#F6F1E8] border-b border-[#B8955E]/35 py-10 sm:py-14">
        <div className="sri-container">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#E8DDD0]/80 mb-4"
          >
            <Link href="/" className="hover:text-[#B8955E] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B8955E]" />
            <span aria-current="page" className="text-[#B8955E] font-semibold">
              {pageConfig.breadcrumbName}
            </span>
          </nav>

          <p className="text-xs font-semibold tracking-[0.18em] text-[#B8955E] uppercase mb-2">
            {eyebrow}
          </p>
          <h1
            className="text-fluid-section font-semibold text-[#F6F1E8] max-w-4xl"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            {h1Title}
          </h1>
          <p className="text-fluid-body text-[#E8DDD0] mt-3 max-w-3xl">
            {introSummary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#292522] text-[#E8DDD0] border-t-2 border-[#B8955E]/40">
        <div className="sri-container py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#E4D8C9]/15">
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/hotel/branding/sri-monogram.svg"
                  alt="Hotel Shri Ram International Monogram"
                  width={42}
                  height={42}
                  referrerPolicy="no-referrer"
                  className="w-10.5 h-10.5 rounded-lg border border-[#B8955E]/50 shrink-0"
                />
                <div className="min-w-0">
                  <p
                    className="text-xl font-semibold text-[#F6F1E8] leading-tight"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    Hotel Shri Ram International
                  </p>
                  <p className="text-xs text-[#B8955E]">
                    Auri More, Near Police Station, Anpara
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#E8DDD0]/85 leading-relaxed">
                Three-storey hospitality property (Est. {HOTEL_CONFIG.establishedYear}) offering{' '}
                {HOTEL_CONFIG.totalRooms} furnished air-conditioned guest rooms,
                in-house multicuisine restaurant, ground-floor Platinum Cafe,
                Hills Bar &amp; Lounge, and an indoor banquet &amp; conference
                hall at Auri More, Near Police Station, NH-75, Anpara,
                Sonbhadra, Uttar Pradesh – 231225.
              </p>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8955E]">
                Explore Pages
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-xs">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About the Hotel' },
                  { href: '/accommodation', label: 'Accommodation' },
                  { href: '/dining', label: 'Dining & Hills Bar' },
                  { href: '/facilities', label: 'Banquet & Facilities' },
                  { href: '/gallery', label: 'Photo Gallery' },
                  { href: '/location', label: 'Map & Location' },
                  { href: '/contact', label: 'Contact & Booking' },
                  { href: '/faq', label: 'Guest FAQs' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#E8DDD0]/85 hover:text-[#B8955E] transition-colors inline-block py-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8955E]">
                Address &amp; Contact
              </h3>
              <ul className="space-y-2.5 text-xs text-[#E8DDD0]/85">
                <li>{HOTEL_CONFIG.address.full}</li>
                <li className="tabular-nums">
                  Mobile / WhatsApp:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-[#F6F1E8] font-semibold hover:text-[#B8955E]"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>
                </li>
                <li className="tabular-nums">
                  Landline:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-[#F6F1E8] font-semibold hover:text-[#B8955E]"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                </li>
                <li className="break-all">
                  Email:{' '}
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="text-[#F6F1E8] underline hover:text-[#B8955E]"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B8955E]">
                Timings &amp; Public Listings
              </h3>
              <p className="text-xs text-[#E8DDD0]/85 tabular-nums">
                Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out:{' '}
                {HOTEL_CONFIG.timings.checkOut}
              </p>
              <div className="pt-2 space-y-1.5 text-xs">
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Google Maps (~3.7/5)</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.googleMaps.googleHotelsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Google Hotels Entity Profile</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.justdial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Justdial Sonbhadra (3.7/5 · 851 Ratings)</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.tripadvisor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Tripadvisor Anpara Listing</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.bharatibiz.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Bharatibiz Directory Record</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.restaurantGuru.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#E8DDD0]/85 hover:text-[#B8955E] py-0.5"
                >
                  <span>Restaurant Guru Anpara</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DDD0]/75 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} Hotel Shri Ram International, Anpara
              (Sonbhadra, Uttar Pradesh – 231225). All rights reserved.
            </p>
            <p className="text-[11px] text-[#B8955E]">
              Located at Auri More, Near Police Station, NH-75, Anpara,
              Sonbhadra (231225) — independent of similarly named properties in
              Varanasi, Coimbatore, or Lucknow.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile & Tablet Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F6F1E8]/98 backdrop-blur-md border-t border-[#E4D8C9] shadow-lg px-2.5 pt-2 safe-bottom grid grid-cols-3 gap-2">
        <a
          href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-1.5 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] text-[#292522] text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
          <span>Call Hotel</span>
        </a>
        <a
          href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-1.5 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] text-[#292522] text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap"
        >
          <Navigation className="w-3.5 h-3.5 text-[#5B202B] shrink-0" />
          <span>Directions</span>
        </a>
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-1.5 rounded-md bg-[#5B202B] text-[#F6F1E8] text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
