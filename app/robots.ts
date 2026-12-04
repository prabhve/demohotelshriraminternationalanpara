import type { MetadataRoute } from 'next';
import { getCanonicalSiteUrl, isPreviewDeployment } from '../src/config/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getCanonicalSiteUrl();

  // Keep demo/preview domains noindex until NEXT_PUBLIC_SITE_URL is switched to the official domain
  if (isPreviewDeployment()) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: [
          '*',
          'Googlebot',
          'Googlebot-Image',
          'Bingbot',
          'Applebot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'PerplexityBot',
          'ClaudeBot',
          'Google-Extended',
        ],
        allow: '/',
        disallow: ['/api/enquiries'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
