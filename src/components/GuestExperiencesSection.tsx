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
} from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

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
    id: 'highlight-location',
    sourcePlatform: 'Google Business Profile',
    hindiSourcePlatform: 'गूगल बिज़नेस प्रोफाइल',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.googleMaps.url,
    platformRatingLabel: 'Google Maps Public Listing',
    category: 'location',
    categoryLabel: 'Location & Accessibility',
    hindiCategoryLabel: 'स्थान और कनेक्टिविटी',
    heading: 'Convenient Auri More Location Near Anpara Railway Station',
    hindiHeading: 'औड़ी मोड़ और अनपरा रेलवे स्टेशन के पास सुविधाजनक स्थान',
    summaryText:
      'Guests frequently appreciate the hotel’s accessible location at Auri More near Anpara Police Station on NH-75, situated about 1.0 km from Anpara Railway Station with on-site vehicle parking.',
    hindiSummaryText:
      'मेहमान औड़ी मोड़ (अनपरा पुलिस स्टेशन के पास, एनएच-75) पर होटल की सुविधाजनक स्थिति, अनपरा रेलवे स्टेशन से लगभग 1 किमी की दूरी और ऑन-साइट पार्किंग की सराहना करते हैं।',
    linkLabel: 'View Google Reviews',
    hindiLinkLabel: 'गूगल मैप्स पर अतिथि समीक्षाएं देखें',
  },
  {
    id: 'highlight-dining',
    sourcePlatform: 'Justdial Anpara',
    hindiSourcePlatform: 'जस्टडायल अनपरा',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.justdial.url,
    platformRatingLabel: 'Justdial Anpara Directory',
    category: 'dining',
    categoryLabel: 'In-House Restaurant & Dining',
    hindiCategoryLabel: 'इन-हाउस रेस्तरां और भोजन',
    heading: 'Freshly Prepared Multicuisine Meals & In-House Lounge',
    hindiHeading: 'ताज़ा मल्टी-कुज़ीन भोजन और इन-हाउस डाइनिंग',
    summaryText:
      'Visitors dining at the hotel highlight the variety of North Indian vegetarian and non-vegetarian dishes, generous portions, and the convenience of having an on-site restaurant, Platinum Cafe, and Hills Bar in Anpara.',
    hindiSummaryText:
      'होटल में भोजन करने वाले मेहमान उत्तर भारतीय शाकाहारी और मांसाहारी व्यंजनों की विविधता और इन-हाउस रेस्तरां की सुविधा की प्रशंसा करते हैं।',
    linkLabel: 'View Justdial Listing',
    hindiLinkLabel: 'जस्टडायल पर अतिथि समीक्षाएं देखें',
  },
  {
    id: 'highlight-rooms',
    sourcePlatform: 'Google Business Profile',
    hindiSourcePlatform: 'गूगल बिज़नेस प्रोफाइल',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.googleMaps.url,
    platformRatingLabel: 'Google Maps Public Listing',
    category: 'stay',
    categoryLabel: 'Rooms & Business Stays',
    hindiCategoryLabel: 'कमरे और व्यावसायिक ठहराव',
    heading: 'Practical Air-Conditioned Rooms for Business & Family Visits',
    hindiHeading: 'व्यावसायिक और पारिवारिक यात्राओं के लिए वातानुकूलित कमरे',
    summaryText:
      'Travellers visiting Anpara Thermal Power Station, Renusagar, and nearby industrial projects value the 40 air-conditioned rooms across three floors, elevator access, backup generator, and attentive front-desk assistance.',
    hindiSummaryText:
      'अनपरा थर्मल पावर स्टेशन और आसपास के औद्योगिक क्षेत्रों में आने वाले यात्री वातानुकूलित कमरों, लिफ्ट और फ्रंट-डेस्क सहयोग को उपयोगी मानते हैं।',
    linkLabel: 'View Google Reviews',
    hindiLinkLabel: 'गूगल मैप्स पर अतिथि समीक्षाएं देखें',
  },
  {
    id: 'highlight-tripadvisor',
    sourcePlatform: 'Tripadvisor',
    hindiSourcePlatform: 'ट्रिपएडवाइजर',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.tripadvisor.url,
    platformRatingLabel: 'Tripadvisor Listed Property',
    category: 'stay',
    categoryLabel: 'Regional Hospitality',
    hindiCategoryLabel: 'क्षेत्रीय आतिथ्य',
    heading: 'Established Hotel & Banquet Destination in Anpara, Sonbhadra',
    hindiHeading: 'अनपरा, सोनभद्र में स्थापित होटल एवं बैंक्वेट गंतव्य',
    summaryText:
      'Recognized across regional travel directories as an established three-storey hospitality property offering 40 guest rooms, indoor banquet facilities, and direct NH-75 highway connectivity.',
    hindiSummaryText:
      '40 अतिथि कमरों, इनडोर बैंक्वेट हॉल और सीधी राजमार्ग कनेक्टिविटी के साथ अनपरा में एक स्थापित तीन मंजिला होटल।',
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
          {lang === 'hi' ? item.hindiSourcePlatform : item.sourcePlatform}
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
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
              {lang === 'hi'
                ? 'अतिथि अनुभव एवं सार्वजनिक डायरेक्टरी'
                : 'Guest Impressions & Public Listings'}
            </p>
            <h2
              className="text-fluid-section font-semibold text-[#292522]"
              style={{
                fontFamily:
                  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              }}
            >
              {lang === 'hi'
                ? 'मेहमानों की राय और सार्वजनिक समीक्षाएं'
                : 'What Guests Value About Staying With Us'}
            </h2>
            <p className="text-fluid-body text-[#5C554E] mt-2.5">
              {lang === 'hi'
                ? 'गूगल मैप्स, जस्टडायल और ट्रिपएडवाइजर पर होटल श्री राम इंटरनेशनल की सार्वजनिक समीक्षाएं देखें।'
                : 'We believe in transparent hospitality without fabricated testimonials. Explore verified guest feedback themes below or read live public reviews directly on Google Maps, Justdial, and Tripadvisor.'}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFFFF] border border-[#E4D8C9] rounded-md self-start lg:self-auto"
            role="tablist"
            aria-label="Filter guest review highlights"
          >
            {(
              [
                { id: 'all', label: 'All Highlights', hi: 'सभी' },
                { id: 'stay', label: 'Rooms & Stay', hi: 'कमरे' },
                { id: 'dining', label: 'Dining', hi: 'डाइनिंग' },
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

        {/* Direct External Review Links Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
          <a
            href={HOTEL_CONFIG.ratingsAndSources.googleMaps.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl flex items-center justify-between gap-4 transition-colors group shadow-2xs"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B202B]">
                <Star className="w-4 h-4 fill-[#B8955E] text-[#B8955E] shrink-0" />
                <span className="truncate">Google Business Profile</span>
              </div>
              <p className="text-sm font-semibold text-[#292522] mt-1">
                View Google Reviews
              </p>
              <p className="text-xs text-[#5C554E] mt-0.5 truncate">
                Auri More, Near Police Station, Anpara
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#73745F] group-hover:text-[#5B202B] shrink-0" />
          </a>

          <a
            href={HOTEL_CONFIG.ratingsAndSources.justdial.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl flex items-center justify-between gap-4 transition-colors group shadow-2xs"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B202B]">
                <Star className="w-4 h-4 fill-[#B8955E] text-[#B8955E] shrink-0" />
                <span className="truncate">Justdial Anpara</span>
              </div>
              <p className="text-sm font-semibold text-[#292522] mt-1">
                View Justdial Reviews
              </p>
              <p className="text-xs text-[#5C554E] mt-0.5 truncate">
                Hotel Sriram International, Anpara
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#73745F] group-hover:text-[#5B202B] shrink-0" />
          </a>

          <a
            href={HOTEL_CONFIG.ratingsAndSources.tripadvisor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:col-span-2 lg:col-span-1 p-4 sm:p-5 bg-[#FFFFFF] border border-[#E4D8C9] hover:border-[#B8955E] rounded-xl flex items-center justify-between gap-4 transition-colors group shadow-2xs"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B202B]">
                <Star className="w-4 h-4 fill-[#B8955E] text-[#B8955E] shrink-0" />
                <span className="truncate">Tripadvisor</span>
              </div>
              <p className="text-sm font-semibold text-[#292522] mt-1">
                View Tripadvisor Listing
              </p>
              <p className="text-xs text-[#5C554E] mt-0.5 truncate">
                Anpara, Sonbhadra District
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#73745F] group-hover:text-[#5B202B] shrink-0" />
          </a>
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
      </div>
    </section>
  );
};
