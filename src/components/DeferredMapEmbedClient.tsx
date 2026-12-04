'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, ExternalLink, Compass } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldDeferMapUntilExplicitClick(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
  };
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
  if (!conn) return false;
  if (conn.saveData) return true;
  if (
    conn.effectiveType === 'slow-2g' ||
    conn.effectiveType === '2g' ||
    conn.effectiveType === '3g'
  ) {
    return true;
  }
  return false;
}

export const DeferredMapEmbedClient: React.FC = () => {
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // On fast connections, auto-load when user scrolls within 100px of the map section.
  // On slow 2G/3G or Data-Saver connections, wait for the user's explicit click.
  useEffect(() => {
    if (mapLoaded) return;
    if (shouldDeferMapUntilExplicitClick()) return;

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mapLoaded]);

  return (
    <div
      ref={containerRef}
      className="w-full aspect-16/11 sm:aspect-16/10 lg:aspect-auto lg:min-h-[380px] lg:flex-1 flex flex-col relative bg-[#292522]"
    >
      {mapLoaded ? (
        <iframe
          title="Hotel Shri Ram International Anpara Google Map"
          src="https://www.google.com/maps?q=24.2076875,82.7676875&hl=en&z=16&output=embed"
          className="w-full h-full flex-1 border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="w-full h-full flex-1 p-5 sm:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#292522] via-[#342A27] to-[#5B202B]/90 text-[#F6F1E8] relative overflow-hidden">
          {/* Lightweight SVG Map Grid Preview (Zero external network requests) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(#B8955E 1px, transparent 1px), linear-gradient(to right, rgba(184,149,94,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,149,94,0.18) 1px, transparent 1px)',
              backgroundSize: '24px 24px, 48px 48px, 48px 48px',
            }}
          />

          <div className="relative z-10 max-w-md space-y-3.5">
            <div className="w-12 h-12 rounded-full bg-[#5B202B] border-2 border-[#B8955E] flex items-center justify-center mx-auto shadow-md">
              <MapPin className="w-6 h-6 text-[#B8955E]" />
            </div>

            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8955E]">
                NH-75 Highway Pin · Plus Code 6Q59+33M
              </p>
              <h3
                className="text-xl sm:text-2xl font-semibold text-[#F6F1E8]"
                style={{
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                }}
              >
                Hotel Shri Ram International, Anpara
              </h3>
              <p className="text-xs text-[#E8DDD0]/90 leading-relaxed">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar
                Pradesh 231225 (GPS: 24.2076875, 82.7676875)
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#B8955E] hover:bg-[#A6834C] text-[#292522] text-xs font-semibold rounded-md transition-colors cursor-pointer shadow-xs"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Load Interactive Map</span>
              </button>

              <a
                href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('directions_click', {
                    cta_location: 'map_preview_card',
                  })
                }
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#292522]/90 hover:bg-[#1E1B18] text-[#F6F1E8] border border-[#E4D8C9]/35 text-xs font-semibold rounded-md transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#B8955E] shrink-0" />
                <span>Open Google Maps Directions</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
