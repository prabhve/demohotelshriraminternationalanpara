/**
 * Central SEO, Canonical URL, Metadata & Schema.org JSON-LD Architecture
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Synchronized with the Central Property Fact Registry (src/data/hotel/*).
 */

import type { Metadata } from 'next';
import { HOTEL_CONFIG } from './hotelConfig';
import { BUSINESS_ENTITY_DISAMBIGUATION } from './business-facts';
import {
  APPROVED_ACCOMMODATION_UNITS,
  KNOWN_PROPERTY_SOURCES,
  ROOM_INVENTORY_FACTS,
} from '../data/hotel';

const DEFAULT_PRODUCTION_URL =
  'https://demohotelshriraminternationalanpara.vercel.app';

export function getCanonicalSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || '';
  const trimmed = candidate.trim().replace(/\/+$/, '');
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  return DEFAULT_PRODUCTION_URL;
}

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
    title: 'Hotel Shri Ram International | Hotel at Auri More, Anpara, Sonbhadra',
    description:
      'Experience Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (231225). 40 air-conditioned guest rooms across 3 elevator-equipped floors, Platinum Cafe, multicuisine restaurant, Hills Bar & Lounge, indoor banquet hall, and direct WhatsApp booking.',
    breadcrumbName: 'Home',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  about: {
    path: '/about',
    title:
      'About Hotel Shri Ram International | Established 2009 at Auri More, Anpara',
    description:
      'Established in 2009 at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra (PIN 231225 · Plus Code 6Q59+33M), Hotel Shri Ram International is a 3-storey, 40-room hospitality property with dining, lounge, and banquet facilities.',
    breadcrumbName: 'About the Hotel',
    ogImage: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
  },
  accommodation: {
    path: '/accommodation',
    title:
      'Accommodation & 40 AC Guest Rooms in Anpara | Hotel Shri Ram International',
    description:
      'Book from 40 furnished air-conditioned guest rooms across 3 floors with passenger elevator and 24-hour power backup at Hotel Shri Ram International, Auri More, NH-75, Anpara, Sonbhadra.',
    breadcrumbName: 'Accommodation',
    ogImage: '/assets/hotel/rooms/guest-room-main.jpg',
  },
  dining: {
    path: '/dining',
    title:
      'Multicuisine Restaurant, Platinum Cafe & Hills Bar | Hotel Shri Ram International, Anpara',
    description:
      'Dine at Hotel Shri Ram International, Auri More, Anpara — featuring our in-house multicuisine restaurant (North Indian, Tandoor & Chinese), ground-floor Platinum Cafe, room service, and Hills Bar & Lounge.',
    breadcrumbName: 'Dining, Cafe & Hills Bar',
    ogImage: '/assets/hotel/dining/platinum-cafe-entrance.jpg',
  },
  facilities: {
    path: '/facilities',
    title:
      'Indoor Banquet Hall & Hotel Facilities in Anpara | Hotel Shri Ram International',
    description:
      'Host weddings, engagements, birthdays, and corporate meetings in our indoor air-conditioned banquet & conference hall at Hotel Shri Ram International, Auri More, Anpara. Elevator, 24-hour power backup, free Wi-Fi, laundry, and gated parking.',
    breadcrumbName: 'Banquet & Facilities',
    ogImage: '/assets/hotel/facilities/banquet-conference-hall.jpg',
  },
  gallery: {
    path: '/gallery',
    title:
      'Property Photo Gallery | Hotel Shri Ram International, Anpara, Sonbhadra',
    description:
      'View authentic photographs of Hotel Shri Ram International at Auri More, Anpara, Sonbhadra — including the three-storey facade, Platinum Cafe entrance, furnished AC double room, Hills Bar & Lounge, and indoor banquet hall.',
    breadcrumbName: 'Photo Gallery',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  location: {
    path: '/location',
    title:
      'Location, Map & Directions to Auri More, Anpara | Hotel Shri Ram International',
    description:
      'Find directions to Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225 (Coordinates: 24.2076875, 82.7676875 · Plus Code: 6Q59+33M · ~1.0 km from Anpara Railway Station).',
    breadcrumbName: 'Location & Directions',
    ogImage: '/assets/hotel/reception/platinum-cafe-tripadvisor.jpg',
  },
  contact: {
    path: '/contact',
    title:
      'Contact & WhatsApp Room Booking | Hotel Shri Ram International, Anpara',
    description:
      'Contact the 24-hour front desk of Hotel Shri Ram International at Auri More, Anpara, Sonbhadra (+91 95986 14567 / 05446 274049) or send an instant WhatsApp room, corporate, dining, or banquet reservation enquiry.',
    breadcrumbName: 'Contact & Booking Enquiry',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
  faq: {
    path: '/faq',
    title:
      'Frequently Asked Questions (FAQ) | Hotel Shri Ram International, Anpara',
    description:
      'Direct answers to guest questions about staying at Hotel Shri Ram International in Auri More, Anpara, Sonbhadra — 40 AC guest rooms, check-in timings (11:00 AM / 11:30 AM), multicuisine dining, banquet packages, and WhatsApp booking.',
    breadcrumbName: 'Frequently Asked Questions',
    ogImage: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  },
};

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
          alt: 'Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra',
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
    alternateName: [
      HOTEL_CONFIG.alternateName,
      HOTEL_CONFIG.hindiName,
      'Hotel Shri Ram International Anpara',
    ],
    description: `${BUSINESS_ENTITY_DISAMBIGUATION.disambiguationStatement} Three-storey hospitality property featuring 40 air-conditioned guest rooms, ground-floor Platinum Cafe, in-house multicuisine restaurant, Hills Bar & Lounge, indoor banquet & conference hall, passenger elevator, 24-hour power backup, and forecourt parking.`,
    url: siteUrl,
    foundingDate: '2009',
    numberOfRooms: ROOM_INVENTORY_FACTS.confirmedTotalRoomCount.value,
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
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Bank Transfer, Corporate Billing',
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
      KNOWN_PROPERTY_SOURCES.bharatibiz.url,
      KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
      KNOWN_PROPERTY_SOURCES.justdial.url,
    ],
    amenityFeature: HOTEL_CONFIG.verifiedFacilities.map((facility) => ({
      '@type': 'LocationFeatureSpecification',
      name: facility.title,
      value: true,
    })),
    containsPlace: [
      ...APPROVED_ACCOMMODATION_UNITS.map((unit) => ({
        '@type': 'HotelRoom',
        name: unit.label,
        description: unit.description,
      })),
      {
        '@type': 'Restaurant',
        name: 'In-House Multicuisine Restaurant at Hotel Shri Ram International',
        servesCuisine: ['North Indian', 'Tandoor', 'Chinese'],
      },
      {
        '@type': 'CafeOrCoffeeShop',
        name: 'Platinum Cafe (Ground-Floor Entrance Frontage)',
      },
      {
        '@type': 'BarOrPub',
        name: 'Hills Bar & Indoor Lounge',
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
