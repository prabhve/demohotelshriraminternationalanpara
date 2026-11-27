'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { HOTEL_CONFIG, GalleryPhotoItem } from '../config/hotelConfig';

const GALLERY_CATEGORIES = [
  'All',
  'Exterior',
  'Guest Rooms',
  'Dining',
  'Facilities',
];

export const PhotoGalleryClient: React.FC = () => {
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredGallery: GalleryPhotoItem[] =
    galleryCategory === 'All'
      ? HOTEL_CONFIG.galleryPhotos
      : HOTEL_CONFIG.galleryPhotos.filter(
          (item) => item.category === galleryCategory
        );

  useEffect(() => {
    if (lightboxIndex === null) return;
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
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
            Hotel Photo Gallery
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            Explore Hotel Shri Ram International, Anpara
          </h2>
          <p className="text-sm sm:text-base text-[#4A5550] mt-2.5 leading-relaxed">
            Browse authentic photographs of our building exterior at Auri More, the Platinum Cafe entrance canopy, furnished guest rooms, Hills Bar & Lounge, and our indoor banquet hall.
          </p>
        </div>

        {/* Gallery Category Filter */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setGalleryCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                galleryCategory === cat
                  ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                  : 'bg-white text-[#4A5550] border-[#D5CFC4] hover:text-[#1C2420]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid using next/image */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGallery.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setLightboxIndex(idx)}
            className="group bg-white border border-[#E5E0D8] hover:border-[#C5A059] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs cursor-pointer transition-colors"
          >
            <div className="relative h-64 bg-[#14291E] overflow-hidden">
              <Image
                src={item.src}
                alt={item.title}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 left-3 text-xs font-medium text-white bg-black/55 px-2.5 py-1 rounded">
                {item.category}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(idx);
                }}
                aria-label={`Open ${item.title} in lightbox`}
                className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/70 hover:bg-black/85 text-[#FAF8F5] text-xs font-medium rounded-lg border border-white/20 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>View Photo</span>
              </button>
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-[#1C2420]">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5550] mt-1.5 leading-relaxed">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal with Next / Previous Navigation */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-[#152D21] border border-[#C5A059]/40 rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-[#E6C98F]">
                  {activeLightboxItem.category} · {lightboxIndex + 1} /{' '}
                  {filteredGallery.length}
                </span>
                <h3 className="text-base font-semibold text-[#FAF8F5]">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="p-2 text-[#D5CFC4] hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative p-4 sm:p-6 bg-[#0F2218] flex items-center justify-center min-h-[320px] max-h-[72vh]">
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
                  className="absolute left-3 sm:left-5 z-10 p-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <Image
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                width={activeLightboxItem.width}
                height={activeLightboxItem.height}
                className="max-h-[64vh] w-auto object-contain rounded-lg"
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
                  className="absolute right-3 sm:right-5 z-10 p-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#11231A] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D5CFC4]">
              <span>{activeLightboxItem.subtitle}</span>
              <span className="text-[#E6C98F]">
                Hotel Shri Ram International, Anpara
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
