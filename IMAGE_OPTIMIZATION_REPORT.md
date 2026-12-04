# Hotel Image Optimization Report — Hotel Shri Ram International

## 1. Optimization Summary
All local photographs in `public/assets/hotel/` were audited, deduplicated by SHA-256 hash, stripped of non-essential EXIF metadata, resized to their maximum display dimensions, and encoded into progressive MozJPEG (canonical source for `next/image`), WebP, AVIF, and 480w WebP thumbnails via `scripts/optimize-hotel-images.mjs` (`sharp 0.35.5`).

- **Original Canonical JPEG Total**: `2,344.3 KB` (`2,400,564 bytes`)
- **Optimized Canonical MozJPEG Total**: `896.6 KB` (`918,125 bytes`) — **Saved `1,447.7 KB` (`61.8%` reduction)**
- **Pre-generated WebP Derivatives (`public/assets/hotel/optimized/*.webp`)**: `587.6 KB` (`74.9%` smaller than originals)
- **Pre-generated AVIF Derivatives (`public/assets/hotel/optimized/*.avif`)**: `613.6 KB` (`73.8%` smaller than originals)
- **Pre-generated 480w Thumbnails (`public/assets/hotel/thumbnails/*-thumb.webp`)**: `138.7 KB` total (`~19.8 KB` average per thumbnail)
- **Duplicate Check**: 0 duplicate image payloads found across the 7 canonical photographs (each has a unique SHA-256 digest recorded in `public/assets/hotel/asset-manifest.json`).

---

## 2. Per-Asset Optimization Table (Canonical Sources & Pre-Generated Derivatives)

| Asset Path (`public/assets/hotel/...`) | Primary Role | Original Dimensions | Optimized Dimensions | Original Size | Optimized MozJPEG | Pre-Generated WebP | Pre-Generated AVIF | 480w Thumb WebP | JPEG Savings |
| :--- | :--- | :---: | :---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `exterior/hotel-facade-banner.jpg` | Hero LCP Slide 0 & Exterior Banner | `1536 × 1480` | `1440 × 1388` | `415.7 KB` | **`180.8 KB`** | `110.8 KB` | `123.0 KB` | `20.7 KB` | **`-56.5%`** |
| `exterior/hotel-exterior-main.jpg` | Hero Slide 1, Story & Exterior Gallery | `1536 × 2560` | `1200 × 2000` | `639.0 KB` | **`194.8 KB`** | `124.0 KB` | `129.6 KB` | `32.0 KB` | **`-69.5%`** |
| `facilities/banquet-conference-hall.jpg` | Banquet Hall, Events & Hero Slide 5 | `2560 × 1536` | `1600 × 960` | `560.4 KB` | **`119.7 KB`** | `75.3 KB` | `85.4 KB` | `12.6 KB` | **`-78.6%`** |
| `dining/platinum-cafe-entrance.jpg` | Platinum Cafe & Restaurant Card / Slide 3 | `1536 × 1080` | `1439 × 1012` | `290.8 KB` | **`119.7 KB`** | `79.1 KB` | `80.9 KB` | `16.1 KB` | **`-58.8%`** |
| `dining/hills-bar-lounge.jpg` | Hill's Bar & Lounge Card / Slide 4 | `2048 × 1361` | `1440 × 957` | `230.7 KB` | **`108.5 KB`** | `72.6 KB` | `74.0 KB` | `14.4 KB` | **`-53.0%`** |
| `reception/platinum-cafe-tripadvisor.jpg` | Reception & Cafe Entrance Feature | `768 × 874` | `768 × 874` | `110.1 KB` | **`84.1 KB`** | `60.5 KB` | `56.5 KB` | `26.3 KB` | **`-23.6%`** |
| `rooms/guest-room-main.jpg` | Accommodation Cards & Hero Slide 2 | `960 × 660` | `960 × 660` | `97.7 KB` | **`88.9 KB`** | `65.3 KB` | `64.1 KB` | `16.5 KB` | **`-9.0%`** |
| `branding/hsri-monogram.svg` | Header & Footer Vector Monogram | `64 × 64` (SVG) | `64 × 64` (SVG) | `0.85 KB` | **`0.85 KB`** (SVG) | N/A | N/A | N/A | Vector |
| **TOTAL (7 Photographs)** | **All Property Photography** | — | — | **`2,344.3 KB`** | **`896.6 KB`** | **`587.6 KB`** | **`613.6 KB`** | **`138.7 KB`** | **`-61.8%`** |

---

## 3. Live `/_next/image` Responsive AVIF Negotiation Benchmarks
When served through the Next.js Image Optimization API (`/_next/image`) with `Accept: image/avif,image/webp,*/*`, the browser receives viewport-tailored AVIF payloads with `Cache-Control: public, max-age=315360000, immutable`:

| Viewport / Component Context | Source Image | Requested Width & Quality | Negotiated Content-Type | Actual Wire Transfer Size | Reduction vs. Original Raw File |
| :--- | :--- | :---: | :---: | ---: | ---: |
| **Mobile Hero LCP (Slide 0)** | `/assets/hotel/exterior/hotel-facade-banner.jpg` | `w=640&q=82` | `image/avif` | **`21.4 KB`** (`21,955 B`) | **`-94.8%`** (vs `415.7 KB`) |
| **Desktop Hero LCP (Slide 0)** | `/assets/hotel/exterior/hotel-facade-banner.jpg` | `w=1200&q=82` | `image/avif` | **`56.9 KB`** (`58,284 B`) | **`-86.3%`** (vs `415.7 KB`) |
| **Mobile Room Category Card** | `/assets/hotel/rooms/guest-room-main.jpg` | `w=384&q=75` | `image/avif` | **`6.7 KB`** (`6,858 B`) | **`-93.1%`** (vs `97.7 KB`) |
| **Mobile Gallery Grid Card** | `/assets/hotel/exterior/hotel-exterior-main.jpg` | `w=384&q=75` | `image/avif` | **`13.5 KB`** (`13,777 B`) | **`-97.9%`** (vs `639.0 KB`) |
| **Tablet Banquet Feature Card** | `/assets/hotel/facilities/banquet-conference-hall.jpg` | `w=750&q=75` | `image/avif` | **`17.5 KB`** (`17,896 B`) | **`-96.9%`** (vs `560.4 KB`) |

---

## 4. Organized Asset Directory Structure
All assets are organized under `public/assets/hotel/` with a machine-readable manifest at `public/assets/hotel/asset-manifest.json`:

```text
public/assets/hotel/
├── asset-manifest.json                 # Complete SHA-256, dimension & derivative manifest
├── branding/
│   └── hsri-monogram.svg               # 866-byte vector crest (instant inline/SVG render)
├── exterior/
│   ├── hotel-facade-banner.jpg         # 1440×1388 progressive MozJPEG (180.8 KB)
│   └── hotel-exterior-main.jpg         # 1200×2000 progressive MozJPEG (194.8 KB)
├── rooms/
│   └── guest-room-main.jpg             # 960×660 progressive MozJPEG (88.9 KB)
├── dining/
│   ├── platinum-cafe-entrance.jpg      # 1439×1012 progressive MozJPEG (119.7 KB)
│   └── hills-bar-lounge.jpg            # 1440×957 progressive MozJPEG (108.5 KB)
├── reception/
│   └── platinum-cafe-tripadvisor.jpg   # 768×874 progressive MozJPEG (84.1 KB)
├── facilities/
│   └── banquet-conference-hall.jpg     # 1600×960 progressive MozJPEG (119.7 KB)
├── banquet/
│   └── .gitkeep
├── food/
│   └── .gitkeep
├── gallery/
│   └── .gitkeep
├── optimized/                          # Direct .webp and .avif derivatives for all 7 photos
│   ├── hotel-facade-banner.webp / .avif
│   ├── hotel-exterior-main.webp / .avif
│   ├── guest-room-main.webp / .avif
│   ├── platinum-cafe-entrance.webp / .avif
│   ├── hills-bar-lounge.webp / .avif
│   ├── platinum-cafe-tripadvisor.webp / .avif
│   └── banquet-conference-hall.webp / .avif
├── thumbnails/                         # 480w fast-loading WebP thumbnails (12.6 KB – 32.0 KB)
│   ├── hotel-facade-banner-thumb.webp
│   ├── hotel-exterior-main-thumb.webp
│   ├── guest-room-main-thumb.webp
│   ├── platinum-cafe-entrance-thumb.webp
│   ├── hills-bar-lounge-thumb.webp
│   ├── platinum-cafe-tripadvisor-thumb.webp
│   └── banquet-conference-hall-thumb.webp
└── originals/                          # Unmodified backup originals (excluded from dist/ deploy)
```
