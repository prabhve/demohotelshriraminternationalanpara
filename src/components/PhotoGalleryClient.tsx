'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { HOTEL_CONFIG, GalleryPhotoItem } from '../config/hotelConfig';
import { trackConversionEvent } from '../lib/analytics';
import {
  BRAND_DARK_BLUR_DATA_URL,
  RESPONSIVE_IMAGE_SIZES,
} from '../lib/imageLoader';

const GALLERY_CATEGORIES = [
  'All',
  'Exterior',
  'Reception',
  'Guest Rooms',
  'Dining',
  'Facilities',
];

export const PhotoGalleryClient: React.FC<{ lang?: 'en' | 'hi' }> = () => {
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const filteredGallery: GalleryPhotoItem[] =
    galleryCategory === 'All'
      ? HOTEL_CONFIG.galleryPhotos
      : HOTEL_CONFIG.galleryPhotos.filter(
          (item) => item.category === galleryCategory
        );

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredGallery.length]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (
      touchStartXRef.current === null ||
      touchStartYRef.current === null ||
      e.changedTouches.length !== 1 ||
      filteredGallery.length <= 1
    ) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      } else {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="sri-section bg-[#F6F1E8] border-b border-[#E4D8C9]"
    >
      <div className="sri-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
              Property Photo Gallery
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#292522]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Authentic Views of Hotel Shri Ram International
            </h2>
            <p className="text-fluid-body text-[#5C554E] mt-2.5">
              Explore actual photographs of our three-storey exterior at Auri
              More, the Platinum Cafe entrance canopy, furnished guest rooms,
              Hills Bar &amp; Lounge, and our indoor banquet hall.
            </p>
          </div>

          {/* Gallery Category Filter */}
          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Filter gallery photographs"
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={galleryCategory === cat}
                onClick={() => {
                  setGalleryCategory(cat);
                  setLightboxIndex(null);
                  trackConversionEvent('gallery_engagement', {
                    action: 'category_filter',
                    category: cat,
                  });
                }}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  galleryCategory === cat
                    ? 'bg-[#5B202B] text-[#F6F1E8] border-[#5B202B] shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#292522] border-[#E4D8C9] hover:bg-[#E8DDD0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Asymmetric Masonry-Style Grid using next/image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {filteredGallery.map((item, idx) => {
            const colSpanClass =
              galleryCategory === 'All'
                ? idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : idx === 5
                      ? 'lg:col-span-7'
                      : idx === 6
                        ? 'lg:col-span-5'
                        : 'lg:col-span-4'
                : 'lg:col-span-4';

            return (
              <article
                key={item.id}
                onClick={() => {
                  setLightboxIndex(idx);
                  trackConversionEvent('gallery_engagement', {
                    action: 'open_lightbox',
                    photo_id: item.id,
                    category: item.category,
                  });
                }}
                className={`${colSpanClass} group card-3d-hover bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs cursor-pointer`}
              >
                <div className="relative aspect-16/11 sm:aspect-16/10 bg-[#292522] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    quality={75}
                    placeholder="blur"
                    blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                    sizes={RESPONSIVE_IMAGE_SIZES.galleryThumbnail}
                    className="img-zoom-subtle w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/75 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#F6F1E8] bg-[#5B202B]/90 border border-[#B8955E]/40 px-2.5 py-1 rounded">
                    {item.category}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(idx);
                    }}
                    aria-label={`Open ${item.title} in fullscreen lightbox`}
                    className="absolute bottom-3 right-3 sm:bottom-3.5 sm:right-3.5 min-h-[36px] px-3 py-1.5 bg-[#292522]/90 hover:bg-[#5B202B] text-[#F6F1E8] text-xs font-medium rounded-md border border-[#E4D8C9]/30 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#B8955E]" />
                    <span>Enlarge</span>
                  </button>
                </div>
                <div className="p-4 sm:p-5">
                  <h3
                    className="text-lg font-semibold text-[#292522]"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Touch Swipe, Keyboard Arrows & Escape Key */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#292522]/94 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-modal-enter bg-[#292522] border border-[#B8955E]/45 rounded-xl max-w-5xl w-full overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3 bg-[#5B202B] border-b border-[#B8955E]/30 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <span className="text-[11px] sm:text-xs font-medium text-[#E8DDD0] block">
                  {activeLightboxItem.category} · Photograph {lightboxIndex + 1}{' '}
                  of {filteredGallery.length}
                </span>
                <h3
                  className="text-base sm:text-lg font-semibold text-[#F6F1E8] truncate"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="min-w-[40px] min-h-[40px] p-2 text-[#E8DDD0] hover:text-white rounded-md cursor-pointer flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative p-3 sm:p-6 bg-[#1C1917] flex items-center justify-center min-h-[240px] flex-1 overflow-hidden">
              {filteredGallery.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredGallery.length) %
                        filteredGallery.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-5 z-10 min-w-[42px] min-h-[42px] p-2.5 rounded-full bg-[#292522]/90 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#B8955E]/45 cursor-pointer transition-colors flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <Image
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                width={activeLightboxItem.width}
                height={activeLightboxItem.height}
                decoding="async"
                quality={82}
                placeholder="blur"
                blurDataURL={BRAND_DARK_BLUR_DATA_URL}
                sizes={RESPONSIVE_IMAGE_SIZES.lightboxFull}
                className="max-h-[64dvh] w-auto max-w-full object-contain rounded-md"
              />

              {filteredGallery.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % filteredGallery.length
                    )
                  }
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-5 z-10 min-w-[42px] min-h-[42px] p-2.5 rounded-full bg-[#292522]/90 hover:bg-[#5B202B] text-[#F6F1E8] border border-[#B8955E]/45 cursor-pointer transition-colors flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="px-4 sm:px-5 py-3 bg-[#292522] border-t border-[#E4D8C9]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs text-[#E8DDD0] shrink-0">
              <span>{activeLightboxItem.subtitle}</span>
              <span className="text-[#B8955E] font-medium shrink-0">
                Swipe or use arrow keys to browse
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
