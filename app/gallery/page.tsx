import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '../../src/config/seo';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { PhotoGalleryClient } from '../../src/components/PhotoGalleryClient';

export const dynamic = 'force-static';
export const metadata: Metadata = buildPageMetadata('gallery');

export default function GalleryPage() {
  return (
    <SubpageLayout
      pageKey="gallery"
      eyebrow="Property Visual Showcase · Anpara, Sonbhadra"
      h1Title="Photo Gallery — Hotel Shri Ram International, Auri More, Anpara"
      introSummary="Explore the spaces of Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara (PIN 231225), including our three-storey highway facade, Platinum Cafe canopy, air-conditioned double rooms, Hills Bar & Lounge, and indoor banquet hall."
    >
      <PhotoGalleryClient lang="en" />
    </SubpageLayout>
  );
}
