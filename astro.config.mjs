// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// The sitemap's lastmod: the pages change with a commit or a new release, so
// the newer of the two. The release date comes from dist/version.json, written
// earlier in the same build (the sitemap is made after the pages).
function lastChanged() {
  const dates = [];
  try {
    dates.push(execSync('git log -1 --format=%cI', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
  } catch {}
  try {
    dates.push(JSON.parse(readFileSync(new URL('./dist/version.json', import.meta.url), 'utf8')).publishedAt);
  } catch {}
  const times = dates.map((d) => Date.parse(d)).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)).toISOString() : undefined;
}
/** @type {string | undefined} */
let lastmod;

// The site lives at https://cinemakom.sharon-xa.com/ (a Render static site).
// Every internal link goes through url() in src/lib/url.ts, so another domain
// or a base path is a change to `site` (and `base`) here and nothing else.
export default defineConfig({
  site: 'https://cinemakom.sharon-xa.com',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    // One small stylesheet: inline it so the first paint needs no extra request.
    inlineStylesheets: 'always',
  },
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'ar', locales: { ar: 'ar', en: 'en' } },
      filter: (page) => !page.includes('/404'),
      serialize: (item) => {
        lastmod ??= lastChanged();
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
