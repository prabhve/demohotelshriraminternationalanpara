'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Calendar,
  BedDouble,
  MessageSquare,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import { HeroQuickEnquiryClient } from './HeroQuickEnquiryClient';

export const HeroSlideshowClient: React.FC = () => {
  const slides = HOTEL_CONFIG.heroSlides;
  const totalSlides = slides.length;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <section
      id="home"
      aria-label="Hotel Shri Ram International Property Showcase"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      className="relative bg-[#292522] text-[#F6F1E8] border-b border-[#B8955E]/35 overflow-hidden"
    >
      {/* Background Photograph Slideshow Layer */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => {
          const isCurrent = index === activeIndex;
          const isAdjacent =
            index === (activeIndex + 1) % totalSlides ||
            index === (activeIndex - 1 + totalSlides) % totalSlides;

          if (index !== 0 && !isCurrent && !isAdjacent) {
            return null;
          }

          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-900 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div
                className={`relative w-full h-full ${
                  isCurrent && !prefersReducedMotion ? 'animate-ken-burns' : ''
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                  style={{
                    objectPosition: slide.objectPosition || 'center center',
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* Refined Warm Charcoal & Heritage Burgundy Editorial Overlay */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#292522]/90 via-[#292522]/75 to-[#5B202B]/55" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#292522]/95 via-transparent to-[#292522]/45" />
      </div>

      {/* Foreground Content Container */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12 lg:pt-18 lg:pb-14 flex flex-col justify-between min-h-[540px] sm:min-h-[600px] lg:min-h-[650px]">
        <div className="max-w-3xl space-y-4 sm:space-y-5 animate-hero-enter">
          {/* Hotel Identity Eyebrow */}
          <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-[#E8DDD0] font-semibold tracking-[0.18em] uppercase border-l-2 border-[#B8955E] pl-3">
            <span>HOTEL SHRI RAM INTERNATIONAL</span>
            <span className="text-[#B8955E]">·</span>
            <span className="inline-flex items-center gap-1 text-[#B8955E]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              Auri More, Anpara
            </span>
          </div>

          {/* Primary Headline */}
          <h1
            className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#F6F1E8] leading-[1.12]"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            An Elegant Stay in the Heart of Anpara.
          </h1>

          {/* Lead Paragraph */}
          <p className="text-base sm:text-xl text-[#E8DDD0] font-medium leading-relaxed">
            A welcoming stay at Auri More, Anpara, Sonbhadra.
          </p>

          <p className="text-xs sm:text-sm text-[#E8DDD0]/85 max-w-2xl leading-relaxed">
            Situated on National Highway 75 adjacent to Anpara Police Station
            and just 1.0 km from Anpara Railway Station, our three-storey hotel
            features 40 furnished air-conditioned guest rooms, ground-floor{' '}
            <strong className="text-[#F6F1E8]">Platinum Cafe</strong>, in-house
            multicuisine dining,{' '}
            <strong className="text-[#F6F1E8]">Hills Bar &amp; Lounge</strong>,
            and a spacious indoor banquet hall.
          </p>

          {/* Primary, Secondary & WhatsApp CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#booking"
              className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] border border-[#B8955E]/50 text-xs sm:text-sm font-semibold rounded-md transition-colors shadow-md cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#B8955E]" />
              <span>Book Your Stay</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#accommodation"
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] text-xs sm:text-sm font-semibold rounded-md transition-colors shadow-xs"
            >
              <BedDouble className="w-4 h-4 text-[#5B202B]" />
              <span>Explore Accommodation</span>
            </a>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#292522]/85 hover:bg-[#292522] text-[#F6F1E8] border border-[#E4D8C9]/30 text-xs sm:text-sm font-medium rounded-md transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#B8955E]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>

        {/* Bottom Controls: Active Photograph Caption + Pagination & Next/Prev Controls + Quick Availability Bar */}
        <div className="mt-8 sm:mt-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pb-3.5 border-b border-[#E4D8C9]/20">
            {/* Active Photograph Caption */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#B8955E] tabular-nums">
                0{activeIndex + 1} / 0{totalSlides}
              </span>
              <div className="h-3.5 w-[1px] bg-[#E4D8C9]/30" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#F6F1E8]">
                  {currentSlide.captionTitle}
                </p>
                <p className="text-[11px] text-[#E8DDD0]/75">
                  {currentSlide.captionLocation}
                </p>
              </div>
            </div>

            {/* Slideshow Pagination Indicators & Prev/Pause/Next Controls */}
            {totalSlides > 1 && (
              <div className="flex items-center gap-3 self-start sm:self-auto">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Hero photograph slides"
                >
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`View slide ${idx + 1}: ${slide.captionTitle}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-8 bg-[#B8955E]'
                          : 'w-2.5 bg-[#E8DDD0]/35 hover:bg-[#E8DDD0]/70'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous property photograph"
                    className="p-2 rounded-md bg-[#292522]/85 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#E4D8C9]/25 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={
                      isPaused
                        ? 'Resume photograph slideshow'
                        : 'Pause photograph slideshow'
                    }
                    className="p-2 rounded-md bg-[#292522]/85 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#E4D8C9]/25 transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5 text-[#B8955E]" />
                    ) : (
                      <Pause className="w-3.5 h-3.5 text-[#B8955E]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next property photograph"
                    className="p-2 rounded-md bg-[#292522]/85 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#E4D8C9]/25 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Check-In / Check-Out Bar */}
          <HeroQuickEnquiryClient />
        </div>
      </div>
    </section>
  );
};
