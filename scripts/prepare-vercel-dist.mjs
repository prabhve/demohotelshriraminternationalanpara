import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');
const NEXT_STATIC_DIR = path.resolve('.next/static');
const NEXT_APP_DIR = path.resolve('.next/server/app');

// Exclude non-production backup originals and prompt attachment scratch folders from dist/
const EXCLUDED_PUBLIC_SUBPATHS = new Set([
  path.join(PUBLIC_DIR, 'assets', 'aistudio'),
  path.join(PUBLIC_DIR, 'assets', 'hotel', 'originals'),
]);

function copyRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  if (EXCLUDED_PUBLIC_SUBPATHS.has(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursiveSync(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

console.log(
  '[prepare-vercel-dist] Populating dist/ from Next.js build output (.next) and optimized public/ assets...'
);

if (fs.existsSync(DIST_DIR)) {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
}
fs.mkdirSync(DIST_DIR, { recursive: true });

// 1. Copy optimized public/ assets into dist/
copyRecursiveSync(PUBLIC_DIR, DIST_DIR);

// 2. Copy .next/static/ into dist/_next/static/
copyRecursiveSync(NEXT_STATIC_DIR, path.join(DIST_DIR, '_next', 'static'));

// 3. Copy prerendered HTML & metadata routes from .next/server/app/
const indexHtml = path.join(NEXT_APP_DIR, 'index.html');
if (fs.existsSync(indexHtml)) {
  fs.copyFileSync(indexHtml, path.join(DIST_DIR, 'index.html'));
}

const indexRsc = path.join(NEXT_APP_DIR, 'index.rsc');
if (fs.existsSync(indexRsc)) {
  fs.copyFileSync(indexRsc, path.join(DIST_DIR, 'index.rsc'));
}

const SUBROUTES = [
  'about',
  'accommodation',
  'dining',
  'facilities',
  'gallery',
  'location',
  'contact',
  'faq',
];

for (const route of SUBROUTES) {
  const routeHtml = path.join(NEXT_APP_DIR, `${route}.html`);
  if (fs.existsSync(routeHtml)) {
    fs.copyFileSync(routeHtml, path.join(DIST_DIR, `${route}.html`));
    const routeDir = path.join(DIST_DIR, route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.copyFileSync(routeHtml, path.join(routeDir, 'index.html'));
  }

  const routeRsc = path.join(NEXT_APP_DIR, `${route}.rsc`);
  if (fs.existsSync(routeRsc)) {
    fs.copyFileSync(routeRsc, path.join(DIST_DIR, `${route}.rsc`));
  }
}

const notFoundHtml = path.join(NEXT_APP_DIR, '_not-found.html');
if (fs.existsSync(notFoundHtml)) {
  fs.copyFileSync(notFoundHtml, path.join(DIST_DIR, '404.html'));
}

const robotsBody = path.join(NEXT_APP_DIR, 'robots.txt.body');
if (fs.existsSync(robotsBody)) {
  fs.copyFileSync(robotsBody, path.join(DIST_DIR, 'robots.txt'));
}

const sitemapBody = path.join(NEXT_APP_DIR, 'sitemap.xml.body');
if (fs.existsSync(sitemapBody)) {
  fs.copyFileSync(sitemapBody, path.join(DIST_DIR, 'sitemap.xml'));
}

console.log(
  '[prepare-vercel-dist] Successfully generated dist/ while preserving native .next/ server & image optimization output.'
);
