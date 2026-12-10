import type { FullFaqEntry, ShelfCode } from '@/types/core';
import { FAQS_C1 } from './c1';
import { FAQS_C2 } from './c2';
import { FAQS_C3 } from './c3';
import { FAQS_C4 } from './c4';
import { FAQS_C5 } from './c5';
import { FAQS_C6 } from './c6';

/**
 * 全量 576 条正式原创 FAQ（六大主题馆每馆 96 条）
 */
export const ALL_FAQS: FullFaqEntry[] = [
  ...FAQS_C1,
  ...FAQS_C2,
  ...FAQS_C3,
  ...FAQS_C4,
  ...FAQS_C5,
  ...FAQS_C6,
];

export function getFaqsByShelf(code: ShelfCode): FullFaqEntry[] {
  return ALL_FAQS.filter((f) => f.shelfCode === code);
}

export function getFaqsByArticleId(articleId: string): FullFaqEntry[] {
  return ALL_FAQS.filter((f) => f.articleId === articleId);
}

export function getFaqsByBrandId(brandId: string): FullFaqEntry[] {
  return ALL_FAQS.filter((f) => f.relatedBrandIds?.includes(brandId));
}
