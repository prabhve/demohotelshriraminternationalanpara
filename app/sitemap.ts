import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const rawAppUrl = process.env.APP_URL || '';
  const baseUrl = rawAppUrl.startsWith('http')
    ? rawAppUrl
    : 'https://demohotelshriraminternationalanpara.vercel.app';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
