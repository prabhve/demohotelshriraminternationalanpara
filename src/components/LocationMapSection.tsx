import React from 'react';
import {
  MapPin,
  Navigation,
  Phone,
  ExternalLink,
  Compass,
  Train,
  Building2,
} from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

interface LocationMapSectionProps {
  lang?: 'en' | 'hi';
}

export const LocationMapSection: React.FC<LocationMapSectionProps> = ({
  lang = 'en',
}) => {
  return (
    <section
      id="location"
      className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
            {lang === 'hi' ? 'स्थान और दिशा-निर्देश' : 'Location & Connectivity'}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {lang === 'hi'
              ? 'औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा, सोनभद्र'
              : 'Find Us at Auri More, Near Anpara Police Station'}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
            {lang === 'hi'
              ? 'होटल श्री राम इंटरनेशनल राष्ट्रीय राजमार्ग-75 (औड़ी मोड़) पर अनपरा रेलवे स्टेशन से लगभग 1 किलोमीटर और अनपरा बस स्टैंड से 2 किलोमीटर की दूरी पर स्थित है।'
              : 'Conveniently located at Auri More along National Highway 75 next to Anpara Police Station, Hotel Shri Ram International is just 1.0 km from Anpara Railway Station and 2.0 km from Anpara Bus Stand.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Maps Embed */}
          <div className="lg:col-span-7 min-h-[420px] sm:min-h-[500px] rounded-xl overflow-hidden border border-[#E5E0D8] bg-white flex flex-col justify-between shadow-2xs">
            <div className="w-full h-[380px] lg:flex-1 flex flex-col">
              <iframe
                title="Hotel Shri Ram International Anpara Google Map"
                src="https://www.google.com/maps?q=24.2076875,82.7676875&hl=en&z=16&output=embed"
                className="w-full flex-1 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-[#E5E0D8] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5550]">
                <span className="font-semibold text-[#1C2420] text-sm">
                  {HOTEL_CONFIG.name}
                </span>
                <a
                  href={HOTEL_CONFIG.contact.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1B3B2B] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#4A5550]">
                {lang === 'hi'
                  ? HOTEL_CONFIG.address.hindiFull
                  : HOTEL_CONFIG.address.full}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>
                    {lang === 'hi' ? 'दिशा-निर्देश प्राप्त करें' : 'Get Directions'}
                  </span>
                </a>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1B3B2B]" />
                  <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Nearby Landmarks & Distances */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-7 shadow-2xs">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E5E0D8]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1B3B2B] uppercase tracking-wider">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'प्रमुख स्थानों से दूरी'
                      : 'Nearby Landmarks & Transit'}
                  </span>
                </div>
                <span className="text-xs text-[#4A5550]">Anpara, Sonbhadra</span>
              </div>

              <div className="space-y-3">
                {HOTEL_CONFIG.verifiedProximity.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] rounded-lg transition-colors flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#E5E0D8] text-[#1B3B2B] flex items-center justify-center shrink-0 mt-0.5">
                        {item.category.includes('Rail') ? (
                          <Train className="w-4 h-4" />
                        ) : item.category.includes('Civic') ? (
                          <MapPin className="w-4 h-4" />
                        ) : (
                          <Building2 className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-[#1C2420]">
                          {lang === 'hi' ? item.hindiLandmark : item.landmark}
                        </p>
                        <p className="text-xs text-[#4A5550] mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-[#1B3B2B] tabular-nums">
                        {item.distance}
                      </p>
                      <p className="text-[11px] text-[#4A5550] tabular-nums">
                        {item.driveTime}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
