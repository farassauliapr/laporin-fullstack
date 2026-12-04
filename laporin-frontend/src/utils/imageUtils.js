/**
 * Mengoptimalkan URL gambar Unsplash dengan ukuran proporsional, format WebP,
 * dan kualitas terkompresi agar payload gambar lebih ringan.
 */
export function getOptimizedPhotoUrl(url, width = 128, quality = 70) {
  if (typeof url !== 'string' || !url.trim()) return null;

  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'images.unsplash.com') {
      parsed.searchParams.set('w', String(width));
      parsed.searchParams.set('q', String(quality));
      parsed.searchParams.set('fm', 'webp');
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('fit', 'crop');
      return parsed.toString();
    }
  } catch {
    // Biarkan URL relatif atau blob URL apa adanya
  }

  return url;
}

