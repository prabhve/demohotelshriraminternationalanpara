# Hotel Shri Ram International (Anpara, Sonbhadra) — Full Website Rebuild Report

## 1. Files Modified & Components Updated
- `/src/App.tsx`: Rebuilt with complete 8-link sticky desktop/mobile header (`Home`, `About`, `Rooms`, `Dining`, `Facilities`, `Gallery`, `Location`, `Contact` + `Book Your Stay` CTA), authentic building exterior & Platinum Cafe entrance hero, About section, Rooms & Accommodation showcase, Restaurant / Platinum Cafe / Hills Bar dining section, Indoor Banquet Hall & 9 Facilities section, interactive 6-photo Gallery with Next/Prev Lightbox, FAQs, Contact section, and full-width hospitality Footer. Removed all public-facing architectural elevation drawings, audit panels, and internal research labels.
- `/src/config/hotelConfig.ts`: Centralized all verified property details, local authentic photograph paths, check-in/out timings (`11:00 AM` / `11:30 AM`), nearby landmarks, room options, dining highlights, and WhatsApp message builder.
- `/src/components/GuestExperiencesSection.tsx`: Updated with clean, hospitality-native guest feedback highlights and properly attributed external review links to Google Maps (`~3.7/5`), Justdial (`~3.6/5`), and Tripadvisor.
- `/src/components/LocationMapSection.tsx`: Updated with interactive Google Maps embed (`24.2076875, 82.7676875`), Get Directions CTA, and verified distances to Anpara Police Station, Anpara Railway Station (`1.0 km`), Anpara Bus Stand (`2.0 km`), Anpara Market (`3.0 km`), and nearby power plants.
- `/src/components/WhatsAppBookingSection.tsx`: Client-side validated WhatsApp booking enquiry form (`+91 95986 14567`).
- `/public/assets/hotel/asset-manifest.json` & `/scripts/verify-hotel-assets.mjs`: Updated with all 6 locally stored authentic property photographs, rejected generic portal photos, and pending owner authorization records.
- `/index.html` & `/src/index.css`: Added OpenGraph/Twitter preview image tags and smooth anchor scrolling.

## 2. Authentic Property Assets Downloaded & Verified Locally
1. `/public/assets/hotel/exterior/hotel-exterior-main.jpg` (`1536x2560`, 654 KB) — Full three-storey exterior photograph showing **HOTEL SRIRAM INTERNATIONAL** top fascia, arched windows, **PLATINUM CAFE** entrance porch, and forecourt gate at Auri More, Anpara.
2. `/public/assets/hotel/exterior/hotel-facade-banner.jpg` (`1536x1480`, 416 KB) — Framed exterior banner showing **HOTEL SRIRAM INTERNATIONAL** and **PLATINUM CAFE** signage.
3. `/public/assets/hotel/dining/platinum-cafe-entrance.jpg` (`1536x1080`, 291 KB) — Ground-floor **PLATINUM CAFE** entrance canopy and main porch at Auri More.
4. `/public/assets/hotel/rooms/guest-room-main.jpg` (`960x660`, 103 KB) — Actual furnished guest room interior at Hotel Sriram International, Anpara.
5. `/public/assets/hotel/dining/hills-bar-lounge.jpg` (`2000x1325`, 236 KB) — Actual interior photograph of the on-site Hills Bar & Lounge counter.
6. `/public/assets/hotel/facilities/banquet-conference-hall.jpg` (`2560x1536`, 573 KB) — Actual interior photograph of the indoor banquet and function hall.
7. `/public/assets/hotel/branding/sri-monogram.svg` (`512x512`) — Tasteful typographic monogram badge.

## 3. Excluded Unverified Images & Assets Awaiting Direct Owner Authorization
- **Excluded after visual inspection**: 4 generic Western room/ballroom photos (`Executive_room.jpg`, `Suite_room.jpg`, `Platinum_suite.jpg`, `Orchid-banquet-hall.jpg`) and 1 `"No Image Found"` placeholder (`parking.jpg`) from legacy portal uploads were inspected and deleted so zero unrelated stock photos appear on the website.
- **Awaiting owner release**: Additional room category angles, reception desk photos, and individual restaurant dish photographs from Justdial (`~46 photos`, HTTP 403 protected) remain recorded in `/public/assets/hotel/asset-manifest.json`.
