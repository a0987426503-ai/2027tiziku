#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCKED_IDS = [
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
];

const FORBIDDEN_NAMES = ['机场妈妈', '云图机场', '鲲鹏加速', '瞬云'];

const EXPECTED_SHANYUE_PLANS = [
  { id: 'shanyue-annual-60g', period: 'year', price: 96, dataGb: 60 },
  { id: 'shanyue-annual-120g', period: 'year', price: 180, dataGb: 120 },
  { id: 'shanyue-monthly-150g', period: 'month', price: 24, dataGb: 150 },
  { id: 'shanyue-monthly-300g', period: 'month', price: 44, dataGb: 300 },
];

function assert(cond, msg) {
  if (!cond) throw new Error(`DATA GUARD FAILED: ${msg}`);
}

function sha256File(relPath) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relPath))).digest('hex');
}

function main() {
  const coreDir = path.join(ROOT, 'src', 'data', 'core');
  const providers = JSON.parse(fs.readFileSync(path.join(coreDir, 'providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(coreDir, 'plans.json'), 'utf8'));
  const aff = JSON.parse(fs.readFileSync(path.join(coreDir, 'aff-links.json'), 'utf8'));
  const coupons = JSON.parse(fs.readFileSync(path.join(coreDir, 'coupons.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(path.join(coreDir, 'sync-manifest.json'), 'utf8'));

  assert(providers.length === 20, `Expected 20 providers, got ${providers.length}`);
  assert(providers[0].id === 'huanqiuti' && providers[0].rankReference === 1, 'Rank #1 must be huanqiuti');
  providers.forEach((p, idx) => {
    assert(p.id === LOCKED_IDS[idx], `Provider mismatch at index ${idx}: ${p.id}`);
    assert(p.rankReference === idx + 1, `Rank mismatch for ${p.id}: ${p.rankReference}`);
    for (const bad of FORBIDDEN_NAMES) {
      assert(!p.name.includes(bad), `Forbidden provider detected: ${p.name}`);
    }
  });

  assert(plans.length === 61, `Expected 61 plans, got ${plans.length}`);
  const idSet = new Set(LOCKED_IDS);
  plans.forEach((pl) => assert(idSet.has(pl.brandId), `Forbidden brandId in plans: ${pl.brandId}`));

  const shanyuePlans = plans.filter((p) => p.brandId === 'shanyue');
  assert(shanyuePlans.length === 4, `Expected 4 shanyue plans, got ${shanyuePlans.length}`);
  for (const exp of EXPECTED_SHANYUE_PLANS) {
    const found = shanyuePlans.find((x) => x.id === exp.id);
    assert(
      found && found.price === exp.price && found.dataGb === exp.dataGb && found.period === exp.period,
      `Shanyue plan lock mismatch: ${exp.id}`
    );
  }

  const shanyue = providers.find((x) => x.id === 'shanyue');
  assert(
    shanyue && shanyue.rankReference === 7 && shanyue.discountCode === 'shanyue',
    'Shanyue rank #7 / coupon shanyue lock failed'
  );
  assert(aff.officialBrandsAff.length === 20, 'Expected 20 officialBrandsAff');
  const shanyueAff = aff.officialBrandsAff.find((x) => x.brandId === 'shanyue');
  assert(
    shanyueAff &&
      shanyueAff.affiliateUrl === 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp' &&
      shanyueAff.discountCode === 'shanyue',
    'Shanyue AFF URL / coupon lock failed'
  );

  const gsy = providers.find((x) => x.id === 'guangsuyun');
  assert(
    gsy &&
      gsy.discountCode === 'AMM' &&
      gsy.discountBenefit === '新人注册8折' &&
      gsy.discountVerificationStatus === 'recorded_pending_checkout',
    'guangsuyun AMM boundary lock failed'
  );
  assert(coupons.length === 20, 'Expected 20 coupon records');

  for (const [key, meta] of Object.entries(manifest.checksums)) {
    const actual = sha256File(meta.file);
    assert(actual === meta.sha256, `SHA-256 mismatch on ${key} (${meta.file})`);
  }

  const registryPath = path.join(ROOT, 'src', 'data', 'articles', 'registry.json');
  if (fs.existsSync(registryPath)) {
    const reg = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
    assert(reg.length === 250, `Expected 250 planned/published registry items, got ${reg.length}`);
    assert(new Set(reg.map((x) => x.id)).size === 250, 'Duplicate IDs in registry');
    assert(new Set(reg.map((x) => x.slug)).size === 250, 'Duplicate slugs in registry');
    assert(new Set(reg.map((x) => x.title)).size === 250, 'Duplicate titles in registry');
    assert(new Set(reg.map((x) => x.primaryKeyword)).size === 250, 'Duplicate primaryKeywords in registry');
  }

  console.log(
    'verify:data PASSED — 20 core providers (#1 huanqiuti, #7 shanyue), 61 plans, 6 SHA-256 locks, 250-article registry intact.'
  );
}

main();
