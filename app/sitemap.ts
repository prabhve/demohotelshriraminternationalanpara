import type { MetadataRoute } from 'next';
import { getCanonicalSiteUrl, SITE_PAGES_SEO } from '../src/config/seo';

// Deterministic content modification date so rebuilds do not emit artificial timestamps
const CONTENT_LAST_MODIFIED = new Date('2026-11-28T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalSiteUrl();

  const propertyImages = [
    `${baseUrl}/assets/hotel/exterior/hotel-facade-banner.jpg`,
    `${baseUrl}/assets/hotel/reception/platinum-cafe-tripadvisor.jpg`,
    `${baseUrl}/assets/hotel/exterior/hotel-exterior-main.jpg`,
    `${baseUrl}/assets/hotel/rooms/guest-room-main.jpg`,
    `${baseUrl}/assets/hotel/dining/platinum-cafe-entrance.jpg`,
    `${baseUrl}/assets/hotel/dining/hills-bar-lounge.jpg`,
    `${baseUrl}/assets/hotel/facilities/banquet-conference-hall.jpg`,
  ];

  const entries: MetadataRoute.Sitemap = Object.values(SITE_PAGES_SEO).map(
    (page) => {
      const isHome = page.path === '/';
      const fullUrl = isHome ? baseUrl : `${baseUrl}${page.path}`;
      const pageImage = page.ogImage
        ? [`${baseUrl}${page.ogImage}`]
        : undefined;

      return {
        url: fullUrl,
        lastModified: CONTENT_LAST_MODIFIED,
        changeFrequency: isHome ? 'weekly' : 'monthly',
        priority: isHome ? 1.0 : page.path === '/accommodation' || page.path === '/contact' ? 0.9 : 0.8,
        images: isHome ? propertyImages : pageImage,
      };
    }
  );

  return entries;
}
