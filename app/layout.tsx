import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#5B202B',
};

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const rawAppUrl = process.env.APP_URL || '';
const siteUrl = rawAppUrl.startsWith('http')
  ? rawAppUrl
  : 'https://demohotelshriraminternationalanpara.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hotel Shri Ram International – Auri More, Anpara, Sonbhadra',
  description:
    'Discover a welcoming stay at Hotel Shri Ram International, Auri More, Near Police Station, Anpara, Sonbhadra (231225). 40 AC guest rooms, Platinum Cafe, Hills Bar & Banquet Hall.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Hotel Shri Ram International – Auri More, Anpara, Sonbhadra',
    description:
      'Discover a welcoming stay at Hotel Shri Ram International, Auri More, Near Police Station, Anpara, Sonbhadra (231225). 40 AC guest rooms, Platinum Cafe, Hills Bar & Banquet Hall.',
    url: siteUrl,
    type: 'website',
    siteName: 'Hotel Shri Ram International',
    locale: 'en_IN',
    images: [
      {
        url: '/assets/hotel/exterior/hotel-facade-banner.jpg',
        width: 1536,
        height: 1480,
        alt: 'Hotel Shri Ram International exterior and Platinum Cafe entrance at Auri More, Anpara',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hotel Shri Ram International – Auri More, Anpara, Sonbhadra',
    description:
      'Discover a welcoming stay at Hotel Shri Ram International, Auri More, Near Police Station, Anpara, Sonbhadra (231225). 40 AC guest rooms, Platinum Cafe, Hills Bar & Banquet Hall.',
    images: ['/assets/hotel/exterior/hotel-facade-banner.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const hotelJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Hotel Shri Ram International',
  alternateName: 'Hotel Sriram International Anpara',
  description:
    'Three-storey hotel offering 40 furnished air-conditioned guest rooms, in-house multicuisine restaurant, Platinum Cafe entrance frontage, Hills Bar & Lounge, indoor banquet hall, and on-site parking at Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh 231225.',
  url: siteUrl,
  image: [
    `${siteUrl}/assets/hotel/exterior/hotel-facade-banner.jpg`,
    `${siteUrl}/assets/hotel/reception/platinum-cafe-tripadvisor.jpg`,
    `${siteUrl}/assets/hotel/rooms/guest-room-main.jpg`,
    `${siteUrl}/assets/hotel/dining/hills-bar-lounge.jpg`,
    `${siteUrl}/assets/hotel/facilities/banquet-conference-hall.jpg`,
  ],
  telephone: ['+91-9598614567', '+91-5446-274049'],
  email: 'hotelsriraminternational2009@gmail.com',
  checkinTime: '11:00',
  checkoutTime: '11:30',
  numberOfRooms: 40,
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
    latitude: 24.2076875,
    longitude: 82.7676875,
  },
  hasMap:
    'https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.1981993,82.7670737,3230m/',
  amenityFeature: [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Air Conditioning',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'On-Site Vehicle Parking',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Multicuisine Restaurant & Platinum Cafe',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Hills Bar & Lounge',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Banquet & Conference Hall',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Free Wi-Fi',
      value: true,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable}`}
    >
      <body
        className="bg-[#F6F1E8] text-[#292522] antialiased selection:bg-[#5B202B] selection:text-[#F6F1E8]"
        style={{
          fontFamily: "var(--font-manrope), 'Manrope', system-ui, sans-serif",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
