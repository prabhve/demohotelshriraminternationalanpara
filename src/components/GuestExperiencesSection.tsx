'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Utensils,
  Building2,
  MapPin,
  ExternalLink,
  MessageSquarePlus,
  ShieldCheck,
} from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';
import {
  KNOWN_PROPERTY_SOURCES,
  PUBLIC_REVIEW_DIRECTORIES,
} from '../data/hotel';

export interface GuestFeedbackHighlight {
  id: string;
  sourcePlatform: string;
  hindiSourcePlatform: string;
  sourceUrl: string;
  platformRatingLabel: string;
  category: 'stay' | 'dining' | 'location';
  categoryLabel: string;
  hindiCategoryLabel: string;
  heading: string;
  hindiHeading: string;
  summaryText: string;
  hindiSummaryText: string;
  linkLabel: string;
  hindiLinkLabel: string;
}

const GUEST_FEEDBACK_HIGHLIGHTS: GuestFeedbackHighlight[] = [
  {
    id: 'highlight-google-hotels-maps',
    sourcePlatform: 'Google Maps & Google Hotels',
    hindiSourcePlatform: 'गूगल मैप्स एवं गूगल होटल्स',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    platformRatingLabel: '~3.7 / 5 (859–862 Reviews Across Snapshots)',
    category: 'location',
    categoryLabel: 'Location & Highway Access',
    hindiCategoryLabel: 'स्थान और राजमार्ग कनेक्टिविटी',
    heading: 'Accessible Auri More Location Along NH-75 Near Police Station',
    hindiHeading: 'औड़ी मोड़ (एनएच-75) पुलिस स्टेशन के पास सुविधाजनक स्थान',
    summaryText:
      'Public listings on Google Maps and Google Hotels record an average rating of ~3.7/5 across 859 to 862 public reviews for the Auri More, NH-75 property, highlighting its accessible highway frontage, on-site parking, and proximity to Chandra Shekhar Azad Eco Park, Bina (~10–11 min drive).',
    hindiSummaryText:
      'गूगल मैप्स और गूगल होटल्स पर औड़ी मोड़, एनएच-75 स्थित होटल के लिए लगभग 3.7/5 (~859–862 समीक्षाएं) दर्ज हैं।',
    linkLabel: 'View Google Maps Profile',
    hindiLinkLabel: 'गूगल मैप्स प्रोफाइल देखें',
  },
  {
    id: 'highlight-justdial',
    sourcePlatform: 'Justdial Sonbhadra Directory',
    hindiSourcePlatform: 'जस्टडायल सोनभद्र डायरेक्टरी',
    sourceUrl: KNOWN_PROPERTY_SOURCES.justdial.url,
    platformRatingLabel: '3.7 / 5 (851 Indexed Ratings)',
    category: 'dining',
    categoryLabel: 'Dining & Function Availability',
    hindiCategoryLabel: 'डाइनिंग और समारोह सुविधा',
    heading: 'Indexed Regional Directory Profile for Stay, Dining & Functions',
    hindiHeading: 'ठहराव, डाइनिंग और समारोहों के लिए क्षेत्रीय डायरेक्टरी प्रोफाइल',
    summaryText:
      'In Justdial’s Sonbhadra directory listing, Hotel Sriram International (Anpara) holds a 3.7/5 rating across 851 ratings and is indexed among regional properties with restaurant and function availability.',
    hindiSummaryText:
      'जस्टडायल सोनभद्र डायरेक्टरी में होटल श्री राम इंटरनेशनल (अनपरा) को 851 रेटिंग्स के आधार पर 3.7/5 रेटिंग प्राप्त है।',
    linkLabel: 'View Justdial Listing',
    hindiLinkLabel: 'जस्टडायल पर लिस्टिंग देखें',
  },
  {
    id: 'highlight-google-hotels-stay',
    sourcePlatform: 'Google Hotels Entity Profile',
    hindiSourcePlatform: 'गूगल होटल्स प्रोफाइल',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    platformRatingLabel: 'Verified Property Amenities & Timings',
    category: 'stay',
    categoryLabel: 'Rooms & Property Facilities',
    hindiCategoryLabel: 'कमरे और परिसर सुविधाएं',
    heading: '40 Air-Conditioned Rooms with Elevator, Wi-Fi & 24-Hour Front Desk',
    hindiHeading: 'लिफ्ट, वाई-फाई और 24 घंटे फ्रंट डेस्क के साथ 40 वातानुकूलित कमरे',
    summaryText:
      'Google Hotels indexes our check-in at 11:00 AM and check-out at 11:30 AM along with core property amenities including air-conditioned guest rooms, complimentary Wi-Fi, free on-site parking, elevator access, room service, laundry service, and a 24-hour front desk.',
    hindiSummaryText:
      'गूगल होटल्स पर चेक-इन 11:00 AM, चेक-आउट 11:30 AM तथा वातानुकूलित कमरे, वाई-फाई, पार्किंग, लिफ्ट और 24 घंटे फ्रंट डेस्क सूचीबद्ध हैं।',
    linkLabel: 'View on Google Hotels',
    hindiLinkLabel: 'गूगल होटल्स पर देखें',
  },
  {
    id: 'highlight-tripadvisor',
    sourcePlatform: 'Tripadvisor Anpara (d13576408)',
    hindiSourcePlatform: 'ट्रिपएडवाइजर अनपरा',
    sourceUrl: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    platformRatingLabel: 'Listed Property · 0 Written Reviews',
    category: 'stay',
    categoryLabel: 'Tripadvisor Directory Record',
    hindiCategoryLabel: 'ट्रिपएडवाइजर रिकॉर्ड',
    heading: 'Listed Anpara Hospitality Property Inviting First Guest Reviews',
    hindiHeading: 'ट्रिपएडवाइजर पर सूचीबद्ध अनपरा होटल प्रोफाइल',
    summaryText:
      'Hotel Shri Ram International is cataloged on Tripadvisor under Anpara, Sonbhadra District (Auri More, Near Police Station, 231225). No written reviews are posted on Tripadvisor yet — guests who have stayed with us are welcome to share their honest feedback.',
    hindiSummaryText:
      'होटल श्री राम इंटरनेशनल ट्रिपएडवाइजर पर अनपरा, जिला सोनभद्र के अंतर्गत सूचीबद्ध है। यहाँ ठहर चुके मेहमान अपनी समीक्षा साझा कर सकते हैं।',
    linkLabel: 'View on Tripadvisor',
    hindiLinkLabel: 'ट्रिपएडवाइजर पर लिस्टिंग देखें',
  },
];

interface GuestExperiencesSectionProps {
  lang?: 'en' | 'hi';
}

export const GuestExperiencesSection: React.FC<GuestExperiencesSectionProps> = ({
  lang = 'en',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'stay' | 'dining' | 'location'
  >('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const filteredHighlights = useMemo(() => {
    return GUEST_FEEDBACK_HIGHLIGHTS.filter((item) =>
      selectedCategory === 'all' ? true : item.category === selectedCategory
    );
  }, [selectedCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const totalSlides = filteredHighlights.length;
  const safeIndex =
    totalSlides > 0 ? Math.min(activeIndex, totalSlides - 1) : 0;
  const activeItem = filteredHighlights[safeIndex];
  const nextIndex = totalSlides > 1 ? (safeIndex + 1) % totalSlides : -1;
  const secondaryItem = nextIndex !== -1 ? filteredHighlights[nextIndex] : null;

  const handlePrev = () => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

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
      totalSlides <= 1
    ) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const renderCategoryIcon = (
    category: GuestFeedbackHighlight['category']
  ) => {
    switch (category) {
      case 'dining':
        return <Utensils className="w-4 h-4 text-[#5B202B] shrink-0" />;
      case 'location':
        return <MapPin className="w-4 h-4 text-[#5B202B] shrink-0" />;
      default:
        return <Building2 className="w-4 h-4 text-[#5B202B] shrink-0" />;
    }
  };

  const renderHighlightCard = (
    item: GuestFeedbackHighlight,
    isPrimary: boolean
  ) => (
    <article
      key={item.id}
      className={`bg-[#FFFFFF] border rounded-xl p-5 sm:p-7 flex flex-col justify-between transition-colors w-full ${
        isPrimary
          ? 'border-[#B8955E] shadow-xs'
          : 'border-[#E4D8C9] opacity-95'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-4 border-b border-[#E4D8C9] text-xs text-[#5C554E]">
          <div className="flex items-center gap-2">
            {renderCategoryIcon(item.category)}
            <span className="font-semibold text-[#292522]">
              {lang === 'hi' ? item.hindiCategoryLabel : item.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[#5B202B] font-semibold">
            <Star className="w-3.5 h-3.5 fill-[#B8955E] text-[#B8955E] shrink-0" />
            <span>{item.platformRatingLabel}</span>
          </div>
        </div>

        <h3
          className="text-fluid-card font-semibold text-[#292522] mb-2.5"
          style={{
            fontFamily:
              "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
          }}
        >
          {lang === 'hi' ? item.hindiHeading : item.heading}
        </h3>

        <p className="text-sm sm:text-base text-[#5C554E] leading-relaxed">
          {lang === 'hi' ? item.hindiSummaryText : item.summaryText}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E4D8C9] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#73745F]">
          Source: {lang === 'hi' ? item.hindiSourcePlatform : item.sourcePlatform}
        </span>

        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline shrink-0 py-1"
        >
          <span>{lang === 'hi' ? item.hindiLinkLabel : item.linkLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );

  return (
    <section
      id="reviews"
      className="sri-section bg-[#E8DDD0]/50 border-b border-[#E4D8C9]"
    >
      <div className="sri-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
              {lang === 'hi'
                ? 'सार्वजनिक डायरेक्टरी रेटिंग्स एवं समीक्षाएं'
                : 'Source-Attributed Public Ratings & Directory Profiles'}
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#292522]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              {lang === 'hi'
                ? 'गूगल होटल्स, जस्टडायल और ट्रिपएडवाइजर पर सार्वजनिक रिकॉर्ड'
                : 'Public Reputation & Verified Directory References'}
            </h2>
            <p className="text-fluid-body text-[#5C554E] mt-2.5">
              {lang === 'hi'
                ? 'हम बिना किसी काल्पनिक प्रशंसापत्र के प्रत्येक प्लेटफॉर्म की वास्तविक सार्वजनिक रेटिंग अलग-अलग प्रदर्शित करते हैं।'
                : 'We never merge review counts across platforms or publish fabricated guest quotes. Each public directory rating below is attributed directly to its source snapshot.'}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFFFF] border border-[#E4D8C9] rounded-md self-start lg:self-auto"
            role="tablist"
            aria-label="Filter public directory highlights"
          >
            {(
              [
                { id: 'all', label: 'All Sources', hi: 'सभी स्रोत' },
                { id: 'stay', label: 'Stay & Facilities', hi: 'कमरे व सुविधाएं' },
                { id: 'dining', label: 'Dining & Events', hi: 'डाइनिंग' },
                { id: 'location', label: 'Location', hi: 'स्थान' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`min-h-[38px] px-3 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#5B202B] text-[#F6F1E8] shadow-2xs'
                    : 'text-[#5C554E] hover:text-[#292522]'
                }`}
              >
                {lang === 'hi' ? tab.hi : tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Source-Attributed Public Directory Cards (Google Hotels/Maps, Justdial, Tripadvisor) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {PUBLIC_REVIEW_DIRECTORIES.map((dir) => (
            <div
              key={dir.id}
              className="p-5 sm:p-6 bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl flex flex-col justify-between gap-4 transition-colors shadow-2xs"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E4D8C9]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B]">
                    <Star className="w-4 h-4 fill-[#B8955E] text-[#B8955E] shrink-0" />
                    <span>{dir.platformName}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#F6F1E8] border border-[#E4D8C9] text-[11px] font-semibold text-[#5C554E]">
                    Public Listing
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <p
                    className="text-xl sm:text-2xl font-semibold text-[#292522] tabular-nums"
                    style={{
                      fontFamily:
                        "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {dir.reportedRating}
                  </p>
                  <p className="text-xs font-semibold text-[#5B202B] tabular-nums">
                    {dir.reportedReviewCountNote}
                  </p>
                </div>

                <p className="text-xs text-[#5C554E] mt-2.5 leading-relaxed">
                  {lang === 'hi'
                    ? dir.hindiSummaryDescription
                    : dir.summaryDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E4D8C9] flex flex-wrap items-center justify-between gap-2">
                <a
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B202B] hover:underline py-1"
                >
                  <span>{dir.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                {dir.secondaryUrl && dir.secondaryUrlLabel && (
                  <a
                    href={dir.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#73745F] hover:text-[#5B202B] hover:underline py-1"
                  >
                    <span>{dir.secondaryUrlLabel}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Public Directory Reference Strip (Bharatibiz & Restaurant Guru + Star Badge Disambiguation) */}
        <div className="mb-10 p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#5C554E]">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#5B202B] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#292522]">
                Classification &amp; Directory Note:
              </strong>{' '}
              While Google Hotels displays an automated &ldquo;5-star
              hotel&rdquo; label on its entity snippet, no official Ministry of
              Tourism star classification certificate is claimed. Additional
              regional records are indexed on{' '}
              <a
                href={HOTEL_CONFIG.ratingsAndSources.bharatibiz.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5B202B] font-semibold underline"
              >
                Bharatibiz (05446 274 049)
              </a>{' '}
              and{' '}
              <a
                href={HOTEL_CONFIG.ratingsAndSources.restaurantGuru.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5B202B] font-semibold underline"
              >
                Restaurant Guru Anpara
              </a>
              .
            </p>
          </div>
        </div>

        {/* Touch-Friendly Responsive Carousel */}
        {activeItem && (
          <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <div
              className={`grid grid-cols-1 ${
                secondaryItem ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-3xl'
              } gap-5 sm:gap-6 items-stretch`}
            >
              {renderHighlightCard(activeItem, true)}
              {secondaryItem && (
                <div className="hidden md:flex items-stretch">
                  {renderHighlightCard(secondaryItem, false)}
                </div>
              )}
            </div>

            {totalSlides > 1 && (
              <div className="mt-6 flex items-center justify-between gap-4">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Guest review highlights navigation"
                >
                  {filteredHighlights.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeIndex}
                      aria-label={`Review highlight ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className="py-2 px-0.5 cursor-pointer flex items-center"
                    >
                      <span
                        className={`block h-2 rounded-xs transition-all ${
                          idx === safeIndex
                            ? 'w-8 bg-[#5B202B]'
                            : 'w-2.5 bg-[#C8BCA9] hover:bg-[#73745F]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous highlight"
                    className="min-w-[40px] min-h-[40px] p-2 rounded-md border border-[#E4D8C9] bg-[#FFFFFF] hover:bg-[#F6F1E8] text-[#292522] transition-colors cursor-pointer flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next highlight"
                    className="min-w-[40px] min-h-[40px] p-2 rounded-md border border-[#E4D8C9] bg-[#FFFFFF] hover:bg-[#F6F1E8] text-[#292522] transition-colors cursor-pointer flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Guest Review Request Section (Phase 10 Requirement) */}
        <div className="mt-10 p-6 sm:p-8 bg-[#292522] text-[#F6F1E8] border border-[#B8955E]/40 rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#B8955E]">
              <MessageSquarePlus className="w-4 h-4 shrink-0" />
              <span>Guest Review Invitation · Authentic Feedback</span>
            </div>
            <h3
              className="text-xl sm:text-2xl font-semibold text-[#F6F1E8]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              Have You Stayed, Dined, or Attended an Event With Us in Anpara?
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDD0]/90 leading-relaxed">
              We invite real guests who have visited Hotel Shri Ram
              International at Auri More, Near Police Station, NH-75, Anpara to
              share their genuine experience on Google Maps or post one of the
              first written reviews on our Tripadvisor Anpara page.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={KNOWN_PROPERTY_SOURCES.googleMaps.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#B8955E] hover:bg-[#A6834C] text-[#292522] text-xs font-semibold rounded-md transition-colors"
            >
              <span>Review on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            <a
              href={KNOWN_PROPERTY_SOURCES.tripadvisor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] border border-[#B8955E]/40 text-xs font-semibold rounded-md transition-colors"
            >
              <span>Review on Tripadvisor</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
