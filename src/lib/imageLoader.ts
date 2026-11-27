'use client';

export interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export default function hotelImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  const q = quality || 75;
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  const separator = src.includes('?') ? '&' : '?';
  return `${src}${separator}w=${width}&q=${q}`;
}
