/**
 * Read a PiePay theme token (defined in src/app/globals.css as an "R G B" triplet)
 * and return it as a hex string, for libraries that need literal colours (e.g. canvas-confetti).
 * Keeps components free of hardcoded hex values.
 */
export const themeHex = (token: string): string => {
  if (typeof window === 'undefined') return '';
  const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return '';
  return '#' + parts.slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join('');
};
