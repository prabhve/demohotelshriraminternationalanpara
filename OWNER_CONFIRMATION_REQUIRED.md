# Owner Confirmation Checklist — Hotel Shri Ram International (Anpara, Sonbhadra)

This file tracks all business facts, operational timings, and tariff items classified as `PENDING_OWNER_CONFIRMATION` or `UNAVAILABLE` in `/src/config/business-facts.ts` and `/src/config/enquiry-config.ts`.

In strict compliance with our data-honesty architecture, **no unverified room prices, star ratings, dining timings, or hall capacity numbers are published as facts on the live website** until confirmed by hotel management.

---

## 1. Room Tariffs & Categories (`/src/config/enquiry-config.ts`)
- **Current Website Behaviour**:
  - Displays the single verified physical room category: **Furnished Air-Conditioned Double Room** (`ac-double-room`) with authentic room interior photography (`/assets/hotel/rooms/guest-room-main.jpg`).
  - Displays **"Enquire for Current Tariff"** (`pricePerNightInr: null`).
  - Treats *"Individual Stay"*, *"Family Stay"*, *"Business / Corporate Stay"*, *"Group Stay"*, and *"Event Stay"* as **Stay Purposes**, not physical room categories.
- **Owner Confirmation Needed**:
  1. Are there additional distinct physical room categories (e.g., Twin-Bed Non-AC, Executive Suite) with authentic interior photos from the Anpara property?
  2. Does management wish to display fixed nightly INR tariffs on the website? If yes, enter the verified INR rate in `SERVICE_PRICING_CONFIG.ROOM_BOOKING.pricePerNightInr` inside `/src/config/enquiry-config.ts` and the website will automatically compute estimated stay totals (`nights × rooms × rate`).

---

## 2. Platinum Cafe Separate Enquiry Toggle (`/src/config/enquiry-config.ts`)
- **Current Website Behaviour**:
  - Platinum Cafe is showcased in the Dining section and photography as the verified ground-floor frontage canopy at Auri More.
  - Because it is `PENDING_OWNER_CONFIRMATION` whether Platinum Cafe takes separate customer table/order enquiries distinct from the in-house multicuisine restaurant, `HOTEL_SERVICE_FLAGS.cafeEnabled` defaults to `false` (controlled via `NEXT_PUBLIC_PLATINUM_CAFE_ENQUIRY_ENABLED`).
- **Owner Confirmation Needed**:
  - Confirm whether Platinum Cafe should appear as a separate selectable tab in the enquiry form (`NEXT_PUBLIC_PLATINUM_CAFE_ENQUIRY_ENABLED="true"`), and confirm daily opening/closing hours.

---

## 3. Dining & Hills Bar Operating Hours (`/src/config/business-facts.ts`)
- **Current Website Behaviour**:
  - Showcases verified North Indian & Chinese vegetarian/non-vegetarian dining, room service, and Hills Bar & Lounge indoor counter without fabricated operating hours.
- **Owner Confirmation Needed**:
  - Confirm daily breakfast, lunch, dinner, and Hills Bar & Lounge operating hours.

---

## 4. Indoor Banquet & Conference Hall Seating Capacity (`/src/config/business-facts.ts`)
- **Current Website Behaviour**:
  - Showcases the verified air-conditioned indoor banquet hall with raised stage platform, recessed lighting, and in-house catering, and provides a dedicated **Banquet / Event Enquiry** flow (`BANQUET_EVENT`) without claiming unverified seating headcount limits.
- **Owner Confirmation Needed**:
  - Confirm exact theatre-style, cluster-style, and floating reception guest capacities and half-day / full-day rental packages.
