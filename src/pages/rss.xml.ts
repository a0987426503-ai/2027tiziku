import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_ORIGIN, SITE_TAGLINE } from '@/lib/nav';
import { CORE_PROVIDERS } from '@/lib/core-data';
import { LIBRARY_SHELVES } from '@/lib/shelves';
import { ALL_ARTICLES } from '@/data/articles';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const items = [
    ...LIBRARY_SHELVES.map((s) => ({
      title: `${s.code} · ${s.name}`,
      link: `${SITE_ORIGIN}${s.hubPath}`,
      description: s.description,
    })),
    ...ALL_ARTICLES.slice(0, 30).map((a) => ({
      title: `${a.id} · ${a.title}`,
      link: `${SITE_ORIGIN}/articles/${a.slug}/`,
      description: a.seoDescription,
    })),
    ...CORE_PROVIDERS.slice(0, 10).map((p) => ({
      title: `#${p.rankReference} ${p.name}（${p.id}）规格与优惠核验档案`,
      link: `${SITE_ORIGIN}/airports/${p.id}/`,
      description: p.officialProfileSummary,
    })),
  ];

  const pubDate = new Date('2026-12-10T16:00:00Z').toUTCString();
  const itemsXml = items
    .map(
      (it) =>
        `    <item>\n      <title>${escapeXml(it.title)}</title>\n      <link>${escapeXml(it.link)}</link>\n      <guid isPermaLink="true">${escapeXml(it.link)}</guid>\n      <pubDate>${pubDate}</pubDate>\n      <description>${escapeXml(it.description)}</description>\n    </item>`
    )
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_ORIGIN}/</link>
    <description>${escapeXml(SITE_TAGLINE)}</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
