/**
 * Central SEO, Canonical URL, Metadata & Schema.org JSON-LD Architecture
 * Hotel Shri Ram International — Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 */

import type { Metadata } from 'next';
import { HOTEL_CONFIG } from './hotelConfig';
import { BUSINESS_ENTITY_DISAMBIGUATION } from './business-facts';

const DEFAULT_PRODUCTION_URL =
  'https://demohotelshriraminternationalanpara.vercel.app';

/**
 * Returns the single canonical HTTPS base URL without a trailing slash.
 * Derives from NEXT_PUBLIC_SITE_URL or APP_URL if valid HTTPS.
 */
export function getCanonicalSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || '';
  const trimmed = candidate.trim().replace(/\/+$/, '');
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  return DEFAULT_PRODUCTION_URL;
}

/**
 * Determines whether the current environment is a non-production preview deployment.
 * Preview deployments receive noindex so they never compete with the canonical domain.
 */
export function isPreviewDeployment(): boolean {
  const vercelEnv =
    process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV || '';
  return vercelEnv.toLowerCase() === 'preview';
}

export type PageKey =
  | 'home'
  | 'about'
  | 'accommodation'
  | 'dining'
  | 'facilities'
  | 'gallery'
  | 'location'
  | 'contact'
  | 'faq';

export interface PageSeoConfig {
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  ogImage?: string;
}

export const SITE_PAGES_SEO: Record<PageKey, PageSeoConfig> = {
  home: {
    path: '/',
    title: 'Hotel Shri Ram International | Hotel in Anpara, Sonbhadra',
    description:
      'Explore Hotel Shri Ram International at Auri More, Near Police Station, Anpara, Sonbhadra (231225). View genuine property photographs, 40 AC guest rooms, Platinum Cafe, Hills Bar, indoor banquet hall, and enquire via WhatsApp.',
    breadcrumbName: 'Home',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  about: {
    path: '/about',
    title:
      'About Hotel Shri Ram International | Auri More, Anpara, Sonbhadra',
    description:
      'Learn about Hotel Shri Ram International at Auri More, NH-75, Anpara, Sonbhadra (PIN 231225). Established three-storey hospitality property with 40 air-conditioned rooms, dining, and banquet facilities 1.0 km from Anpara Railway Station.',
    breadcrumbName: 'About the Hotel',
    ogImage: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
  },
  accommodation: {
    path: '/accommodation',
    title:
      'Accommodation & Guest Rooms in Anpara | Hotel Shri Ram International',
    description:
      'Discover 40 furnished air-conditioned guest rooms across 3 floors at Hotel Shri Ram International, Auri More, Anpara, Sonbhadra. Practical stays for corporate engineers, power project visitors, and families.',
    breadcrumbName: 'Accommodation',
    ogImage: '/assets/hotel/rooms/guest-room-main.jpg',
  },
  dining: {
    path: '/dining',
    title:
      'Dining, Platinum Cafe & Hills Bar in Anpara | Hotel Shri Ram International',
    description:
      'Experience freshly prepared North Indian and Chinese dining at Hotel Shri Ram International in Auri More, Anpara. Featuring the ground-floor Platinum Cafe canopy, multicuisine restaurant, and Hills Bar & Lounge.',
    breadcrumbName: 'Dining & Lounge',
    ogImage: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
  },
  facilities: {
    path: '/facilities',
    title:
      'Indoor Banquet Hall & Hotel Facilities in Anpara | Hotel Shri Ram International',
    description:
      'Explore verified guest amenities and the indoor banquet & conference hall at Hotel Shri Ram International, Auri More, Anpara, Sonbhadra. Elevator access, generator power backup, Wi-Fi, laundry, and on-site parking.',
    breadcrumbName: 'Banquet & Facilities',
    ogImage: '/assets/hotel/facilities/banquet-conference-hall.jpg',
  },
  gallery: {
    path: '/gallery',
    title:
      'Property Photo Gallery | Hotel Shri Ram International, Anpara, Sonbhadra',
    description:
      'View authentic photographs of Hotel Shri Ram International at Auri More, Anpara, Sonbhadra — including the three-storey facade, Platinum Cafe entrance, air-conditioned guest rooms, Hills Bar, and indoor banquet hall.',
    breadcrumbName: 'Photo Gallery',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  location: {
    path: '/location',
    title:
      'Location, Map & Directions to Auri More, Anpara | Hotel Shri Ram International',
    description:
      'Find directions to Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Coordinates: 24.2076875, 82.7676875). Located 1.0 km from Anpara Railway Station.',
    breadcrumbName: 'Location & Directions',
    ogImage: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
  },
  contact: {
    path: '/contact',
    title:
      'Contact & WhatsApp Room Enquiry | Hotel Shri Ram International, Anpara',
    description:
      'Contact the front desk of Hotel Shri Ram International at Auri More, Anpara, Sonbhadra (+91 95986 14567 / 05446 274049) or send a structured WhatsApp room availability and tariff enquiry.',
    breadcrumbName: 'Contact & Booking Enquiry',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  faq: {
    path: '/faq',
    title:
      'Frequently Asked Questions (FAQ) | Hotel Shri Ram International, Anpara',
    description:
      'Direct answers to common questions about staying at Hotel Shri Ram International in Auri More, Anpara, Sonbhadra — location, check-in timings (11:00 AM), Anpara Railway Station distance (1.0 km), rooms, dining, and WhatsApp booking.',
    breadcrumbName: 'Frequently Asked Questions',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
};

/**
 * Generates Next.js Metadata for any canonical route while respecting preview noindex rules.
 */
export function buildPageMetadata(pageKey: keyof typeof SITE_PAGES_SEO): Metadata {
  const siteUrl = getCanonicalSiteUrl();
  const page = SITE_PAGES_SEO[pageKey] || SITE_PAGES_SEO.home;
  const canonicalUrl = page.path === '/' ? siteUrl : `${siteUrl}${page.path}`;
  const ogImageUrl = page.ogImage || '/assets/hotel/exterior/hotel-facade-banner.jpg';
  const preview = isPreviewDeployment();

  return {
    metadataBase: new URL(siteUrl),
    title: page.title,
    description: page.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonicalUrl,
      type: 'website',
      siteName: 'Hotel Shri Ram International',
      locale: 'en_IN',
      images: [
        {
          url: ogImageUrl,
          width: 1536,
          height: 1480,
          alt: 'Hotel Shri Ram International at Auri More, Near Police Station, Anpara, Sonbhadra',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [ogImageUrl],
    },
    robots: preview
      ? {
          index: false,
          follow: false,
          nocache: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : undefined,
    },
  };
}

/**
 * Builds the linked Schema.org @graph JSON-LD for Hotel, WebSite, WebPage, and BreadcrumbList.
 * Strictly adheres to Google structured data policies:
 * - No fabricated AggregateRating or self-serving review markup.
 * - No fabricated room prices or star ratings.
 * - Stable @id references across all pages.
 */
export function buildHotelEntityGraphJsonLd(options?: {
  pageKey?: PageKey;
  includeFaqSchema?: boolean;
  faqs?: { question: string; answer: string }[];
}) {
  const siteUrl = getCanonicalSiteUrl();
  const pageKey: PageKey = options?.pageKey || 'home';
  const page = SITE_PAGES_SEO[pageKey] || SITE_PAGES_SEO.home;
  const pageUrl = page.path === '/' ? siteUrl : `${siteUrl}${page.path}`;

  const hotelEntityId = `${siteUrl}/#hotel`;
  const websiteEntityId = `${siteUrl}/#website`;
  const webpageEntityId = `${pageUrl}#webpage`;
  const breadcrumbEntityId = `${pageUrl}#breadcrumb`;

  const hotelNode = {
    '@type': 'Hotel',
    '@id': hotelEntityId,
    name: HOTEL_CONFIG.name,
    alternateName: [
      HOTEL_CONFIG.alternateName,
      HOTEL_CONFIG.hindiName,
      'Hotel Shri Ram International Anpara',
    ],
    description: `${BUSINESS_ENTITY_DISAMBIGUATION.disambiguationStatement} Featuring 40 furnished air-conditioned guest rooms across 3 floors, ground-floor Platinum Cafe, in-house multicuisine restaurant, Hills Bar & Lounge, indoor banquet hall, and on-site parking.`,
    url: siteUrl,
    image: [
      `${siteUrl}/assets/hotel/exterior/hotel-facade-banner.jpg`,
      `${siteUrl}/assets/hotel/reception/platinum-cafe-tripadvisor.jpg`,
      `${siteUrl}/assets/hotel/exterior/hotel-exterior-main.jpg`,
      `${siteUrl}/assets/hotel/rooms/guest-room-main.jpg`,
      `${siteUrl}/assets/hotel/dining/platinum-cafe-entrance.jpg`,
      `${siteUrl}/assets/hotel/dining/hills-bar-lounge.jpg`,
      `${siteUrl}/assets/hotel/facilities/banquet-conference-hall.jpg`,
    ],
    logo: `${siteUrl}/assets/hotel/branding/sri-monogram.svg`,
    telephone: ['+91-9598614567', '+91-5446-274049'],
    email: HOTEL_CONFIG.contact.email,
    checkinTime: '11:00',
    checkoutTime: '11:30',
    numberOfRooms: 40,
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Auri More, Near Police Station, NH-75',
      addressLocality: 'Anpara',
      addressRegion: 'Sonbhadra, Uttar Pradesh',
      postalCode: '231225',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: HOTEL_CONFIG.coordinates.lat,
      longitude: HOTEL_CONFIG.coordinates.lng,
    },
    hasMap: HOTEL_CONFIG.contact.googleMapsPlaceUrl,
    sameAs: [
      HOTEL_CONFIG.ratingsAndSources.googleMaps.url,
      HOTEL_CONFIG.ratingsAndSources.justdial.url,
      HOTEL_CONFIG.ratingsAndSources.tripadvisor.url,
    ],
    amenityFeature: HOTEL_CONFIG.verifiedFacilities.map((facility) => ({
      '@type': 'LocationFeatureSpecification',
      name: facility.title,
      value: true,
    })),
    containsPlace: [
      {
        '@type': 'Restaurant',
        name: 'Platinum Cafe & In-House Multicuisine Restaurant',
        servesCuisine: ['North Indian', 'Chinese'],
      },
      {
        '@type': 'BarOrPub',
        name: 'Hills Bar & Lounge',
      },
      {
        '@type': 'EventVenue',
        name: 'Hotel Shri Ram International Indoor Banquet & Conference Hall',
      },
    ],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteEntityId,
    url: siteUrl,
    name: 'Hotel Shri Ram International – Anpara, Sonbhadra',
    description: SITE_PAGES_SEO.home.description,
    publisher: {
      '@id': hotelEntityId,
    },
    inLanguage: ['en-IN', 'hi-IN'],
  };

  const breadcrumbItems =
    page.path === '/'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.breadcrumbName,
            item: pageUrl,
          },
        ];

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbEntityId,
    itemListElement: breadcrumbItems,
  };

  const webpageNode = {
    '@type': 'WebPage',
    '@id': webpageEntityId,
    url: pageUrl,
    name: page.title,
    description: page.description,
    isPartOf: {
      '@id': websiteEntityId,
    },
    about: {
      '@id': hotelEntityId,
    },
    breadcrumb: {
      '@id': breadcrumbEntityId,
    },
    inLanguage: 'en-IN',
  };

  const graph: Record<string, unknown>[] = [
    hotelNode,
    websiteNode,
    webpageNode,
    breadcrumbNode,
  ];

  if (options?.includeFaqSchema) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faqpage`,
      isPartOf: {
        '@id': webpageEntityId,
      },
      about: {
        '@id': hotelEntityId,
      },
      mainEntity: HOTEL_CONFIG.verifiedFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
