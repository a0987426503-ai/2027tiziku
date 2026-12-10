import { ALL_SVG_SPECS } from '@/data/svgs';
import type { ShelfCode } from '@/types/core';

export interface DiagramBlueprintMeta {
  id: string;
  shelf: ShelfCode;
  title: string;
  structureType: string;
  articleId: string;
  summary: string;
  hasLivePreview: boolean;
}

export const DIAGRAM_BLUEPRINTS: DiagramBlueprintMeta[] = ALL_SVG_SPECS.map((spec) => ({
  id: spec.id,
  shelf: spec.shelf,
  title: spec.title,
  structureType: spec.structureType,
  articleId: spec.articleId,
  summary: spec.summary,
  hasLivePreview: true,
}));
