export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000' // set NEXT_PUBLIC_APP_URL before deploying;

export const isWhitelabelDomain = (): boolean => {
  if (typeof window === 'undefined') return false;
  const hostname = window.location.hostname;
  if (hostname === 'great.cards' || hostname === 'www.great.cards') return false;
  if (hostname === 'localhost' || hostname.includes('127.0.0.1')) return false;
  return true;
};

export const getCanonicalUrl = (path: string): string => {
  const cleanPath = path.replace(/\/$/, '') || '/';
  return `${SITE_URL}${cleanPath}`;
};

export const isHomePage = (path: string): boolean => {
  return path === '/' || path === '';
};
