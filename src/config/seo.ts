/**
 * Central SEO, Canonical URL, Metadata & Schema.org JSON-LD Architecture
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Plus Code: 6Q59+33M).
 */

import type { Metadata } from 'next';
import { HOTEL_CONFIG } from './hotelConfig';
import {
  BAR_LOUNGE_OPERATING_HOURS,
  DINING_OPERATING_HOURS,
  KNOWN_PROPERTY_SOURCES,
  POLICY_FACTS,
} from '../data/hotel';

const DEFAULT_OFFICIAL_DOMAIN =
  'https://demohotelshriraminternationalanpara.vercel.app';

export function getCanonicalSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    DEFAULT_OFFICIAL_DOMAIN;
  const trimmed = candidate.trim().replace(/\/+$/, '');
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  return DEFAULT_OFFICIAL_DOMAIN;
}

export function isPreviewDeployment(): boolean {
  const vercelEnv = (
    process.env.VERCEL_ENV ||
    process.env.NEXT_PUBLIC_VERCEL_ENV ||
    ''
  ).toLowerCase();
  return vercelEnv === 'preview';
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
  ogImage: string;
}

export const SITE_PAGES_SEO: Record<PageKey, PageSeoConfig> = {
  home: {
    path: '/',
    title:
      'Hotel Shri Ram International Anpara | 40 AC Rooms, Dining & Banquet on NH-75',
    description:
      'Stay at Hotel Shri Ram International (Est. 2009) at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (231225). 40 AC rooms, elevator, restaurant, Platinum Cafe, Hills Bar & banquet hall.',
    breadcrumbName: 'Home',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  about: {
    path: '/about',
    title:
      'About Hotel Shri Ram International — Auri More, NH-75, Anpara, Sonbhadra',
    description:
      'Established in 2009 at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (231225). 3 elevator-equipped floors, 40 AC guest rooms, restaurant, Platinum Cafe, Hills Bar & banquet hall.',
    breadcrumbName: 'About the Hotel',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  accommodation: {
    path: '/accommodation',
    title:
      '40 Air-Conditioned Guest Rooms in Anpara | Hotel Shri Ram International',
    description:
      'Explore 40 furnished air-conditioned guest rooms across 3 elevator-equipped floors at Hotel Shri Ram International, Auri More, NH-75, Anpara for corporate, family & event stays.',
    breadcrumbName: 'Accommodation',
    ogImage: '/assets/hotel/rooms/guest-room-main.jpg',
  },
  dining: {
    path: '/dining',
    title:
      'Multicuisine Restaurant, Platinum Cafe & Hills Bar | Hotel Shri Ram Anpara',
    description:
      'In-house North Indian, Tandoor & Chinese restaurant, ground-floor Platinum Cafe, room service, and Hills Bar & Lounge at Hotel Shri Ram International, Auri More, Anpara.',
    breadcrumbName: 'Dining & Hills Bar',
    ogImage: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
  },
  facilities: {
    path: '/facilities',
    title:
      'Indoor Banquet Hall & Property Facilities | Hotel Shri Ram International Anpara',
    description:
      'Host weddings, engagements, birthdays & corporate seminars in our air-conditioned banquet hall at Auri More, Anpara, supported by 40 AC rooms, elevator & 24-hr power backup.',
    breadcrumbName: 'Banquet & Facilities',
    ogImage: '/assets/hotel/facilities/banquet-conference-hall.jpg',
  },
  gallery: {
    path: '/gallery',
    title:
      'Photo Gallery — Hotel Shri Ram International, Auri More, NH-75, Anpara',
    description:
      'Browse authentic photographs of Hotel Shri Ram International in Anpara: 3-storey highway facade, Platinum Cafe canopy, AC double rooms, Hills Bar & indoor banquet hall.',
    breadcrumbName: 'Photo Gallery',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  location: {
    path: '/location',
    title:
      'Location, Map & Directions — Auri More, Near Police Station, Anpara (231225)',
    description:
      'Find Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra 231225 (Plus Code: 6Q59+33M). ~1.0 km from Anpara Railway Station & ~10-11 min to Bina Eco Park.',
    breadcrumbName: 'Location & Map',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  contact: {
    path: '/contact',
    title:
      'Contact & WhatsApp Booking Desk | Hotel Shri Ram International, Anpara',
    description:
      'Contact our 24-hour front desk at Auri More, Anpara via WhatsApp (+91 95986 14567), landline (05446 274049), or online enquiry form for room, corporate, dining & banquet bookings.',
    breadcrumbName: 'Contact & Booking',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  faq: {
    path: '/faq',
    title:
      'Frequently Asked Questions — Hotel Shri Ram International, Anpara (231225)',
    description:
      'Verified answers about check-in (11:00 AM), check-out (11:30 AM), 40 AC rooms, railway station proximity (~1.0 km), dining, Hills Bar, banquet packages & WhatsApp booking.',
    breadcrumbName: 'Guest FAQs',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
};

export function buildPageMetadata(pageKey: PageKey): Metadata {
  const siteUrl = getCanonicalSiteUrl();
  const page = SITE_PAGES_SEO[pageKey] || SITE_PAGES_SEO.home;
  const canonicalUrl = page.path === '/' ? siteUrl : `${siteUrl}${page.path}`;
  const ogImageUrl = `${siteUrl}${page.ogImage}`;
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
      siteName: 'Hotel Shri Ram International — Anpara, Sonbhadra',
      locale: 'en_IN',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${page.title} — Auri More, NH-75, Anpara, Sonbhadra`,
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
  };
}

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

  const hotelNode: Record<string, unknown> = {
    '@type': 'Hotel',
    '@id': hotelEntityId,
    name: HOTEL_CONFIG.name,
    alternateName: [HOTEL_CONFIG.alternateName, HOTEL_CONFIG.hindiName],
    description:
      'Established in 2009, Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Plus Code: 6Q59+33M) offers 40 air-conditioned guest rooms across 3 elevator-equipped floors, an in-house multicuisine restaurant, ground-floor Platinum Cafe, Hills Bar & Lounge, and an indoor banquet & conference hall.',
    url: siteUrl,
    foundingDate: String(HOTEL_CONFIG.establishedYear),
    numberOfRooms: HOTEL_CONFIG.totalRooms,
    image: [
      `${siteUrl}/assets/hotel/exterior/hotel-facade-banner.jpg`,
      `${siteUrl}/assets/hotel/rooms/guest-room-main.jpg`,
      `${siteUrl}/assets/hotel/facilities/banquet-conference-hall.jpg`,
      `${siteUrl}/assets/hotel/dining/platinum-cafe-entrance.jpg`,
      `${siteUrl}/assets/hotel/dining/hills-bar-lounge.jpg`,
    ],
    logo: `${siteUrl}/assets/hotel/branding/sri-monogram.svg`,
    telephone: ['+91-9598614567', '+91-5446-274049'],
    email: HOTEL_CONFIG.contact.email,
    checkinTime: '11:00',
    checkoutTime: '11:30',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, Bank Transfer',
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
      KNOWN_PROPERTY_SOURCES.googleMaps.url,
      KNOWN_PROPERTY_SOURCES.googleHotels.url,
      KNOWN_PROPERTY_SOURCES.tripadvisor.url,
      KNOWN_PROPERTY_SOURCES.justdial.url,
      KNOWN_PROPERTY_SOURCES.bharatibiz.url,
      KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    ],
    amenityFeature: HOTEL_CONFIG.verifiedFacilities.map((facility) => ({
      '@type': 'LocationFeatureSpecification',
      name: facility.title,
      value: true,
    })),
    containsPlace: [
      {
        '@type': 'Restaurant',
        name: 'In-House Multicuisine Restaurant & Platinum Cafe',
        servesCuisine: ['North Indian', 'Tandoor', 'Chinese'],
        openingHours: `Mo-Su ${DINING_OPERATING_HOURS.breakfast}`,
      },
      {
        '@type': 'BarOrPub',
        name: 'Hills Bar & Indoor Lounge',
        openingHours: `Mo-Su ${BAR_LOUNGE_OPERATING_HOURS}`,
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
    const faqList =
      options.faqs && options.faqs.length > 0
        ? options.faqs
        : HOTEL_CONFIG.verifiedFaqs.map((faq) => ({
            question: faq.q,
            answer: faq.a,
          }));

    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faqpage`,
      isPartOf: {
        '@id': webpageEntityId,
      },
      about: {
        '@id': hotelEntityId,
      },
      mainEntity: faqList.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export { POLICY_FACTS };
