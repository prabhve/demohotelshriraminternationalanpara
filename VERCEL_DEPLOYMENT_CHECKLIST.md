# Vercel Deployment & Edge Optimization Checklist — Hotel Shri Ram International

## 1. Framework & Build Configuration
- [x] **Framework Preset**: Next.js 16 (`next@16.2.1`, App Router).
- [x] **Standard Vercel Build Command**: On Vercel, use the native `next build` command (or default Vercel Next.js preset) so Vercel activates Edge Image Optimization (`/_next/image`), immutable static asset routing, and dynamic `/api/enquiries` serverless execution. *(Note: `npm run build` in this workspace also runs `scripts/prepare-vercel-dist.mjs` for container preview compatibility while excluding `public/assets/hotel/originals` and `public/assets/aistudio`).*
- [x] **Package Import Tree-Shaking**: `experimental.optimizePackageImports: ['lucide-react']` enabled in `next.config.mjs`.
- [x] **Powered-By Header Removed**: `poweredByHeader: false` and `compress: true` enabled in `next.config.mjs`.

---

## 2. Vercel Image Optimization (`/_next/image`) Verification
- [x] **`images.unoptimized` is NOT enabled**: Next.js native image optimization is active.
- [x] **Modern Formats Enabled**: `formats: ['image/avif', 'image/webp']` configured in `next.config.mjs`.
- [x] **Responsive Breakpoints Configured**:
  - `deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1440, 1920]`
  - `imageSizes: [48, 64, 96, 128, 256, 384]`
  - `qualities: [72, 75, 78, 82, 85]`
- [x] **1-Year Edge Image Cache TTL**: `minimumCacheTTL: 31536000` configured in `next.config.mjs`.
- [x] **Post-Deploy Verification Command**:
  ```bash
  curl -I -H "Accept: image/avif,image/webp,*/*" \
    "https://demohotelshriraminternationalanpara.vercel.app/_next/image?url=%2Fassets%2Fhotel%2Fexterior%2Fhotel-facade-banner.jpg&w=640&q=82"
  ```
  - Expect `HTTP/2 200`, `content-type: image/avif`, and `cache-control: public, max-age=315360000, immutable`.

---

## 3. Static Route Prerendering & CDN Edge Caching
- [x] **All 9 Public Pages Prerendered as Static (`○ Static`)**:
  - `/` (`app/page.tsx` — `export const dynamic = 'force-static'`)
  - `/about` (`app/about/page.tsx` — `export const dynamic = 'force-static'`)
  - `/accommodation` (`app/accommodation/page.tsx` — `export const dynamic = 'force-static'`)
  - `/dining` (`app/dining/page.tsx` — `export const dynamic = 'force-static'`)
  - `/facilities` (`app/facilities/page.tsx` — `export const dynamic = 'force-static'`)
  - `/gallery` (`app/gallery/page.tsx` — `export const dynamic = 'force-static'`)
  - `/location` (`app/location/page.tsx` — `export const dynamic = 'force-static'`)
  - `/contact` (`app/contact/page.tsx` — `export const dynamic = 'force-static'`)
  - `/faq` (`app/faq/page.tsx` — `export const dynamic = 'force-static'`)
- [x] **Static SEO & Discovery Routes Prerendered**:
  - `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/llms.txt`

---

## 4. Custom HTTP Caching & Security Headers (`next.config.mjs`)
- [x] **Immutable Hotel Photography Assets (`/assets/hotel/:path*`)**:
  - `Cache-Control: public, max-age=31536000, immutable`
- [x] **Vector Brand Icons (`/favicon.svg`, `/apple-icon.svg`)**:
  - `Cache-Control: public, max-age=31536000, immutable`
- [x] **AI Manifest (`/llms.txt`)**:
  - `Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`
- [x] **Private Guest Enquiry API (`/api/enquiries`)**:
  - `Cache-Control: private, no-store, no-cache, must-revalidate` (enforced both in `next.config.mjs` headers and `app/api/enquiries/route.ts` `jsonNoStore()` helper).
- [x] **Security Headers on All Routes (`/:path*`)**:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`

---

## 5. Environment Variables Checklist (Vercel Project Settings)
Configure the following in **Vercel Dashboard → Project Settings → Environment Variables**:
- `NEXT_PUBLIC_SITE_URL`: `https://demohotelshriraminternationalanpara.vercel.app` (or canonical custom domain `https://hotelshriraminternational.com`)
- `RESEND_API_KEY` *(optional)*: For automated email notifications from `/api/enquiries`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` *(optional)*: Alternative SMTP transport for `/api/enquiries`
- `ENQUIRY_WEBHOOK_URL` *(optional)*: Webhook forwarding for `/api/enquiries`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` *(optional)*: Loaded with `strategy="lazyOnload"` so analytics never blocks LCP or INP
