'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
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
  Camera,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  buildWhatsAppClickToChatUrl,
} from '../config/hotelConfig';
import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../lib/imageLoader';
import { HeroQuickEnquiryClient } from './HeroQuickEnquiryClient';

const SLIDE_INTERVAL_MS = 4500;

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function isSlowOrDataSaverConnection(): boolean {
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
    conn.effectiveType === '2g'
  ) {
    return true;
  }
  return false;
}

export const HeroSlideshowClient: React.FC = () => {
  const slides = HOTEL_CONFIG.heroSlides;
  const totalSlides = slides.length;

  // Target slide index selected by timer or user controls
  const [targetIndex, setTargetIndex] = useState<number>(0);
  // Displayed slide index (only switches once targetIndex has finished downloading/decoding)
  const [displayedIndex, setDisplayedIndex] = useState<number>(0);
  // Mounted slide indices: starts ONLY with [0] so initial page load has zero competing hero image requests
  const [mountedIndices, setMountedIndices] = useState<number[]>([0]);
  // Decoded slide indices: tracks slides whose <Image onLoad> has completed
  const [decodedIndices, setDecodedIndices] = useState<number[]>([0]);

  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHeroInView, setIsHeroInView] = useState<boolean>(true);
  const [isPageVisible, setIsPageVisible] = useState<boolean>(true);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const ensureSlideMounted = useCallback((idx: number) => {
    setMountedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  const markSlideDecoded = useCallback((idx: number) => {
    setDecodedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  // Respect Data-Saver / 2G connections & prefers-reduced-motion on mount
  useEffect(() => {
    if (isSlowOrDataSaverConnection()) {
      setIsPaused(true);
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsPaused(true);
    }
  }, []);

  // Pause background slideshow work when hero scrolls out of viewport
  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause slideshow timer when browser tab is in background
  useEffect(() => {
    const handleVisibility = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Whenever targetIndex is already decoded, transition displayedIndex immediately
  useEffect(() => {
    if (decodedIndices.includes(targetIndex)) {
      setDisplayedIndex(targetIndex);
    }
  }, [targetIndex, decodedIndices]);

  // Progressive Idle Preloading: After current slide is displayed, warm ONLY the next slide during idle time
  useEffect(() => {
    if (totalSlides <= 1) return;
    if (isSlowOrDataSaverConnection() && isPaused) return;

    const nextIdx = (displayedIndex + 1) % totalSlides;
    if (mountedIndices.includes(nextIdx)) return;

    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleHandle = win.requestIdleCallback(
        () => {
          ensureSlideMounted(nextIdx);
        },
        { timeout: 2200 }
      );
    } else {
      timeoutHandle = window.setTimeout(() => {
        ensureSlideMounted(nextIdx);
      }, 1600);
    }

    return () => {
      if (
        idleHandle !== null &&
        typeof win.cancelIdleCallback === 'function'
      ) {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [displayedIndex, totalSlides, mountedIndices, isPaused, ensureSlideMounted]);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      ensureSlideMounted(nextIdx);
      setTargetIndex(nextIdx);
    },
    [ensureSlideMounted]
  );

  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    const nextIdx = (targetIndex + 1) % totalSlides;
    goToSlide(nextIdx);
  }, [targetIndex, totalSlides, goToSlide]);

  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    const prevIdx = (targetIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prevIdx);
  }, [targetIndex, totalSlides, goToSlide]);

  // Automatic cycle (only runs when not paused, hero is in viewport, tab is visible, and current slide is decoded)
  useEffect(() => {
    if (
      isPaused ||
      !isHeroInView ||
      !isPageVisible ||
      totalSlides <= 1 ||
      displayedIndex !== targetIndex
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      const nextIdx = (displayedIndex + 1) % totalSlides;
      goToSlide(nextIdx);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [
    displayedIndex,
    targetIndex,
    isPaused,
    isHeroInView,
    isPageVisible,
    totalSlides,
    goToSlide,
  ]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (
      touchStartXRef.current === null ||
      touchStartYRef.current === null ||
      e.changedTouches.length !== 1
    ) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const quickWhatsAppUrl = buildWhatsAppClickToChatUrl(
    `Hello Hotel Shri Ram International, Anpara!\n\nI would like to enquire about room availability and current tariff at your property (Auri More, Near Police Station, Anpara, Sonbhadra - 231225). Please share details.`
  );

  const currentSlide = slides[displayedIndex] || slides[0];
  const isWaitingForNextSlide = targetIndex !== displayedIndex;

  return (
    <section
      ref={heroSectionRef}
      id="home"
      aria-label="Hotel Shri Ram International Property Showcase"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      tabIndex={-1}
      className="sri-first-screen-hero relative bg-[#292522] text-[#F6F1E8] border-b border-[#B8955E]/35 overflow-hidden"
    >
      {/* Progressive Background Photograph Slideshow Layer */}
      <div className="absolute inset-0 z-0 bg-[#292522]">
        {slides.map((slide, index) => {
          const isMounted = index === 0 || mountedIndices.includes(index);
          if (!isMounted) return null;

          const isVisible = index === displayedIndex;
          const isPrimaryLcpSlide = index === 0;

          return (
            <div
              key={slide.id}
              aria-hidden={!isVisible}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isVisible
                  ? 'opacity-100 z-10'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div
                className={`relative w-full h-full ${
                  isVisible && isHeroInView && !isPaused
                    ? 'animate-ken-burns'
                    : ''
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={isPrimaryLcpSlide}
                  fetchPriority={isPrimaryLcpSlide ? 'high' : 'low'}
                  loading={isPrimaryLcpSlide ? 'eager' : 'lazy'}
                  decoding="async"
                  quality={isPrimaryLcpSlide ? 82 : 76}
                  placeholder="blur"
                  blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                  sizes={RESPONSIVE_IMAGE_SIZES.heroFullBleed}
                  onLoad={() => markSlideDecoded(index)}
                  className="object-cover"
                  style={{
                    objectPosition: slide.objectPosition || 'center center',
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* Balanced Editorial Gradient Overlays */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#292522]/90 via-[#292522]/60 to-[#292522]/20" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#292522]/92 via-[#292522]/25 to-[#292522]/35" />
      </div>

      {/* Foreground Content Container */}
      <div className="sri-hero-inner relative z-30 sri-container pt-6 pb-6 sm:pt-9 sm:pb-8 lg:pt-10 lg:pb-9 flex flex-col justify-between min-h-[460px] sm:min-h-[540px] lg:min-h-[calc(100dvh-108px)]">
        <div className="max-w-3xl space-y-3 sm:space-y-4 animate-hero-enter">
          {/* Hotel Identity Eyebrow + Live Slide Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-[13px] text-[#E8DDD0] font-semibold tracking-[0.15em] uppercase border-l-2 border-[#B8955E] pl-2.5 sm:pl-3">
              <span>HOTEL SHRI RAM INTERNATIONAL</span>
              <span className="text-[#B8955E]">·</span>
              <span className="inline-flex items-center gap-1 text-[#B8955E]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Auri More, Anpara
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#292522]/85 backdrop-blur-xs border border-[#B8955E]/45 text-[11px] font-medium text-[#E8DDD0]">
              <Camera className="w-3 h-3 text-[#B8955E] shrink-0" />
              <span className="truncate max-w-[200px] sm:max-w-none">
                {currentSlide.captionTitle}
              </span>
            </span>
          </div>

          {/* Primary Fluid Headline */}
          <h1
            className="text-fluid-hero font-semibold tracking-tight text-[#F6F1E8] drop-shadow-xs"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            An Elegant Stay in the Heart of Anpara.
          </h1>

          {/* Lead Paragraph */}
          <p className="text-sm sm:text-base lg:text-lg text-[#F6F1E8] font-medium leading-snug drop-shadow-xs">
            A welcoming stay at Auri More, Anpara, Sonbhadra.
          </p>

          <p className="text-xs sm:text-sm text-[#E8DDD0]/95 max-w-2xl leading-relaxed">
            Situated on National Highway 75 adjacent to Anpara Police Station at
            Auri More (Plus Code: 6Q59+33M), our three-storey hospitality
            property features{' '}
            <strong className="text-[#F6F1E8]">
              {HOTEL_CONFIG.totalRooms} air-conditioned guest rooms
            </strong>
            , an in-house multicuisine restaurant, ground-floor{' '}
            <strong className="text-[#F6F1E8]">Platinum Cafe</strong>,{' '}
            <strong className="text-[#F6F1E8]">Hills Bar &amp; Lounge</strong>,
            and an indoor banquet &amp; conference hall.
          </p>

          {/* Primary, Secondary & WhatsApp CTA Buttons */}
          <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-2.5 sm:gap-3 pt-1">
            <a
              href="#booking"
              className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] border border-[#B8955E]/60 text-xs sm:text-sm font-semibold rounded-md transition-colors shadow-md cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#B8955E] shrink-0" />
              <span>Book Your Stay</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B8955E] transition-transform group-hover:translate-x-0.5 shrink-0" />
            </a>

            <a
              href="#accommodation"
              className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] text-xs sm:text-sm font-semibold rounded-md transition-colors shadow-xs"
            >
              <BedDouble className="w-4 h-4 text-[#5B202B] shrink-0" />
              <span>Explore Accommodation</span>
            </a>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#292522]/85 hover:bg-[#292522] text-[#F6F1E8] border border-[#E4D8C9]/35 text-xs sm:text-sm font-medium rounded-md transition-colors backdrop-blur-xs"
            >
              <MessageSquare className="w-4 h-4 text-[#B8955E] shrink-0" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>

        {/* Bottom Controls: Active Photograph Caption + Pagination & Next/Prev Controls + Quick Availability Bar */}
        <div className="mt-5 sm:mt-7 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-[#E4D8C9]/25">
            {/* Active Photograph Caption */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="text-xs font-mono text-[#B8955E] tabular-nums font-semibold shrink-0">
                0{displayedIndex + 1} / 0{totalSlides}
              </span>
              <div className="h-3.5 w-[1px] bg-[#E4D8C9]/30 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[#F6F1E8] truncate">
                  {currentSlide.captionTitle}
                </p>
                <p className="text-[11px] text-[#E8DDD0]/80 truncate">
                  {currentSlide.captionLocation}
                  {isWaitingForNextSlide ? ' · Loading next view...' : ''}
                </p>
              </div>
            </div>

            {/* Slideshow Pagination Indicators & Prev/Pause/Next Controls */}
            {totalSlides > 1 && (
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Hero photograph slides"
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === displayedIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View slide ${idx + 1}: ${slide.captionTitle}`}
                        onClick={() => goToSlide(idx)}
                        className="py-2 px-0.5 cursor-pointer flex items-center"
                      >
                        <span
                          className={`relative block h-2 rounded-xs overflow-hidden transition-all ${
                            isActive
                              ? 'w-9 sm:w-10 bg-[#E8DDD0]/25'
                              : 'w-2.5 bg-[#E8DDD0]/35 hover:bg-[#E8DDD0]/70'
                          }`}
                        >
                          {isActive && (
                            <span
                              key={`tab-progress-${displayedIndex}-${isPaused}`}
                              className={`block h-full bg-[#B8955E] ${
                                !isPaused && isHeroInView && isPageVisible
                                  ? 'animate-hero-progress'
                                  : 'w-full'
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous property photograph"
                    className="min-w-[38px] min-h-[38px] p-2 rounded-md bg-[#292522]/85 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#E4D8C9]/25 transition-colors cursor-pointer flex items-center justify-center"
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
                    className="min-w-[38px] min-h-[38px] p-2 rounded-md bg-[#292522]/85 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#E4D8C9]/25 transition-colors cursor-pointer flex items-center justify-center"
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
                    className="min-w-[38px] min-h-[38px] p-2 rounded-md bg-[#292522]/85 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#E4D8C9]/25 transition-colors cursor-pointer flex items-center justify-center"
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
