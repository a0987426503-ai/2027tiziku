import type { APIRoute } from 'astro';
import { CORE_PROVIDERS } from '@/lib/core-data';
import { LIBRARY_SHELVES } from '@/lib/shelves';
import { ALL_ARTICLES } from '@/data/articles';
import { SITE_ORIGIN } from '@/lib/nav';

export const GET: APIRoute = () => {
  const staticPaths = [
    '/',
    '/airports/',
    '/pricing/',
    '/coupons/',
    '/library/',
    '/articles/',
    '/diagrams/',
    '/faq/',
    '/search/',
    '/methodology/',
    '/changelog/',
    '/about/',
    '/disclaimer/',
    ...CORE_PROVIDERS.map((p) => `/airports/${p.id}/`),
    ...LIBRARY_SHELVES.map((s) => s.hubPath),
    ...ALL_ARTICLES.map((a) => `/articles/${a.slug}/`),
  ];

  const uniquePaths = [...new Set(staticPaths)];
  const lastmod = '2026-12-10';
  const urls = uniquePaths
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE_ORIGIN}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
