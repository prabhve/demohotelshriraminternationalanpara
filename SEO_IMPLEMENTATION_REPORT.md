# Master Search Visibility Engineering & Implementation Report
## Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225

---

## 1. Executive Summary & Audit Findings

This report documents the complete **SEO + Local SEO + AEO (Answer Engine Optimization) + GEO (Generative Engine Optimization) + LLMO (LLM / AI Search Optimization)** engineering pass implemented across the Next.js App Router codebase for **Hotel Shri Ram International**.

### Initial Codebase Audit Findings (Before This Pass)
1. **Single-Page Route Footprint**: The application previously rendered only `/` (`app/page.tsx`) with anchor-hash jumps (`#about`, `#accommodation`, etc.), limiting indexable keyword landing pages for high-intent queries like *"accommodation in Anpara"*, *"banquet hall in Anpara"*, *"hotel near Anpara Railway Station"*, and *"Hotel Shri Ram International contact number"*.
2. **Hardcoded Metadata & Single-Entity JSON-LD**: `app/layout.tsx` contained a single hardcoded `Hotel` JSON-LD object without a linked `@graph` (`Hotel`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`) and without stable `@id` identifiers (`/#hotel`, `/#website`).
3. **Preview Deployment Indexation Risk**: Neither `app/layout.tsx` nor `app/robots.ts` differentiated between the canonical production deployment and Vercel preview branch deployments (`VERCEL_ENV === 'preview'`), creating duplicate-content risk if preview URLs were crawled.
4. **AI Search Crawler Differentiation**: `app/robots.ts` used a single wildcard `User-agent: *` rule rather than explicitly permitting search-indexing and AI-citation user-agents (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Applebot`) while separating optional AI model-training crawlers (`GPTBot`, `CCBot`, `Google-Extended`).
5. **Machine-Readable Entity Reference**: No `/public/llms.txt` or IndexNow notification route (`/api/indexnow`) existed.

---

## 2. Implemented Architecture & File Changes

### A. Centralized Business Entity & Three-Tier Verification Registry
- **`/src/config/business-facts.ts`**: Defines the three-tier verification registry (`VERIFIED`, `PENDING`, `UNAVAILABLE`) and explicit entity disambiguation rules separating **Hotel Shri Ram International (Anpara, Sonbhadra, UP 231225)** from similarly named hotels in Varanasi.
- **`/src/config/hotel.ts`**: Exports the canonical hotel entity (`HOTEL_ENTITY`), verified NAP, coordinates (`24.2076875, 82.7676875`), Plus Code (`6Q59+J83`), room inventory (`40` AC rooms across `3` floors), timings (`11:00 AM` check-in / `11:30 AM` check-out), and verified directory `sameAs` links.
- **`/src/config/seo.ts`**:
  - `getCanonicalSiteUrl()`: Resolves `NEXT_PUBLIC_SITE_URL` or `APP_URL`, defaulting to `https://demohotelshriraminternationalanpara.vercel.app`.
  - `isPreviewDeployment()`: Detects non-production preview environments (`VERCEL_ENV === 'preview'`) to apply `robots: { index: false, follow: false }`.
  - `SITE_PAGES_SEO`: Central metadata definitions for all 9 indexable routes (`/`, `/about`, `/accommodation`, `/dining`, `/facilities`, `/gallery`, `/location`, `/contact`, `/faq`).
  - `buildPageMetadata(pageKey)`: Generates Next.js `Metadata` with self-referencing canonical URLs, Open Graph (`en_IN`), Twitter Card (`summary_large_image`), geo meta tags (`geo.region`, `geo.placename`, `geo.position`, `ICBM`), and optional Search Console / Bing verification tags.
  - `buildHotelEntityGraphJsonLd()`: Generates a linked Schema.org `@graph` containing `Hotel` (`/#hotel`), `WebSite` (`/#website`), `WebPage` (`/#webpage`), `BreadcrumbList` (`/#breadcrumb`), and `FAQPage` (`/#faq` on `/` and `/faq`) with zero fabricated ratings, reviews, or room prices.

### B. Dedicated Indexable App Router Pages
Created 8 dedicated, crawlable App Router pages sharing a unified semantic shell (`/src/components/SubpageLayout.tsx`) with breadcrumb navigation, one clear `<h1>`, self-referencing canonical URLs, and internal cross-links:
1. `/` (`app/page.tsx`) — Homepage with 4-second automatic hero slideshow, Quick Property Facts GEO block, 10 answer-first FAQs, and full property showcase.
2. `/about` (`app/about/page.tsx`) — Property overview, verified fact sheet, and Anpara vs. Varanasi entity disambiguation.
3. `/accommodation` (`app/accommodation/page.tsx`) — 40 furnished AC guest rooms across 3 floors, check-in/out schedule, and direct WhatsApp reservation enquiry form.
4. `/dining` (`app/dining/page.tsx`) — In-house Multicuisine Restaurant (North Indian & Chinese), ground-floor Platinum Cafe canopy, and Hills Bar & Lounge.
5. `/facilities` (`app/facilities/page.tsx`) — Indoor Banquet & Conference Hall spotlight and 9 verified guest amenities.
6. `/gallery` (`app/gallery/page.tsx`) — Authentic property photography with descriptive `alt` attributes and lightbox viewer.
7. `/location` (`app/location/page.tsx`) — GPS coordinates (`24.2076875, 82.7676875`), Plus Code (`6Q59+J83`), transit distances (`1.0 km` Anpara Railway Station, `2.0 km` Anpara Bus Stand), and interactive map.
8. `/contact` (`app/contact/page.tsx`) — Full NAP contact cards and custom WhatsApp reservation enquiry form.
9. `/faq` (`app/faq/page.tsx`) — 10 answer-first bilingual FAQs with `FAQPage` Schema.org JSON-LD.

### C. Technical Crawlability & AI Discovery
- **`/app/robots.ts`**: Dynamically blocks preview deployments while explicitly allowing `Googlebot`, `Googlebot-Image`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, and `PerplexityBot` on production, and separating `GPTBot`, `CCBot`, and `Google-Extended` via `NEXT_PUBLIC_ALLOW_AI_TRAINING_BOTS`.
- **`/app/sitemap.ts`**: Outputs all 9 canonical URLs with deterministic `lastModified` (`2026-11-28`) and verified property photograph URLs.
- **`/public/llms.txt`**: Concise, machine-readable entity reference sheet for AI answer engines and LLM agents.
- **`/app/api/indexnow/route.ts`**: IndexNow endpoint for instant Bing, Yandex, and IndexNow partner URL notification.
- **`/src/lib/analytics.ts`**: Privacy-safe conversion event helper (`whatsapp_click`, `booking_form_submission`, `phone_call_click`, `directions_click`, `email_click`, `gallery_engagement`) that never records guest PII.
