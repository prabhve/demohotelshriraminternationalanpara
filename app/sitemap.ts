import type { MetadataRoute } from 'next';
import { getCanonicalSiteUrl, SITE_PAGES_SEO } from '../src/config/seo';
import { HOTEL_CONFIG } from '../src/config/hotelConfig';

const CONTENT_LAST_MODIFIED = new Date('2026-12-04T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalSiteUrl();

  const propertyImages = HOTEL_CONFIG.galleryPhotos.map(
    (photo) => `${baseUrl}${photo.src}`
  );

  return Object.values(SITE_PAGES_SEO).map((page) => {
    const isHome = page.path === '/';
    const fullUrl = isHome ? baseUrl : `${baseUrl}${page.path}`;

    return {
      url: fullUrl,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority:
        isHome
          ? 1.0
          : page.path === '/accommodation' || page.path === '/contact'
          ? 0.9
          : 0.8,
      ...(isHome || page.path === '/gallery'
        ? { images: propertyImages }
        : {}),
    };
  });
}
