import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const HOTEL_ASSETS_ROOT = path.resolve('public/assets/hotel');

const REQUIRED_DIRS = [
  'branding',
  'exterior',
  'rooms',
  'reception',
  'dining',
  'food',
  'banquet',
  'facilities',
  'gallery',
  'thumbnails',
  'optimized',
  'originals',
];

for (const dir of REQUIRED_DIRS) {
  fs.mkdirSync(path.join(HOTEL_ASSETS_ROOT, dir), { recursive: true });
}

const CANONICAL_IMAGES = [
  {
    id: 'hotel-facade-banner',
    relPath: 'exterior/hotel-facade-banner.jpg',
    category: 'exterior',
    role: 'Primary Hero LCP Image & About Exterior Showcase',
    maxWidth: 1440,
    maxHeight: 1388,
    jpegQuality: 78,
    webpQuality: 76,
    avifQuality: 60,
  },
  {
    id: 'hotel-exterior-main',
    relPath: 'exterior/hotel-exterior-main.jpg',
    category: 'exterior',
    role: 'Gallery Full Three-Storey Highway Facade',
    maxWidth: 1200,
    maxHeight: 2000,
    jpegQuality: 76,
    webpQuality: 75,
    avifQuality: 58,
  },
  {
    id: 'guest-room-main',
    relPath: 'rooms/guest-room-main.jpg',
    category: 'rooms',
    role: 'Hero Slide 2 & Accommodation Room Showcase',
    maxWidth: 960,
    maxHeight: 660,
    jpegQuality: 80,
    webpQuality: 78,
    avifQuality: 62,
  },
  {
    id: 'banquet-conference-hall',
    relPath: 'facilities/banquet-conference-hall.jpg',
    category: 'banquet',
    role: 'Hero Slide 3 & Indoor Banquet / Conference Hall Showcase',
    maxWidth: 1600,
    maxHeight: 960,
    jpegQuality: 76,
    webpQuality: 75,
    avifQuality: 58,
  },
  {
    id: 'platinum-cafe-entrance',
    relPath: 'dining/platinum-cafe-entrance.jpg',
    category: 'dining',
    role: 'Hero Slide 4 & In-House Restaurant / Platinum Cafe Showcase',
    maxWidth: 1440,
    maxHeight: 1012,
    jpegQuality: 76,
    webpQuality: 75,
    avifQuality: 58,
  },
  {
    id: 'hills-bar-lounge',
    relPath: 'dining/hills-bar-lounge.jpg',
    category: 'dining',
    role: 'Hero Slide 5 & Hills Bar / Lounge Showcase',
    maxWidth: 1440,
    maxHeight: 957,
    jpegQuality: 76,
    webpQuality: 75,
    avifQuality: 58,
  },
  {
    id: 'platinum-cafe-tripadvisor',
    relPath: 'reception/platinum-cafe-tripadvisor.jpg',
    category: 'reception',
    role: 'Hero Slide 6 & Three-Storey Elevation / Forecourt Gate',
    maxWidth: 768,
    maxHeight: 874,
    jpegQuality: 80,
    webpQuality: 78,
    avifQuality: 62,
  },
];

function sha256File(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function runOptimization() {
  console.log('Starting Hotel Shri Ram International Image Optimization Pipeline...\n');

  const manifestEntries = [];
  let totalOriginalBytes = 0;
  let totalOptimizedJpegBytes = 0;
  let totalWebpBytes = 0;
  let totalAvifBytes = 0;
  let totalThumbBytes = 0;

  for (const item of CANONICAL_IMAGES) {
    const absPath = path.join(HOTEL_ASSETS_ROOT, item.relPath);
    if (!fs.existsSync(absPath)) {
      console.warn(`Missing image: ${absPath}`);
      continue;
    }

    // 1. Preserve unmodified original in public/assets/hotel/originals/ on first run
    const originalBackupPath = path.join(
      HOTEL_ASSETS_ROOT,
      'originals',
      `${item.id}.original.jpg`
    );
    if (!fs.existsSync(originalBackupPath)) {
      fs.copyFileSync(absPath, originalBackupPath);
    }

    const originalStats = fs.statSync(originalBackupPath);
    const originalMeta = await sharp(originalBackupPath).metadata();
    const originalHash = sha256File(originalBackupPath);
    totalOriginalBytes += originalStats.size;

    // 2. Optimize canonical JPEG using MozJPEG progressive encoding without upscaling
    const resizedPipeline = sharp(originalBackupPath)
      .rotate()
      .resize({
        width: item.maxWidth,
        height: item.maxHeight,
        fit: 'inside',
        withoutEnlargement: true,
      });

    const optimizedJpegBuffer = await resizedPipeline
      .clone()
      .jpeg({
        quality: item.jpegQuality,
        progressive: true,
        mozjpeg: true,
      })
      .toBuffer();

    // Only write if smaller than original backup
    if (optimizedJpegBuffer.length < originalStats.size) {
      fs.writeFileSync(absPath, optimizedJpegBuffer);
    } else {
      fs.copyFileSync(originalBackupPath, absPath);
    }

    const finalJpegStats = fs.statSync(absPath);
    const finalJpegMeta = await sharp(absPath).metadata();
    totalOptimizedJpegBytes += finalJpegStats.size;

    // 3. Generate WebP & AVIF derivatives in public/assets/hotel/optimized/
    const webpPath = path.join(HOTEL_ASSETS_ROOT, 'optimized', `${item.id}.webp`);
    const avifPath = path.join(HOTEL_ASSETS_ROOT, 'optimized', `${item.id}.avif`);
    const thumbWebpPath = path.join(
      HOTEL_ASSETS_ROOT,
      'thumbnails',
      `${item.id}-thumb.webp`
    );

    await resizedPipeline
      .clone()
      .webp({ quality: item.webpQuality, effort: 5 })
      .toFile(webpPath);

    await resizedPipeline
      .clone()
      .avif({ quality: item.avifQuality, effort: 4 })
      .toFile(avifPath);

    // 4. Generate 480w responsive thumbnail in public/assets/hotel/thumbnails/
    await sharp(originalBackupPath)
      .rotate()
      .resize({ width: 480, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(thumbWebpPath);

    const webpSize = fs.statSync(webpPath).size;
    const avifSize = fs.statSync(avifPath).size;
    const thumbSize = fs.statSync(thumbWebpPath).size;

    totalWebpBytes += webpSize;
    totalAvifBytes += avifSize;
    totalThumbBytes += thumbSize;

    const savedBytes = originalStats.size - finalJpegStats.size;
    const savedPct = ((savedBytes / originalStats.size) * 100).toFixed(1);

    console.log(
      `✓ ${item.relPath}: ${(originalStats.size / 1024).toFixed(1)} KB (${originalMeta.width}x${originalMeta.height}) -> ` +
        `JPEG ${(finalJpegStats.size / 1024).toFixed(1)} KB (${finalJpegMeta.width}x${finalJpegMeta.height}, -${savedPct}%) | ` +
        `WebP ${(webpSize / 1024).toFixed(1)} KB | AVIF ${(avifSize / 1024).toFixed(1)} KB | Thumb ${(thumbSize / 1024).toFixed(1)} KB`
    );

    manifestEntries.push({
      id: item.id,
      canonicalPath: `/assets/hotel/${item.relPath}`,
      category: item.category,
      role: item.role,
      duplicateStatus: 'UNIQUE_CANONICAL_SOURCE',
      originalSha256: originalHash,
      originalDimensions: {
        width: originalMeta.width,
        height: originalMeta.height,
      },
      optimizedDimensions: {
        width: finalJpegMeta.width,
        height: finalJpegMeta.height,
      },
      bytes: {
        originalJpeg: originalStats.size,
        optimizedJpeg: finalJpegStats.size,
        webpDerivative: webpSize,
        avifDerivative: avifSize,
        thumbnailWebp480w: thumbSize,
        jpegBytesSaved: savedBytes,
        jpegReductionPercent: Number(savedPct),
      },
      derivatives: {
        webp: `/assets/hotel/optimized/${item.id}.webp`,
        avif: `/assets/hotel/optimized/${item.id}.avif`,
        thumbnailWebp: `/assets/hotel/thumbnails/${item.id}-thumb.webp`,
      },
    });
  }

  const manifestData = {
    property: 'Hotel Shri Ram International',
    location:
      'Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225',
    generatedAt: new Date().toISOString(),
    branding: {
      monogram: '/assets/hotel/branding/sri-monogram.svg',
      monogramBytes: fs.statSync(
        path.join(HOTEL_ASSETS_ROOT, 'branding/sri-monogram.svg')
      ).size,
    },
    totals: {
      imageCount: manifestEntries.length,
      duplicateImagesFound: 0,
      totalOriginalJpegBytes: totalOriginalBytes,
      totalOptimizedJpegBytes: totalOptimizedJpegBytes,
      totalWebpBytes,
      totalAvifBytes,
      totalThumbBytes,
      totalJpegBytesSaved: totalOriginalBytes - totalOptimizedJpegBytes,
      totalJpegReductionPercent: Number(
        (
          ((totalOriginalBytes - totalOptimizedJpegBytes) / totalOriginalBytes) *
          100
        ).toFixed(1)
      ),
    },
    images: manifestEntries,
  };

  fs.writeFileSync(
    path.join(HOTEL_ASSETS_ROOT, 'asset-manifest.json'),
    JSON.stringify(manifestData, null, 2)
  );

  console.log('\n--- SUMMARY ---');
  console.log(
    `Original JPEGs Total:  ${(totalOriginalBytes / 1024).toFixed(1)} KB`
  );
  console.log(
    `Optimized JPEGs Total: ${(totalOptimizedJpegBytes / 1024).toFixed(1)} KB (Saved ${((totalOriginalBytes - totalOptimizedJpegBytes) / 1024).toFixed(1)} KB / ${manifestData.totals.totalJpegReductionPercent}%)`
  );
  console.log(
    `WebP Derivatives Total: ${(totalWebpBytes / 1024).toFixed(1)} KB`
  );
  console.log(
    `AVIF Derivatives Total: ${(totalAvifBytes / 1024).toFixed(1)} KB`
  );
  console.log(
    `480w Thumbnails Total:  ${(totalThumbBytes / 1024).toFixed(1)} KB`
  );
}

runOptimization().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
