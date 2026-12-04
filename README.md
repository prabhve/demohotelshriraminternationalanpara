# Hotel Shri Ram International — Anpara, Sonbhadra (Full-Stack Next.js Application)

Official hospitality website and full-stack enquiry & reservation request platform for **Hotel Shri Ram International** (also cataloged as *Hotel Sriram International*), located at **Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India**.

- **Live Reference URL**: `https://demohotelshriraminternationalanpara.vercel.app/`
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4

---

## Key Architecture & Features

1. **Verified Business Fact & Data-Honesty Architecture (`/src/config/business-facts.ts`)**:
   - Explicitly classifies every business fact as `VERIFIED`, `PENDING_OWNER_CONFIRMATION`, or `UNAVAILABLE`.
   - Disambiguates the Anpara, Sonbhadra (PIN `231225`) property from similarly named hotels in Varanasi.
   - Displays only the verified physical room category (**Furnished Air-Conditioned Double Room**) with genuine interior photography, while treating *Individual Stay*, *Family Stay*, *Business / Corporate Stay*, *Group Stay*, and *Event Stay* as **Stay Purposes**.
   - Central tariff configuration (`/src/config/enquiry-config.ts`) defaults to `"Enquire for Current Tariff"` while nightly rates are `null`, and automatically calculates INR totals if the hotel owner enters verified pricing later.

2. **Server-Side Enquiry & Optional Email Automation (`POST /api/enquiries`)**:
   - Supports 6 structured enquiry categories:
     - `ROOM_BOOKING` (Room Stay Enquiry)
     - `DINING_ENQUIRY` (In-House Multicuisine Restaurant & Dining)
     - `BANQUET_EVENT` (Indoor Banquet & Conference Hall)
     - `CORPORATE_STAY` (Corporate / Power-Project Long Stay)
     - `GENERAL_CONTACT` (General Front-Desk Enquiry)
     - `CAFE_ENQUIRY` (Conditionally enabled via `NEXT_PUBLIC_PLATINUM_CAFE_ENQUIRY_ENABLED="true"`)
   - Enforces server-side Zod validation, input sanitization, 16 KB body size limit, honeypot spam protection, sliding-window rate limiting, India-local (`Asia/Kolkata`) date validation, and E.164 phone normalization.
   - Generates a unique Enquiry Reference (`SRI-YYYYMMDD-XXXXX`).
   - **Optional Customer Email Acknowledgement**:
     - If the customer provides an email address and `RESEND_API_KEY` + `EMAIL_FROM` are configured, sends a branded HTML acknowledgement email (`src/emails/customer-enquiry-acknowledgement.tsx`) clearly stating that it is an **enquiry receipt and not a confirmed reservation**.
     - If the customer leaves email blank, returns `customerEmailStatus: "SKIPPED_NO_CUSTOMER_EMAIL"` and proceeds immediately to WhatsApp.
     - Never stores personal enquiry PII in browser `localStorage`.

3. **Direct WhatsApp Handoff (`src/lib/enquiry-message.ts`)**:
   - Formats category-specific WhatsApp messages addressed to reception (`+91 95986 14567`) starting with `HOTEL SHRI RAM INTERNATIONAL — NEW WEBSITE ENQUIRY` and the generated `Enquiry Reference`.
   - Opens WhatsApp directly upon form submission and displays a fallback **"Open in WhatsApp"** button and message copy option.

---

## Development & Verification Scripts

```bash
# Start Next.js development server on port 3000
npm run dev

# Run TypeScript typecheck
npm run typecheck

# Run automated enquiry validation, WhatsApp formatting & email status tests
npm test

# Build production Next.js bundle
npm run build
```

## Documentation
- `/OWNER_CONFIRMATION_REQUIRED.md` — Checklist of items classified as `PENDING_OWNER_CONFIRMATION` or `UNAVAILABLE`.
- `/EMAIL_SETUP_GUIDE.md` — Step-by-step instructions for Resend domain SPF/DKIM verification and Vercel environment variables.
- `/BUSINESS_FACT_VERIFICATION.md` — Detailed audit of verified property facts and photograph mappings.
- `/TESTING_REPORT.md` — Build, route, API, and test suite verification report.
