import type { FullArticleRecord, ShelfCode } from '@/types/core';
import { BATCH_01_ARTICLES } from './batch-01';
import { BATCH_02_ARTICLES } from './batch-02';
import { BATCH_03_ARTICLES } from './batch-03';
import { BATCH_04_ARTICLES } from './batch-04';
import { BATCH_05_ARTICLES } from './batch-05';
import { BATCH_06_ARTICLES } from './batch-06';
import { BATCH_07_ARTICLES } from './batch-07';
import { BATCH_08_ARTICLES } from './batch-08';
import { BATCH_09_ARTICLES } from './batch-09';
import { BATCH_10_ARTICLES } from './batch-10';

/**
 * 全量 250 篇已完成正文生产与审计的文章集合（TK-001 至 TK-250）
 */
export const ALL_ARTICLES: FullArticleRecord[] = [
  ...BATCH_01_ARTICLES,
  ...BATCH_02_ARTICLES,
  ...BATCH_03_ARTICLES,
  ...BATCH_04_ARTICLES,
  ...BATCH_05_ARTICLES,
  ...BATCH_06_ARTICLES,
  ...BATCH_07_ARTICLES,
  ...BATCH_08_ARTICLES,
  ...BATCH_09_ARTICLES,
  ...BATCH_10_ARTICLES,
];

const SLUG_MAP = new Map<string, FullArticleRecord>(ALL_ARTICLES.map((a) => [a.slug, a]));
const ID_MAP = new Map<string, FullArticleRecord>(ALL_ARTICLES.map((a) => [a.id, a]));

export function getArticleBySlug(slug: string): FullArticleRecord | undefined {
  return SLUG_MAP.get(slug);
}

export function getArticleById(id: string): FullArticleRecord | undefined {
  return ID_MAP.get(id);
}

export function getFullArticlesByShelf(shelf: ShelfCode): FullArticleRecord[] {
  return ALL_ARTICLES.filter((a) => a.shelf === shelf);
}

export function getFullArticlesByBrand(brandId: string): FullArticleRecord[] {
  return ALL_ARTICLES.filter((a) => a.relatedBrands.includes(brandId));
}
