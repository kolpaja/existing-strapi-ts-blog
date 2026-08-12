/**
 * umrah-trip slug helpers
 */

interface SlugSourceData {
  title?: string;
  destination?: string;
  month?: string;
  year?: number;
}

// destination/month/year match the price+geo+year keyword clusters in
// docs/idriztravelumra-umrah-trip-seo-data.md — title alone misses that intent.
export function buildSlugSource(data: SlugSourceData) {
  return [data.title, data.destination, data.month, data.year].filter(Boolean).join(' ');
}
