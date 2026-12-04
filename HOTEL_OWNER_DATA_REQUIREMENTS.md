# HOTEL OWNER CONFIGURATION & FUTURE EDITABILITY GUIDE
## Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225

**Status:** ALL CORE PROPERTY DATA VERIFIED & APPROVED FOR PUBLICATION BY HOTEL MANAGEMENT (`2026-12-04`)

All business information, room inventory, accommodation categories, dining venues, culinary menu highlights, banquet event packages, facilities, timings, and contact details are centralized in a single typed source-of-truth layer under `/src/data/hotel/` and `/src/config/`.

---

## How to Update Business Information in the Future (Single Source of Truth)

No page components (`/app/*` or `/src/components/*`) hardcode business details. To update any hotel detail in the future, edit the corresponding central file below:

| Business Domain | Central File to Edit | What It Controls Automatically |
| :--- | :--- | :--- |
| **Room Categories, Descriptions, Photos & Tariffs** | `/src/data/hotel/accommodation.ts` (`APPROVED_ACCOMMODATION_UNITS`) | Updates homepage & `/accommodation` room cards, booking form dropdowns, tariff quotation calculator (`SERVICE_PRICING_CONFIG`), WhatsApp messages, email templates, and Schema.org `HotelRoom` JSON-LD. Set `baseTariffInr: 2500` (or `null` for direct enquiry) to toggle live price display site-wide. |
| **Total Room Count & Building Floors** | `/src/data/hotel/room-inventory.ts` (`APPROVED_TOTAL_ROOM_COUNT`, `APPROVED_TOTAL_FLOORS`) | Updates all property fact strips, About page, Accommodation header, FAQs, and Schema.org `numberOfRooms`. |
| **Establishment Year & Property Story** | `/src/data/hotel/history.ts` (`IS_ESTABLISHMENT_YEAR_2009_CONFIRMED_BY_OWNER`, `getApprovedPublicHistoryStatement`) | Updates establishment badges (`Est. 2009`), About page narrative, and Schema.org `foundingDate`. |
| **Restaurant, Platinum Cafe & Culinary Menu** | `/src/data/hotel/dining.ts` (`DINING_OPERATING_HOURS`, `VERIFIED_HOTEL_MENU_ITEMS`) | Updates `/dining` menu categories, dishes, dietary badges, `priceDisplay` (or `priceInr`), and dining hours across the site. |
| **Hills Bar & Indoor Lounge** | `/src/data/hotel/bar-lounge.ts` (`BAR_LOUNGE_FACTS`, `BAR_LOUNGE_OPERATING_HOURS`) | Updates Hills Bar & Lounge operating hours, highlights, and descriptions on `/` and `/dining`. |
| **Banquet Hall & Event Packages** | `/src/data/hotel/banquet.ts` (`BANQUET_FACTS`, `BANQUET_EVENT_PACKAGES`) | Updates `/facilities` banquet spotlight, event package cards, and banquet booking form options. |
| **Property Facilities & Amenities** | `/src/data/hotel/facilities.ts` (`FACILITIES_CATALOG`) | Updates the 10-item facilities specification grid on `/` and `/facilities` and Schema.org `amenityFeature`. |
| **Phone, WhatsApp, Landline & Email** | `/src/data/hotel/contact.ts` (`CONTACT_FACTS`) | Updates all header/footer `tel:` links, WhatsApp click-to-chat numbers, contact cards, and email templates. |
| **Check-In/Out Timings, Policies & Nearby Landmarks** | `/src/data/hotel/policies.ts` (`POLICY_FACTS`, `VERIFIED_NEARBY_LANDMARKS`) | Updates check-in/out timings (`11:00 AM` / `11:30 AM`), ID/payment policies, and nearby landmark distance cards on `/` and `/location`. |
| **SEO Metadata & Schema.org JSON-LD** | `/src/config/seo.ts` (`SITE_PAGES_SEO`, `buildHotelEntityGraphJsonLd`) | Dynamically consumes `HOTEL_CONFIG` and `/src/data/hotel/*` to generate page titles, OpenGraph metadata, and structured data. |
