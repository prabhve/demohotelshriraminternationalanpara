import fs from 'node:fs';
import path from 'node:path';

const REQUIRED_DIRS = [
  'public/assets/hotel/branding',
  'public/assets/hotel/exterior',
  'public/assets/hotel/rooms',
  'public/assets/hotel/reception',
  'public/assets/hotel/dining',
  'public/assets/hotel/restaurant',
  'public/assets/hotel/food',
  'public/assets/hotel/ambience',
  'public/assets/hotel/facilities',
  'public/assets/hotel/gallery',
  'public/assets/hotel/videos',
];

const FORBIDDEN_PATTERNS = [
  'images.unsplash.com',
  'plus.unsplash.com',
  'images.pexels.com',
  'picsum.photos',
  'via.placeholder.com',
  'placehold.co',
];

console.log('=== HOTEL SHRI RAM INTERNATIONAL (ANPARA) ASSET & CODEBASE VERIFICATION ===');

let hasError = false;

for (const dir of REQUIRED_DIRS) {
  if (!fs.existsSync(dir)) {
    console.error(`[FAIL] Missing required directory: ${dir}`);
    hasError = true;
  }
}
if (!hasError) {
  console.log(`[PASS] All ${REQUIRED_DIRS.length} required /public/assets/hotel/* directories exist.`);
}

const manifestPath = 'public/assets/hotel/asset-manifest.json';
if (!fs.existsSync(manifestPath)) {
  console.error('[FAIL] Missing public/assets/hotel/asset-manifest.json');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
for (const asset of manifest.authorizedLocalAssets || []) {
  const diskPath = path.join('public', asset.localPath.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    console.error(`[FAIL] Missing local file for manifest entry: ${diskPath}`);
    hasError = true;
  } else {
    const stat = fs.statSync(diskPath);
    if (stat.size < 500) {
      console.error(`[FAIL] Asset file suspiciously small (${stat.size} bytes): ${diskPath}`);
      hasError = true;
    } else {
      console.log(`[PASS] Verified authentic local asset: ${asset.localPath} (${stat.size} bytes)`);
    }
  }
}

function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(full);
    } else if (/\.(tsx?|jsx?|css|html)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      for (const forbidden of FORBIDDEN_PATTERNS) {
        if (content.includes(forbidden)) {
          console.error(`[FAIL] Forbidden external stock image domain "${forbidden}" found in ${full}`);
          hasError = true;
        }
      }
    }
  }
}

scanDir('app');
scanDir('src');
if (!hasError) {
  console.log('[PASS] Zero external stock image URLs or hotlinks found in /app and /src.');
  console.log('=== VERIFICATION SUCCEEDED ===');
} else {
  process.exit(1);
}
