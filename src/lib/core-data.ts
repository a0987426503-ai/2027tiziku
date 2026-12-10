import providersRaw from '@/data/core/providers.json';
import plansRaw from '@/data/core/plans.json';
import couponsRaw from '@/data/core/coupons.json';
import affLinksRaw from '@/data/core/aff-links.json';
import ledgerRaw from '@/data/core/data-issues-ledger.json';
import manifestRaw from '@/data/core/sync-manifest.json';
import type {
  AffBrandRecord,
  CouponRecord,
  LedgerIssue,
  PlanRecord,
  ProviderRecord,
} from '@/types/core';

export const CORE_PROVIDERS = providersRaw as ProviderRecord[];
export const CORE_PLANS = plansRaw as PlanRecord[];
export const CORE_COUPONS = couponsRaw as CouponRecord[];
export const CORE_AFF_LIST = affLinksRaw.officialBrandsAff as AffBrandRecord[];
export const CORE_LEDGER_ISSUES = (ledgerRaw as { issues: LedgerIssue[] }).issues;
export const CORE_MANIFEST = manifestRaw;

export function getProviderById(brandId: string): ProviderRecord | undefined {
  return CORE_PROVIDERS.find((p) => p.id === brandId);
}

export function getPlansByBrandId(brandId: string): PlanRecord[] {
  return CORE_PLANS.filter((pl) => pl.brandId === brandId);
}

export function getPrimaryMonthlyPlan(brandId: string): PlanRecord | undefined {
  const brandPlans = getPlansByBrandId(brandId);
  return brandPlans.find((pl) => pl.isPrimaryMonthly) || brandPlans.find((pl) => pl.period === 'month') || brandPlans[0];
}

export function getAffByBrandId(brandId: string): AffBrandRecord | undefined {
  return CORE_AFF_LIST.find((a) => a.brandId === brandId);
}

export function getCouponByBrandId(brandId: string): CouponRecord | undefined {
  return CORE_COUPONS.find((c) => c.brandId === brandId);
}

/**
 * Calculate conservative effective monthly price (CNY) and effective cost per GB (CNY/GB).
 * Respects annual_total (total quota for whole year) vs monthly_reset (quota * 12 for year) vs lifetime_quota.
 */
export function computePlanMetrics(plan: PlanRecord, multiplier = 1): {
  effectiveMonthlyPrice: number | null;
  totalPeriodQuotaGb: number;
  effectiveQuotaAfterMultiplierGb: number;
  costPerGb: number;
  periodLabel: string;
  quotaBadge: string;
} {
  const safeMult = multiplier > 0 ? multiplier : 1;
  let totalPeriodQuotaGb = plan.dataGb;
  let effectiveMonthlyPrice: number | null = plan.price;
  let periodLabel = '月付 · 按月重置';
  let quotaBadge = `${plan.dataGb} GB / 月`;

  if (plan.period === 'year') {
    effectiveMonthlyPrice = Number((plan.price / 12).toFixed(2));
    if (plan.dataPeriod === 'annual_total') {
      totalPeriodQuotaGb = plan.dataGb;
      periodLabel = '年付 · 整年一次性总量';
      quotaBadge = `${plan.dataGb} GB / 全年（约 ${(plan.dataGb / 12).toFixed(2)} GB/月）`;
    } else {
      totalPeriodQuotaGb = plan.dataGb * 12;
      periodLabel = '年付 · 按月重置';
      quotaBadge = `${plan.dataGb} GB / 月（年累计 ${totalPeriodQuotaGb} GB）`;
    }
  } else if (plan.period === 'one_time' || plan.dataPeriod === 'lifetime_quota') {
    effectiveMonthlyPrice = null;
    totalPeriodQuotaGb = plan.dataGb;
    periodLabel = '一次性 · 不限时流量包';
    quotaBadge = `${plan.dataGb} GB（用完为止）`;
  }

  const effectiveQuotaAfterMultiplierGb = Number((totalPeriodQuotaGb / safeMult).toFixed(2));
  const costPerGb = effectiveQuotaAfterMultiplierGb > 0
    ? Number((plan.price / effectiveQuotaAfterMultiplierGb).toFixed(3))
    : 0;

  return {
    effectiveMonthlyPrice,
    totalPeriodQuotaGb,
    effectiveQuotaAfterMultiplierGb,
    costPerGb,
    periodLabel,
    quotaBadge,
  };
}

export function getCouponBadgeMeta(status: ProviderRecord['discountVerificationStatus']): {
  label: string;
  toneClass: 'is-ok' | 'is-warn' | 'is-muted';
} {
  switch (status) {
    case 'snapshot_recorded':
      return { label: '快照已收录 · 结账页核验', toneClass: 'is-ok' };
    case 'recorded_pending_checkout':
      return { label: '补充待核销 · 结账页实单复核', toneClass: 'is-warn' };
    case 'no_coupon':
    default:
      return { label: '无公开码 · 官网直购', toneClass: 'is-muted' };
  }
}
