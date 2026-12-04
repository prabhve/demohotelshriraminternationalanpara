/**
 * Native Next.js & Vercel Image Pipeline Utilities (Part 2 & Part 5)
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 *
 * IMPORTANT ARCHITECTURAL NOTE:
 * Earlier revisions of this project used a custom imageLoader that merely appended `?w=...&q=...`
 * query strings to static `/assets/hotel/...` paths. Appending query parameters to static public files
 * without an image transformation backend does NOT resize or compress images — it bypasses Next.js's
 * native `/_next/image` optimizer and forces mobile devices to download full-size original JPEGs.
 *
 * Accordingly:
 * 1. `next.config.mjs` does NOT set `images.loader = 'custom'` or `images.unoptimized = true`.
 * 2. All `<Image>` components use the native Next.js / Vercel image optimization pipeline (`/_next/image`),
 *    which negotiates AVIF/WebP via the `Accept` header and resizes to exact device breakpoints.
 * 3. This module provides lightweight SVG shimmer/blur placeholders (under 220 bytes, zero layout shift)
 *    and standardized responsive `sizes` descriptors tailored to our container breakpoints.
 */

import type { ImageLoaderProps } from 'next/image';

/**
 * Lightweight warm-charcoal & antique-gold SVG blur placeholder data URL (~190 bytes).
 * Avoids heavy multi-kilobyte base64 placeholders while providing an instant luxury editorial backdrop.
 */
export const BRAND_DARK_BLUR_DATA_URL =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10"><rect width="16" height="10" fill="#292522"/><rect width="16" height="10" fill="#5B202B" fill-opacity="0.32"/></svg>'
  );

/**
 * Lightweight warm-ivory & stone SVG blur placeholder data URL for light-mode cards.
 */
export const BRAND_IVORY_BLUR_DATA_URL =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10"><rect width="16" height="10" fill="#E8DDD0"/><rect width="16" height="10" fill="#B8955E" fill-opacity="0.14"/></svg>'
  );

/**
 * Standardized responsive `sizes` attributes so mobile devices never download desktop-width variants.
 */
export const RESPONSIVE_IMAGE_SIZES = {
  /** Full-bleed hero image across mobile, tablet, laptop, and desktop */
  heroFullBleed: '100vw',
  /** Two-column split showcase card (100vw on mobile/tablet, 50vw on desktop, capped at ~660px) */
  twoColumnCard: '(max-width: 640px) 94vw, (max-width: 1024px) 92vw, 640px',
  /** Quarter/compact card (100vw on small mobile, 50vw on tablet, 25vw on desktop) */
  compactQuarterCard:
    '(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 320px',
  /** Gallery grid thumbnail */
  galleryThumbnail:
    '(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 480px',
  /** Fullscreen lightbox modal on demand */
  lightboxFull: '(max-width: 1024px) 96vw, 1100px',
} as const;

/**
 * Optional external CDN loader function.
 * Only transforms URLs if an actual external image transformation endpoint is explicitly configured
 * via `NEXT_PUBLIC_IMAGE_CDN_BASE_URL`. Otherwise returns the native path for Next.js optimization.
 */
export function hotelImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  const externalCdnBase = (
    process.env.NEXT_PUBLIC_IMAGE_CDN_BASE_URL || ''
  ).trim();
  const q = quality || 78;

  if (externalCdnBase) {
    const cleanBase = externalCdnBase.replace(/\/+$/, '');
    return `${cleanBase}?url=${encodeURIComponent(src)}&w=${width}&q=${q}`;
  }

  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${q}`;
}

export default hotelImageLoader;
