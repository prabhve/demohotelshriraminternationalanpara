import type { MetadataRoute } from 'next';
import { getCanonicalSiteUrl, isPreviewDeployment } from '../src/config/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getCanonicalSiteUrl();

  // Prevent indexing of Vercel preview deployments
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

  const allowTrainingBots =
    process.env.NEXT_PUBLIC_ALLOW_AI_TRAINING_BOTS === 'true';

  return {
    rules: [
      // Standard web search & answer engine discovery crawlers
      {
        userAgent: [
          '*',
          'Googlebot',
          'Googlebot-Image',
          'Bingbot',
          'Applebot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
        ],
        allow: '/',
        disallow: ['/api/'],
      },
      // Separate rule for foundation-model training crawlers (owner configurable)
      {
        userAgent: ['GPTBot', 'CCBot', 'Google-Extended'],
        ...(allowTrainingBots ? { allow: '/' } : { disallow: '/' }),
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
