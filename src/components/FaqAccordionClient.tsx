'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

export const FaqAccordionClient: React.FC<{ lang?: 'en' | 'hi' }> = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  return (
    <div className="space-y-3.5">
      {HOTEL_CONFIG.verifiedFaqs.map((faq, idx) => {
        const isOpen = openFaqIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;
        return (
          <div
            key={idx}
            className="bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl overflow-hidden transition-colors"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
              className="w-full min-h-[54px] p-4 sm:p-5 text-left flex items-center justify-between gap-3.5 cursor-pointer hover:bg-[#F6F1E8]/60 transition-colors"
            >
              <span
                className="text-base sm:text-lg font-semibold text-[#292522]"
                style={{
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                }}
              >
                {faq.q}
              </span>
              <span
                className={`w-7 h-7 rounded-full bg-[#E8DDD0] text-[#5B202B] flex items-center justify-center shrink-0 transition-transform ${
                  isOpen ? 'rotate-180 bg-[#5B202B] text-[#F6F1E8]' : ''
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2.5 text-xs sm:text-sm text-[#5C554E] leading-relaxed border-t border-[#E4D8C9]/70"
              >
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
