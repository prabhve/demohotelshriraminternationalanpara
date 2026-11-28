# Business Fact Verification & Entity Governance
## Hotel Shri Ram International — Anpara, Sonbhadra, Uttar Pradesh 231225

To prevent search engine penalties, user confusion, or AI hallucination, every business fact across the codebase (`/src/config/business-facts.ts`, `/src/config/hotel.ts`, `/src/config/seo.ts`, and `/public/llms.txt`) is governed by a strict **three-tier verification model**: `VERIFIED`, `PENDING`, and `UNAVAILABLE`.

---

## 1. VERIFIED Facts (Safe for Public Display, Metadata & Schema.org JSON-LD)

| Fact Key | Verified Value | Primary Source |
| :--- | :--- | :--- |
| **Canonical Business Name** | `Hotel Shri Ram International` | Building fascia signage & Google Business Profile |
| **Directory Alternate Name** | `Hotel Sriram International` | Justdial Anpara & regional travel directories |
| **Hindi Name** | `होटल श्री राम इंटरनेशनल` | Local Anpara signage & Hindi copy |
| **Street Address** | `Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India` | Public property listings & Google Maps |
| **GPS Coordinates** | `24.2076875, 82.7676875` | Google Maps place pin (`6Q59+J83 Anpara, Uttar Pradesh`) |
| **Building Scale** | `3 Floors` with passenger elevator & generator backup | Exterior architectural photography & property records |
| **Room Inventory** | `40 Furnished Air-Conditioned Guest Rooms` | Public directory inventory records |
| **Standard Check-In / Out** | Check-In: `11:00 AM` · Check-Out: `11:30 AM` | Property schedule |
| **Ground-Floor Frontage** | `Platinum Cafe` entrance canopy at Auri More | Verified entrance photographs |
| **In-House Dining** | Multicuisine Restaurant (North Indian Veg/Non-Veg & Chinese) + Room Service | Public restaurant directory listings |
| **On-Site Lounge** | `Hills Bar & Lounge` | Verified interior bar photograph |
| **Event Venue** | Indoor air-conditioned Banquet & Conference Hall with raised stage | Verified banquet hall photograph |
| **Rail & Road Proximity** | `1.0 km` from Anpara Railway Station · `2.0 km` from Anpara Bus Stand | Verified road distances along NH-75 |

---

## 2. PENDING Owner-Confirmation Leads (Centralized in Config for Instant Update)

The following contact and domain items come from existing public directory listings and are centralized in `/src/config/hotelConfig.ts` and environment variables so the hotel owner can confirm or update them in one place:

| Item | Current Configured Value | Env Var Override | Action Required from Owner |
| :--- | :--- | :--- | :--- |
| **Primary Mobile / WhatsApp** | `+91 95986 14567` (`919598614567`) | `NEXT_PUBLIC_HOTEL_WHATSAPP_NUMBER` | Confirm active 24/7 front-desk WhatsApp number |
| **Reception Landline** | `05446 274049` (`+91-5446-274049`) | `NEXT_PUBLIC_HOTEL_LANDLINE` | Confirm active BSNL/local landline line |
| **Reception Email** | `hotelsriraminternational2009@gmail.com` | `NEXT_PUBLIC_HOTEL_EMAIL` | Confirm active monitored email inbox |
| **Custom Domain Candidate** | `https://demohotelshriraminternationalanpara.vercel.app` (candidate: `https://hotelshriraminternational.com`) | `NEXT_PUBLIC_SITE_URL` | Set `NEXT_PUBLIC_SITE_URL` once custom domain DNS is pointed |

---

## 3. UNAVAILABLE Facts (Strictly Omitted — Never Fabricated)

The following items are **intentionally excluded** from visible UI and Schema.org JSON-LD until verified documentation is provided:
- **Nightly Room Tariffs / Price Ranges**: Tariffs fluctuate by season, occupancy, and corporate billing agreements. Guests receive live tariff quotes directly from reception via WhatsApp or phone.
- **Official Ministry of Tourism Star Classification**: No unverified star rating (`starRating`) is included in Schema.org markup.
- **Self-Serving `AggregateRating` or Fabricated `Review` Schema**: Per Google Rich Results guidelines, self-serving or unverified `AggregateRating` markup is omitted.
- **Online Payment / Cancellation Policy Claims**: The website uses a direct WhatsApp enquiry flow without online prepayment collection.

---

## 4. Entity Disambiguation Rule (Anpara vs. Varanasi)

Search engines and AI assistants frequently encounter similarly named hotels in Uttar Pradesh (most notably in **Varanasi**). Every core page, footer, JSON-LD `disambiguatingDescription`, and `/public/llms.txt` explicitly states:
> *"Hotel Shri Ram International (also listed as Hotel Sriram International) is located at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra District, Uttar Pradesh 231225, India, and is completely independent of any similarly named hotel properties in Varanasi or other cities."*
