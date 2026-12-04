# Performance Budget Specification — Hotel Shri Ram International

To ensure **Hotel Shri Ram International — Anpara, Sonbhadra** remains ultra-fast across mobile networks and desktop viewports as future content or photographs are added, all updates must adhere to the following enforceable budgets.

---

## 1. Core Web Vitals Budgets (75th Percentile Target)

| Core Web Vital | Target Budget (Good) | Hard Ceiling (Fail) | Current Architectural Guardrail |
| :--- | :---: | :---: | :--- |
| **Largest Contentful Paint (LCP)** | **`<= 1.8 s`** (Desktop) / **`<= 2.5 s`** (Mobile 4G) | `> 2.5 s` | Only Slide 0 mounts on initial render with `priority={true}` & `fetchPriority="high"`; served as `21.4 KB` (mobile 640w) / `56.9 KB` (desktop 1200w) AVIF. |
| **Interaction to Next Paint (INP)** | **`<= 100 ms`** | `> 200 ms` | Minimal client hydration islands; passive scroll/touch listeners; zero layout-thrashing animations; deferred Google Maps iframe. |
| **Cumulative Layout Shift (CLS)** | **`<= 0.02`** | `> 0.10` | Explicit `width`/`height` or `aspect-*` containers on every `<Image />`; `100svh` hero layout; `adjustFontFallback: true` on self-hosted Google Fonts. |
| **First Contentful Paint (FCP)** | **`<= 1.2 s`** | `> 1.8 s` | Static prerendered HTML (`force-static`) + `10.2 KB` gzipped CSS + instant SVG blur placeholders. |
| **Time to First Byte (TTFB)** | **`<= 100 ms`** (CDN Edge HIT) | `> 400 ms` | All 9 content routes are statically generated (`○ Static`) and cached at the Vercel Edge CDN. |

---

## 2. Image & Media Payload Budgets

| Image Category | Target Transfer Size (AVIF / WebP via `/_next/image`) | Maximum Canonical Source JPEG Size (`public/assets/hotel/**`) | Current Measured Value | Status |
| :--- | :---: | :---: | :---: | :---: |
| **Mobile Hero LCP Image (`640w`, `q=82`)** | **`<= 45 KB`** | `<= 200 KB` | **`21.4 KB`** (`image/avif`) / `180.8 KB` JPEG | **WITHIN BUDGET (`-52%` under cap)** |
| **Desktop Hero LCP Image (`1200w`, `q=82`)** | **`<= 90 KB`** | `<= 200 KB` | **`56.9 KB`** (`image/avif`) / `180.8 KB` JPEG | **WITHIN BUDGET (`-37%` under cap)** |
| **Room / Dining / Facility Card (`384w–750w`, `q=75`)** | **`<= 35 KB`** | `<= 160 KB` | **`6.7 KB – 17.5 KB`** (`image/avif`) | **WITHIN BUDGET** |
| **Gallery Thumbnail Card (`384w–480w`, `q=75`)** | **`<= 35 KB`** | `<= 40 KB` (480w WebP thumb) | **`12.6 KB – 32.0 KB`** (`480w` WebP) / **`13.5 KB`** (`384w` AVIF) | **WITHIN BUDGET** |
| **Lightbox Full-View Image (`1200w–1600w`, `q=82`)** | **`<= 140 KB`** | `<= 200 KB` | **`56.9 KB – 85.4 KB`** (`image/avif`) | **WITHIN BUDGET** |
| **Above-the-Fold Initial Image Requests on `/` Entry** | **`<= 2 requests`** (Brand SVG + Hero Slide 0) | `<= 2 requests` | **2 requests** (`hsri-monogram.svg` + `hotel-facade-banner.jpg`) | **WITHIN BUDGET** |

---

## 3. Document, Script, Style & Font Budgets

| Asset Type | Maximum Gzipped Budget | Current Measured Production Size | Status |
| :--- | :---: | :---: | :---: |
| **Homepage Prerendered HTML (`/`)** | `<= 60 KB` (gzipped) | **`47.7 KB`** (gzipped) | **WITHIN BUDGET** |
| **Subpage Prerendered HTML (`/accommodation`, `/dining`, etc.)** | `<= 30 KB` (gzipped) | **`14.7 KB – 24.5 KB`** (gzipped) | **WITHIN BUDGET** |
| **Global Stylesheet (`.next/static/chunks/*.css`)** | `<= 18 KB` (gzipped) | **`10.2 KB`** (gzipped) | **WITHIN BUDGET** |
| **Total Client JavaScript Chunks (All Routes Combined)** | `<= 280 KB` (gzipped) | **`236.5 KB`** (gzipped) | **WITHIN BUDGET** |
| **Self-Hosted Font Subsets (`Cormorant Garamond` + `Manrope`)** | `<= 220 KB` (WOFF2 total) | **`196.9 KB`** (WOFF2 total) | **WITHIN BUDGET** |
| **Third-Party Blocking Requests Before `window.onload`** | **`0 requests`** | **`0 requests`** (Google Maps deferred; GA4 `lazyOnload`) | **WITHIN BUDGET** |

---

## 4. Workflow Rules for Adding Future Hotel Photographs
1. Place any new raw photograph in `public/assets/hotel/<category>/` and register it in `scripts/optimize-hotel-images.mjs`.
2. Run `node scripts/optimize-hotel-images.mjs` to automatically:
   - Archive the untouched original in `public/assets/hotel/originals/`,
   - Resize and compress the canonical progressive MozJPEG (`<= 200 KB`),
   - Generate `.webp` and `.avif` derivatives in `public/assets/hotel/optimized/`,
   - Generate a `480w` WebP thumbnail in `public/assets/hotel/thumbnails/`, and
   - Update `public/assets/hotel/asset-manifest.json` with exact pixel dimensions and SHA-256 checksums.
3. Reference the exact `width` and `height` from `asset-manifest.json` in `src/config/hotelConfig.ts` or `src/data/hotel/accommodation.ts`, and always supply `placeholder="blur"`, `blurDataURL={BRAND_DARK_BLUR_DATA_URL}`, and an appropriate `RESPONSIVE_IMAGE_SIZES.*` string from `src/lib/imageLoader.ts`.
