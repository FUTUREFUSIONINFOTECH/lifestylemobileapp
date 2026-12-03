/** Resolve local image paths safely for Vite dev, preview and sub-path deployments. */
export function resolveImagePath(src?: string): string {
  if (!src) return '';

  // Uploaded images and externally hosted images should be used as-is.
  if (/^(data:|blob:|https?:\/\/|\/\/)/i.test(src)) return src;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const clean = src.replace(/^\.\//, '').replace(/^\//, '');

  // Older seed data points into src/assets. These files are copied to public/images.
  const imageMarker = 'src/assets/images/';
  const imageIndex = clean.indexOf(imageMarker);
  if (imageIndex >= 0) {
    return `${normalizedBase}images/${clean.slice(imageIndex + imageMarker.length)}`;
  }

  // Public files are always resolved relative to Vite's configured base path.
  return `${normalizedBase}${clean}`;
}
