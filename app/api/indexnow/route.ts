import { NextRequest, NextResponse } from 'next/server';
import { getCanonicalSiteUrl, SITE_PAGES_SEO } from '../../../src/config/seo';

/**
 * Official IndexNow Notification Endpoint (/api/indexnow)
 * Allows hotel management or deployment hooks to notify IndexNow / Bing when canonical pages are updated.
 * Requires INDEXNOW_KEY environment variable to be configured.
 */
export async function POST(req: NextRequest) {
  const configuredKey = process.env.INDEXNOW_KEY;
  if (!configuredKey) {
    return NextResponse.json(
      {
        status: 'not_configured',
        message:
          'INDEXNOW_KEY environment variable is not configured. Set INDEXNOW_KEY in your production environment before triggering IndexNow submissions.',
      },
      { status: 501 }
    );
  }

  let providedKey = '';
  try {
    const body = await req.json();
    providedKey = body?.key || '';
  } catch {
    // fallback to header
  }

  if (providedKey !== configuredKey) {
    return NextResponse.json(
      { status: 'unauthorized', message: 'Invalid IndexNow authorization key.' },
      { status: 401 }
    );
  }

  const siteUrl = getCanonicalSiteUrl();
  const host = new URL(siteUrl).host;
  const urlList = Object.values(SITE_PAGES_SEO).map((p) =>
    p.path === '/' ? siteUrl : `${siteUrl}${p.path}`
  );

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        host,
        key: configuredKey,
        keyLocation: `${siteUrl}/${configuredKey}.txt`,
        urlList,
      }),
    });

    return NextResponse.json({
      status: response.ok ? 'submitted' : 'error',
      httpStatus: response.status,
      submittedUrls: urlList,
    });
  } catch (err) {
    return NextResponse.json(
      {
        status: 'error',
        message: err instanceof Error ? err.message : 'IndexNow request failed',
      },
      { status: 502 }
    );
  }
}
