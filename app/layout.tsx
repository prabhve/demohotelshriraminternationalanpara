import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hotel Shri Ram International – Anpara, Sonbhadra',
  description:
    'Official hospitality portal & WhatsApp reservation enquiry platform for Hotel Shri Ram International, Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh (231225).',
  openGraph: {
    title: 'Hotel Shri Ram International – Anpara, Sonbhadra',
    description:
      'Official hospitality portal & WhatsApp reservation enquiry platform for Hotel Shri Ram International, Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh (231225).',
    type: 'website',
    siteName: 'Hotel Shri Ram International',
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
    title: 'Hotel Shri Ram International – Anpara, Sonbhadra',
    description:
      'Official hospitality portal & WhatsApp reservation enquiry platform for Hotel Shri Ram International, Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh (231225).',
    images: ['/assets/hotel/exterior/hotel-facade-banner.jpg'],
  },
};

const hotelJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Hotel Shri Ram International',
  alternateName: 'Hotel Sriram International Anpara',
  description:
    'Three-storey hotel offering 40 furnished air-conditioned guest rooms, multicuisine restaurant, Platinum Cafe entrance frontage, Hills Bar & Lounge, indoor banquet hall, and on-site parking at Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh.',
  image: '/assets/hotel/exterior/hotel-facade-banner.jpg',
  telephone: ['+91-9598614567', '+91-5446-274049'],
  email: 'hotelsriraminternational2009@gmail.com',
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
    'https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.2076875,82.7676875,17z/',
  amenityFeature: [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Air Conditioning',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'On-site Parking',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Multicuisine Restaurant',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Banquet Hall',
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
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="bg-[#FAF8F5] text-[#1C2420] antialiased selection:bg-[#1B3B2B] selection:text-[#FAF8F5]"
        style={{
          fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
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
