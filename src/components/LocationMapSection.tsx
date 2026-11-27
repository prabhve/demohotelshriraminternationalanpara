import React, { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, ExternalLink, Compass } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig.ts';

interface LocationMapSectionProps {
  lang: 'en' | 'hi';
}

export const LocationMapSection: React.FC<LocationMapSectionProps> = ({
  lang,
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const position = {
    lat: HOTEL_CONFIG.coordinates.lat,
    lng: HOTEL_CONFIG.coordinates.lng,
  };

  return (
    <section
      id="location"
      className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-2">
            {lang === 'hi'
              ? 'सत्यापित स्थान और दिशा-निर्देश · एनएच-75 अनपरा'
              : 'Verified Property Coordinates · 24.2076875° N, 82.7676875° E'}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {lang === 'hi'
              ? 'औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा, सोनभद्र'
              : 'Conveniently Located at Auri More, Near Anpara Police Station'}
          </h2>
          <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
            {lang === 'hi'
              ? 'होटल श्री राम इंटरनेशनल राष्ट्रीय राजमार्ग-75 (औड़ी मोड़) पर अनपरा रेलवे स्टेशन से लगभग 1 किलोमीटर की दूरी पर स्थित है।'
              : 'Situated directly at Auri More along NH-75 next to Anpara Police Station, the hotel provides immediate road and rail access for visitors to Anpara Thermal Power Station, NCL coal projects, and the Sonbhadra–Singrauli industrial region.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-7 min-h-[380px] sm:min-h-[440px] rounded-xl overflow-hidden border border-[#E5E0D8] bg-[#F3EFEA] relative flex flex-col">
            {apiKey ? (
              <APIProvider apiKey={apiKey} region="IN" language={lang}>
                <div className="w-full h-[420px] lg:h-full">
                  <GoogleMap
                    defaultCenter={position}
                    defaultZoom={16}
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={[
                      'gmp_mcp_codeassist_v1_aistudio',
                    ]}
                    gestureHandling="cooperative"
                    className="w-full h-full"
                  >
                    <AdvancedMarker
                      position={position}
                      onClick={() => setInfoOpen(true)}
                      title={HOTEL_CONFIG.name}
                    >
                      <Pin
                        background="#1B3B2B"
                        borderColor="#C5A059"
                        glyphColor="#FAF8F5"
                      />
                    </AdvancedMarker>

                    {infoOpen && (
                      <InfoWindow
                        position={position}
                        onCloseClick={() => setInfoOpen(false)}
                      >
                        <div className="p-1 max-w-xs text-[#1C2420]">
                          <p className="font-semibold text-sm">
                            {HOTEL_CONFIG.name}
                          </p>
                          <p className="text-xs text-[#4A5550] mt-0.5">
                            {HOTEL_CONFIG.address.full}
                          </p>
                          <p className="text-xs font-mono text-[#1B3B2B] mt-1 tabular-nums">
                            24.2076875, 82.7676875
                          </p>
                          <a
                            href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B2B] underline mt-1.5"
                          >
                            <span>Get Directions</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </InfoWindow>
                    )}
                  </GoogleMap>
                </div>
              </APIProvider>
            ) : (
              <div className="w-full h-[420px] lg:h-full flex flex-col">
                <iframe
                  title="Hotel Shri Ram International Anpara Exact Map Location"
                  src="https://www.google.com/maps?q=24.2076875,82.7676875&hl=en&z=16&output=embed"
                  className="w-full flex-1 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="px-4 py-2.5 bg-[#FAF8F5] border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5550]">
                  <span className="font-mono tabular-nums">
                    Pin: 24.2076875° N, 82.7676875° E (Auri More, Anpara)
                  </span>
                  <a
                    href={HOTEL_CONFIG.contact.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1B3B2B] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Open Official Google Maps Listing</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Verified Address, Nearby Landmarks & Navigation Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#1B3B2B] mb-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Confirmed Property Address</span>
                </div>
                <h3 className="text-lg font-semibold text-[#1C2420]">
                  {HOTEL_CONFIG.name}
                </h3>
                <p className="text-sm text-[#4A5550] mt-1 leading-relaxed">
                  {lang === 'hi'
                    ? HOTEL_CONFIG.address.hindiFull
                    : HOTEL_CONFIG.address.full}
                </p>
                <p className="text-xs font-mono text-[#4A5550] mt-2 tabular-nums">
                  GPS: {HOTEL_CONFIG.coordinates.lat},{' '}
                  {HOTEL_CONFIG.coordinates.lng}
                </p>
              </div>

              <div className="border-t border-[#E5E0D8] pt-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1B3B2B] mb-3">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>Verified Nearby Landmarks & Connectivity</span>
                </div>
                <div className="space-y-3">
                  {HOTEL_CONFIG.verifiedProximity.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-4 text-xs border-b border-[#E5E0D8] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="font-medium text-[#1C2420]">
                          {lang === 'hi' ? item.hindiLandmark : item.landmark}
                        </p>
                        <p className="text-[#4A5550]">{item.category}</p>
                      </div>
                      <span className="font-mono text-[#1B3B2B] font-medium whitespace-nowrap tabular-nums">
                        {item.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E5E0D8] flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#C5A059]" />
                <span>
                  {lang === 'hi' ? 'गूगल मैप्स दिशा-निर्देश' : 'Get Directions'}
                </span>
              </a>
              <a
                href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#1B3B2B]" />
                <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
