'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

export const FaqAccordionClient: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  return (
    <div className="space-y-3.5">
      {HOTEL_CONFIG.verifiedFaqs.map((faq, idx) => {
        const isOpen = openFaqIndex === idx;
        return (
          <div
            key={idx}
            className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
              className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8F5] transition-colors"
            >
              <span className="text-sm sm:text-base font-semibold text-[#1C2420]">
                {faq.q}
              </span>
              <span
                className={`w-7 h-7 rounded-full bg-[#F3EFEA] text-[#1B3B2B] flex items-center justify-center shrink-0 transition-transform ${
                  isOpen ? 'rotate-180 bg-[#1B3B2B] text-white' : ''
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-[#4A5550] leading-relaxed border-t border-[#F3EFEA]">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
