// Every internal URL goes through here (GUIDE §10.1), so a custom domain or a
// new base path is a change to astro.config.mjs only.
import type { Locale } from './format';

export type Page = 'home' | 'tv' | 'pc';

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const SITE = (import.meta.env.SITE ?? 'https://cinemakom.com').replace(/\/$/, '');

/** The web version (its own repo, sharon-xa/cinemakom-web): for iPhone, iPad,
 *  Mac and any device with a browser. A link only, never embedded. */
export const WEB_APP_URL = 'https://watch.cinemakom.com/';
export const WEB_APP_HOST = 'watch.cinemakom.com';

/** A path inside the site: url('fonts/x.woff2') → '/fonts/x.woff2'. */
export function url(path = ''): string {
  return BASE + path.replace(/^\/+/, '');
}

/** The URL of a page in a language: pageUrl('en', 'tv') → '/en/tv/'. */
export function pageUrl(locale: Locale, page: Page, hash = ''): string {
  const prefix = locale === 'en' ? 'en/' : '';
  const rest = page === 'home' ? '' : `${page}/`;
  return url(prefix + rest) + (hash ? `#${hash.replace(/^#/, '')}` : '');
}

/** The same URL with the site's origin, for canonical, hreflang, Open Graph and QR codes. */
export function absolute(path: string): string {
  return SITE + path;
}

/** The short TV address people type on a remote: 'cinemakom.com/tv'. */
export function tvAddress(locale: Locale = 'ar'): string {
  return absolute(pageUrl(locale, 'tv'))
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '');
}
