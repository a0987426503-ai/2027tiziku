import type { SvgDiagramSpec, ShelfCode } from '@/types/core';
import { SVG_BATCH_01 } from './batch-01';
import { SVG_BATCH_02 } from './batch-02';
import { SVG_BATCH_03 } from './batch-03';

/**
 * 全站 36 张原创无障碍技术 SVG 图表（六馆每馆 6 张）
 */
export const ALL_SVG_SPECS: SvgDiagramSpec[] = [
  ...SVG_BATCH_01,
  ...SVG_BATCH_02,
  ...SVG_BATCH_03,
];

export const SVG_SPEC_MAP: Map<string, SvgDiagramSpec> = new Map(
  ALL_SVG_SPECS.map((s) => [s.id, s])
);

export function getSvgSpec(id: string): SvgDiagramSpec | undefined {
  return SVG_SPEC_MAP.get(id);
}

export function getSvgsByShelf(shelf: ShelfCode): SvgDiagramSpec[] {
  return ALL_SVG_SPECS.filter((s) => s.shelf === shelf);
}
