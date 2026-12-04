import React from 'react';
import type { Metadata } from 'next';
import {
  MapPin,
  Phone,
  MessageSquare,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { buildPageMetadata } from '../../src/config/seo';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../../src/config/hotelConfig';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { WhatsAppBookingSection } from '../../src/components/WhatsAppBookingSection';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('contact');

export default function ContactPage() {
  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  return (
    <SubpageLayout
      pageKey="contact"
      eyebrow="Direct Reception Desk · WhatsApp & Telephone Reservations"
      h1Title="Contact & Book Hotel Shri Ram International — Auri More, Anpara"
      introSummary="Connect directly with the reception desk of Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 via WhatsApp (+91 95986 14567), landline (05446 274049), or email."
    >
      {/* Verified NAP & Direct Contact Cards */}
      <section className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]">
        <div className="sri-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2 shadow-2xs">
              <MapPin className="w-5 h-5 text-[#5B202B]" />
              <h2 className="text-sm font-semibold text-[#292522]">
                Property Address
              </h2>
              <p className="text-xs text-[#5C554E] leading-relaxed">
                {HOTEL_CONFIG.address.full}
              </p>
              <a
                href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B202B] hover:underline pt-1"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2 shadow-2xs">
              <Phone className="w-5 h-5 text-[#5B202B]" />
              <h2 className="text-sm font-semibold text-[#292522]">
                Reception Telephone
              </h2>
              <p className="text-xs text-[#5C554E]">
                Mobile:{' '}
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  className="font-semibold text-[#292522] hover:text-[#5B202B] underline tabular-nums"
                >
                  {HOTEL_CONFIG.contact.mobileDisplay}
                </a>
              </p>
              <p className="text-xs text-[#5C554E]">
                Landline:{' '}
                <a
                  href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                  className="font-semibold text-[#292522] hover:text-[#5B202B] underline tabular-nums"
                >
                  {HOTEL_CONFIG.contact.landlineDisplay}
                </a>
              </p>
            </div>

            <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2 shadow-2xs">
              <MessageSquare className="w-5 h-5 text-[#5B202B]" />
              <h2 className="text-sm font-semibold text-[#292522]">
                WhatsApp Reservation Desk
              </h2>
              <p className="text-xs text-[#5C554E] leading-relaxed">
                Message reception directly on WhatsApp at{' '}
                <strong className="text-[#292522] tabular-nums">
                  {HOTEL_CONFIG.contact.mobileDisplay}
                </strong>
                .
              </p>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B202B] hover:underline pt-1"
              >
                <span>Start WhatsApp Chat</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl space-y-2 shadow-2xs">
              <Mail className="w-5 h-5 text-[#5B202B]" />
              <h2 className="text-sm font-semibold text-[#292522]">
                Email &amp; Check-In Timings
              </h2>
              <p className="text-xs text-[#5C554E] break-all">
                <a
                  href={`mailto:${HOTEL_CONFIG.contact.email}`}
                  className="font-medium text-[#5B202B] hover:underline"
                >
                  {HOTEL_CONFIG.contact.email}
                </a>
              </p>
              <p className="text-xs text-[#73745F] tabular-nums">
                Check-In: {HOTEL_CONFIG.timings.checkIn} · Check-Out:{' '}
                {HOTEL_CONFIG.timings.checkOut}
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppBookingSection lang="en" />
    </SubpageLayout>
  );
}
