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
      className="py-16 md:py-24 bg-[#F6F1E8] border-b border-[#E4D8C9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#5B202B] uppercase mb-2">
            {lang === 'hi' ? 'स्थान और दिशा-निर्देश' : 'Location & Connectivity'}
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#292522] leading-tight"
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            }}
          >
            {lang === 'hi'
              ? 'औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा, सोनभद्र'
              : 'Find Us at Auri More, Near Anpara Police Station'}
          </h2>
          <p className="text-sm sm:text-base text-[#5C554E] mt-3 leading-relaxed">
            {lang === 'hi'
              ? 'होटल श्री राम इंटरनेशनल राष्ट्रीय राजमार्ग-75 (औड़ी मोड़) पर अनपरा रेलवे स्टेशन से लगभग 1 किलोमीटर और अनपरा बस स्टैंड से 2 किलोमीटर की दूरी पर स्थित है।'
              : 'Conveniently located at Auri More along National Highway 75 adjacent to Anpara Police Station, Hotel Shri Ram International is just 1.0 km from Anpara Railway Station and 2.0 km from Anpara Bus Stand (Coordinates: 24.2076875, 82.7676875).'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Maps Embed */}
          <div className="lg:col-span-7 min-h-[420px] sm:min-h-[520px] rounded-xl overflow-hidden border border-[#E4D8C9] bg-[#FFFFFF] flex flex-col justify-between shadow-2xs">
            <div className="w-full h-[380px] lg:flex-1 flex flex-col">
              <iframe
                title="Hotel Shri Ram International Anpara Google Map"
                src="https://www.google.com/maps?q=24.2076875,82.7676875&hl=en&z=16&output=embed"
                className="w-full flex-1 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-5 sm:p-6 bg-[#FFFFFF] border-t border-[#E4D8C9] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C554E]">
                <span className="font-semibold text-[#292522] text-sm">
                  {HOTEL_CONFIG.name} · Plus Code: {HOTEL_CONFIG.address.plusCode}
                </span>
                <a
                  href={HOTEL_CONFIG.contact.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5B202B] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#5C554E]">
                {lang === 'hi'
                  ? HOTEL_CONFIG.address.hindiFull
                  : HOTEL_CONFIG.address.full}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4.5 py-2.5 bg-[#5B202B] hover:bg-[#45161F] text-[#F6F1E8] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shadow-2xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#B8955E]" />
                  <span>
                    {lang === 'hi' ? 'दिशा-निर्देश प्राप्त करें' : 'Get Directions'}
                  </span>
                </a>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F6F1E8] hover:bg-[#E8DDD0] text-[#292522] border border-[#E4D8C9] text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#5B202B]" />
                  <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Nearby Landmarks & Distances */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFFFFF] border border-[#E4D8C9] rounded-xl p-6 sm:p-7 shadow-2xs">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E4D8C9]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5B202B] uppercase tracking-wider">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'प्रमुख स्थानों से दूरी'
                      : 'Verified Nearby Landmarks'}
                  </span>
                </div>
                <span className="text-xs text-[#73745F] font-medium">
                  Anpara, Sonbhadra
                </span>
              </div>

              <div className="space-y-3">
                {HOTEL_CONFIG.verifiedProximity.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#F6F1E8]/75 border border-[#E4D8C9] hover:border-[#B8955E] rounded-lg transition-colors flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-md bg-[#FFFFFF] border border-[#E4D8C9] text-[#5B202B] flex items-center justify-center shrink-0 mt-0.5">
                        {item.category.includes('Rail') ? (
                          <Train className="w-4 h-4" />
                        ) : item.category.includes('Civic') ? (
                          <MapPin className="w-4 h-4" />
                        ) : (
                          <Building2 className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-[#292522]">
                          {lang === 'hi' ? item.hindiLandmark : item.landmark}
                        </p>
                        <p className="text-xs text-[#5C554E] mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-[#5B202B] tabular-nums">
                        {item.distance}
                      </p>
                      <p className="text-[11px] text-[#73745F] tabular-nums">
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
