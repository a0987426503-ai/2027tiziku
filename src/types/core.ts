export type ShelfCode = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';

export type CouponVerificationStatus =
  | 'snapshot_recorded'
  | 'recorded_pending_checkout'
  | 'no_coupon';

export type PlanPeriod = 'month' | 'year' | 'one_time';
export type PlanDataPeriod = 'monthly_reset' | 'annual_total' | 'lifetime_quota';

export interface ProviderRecord {
  id: string;
  slug: string;
  rankReference: number;
  name: string;
  launchedYear: number;
  minMonthlyPrice: number;
  plansSummary: string;
  lineTypeRaw: string;
  lineCategory: 'dedicated' | 'bgp' | string;
  protocolsRaw: string;
  protocols: string[];
  deviceLimitType: string;
  clientSupport: string;
  refundPolicy: string;
  dataUpdatedAt: string;
  officialProfileSummary: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string;
  affiliateEnabled: boolean;
  affiliateStatus: string;
  specsRecordStatus: string;
  discountBenefit: string;
  discountEligibility: string;
  discountValidUntil: string;
  discountSource: string;
  discountVerifiedAt: string;
  discountVerificationStatus: CouponVerificationStatus;
  discountStatusLabel: string;
}

export interface PlanRecord {
  id: string;
  brandId: string;
  name: string;
  period: PlanPeriod;
  price: number;
  currency: string;
  dataGb: number;
  dataPeriod: PlanDataPeriod;
  isPrimaryMonthly: boolean;
  note: string;
  sourceStatus: string;
  verifiedAt: string | null;
}

export interface CouponRecord {
  brandId: string;
  brandName: string;
  rankReference: number;
  discountCode: string;
  discountBenefit: string;
  eligibility: string;
  validPeriod: string;
  source: string;
  checkedAt: string;
  verificationStatus: CouponVerificationStatus;
  statusLabel: string;
}

export interface AffBrandRecord {
  brandId: string;
  brandName: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string;
  sourceVersion: string;
  status: string;
  discountBenefit: string;
  discountEligibility: string;
  discountValidUntil: string;
  discountSource: string;
  discountVerifiedAt: string;
  discountVerificationStatus: CouponVerificationStatus;
  discountStatusLabel: string;
}

export interface LedgerIssue {
  issueId: string;
  severity: 'high' | 'medium' | 'low';
  category: string;
  brandId: string;
  brandName: string;
  affectedScope: string;
  status: string;
}

export interface PlannedArticleRecord {
  index: number;
  id: string;
  slug: string;
  url: string;
  shelf: ShelfCode;
  shelfName: string;
  title: string;
  searchIntent: string;
  primaryKeyword: string;
  depthPlan: string;
  techVerifyMethod: string;
  referencePlan: string;
  dedupCheckedAgainstHistoricalCount: number;
  status: string;
}

export interface SeedFaqEntry {
  id: string;
  shelfCode: ShelfCode;
  categoryLabel: string;
  question: string;
  answer: string;
  relatedTargetHref: string;
  relatedTargetLabel: string;
  relatedBrandIds?: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: {
    lang: string;
    title: string;
    code: string;
  };
}

export interface ArticleFaqItem {
  q: string;
  a: string;
}

export interface ArticleRefItem {
  label: string;
  url: string;
}

export interface FullArticleRecord {
  id: string;
  slug: string;
  shelf: ShelfCode;
  title: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  searchIntent: string;
  lead: string;
  principleSummary: string;
  sections: ArticleSection[];
  troubleshooting: {
    symptom: string;
    diagnosis: string[];
  };
  riskAndRollback: {
    riskNote: string;
    rollbackSteps: string[];
  };
  faqs: ArticleFaqItem[];
  references: ArticleRefItem[];
  relatedSlugs: string[];
  relatedBrands: string[];
  diagramId: string;
  updatedAt: string;
}

export interface FullFaqEntry {
  id: string;
  shelfCode: ShelfCode;
  categoryLabel: string;
  question: string;
  answer: string;
  example?: string;
  riskBoundary: string;
  articleId: string;
  relatedTargetHref: string;
  relatedTargetLabel: string;
  keywords: string[];
  relatedBrandIds?: string[];
}

export interface SvgDiagramSpec {
  id: string;
  shelf: ShelfCode;
  title: string;
  structureType: string;
  articleId: string;
  summary: string;
  viewBoxW: number;
  viewBoxH: number;
  ariaTitle: string;
  ariaDesc: string;
  bodySvg: string;
}
