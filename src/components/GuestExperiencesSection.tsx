'use client';

import React, { useState, useEffect, useMemo } from 'react';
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
  themeScore: number;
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
    platformRatingLabel: 'Approx. 3.7 / 5 on Google Maps',
    themeScore: 4.4,
    category: 'location',
    categoryLabel: 'Location & Accessibility',
    hindiCategoryLabel: 'स्थान और कनेक्टिविटी',
    heading: 'Convenient Auri More Location Near Anpara Railway Station',
    hindiHeading: 'औड़ी मोड़ और अनपरा रेलवे स्टेशन के पास सुविधाजनक स्थान',
    summaryText:
      'Guests frequently appreciate the hotel’s accessible location at Auri More near Anpara Police Station on NH-75, situated about 1.0 km from Anpara Railway Station with on-site vehicle parking.',
    hindiSummaryText:
      'मेहमान औड़ी मोड़ (अनपरा पुलिस स्टेशन के पास, एनएच-75) पर होटल की सुविधाजनक स्थिति, अनपरा रेलवे स्टेशन से लगभग 1 किमी की दूरी और ऑन-साइट पार्किंग की सराहना करते हैं।',
    linkLabel: 'View Guest Reviews on Google Maps',
    hindiLinkLabel: 'गूगल मैप्स पर अतिथि समीक्षाएं देखें',
  },
  {
    id: 'highlight-dining',
    sourcePlatform: 'Justdial Anpara',
    hindiSourcePlatform: 'जस्टडायल अनपरा',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.justdial.url,
    platformRatingLabel: 'Approx. 3.6 / 5 on Justdial',
    themeScore: 4.2,
    category: 'dining',
    categoryLabel: 'In-House Restaurant & Dining',
    hindiCategoryLabel: 'इन-हाउस रेस्तरां और भोजन',
    heading: 'Freshly Prepared Multicuisine Meals & Generous Portions',
    hindiHeading: 'ताज़ा मल्टी-कुज़ीन भोजन और इन-हाउस डाइनिंग',
    summaryText:
      'Visitors dining at the hotel highlight the variety of North Indian vegetarian and non-vegetarian dishes, generous portion sizes, and the convenience of having an on-site restaurant and lounge in Anpara.',
    hindiSummaryText:
      'होटल में भोजन करने वाले मेहमान उत्तर भारतीय शाकाहारी और मांसाहारी व्यंजनों की विविधता और इन-हाउस रेस्तरां की सुविधा की प्रशंसा करते हैं।',
    linkLabel: 'View Guest Reviews on Justdial',
    hindiLinkLabel: 'जस्टडायल पर अतिथि समीक्षाएं देखें',
  },
  {
    id: 'highlight-rooms',
    sourcePlatform: 'Google Business Profile',
    hindiSourcePlatform: 'गूगल बिज़नेस प्रोफाइल',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.googleMaps.url,
    platformRatingLabel: 'Approx. 3.7 / 5 on Google Maps',
    themeScore: 4.0,
    category: 'stay',
    categoryLabel: 'Rooms & Business Stays',
    hindiCategoryLabel: 'कमरे और व्यावसायिक ठहराव',
    heading: 'Practical Air-Conditioned Rooms for Business & Family Visits',
    hindiHeading: 'व्यावसायिक और पारिवारिक यात्राओं के लिए वातानुकूलित कमरे',
    summaryText:
      'Travellers visiting Anpara Thermal Power Station, Renusagar, and nearby industrial projects value the air-conditioned rooms, attached bathrooms, elevator access, and front-desk assistance.',
    hindiSummaryText:
      'अनपरा थर्मल पावर स्टेशन और आसपास के औद्योगिक क्षेत्रों में आने वाले यात्री वातानुकूलित कमरों, लिफ्ट और फ्रंट-डेस्क सहयोग को उपयोगी मानते हैं।',
    linkLabel: 'View Guest Reviews on Google Maps',
    hindiLinkLabel: 'गूगल मैप्स पर अतिथि समीक्षाएं देखें',
  },
  {
    id: 'highlight-tripadvisor',
    sourcePlatform: 'Tripadvisor',
    hindiSourcePlatform: 'ट्रिपएडवाइजर',
    sourceUrl: HOTEL_CONFIG.ratingsAndSources.tripadvisor.url,
    platformRatingLabel: 'Tripadvisor Listed Property',
    themeScore: 4.0,
    category: 'stay',
    categoryLabel: 'Regional Hospitality',
    hindiCategoryLabel: 'क्षेत्रीय आतिथ्य',
    heading: 'Established Hotel & Banquet Destination in Anpara, Sonbhadra',
    hindiHeading: 'अनपरा, सोनभद्र में स्थापित होटल एवं बैंक्वेट गंतव्य',
    summaryText:
      'Recognized across regional travel directories as an established three-storey hospitality property offering 40 guest rooms, indoor banquet facilities, and direct highway connectivity.',
    hindiSummaryText:
      '40 अतिथि कमरों, इनडोर बैंक्वेट हॉल और सीधी राजमार्ग कनेक्टिविटी के साथ अनपरा में एक स्थापित तीन मंजिला होटल।',
    linkLabel: 'View Property Listing on Tripadvisor',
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

  const renderCategoryIcon = (
    category: GuestFeedbackHighlight['category']
  ) => {
    switch (category) {
      case 'dining':
        return <Utensils className="w-4 h-4 text-[#1B3B2B]" />;
      case 'location':
        return <MapPin className="w-4 h-4 text-[#1B3B2B]" />;
      default:
        return <Building2 className="w-4 h-4 text-[#1B3B2B]" />;
    }
  };

  const renderHighlightCard = (
    item: GuestFeedbackHighlight,
    isPrimary: boolean
  ) => (
    <article
      key={item.id}
      className={`bg-[#FAF8F5] border rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-opacity duration-150 ${
        isPrimary
          ? 'border-[#C5A059] shadow-xs'
          : 'border-[#E5E0D8] opacity-95'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E5E0D8] text-xs text-[#4A5550]">
          <div className="flex items-center gap-2">
            {renderCategoryIcon(item.category)}
            <span className="font-medium text-[#1C2420]">
              {lang === 'hi' ? item.hindiCategoryLabel : item.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[#1B3B2B] font-semibold tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
            <span>{item.platformRatingLabel}</span>
          </div>
        </div>

        <h3
          className="text-xl sm:text-2xl font-semibold text-[#1C2420] mb-3"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {lang === 'hi' ? item.hindiHeading : item.heading}
        </h3>

        <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
          {lang === 'hi' ? item.hindiSummaryText : item.summaryText}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#4A5550]">
          {lang === 'hi' ? item.hindiSourcePlatform : item.sourcePlatform}
        </span>

        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] hover:underline shrink-0"
        >
          <span>{lang === 'hi' ? item.hindiLinkLabel : item.linkLabel}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );

  return (
    <section
      id="reviews"
      className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
              {lang === 'hi'
                ? 'अतिथि समीक्षाएं एवं रेटिंग'
                : 'Guest Reviews & Public Ratings'}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {lang === 'hi'
                ? 'मेहमानों की राय और सार्वजनिक रेटिंग'
                : 'What Guests Appreciate About Staying With Us'}
            </h2>
            <p className="text-sm sm:text-base text-[#4A5550] mt-2.5 leading-relaxed">
              {lang === 'hi'
                ? 'गूगल मैप्स (लगभग 3.7/5), जस्टडायल और ट्रिपएडवाइजर पर होटल श्री राम इंटरनेशनल की सार्वजनिक रेटिंग और अतिथि समीक्षाएं देखें।'
                : 'Hotel Shri Ram International holds an average rating of approximately 3.7 / 5 on Google Maps and 3.6 / 5 on Justdial. Explore guest feedback highlights below or read live reviews directly on Google Maps, Justdial, and Tripadvisor.'}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#F3EFEA] border border-[#E5E0D8] rounded-lg self-start lg:self-auto">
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
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-white text-[#1C2420] shadow-2xs font-semibold'
                    : 'text-[#4A5550] hover:text-[#1C2420]'
                }`}
              >
                {lang === 'hi' ? tab.hi : tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Attributed External Review Links Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <a
            href={HOTEL_CONFIG.ratingsAndSources.googleMaps.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] rounded-xl flex items-center justify-between gap-4 transition-colors group"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B]">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                <span>Google Business Profile</span>
              </div>
              <p className="text-sm font-semibold text-[#1C2420] mt-1">
                Approx. {HOTEL_CONFIG.ratingsAndSources.googleMaps.rating} Rating
              </p>
              <p className="text-xs text-[#4A5550] mt-0.5">
                {lang === 'hi'
                  ? 'गूगल मैप्स पर समीक्षाएं पढ़ें'
                  : 'View Guest Reviews on Google Maps'}
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#4A5550] group-hover:text-[#1B3B2B] shrink-0" />
          </a>

          <a
            href={HOTEL_CONFIG.ratingsAndSources.justdial.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] rounded-xl flex items-center justify-between gap-4 transition-colors group"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B]">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                <span>Justdial Anpara</span>
              </div>
              <p className="text-sm font-semibold text-[#1C2420] mt-1">
                Approx. {HOTEL_CONFIG.ratingsAndSources.justdial.rating} Rating
              </p>
              <p className="text-xs text-[#4A5550] mt-0.5">
                {lang === 'hi'
                  ? 'जस्टडायल पर अतिथि समीक्षाएं देखें'
                  : 'View Guest Reviews on Justdial'}
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#4A5550] group-hover:text-[#1B3B2B] shrink-0" />
          </a>

          <a
            href={HOTEL_CONFIG.ratingsAndSources.tripadvisor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] rounded-xl flex items-center justify-between gap-4 transition-colors group"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B]">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                <span>Tripadvisor</span>
              </div>
              <p className="text-sm font-semibold text-[#1C2420] mt-1">
                Anpara, Sonbhadra Listing
              </p>
              <p className="text-xs text-[#4A5550] mt-0.5">
                {lang === 'hi'
                  ? 'ट्रिपएडवाइजर पर होटल देखें'
                  : 'View Guest Reviews on Tripadvisor'}
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#4A5550] group-hover:text-[#1B3B2B] shrink-0" />
          </a>
        </div>

        {/* Responsive Carousel */}
        {activeItem && (
          <div>
            <div
              className={`grid grid-cols-1 ${
                secondaryItem ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
              } gap-6 items-stretch`}
            >
              {renderHighlightCard(activeItem, true)}
              {secondaryItem && (
                <div className="hidden lg:flex items-stretch">
                  {renderHighlightCard(secondaryItem, false)}
                </div>
              )}
            </div>

            {totalSlides > 1 && (
              <div className="mt-6 flex items-center justify-between gap-4">
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Guest review highlights navigation"
                >
                  {filteredHighlights.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeIndex}
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-8 bg-[#1B3B2B]'
                          : 'w-2.5 bg-[#D5CFC4] hover:bg-[#9BA69E]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous highlight"
                    className="p-2 rounded-lg border border-[#D5CFC4] bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next highlight"
                    className="p-2 rounded-lg border border-[#D5CFC4] bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] transition-colors cursor-pointer"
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
