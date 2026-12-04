import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '../../src/config/seo';
import { SubpageLayout } from '../../src/components/SubpageLayout';
import { PhotoGalleryClient } from '../../src/components/PhotoGalleryClient';

export const metadata: Metadata = buildPageMetadata('gallery');

export default function GalleryPage() {
  return (
    <SubpageLayout
      pageKey="gallery"
      eyebrow="Authentic Property Photography · Anpara, Sonbhadra"
      h1Title="Photo Gallery — Hotel Shri Ram International, Auri More, Anpara"
      introSummary="Browse authentic photographs of Hotel Shri Ram International at Auri More, Near Police Station, NH-75, Anpara (PIN 231225), including the three-storey facade, Platinum Cafe entrance signage, air-conditioned guest room interior, indoor bar counter, and banquet hall."
    >
      <PhotoGalleryClient />
    </SubpageLayout>
  );
}
