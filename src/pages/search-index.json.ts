import type { APIRoute } from 'astro';
import { CORE_PLANS, CORE_PROVIDERS } from '@/lib/core-data';
import { LIBRARY_SHELVES } from '@/lib/shelves';
import { ALL_ARTICLES } from '@/data/articles';
import { ALL_FAQS } from '@/data/faqs';
import { ALL_SVG_SPECS } from '@/data/svgs';

export const GET: APIRoute = () => {
  const providerMap = new Map(CORE_PROVIDERS.map((p) => [p.id, p]));

  const rows = [
    ...CORE_PROVIDERS.map((p) => ({
      kind: '机场档案',
      title: `#${p.rankReference} ${p.name} (${p.id})`,
      summary: `${p.lineTypeRaw} · ¥${p.minMonthlyPrice}起 · 优惠码: ${p.discountCode || '无'}`,
      href: `/airports/${p.id}/`,
      searchText: `${p.rankReference} ${p.name} ${p.id} ${p.lineTypeRaw} ${p.protocolsRaw} ${p.discountCode} ${p.plansSummary}`.toLowerCase(),
    })),
    ...CORE_PLANS.map((pl) => {
      const b = providerMap.get(pl.brandId);
      return {
        kind: '套餐',
        title: `${b?.name || pl.brandId} · ${pl.name} (¥${pl.price})`,
        summary: `${pl.dataGb}GB · ${pl.dataPeriod} · ${pl.note || '核心锁定套餐'}`,
        href: `/pricing/`,
        searchText: `${b?.name || ''} ${pl.brandId} ${pl.name} ${pl.price} ${pl.dataPeriod}`.toLowerCase(),
      };
    }),
    ...LIBRARY_SHELVES.map((s) => ({
      kind: '专题馆',
      title: `${s.code} · ${s.name}`,
      summary: s.description,
      href: s.hubPath,
      searchText: `${s.code} ${s.name} ${s.tagline} ${s.focusKeywords.join(' ')}`.toLowerCase(),
    })),
    ...ALL_FAQS.map((f) => ({
      kind: 'FAQ',
      title: `${f.id} · [${f.shelfCode}] ${f.question}`,
      summary: f.answer.slice(0, 96) + '...',
      href: `/faq/?shelf=${f.shelfCode}#${f.id}`,
      searchText: `${f.id} ${f.shelfCode} ${f.categoryLabel} ${f.question} ${f.answer} ${f.keywords.join(' ')}`.toLowerCase(),
    })),
    ...ALL_SVG_SPECS.map((d) => ({
      kind: '技术SVG',
      title: `${d.id} · ${d.title}`,
      summary: `${d.structureType} — ${d.summary}`,
      href: `/diagrams/#${d.id}`,
      searchText: `${d.id} ${d.shelf} ${d.title} ${d.structureType} ${d.summary}`.toLowerCase(),
    })),
    ...ALL_ARTICLES.map((a) => ({
      kind: '技术长文',
      title: `${a.id} · ${a.title}`,
      summary: `${a.shelf} · 主词: ${a.primaryKeyword} · ${a.seoDescription.slice(0, 68)}...`,
      href: `/articles/${a.slug}/`,
      searchText: `${a.id} ${a.title} ${a.primaryKeyword} ${a.searchIntent} ${a.relatedBrands.join(' ')}`.toLowerCase(),
    })),
  ];

  return new Response(JSON.stringify(rows), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
