import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const rawAppUrl = process.env.APP_URL || '';
  const baseUrl = rawAppUrl.startsWith('http')
    ? rawAppUrl
    : 'https://demohotelshriraminternationalanpara.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
