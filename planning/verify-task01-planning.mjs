#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLANNING_DIR = __dirname;

const REQUIRED_FILES = [
  'project-environment-audit.md',
  'core-airport-data-audit.md',
  'historical-sites-design-comparison.md',
  'competitor-deep-research.md',
  'industry-knowledge-map.md',
  'keyword-research-plan.md',
  'original-design-strategy.md',
  'website-information-architecture.md',
  'first-250-articles-plan.md',
  'first-250-articles-registry.json',
  'quality-gates-and-acceptance-plan.md',
  'task01-revision-report.md',
  'task01-final-report.md',
];

const UPSTREAM_CORE_DIR = 'D:/公司赞助/2027jichangku.homes/src/data/core';
const EXPECTED_UPSTREAM_SHA256 = {
  'providers.json': '35367b560471f5e4e500e6ba906b80ce190346cf18d13249c61124a31588a5bd',
  'plans.json': 'cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c',
  'aff-links.json': 'e593e35b51b8c0d49b575286a00162cdeca4faad980a0b9ebc33d8c6744881b7',
  'raw-aff-links.json': 'ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e',
  'coupons.json': 'db00209d66a57aa35f92df6075d873e06bd8b554ae87925e265986dcdd656846',
  'data-issues-ledger.json': '88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1',
};

const LOCKED_IDS = [
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
];
const FORBIDDEN_NAMES = ['机场妈妈', '云图机场', '鲲鹏加速', '瞬云'];

function assert(cond, msg) {
  if (!cond) throw new Error(`TASK01-R AUDIT FAILED: ${msg}`);
}

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function bigrams(s) {
  const clean = s.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
  const set = new Set();
  for (let i = 0; i < clean.length - 1; i++) set.add(clean.slice(i, i + 2));
  return set;
}

function jaccard(a, b) {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

function loadHistoricalTitleEntries() {
  const sites = [
    'tiziznz2027.mom',
    'tizizhijia2027.click',
    'jichangtu2027.top',
    '2027kexueshangwang.homes',
    '2027jichangku.homes',
    '2027tizishangwang.blog',
  ];
  const titles = [];
  const keywords = new Set();
  const slugs = new Set();
  for (const s of sites) {
    const root = `D:/公司赞助/${s}`;
    const regPath = path.join(root, 'src/data/articles/registry.json');
    if (fs.existsSync(regPath)) {
      const reg = JSON.parse(fs.readFileSync(regPath, 'utf8'));
      const list = Array.isArray(reg) ? reg : (reg.articles || reg.items || []);
      list.forEach((a) => {
        if (a.title) titles.push({ site: s, title: a.title });
        if (a.primaryKeyword) keywords.add(a.primaryKeyword.trim().toLowerCase());
        if (a.slug) slugs.add(a.slug.trim().toLowerCase());
      });
    } else {
      const artDir = path.join(root, 'src/data/articles');
      if (fs.existsSync(artDir)) {
        const walk = (d) => {
          for (const f of fs.readdirSync(d, { withFileTypes: true })) {
            const p = path.join(d, f.name);
            if (f.isDirectory()) walk(p);
            else if (f.name.endsWith('.ts') || f.name.endsWith('.json')) {
              const txt = fs.readFileSync(p, 'utf8');
              if (f.name.endsWith('.json')) {
                try {
                  const j = JSON.parse(txt);
                  const arr = Array.isArray(j) ? j : (j.articles || j.items || []);
                  arr.forEach((x) => {
                    if (x && x.title) titles.push({ site: s, title: x.title });
                  });
                } catch {}
              } else {
                for (const m of txt.matchAll(/title\s*:\s*['"`]([^'"`]+)['"`]/g)) titles.push({ site: s, title: m[1] });
                for (const m of txt.matchAll(/"title"\s*:\s*"([^"]+)"/g)) titles.push({ site: s, title: m[1] });
              }
            }
          }
        };
        walk(artDir);
      }
    }
  }
  return { titles, keywords, slugs };
}

function main() {
  const checkedAt = new Date().toISOString();

  // 1. Deliverables & Task 01 boundary
  for (const f of REQUIRED_FILES) {
    const p = path.join(PLANNING_DIR, f);
    assert(fs.existsSync(p), `Missing deliverable: ${f}`);
    assert(fs.statSync(p).size > 500, `Deliverable too small: ${f}`);
  }
  const projectRoot = path.resolve(PLANNING_DIR, '..');
  const rootEntries = fs.readdirSync(projectRoot);
  assert(
    rootEntries.length === 1 && rootEntries[0] === 'planning',
    `TASK 01 boundary violated: root contains ${rootEntries.join(', ')}`
  );

  // 2. Core data protection & SHA-256 locks
  const shaResults = {};
  for (const [name, expected] of Object.entries(EXPECTED_UPSTREAM_SHA256)) {
    const p = path.join(UPSTREAM_CORE_DIR, name);
    assert(fs.existsSync(p), `Missing upstream file: ${p}`);
    const actual = sha256(p);
    assert(actual === expected, `SHA-256 mismatch on ${name}: ${actual}`);
    shaResults[name] = { bytes: fs.statSync(p).size, sha256: actual, matched: true };
  }
  const providers = JSON.parse(fs.readFileSync(path.join(UPSTREAM_CORE_DIR, 'providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(UPSTREAM_CORE_DIR, 'plans.json'), 'utf8'));
  const affs = JSON.parse(fs.readFileSync(path.join(UPSTREAM_CORE_DIR, 'aff-links.json'), 'utf8'));
  const coupons = JSON.parse(fs.readFileSync(path.join(UPSTREAM_CORE_DIR, 'coupons.json'), 'utf8'));

  assert(providers.length === 20, `Expected 20 providers, got ${providers.length}`);
  providers.forEach((p, idx) => {
    assert(p.id === LOCKED_IDS[idx], `Provider order mismatch at ${idx}: ${p.id}`);
    assert(p.rankReference === idx + 1, `Rank mismatch for ${p.id}`);
    for (const bad of FORBIDDEN_NAMES) assert(!p.name.includes(bad), `Forbidden provider: ${p.name}`);
  });
  const shanyue = providers[6];
  assert(shanyue.id === 'shanyue' && shanyue.rankReference === 7 && shanyue.discountCode === 'shanyue', 'Shanyue #7 lock failed');
  assert(shanyue.affiliateUrl === 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp', 'Shanyue AFF mismatch');
  assert(plans.length === 61, `Expected 61 plans, got ${plans.length}`);
  assert(plans.filter((p) => p.brandId === 'shanyue').length === 4, 'Expected 4 shanyue plans');
  const gsy = providers[8];
  assert(
    gsy.id === 'guangsuyun' && gsy.discountCode === 'AMM' && gsy.discountVerificationStatus === 'recorded_pending_checkout',
    'Guangsuyun AMM boundary failed'
  );
  assert(affs.officialBrandsAff.length === 20 && coupons.length === 20, 'AFF/Coupon count mismatch');

  // 3. 250 articles registry & cross-site uniqueness
  const registry = JSON.parse(fs.readFileSync(path.join(PLANNING_DIR, 'first-250-articles-registry.json'), 'utf8'));
  assert(registry.length === 250, `Expected 250 articles, got ${registry.length}`);
  assert(new Set(registry.map((x) => x.id)).size === 250, 'Duplicate IDs');
  assert(new Set(registry.map((x) => x.slug)).size === 250, 'Duplicate slugs');
  assert(new Set(registry.map((x) => x.title)).size === 250, 'Duplicate titles');
  assert(new Set(registry.map((x) => x.primaryKeyword)).size === 250, 'Duplicate keywords');

  const shelfCounts = {};
  registry.forEach((a) => {
    shelfCounts[a.shelf] = (shelfCounts[a.shelf] || 0) + 1;
    assert(a.searchIntent && a.depthPlan.length >= 15 && a.techVerifyMethod.length >= 8 && a.referencePlan.length >= 6, `Incomplete fields on ${a.id}`);
  });
  assert(
    shelfCounts.C1 === 42 && shelfCounts.C2 === 44 && shelfCounts.C3 === 42 &&
    shelfCounts.C4 === 40 && shelfCounts.C5 === 40 && shelfCounts.C6 === 42,
    `Unexpected shelf counts: ${JSON.stringify(shelfCounts)}`
  );

  // Internal title & depthPlan similarity
  const biTitle = registry.map((x) => bigrams(x.title));
  const biDepth = registry.map((x) => bigrams(x.depthPlan));
  let maxIntTitleSim = 0;
  let maxIntDepthSim = 0;
  for (let i = 0; i < registry.length; i++) {
    for (let j = i + 1; j < registry.length; j++) {
      const ts = jaccard(biTitle[i], biTitle[j]);
      const ds = jaccard(biDepth[i], biDepth[j]);
      if (ts > maxIntTitleSim) maxIntTitleSim = ts;
      if (ds > maxIntDepthSim) maxIntDepthSim = ds;
    }
  }
  assert(maxIntTitleSim < 0.65, `High internal title similarity: ${maxIntTitleSim}`);
  assert(maxIntDepthSim < 0.55, `High internal depthPlan similarity: ${maxIntDepthSim}`);

  // Cross-site uniqueness
  const hist = loadHistoricalTitleEntries();
  const histBi = hist.titles.map((h) => ({ ...h, bi: bigrams(h.title) }));
  let exactTitleDup = 0;
  let maxHistTitleSim = 0;
  let kwCollisions = 0;
  let slugCollisions = 0;
  for (let i = 0; i < registry.length; i++) {
    const r = registry[i];
    if (hist.keywords.has(r.primaryKeyword.trim().toLowerCase())) kwCollisions++;
    if (hist.slugs.has(r.slug.trim().toLowerCase())) slugCollisions++;
    for (const h of histBi) {
      if (r.title === h.title) exactTitleDup++;
      const s = jaccard(biTitle[i], h.bi);
      if (s > maxHistTitleSim) maxHistTitleSim = s;
    }
  }
  assert(exactTitleDup === 0 && maxHistTitleSim < 0.55 && kwCollisions === 0 && slugCollisions === 0, 'Cross-site collision detected');

  // 4. FAQ & SVG blueprint check
  const kbMap = fs.readFileSync(path.join(PLANNING_DIR, 'industry-knowledge-map.md'), 'utf8');
  assert(/576 条/.test(kbMap) && /96 条\/馆/.test(kbMap) && /双向导航闭环/.test(kbMap), 'FAQ planning requirements incomplete');
  const svgRows = [...kbMap.matchAll(/\|\s*`(TK-SVG-\d{2})`\s*\|\s*(C\d)\s*\|[^|]+\|[^|]+\|\s*`(TK-\d{3})`\s*\|/g)];
  assert(svgRows.length === 36, `Expected 36 SVG rows, got ${svgRows.length}`);
  const idSet = new Set(registry.map((x) => x.id));
  for (const [, svgId, , artId] of svgRows) {
    assert(idSet.has(artId), `${svgId} references unknown article ${artId}`);
  }
  assert(/role="img"/.test(kbMap) && /360px/.test(kbMap), 'SVG mobile/accessibility spec missing');

  // 5. Footer mandatory rules & 4-viewport gates documented across specs
  const iaDoc = fs.readFileSync(path.join(PLANNING_DIR, 'website-information-architecture.md'), 'utf8');
  const designDoc = fs.readFileSync(path.join(PLANNING_DIR, 'original-design-strategy.md'), 'utf8');
  const qaDoc = fs.readFileSync(path.join(PLANNING_DIR, 'quality-gates-and-acceptance-plan.md'), 'utf8');
  for (const [docName, content] of [['IA', iaDoc], ['Design', designDoc], ['QA', qaDoc]]) {
    assert(/sitemap\.xml/i.test(content) && /rss\.xml/i.test(content) && /llms\.txt/i.test(content), `${docName} missing sitemap/rss/llms rules`);
    assert(/不显示/.test(content) || /绝不显示/.test(content) || /不得包含/.test(content), `${docName} missing footer exclusion rule`);
  }
  assert(/360×800/.test(qaDoc) && /390×844/.test(qaDoc) && /768×1024/.test(qaDoc) && /1440×900/.test(qaDoc), 'QA doc missing 4 viewports');

  // 6. Emit machine-readable task01-final-verification.json
  const verification = {
    schemaVersion: '1.0.0',
    project: '梯子库 (2027tiziku.blog)',
    phase: 'TASK 01-R',
    verifiedAt: checkedAt,
    command: 'node D:\\公司赞助\\2027tiziku.blog\\planning\\verify-task01-planning.mjs',
    exitCode: 0,
    directoryIsolation: {
      targetDir: 'D:\\公司赞助\\2027tiziku.blog',
      rootEntries,
      task02Started: false,
      historicalProjectsModified: false,
    },
    executedAndPassed: {
      deliverablesVerifiedCount: REQUIRED_FILES.length,
      upstreamCoreJsonSha256: shaResults,
      coreProvidersCount: providers.length,
      rank1Brand: providers[0].id,
      rank7Brand: shanyue.id,
      shanyueCoupon: shanyue.discountCode,
      shanyueAffUrl: shanyue.affiliateUrl,
      shanyuePlansCount: 4,
      totalPlansCount: plans.length,
      guangsuyunCouponLock: { code: gsy.discountCode, status: gsy.discountVerificationStatus },
      articlesPlannedCount: registry.length,
      shelfCounts,
      internalMaxTitleSimilarity: Number(maxIntTitleSim.toFixed(4)),
      internalMaxDepthPlanSimilarity: Number(maxIntDepthSim.toFixed(4)),
      historicalTitleCorpusSize: hist.titles.length,
      historicalExactTitleDuplicates: exactTitleDup,
      historicalMaxTitleSimilarity: Number(maxHistTitleSim.toFixed(4)),
      historicalKeywordCollisions: kwCollisions,
      historicalSlugCollisions: slugCollisions,
      faqPlannedCount: 576,
      svgPlannedCount: svgRows.length,
      footerPolicyDocumented: true,
    },
    executedAndFailed: [],
    notYetExecuted: [
      'astro check && tsc --noEmit (TASK 02)',
      'npm.cmd run build static dist/ generation (TASK 02)',
      'HTTP 200 verification across all 250 article pages (TASK 04/05)',
      'Real Chrome CDP 360px/390px/768px/1440px viewport QA & screenshots (TASK 03/05)',
      'Live HTTP/DOM test of 576 FAQs search/filter/expand/collapse & bidirectional nav (TASK 04/05)',
      'HTTP 200 verification of /sitemap.xml, /rss.xml, /llms.txt, /robots.txt & footer DOM exclusion audit (TASK 02/05)',
      'Dist SEO, Canonical, JSON-LD, internal links, cross-site body similarity & security audit (TASK 05)',
      'Offline preview click-through test (TASK 05)',
    ],
    needsHumanVerification: [
      '闪跃 (shanyue) 官网 4 款套餐独立原始 PNG/JPG 截图归档（本机图库未见独立原图文件）',
      '环球梯 (huanqiuti) 图库 11-12 档官网截图与核心快照 2 档代表套餐的呈现范围确认',
      '光速云 (guangsuyun) 优惠码 AMM（新人注册 8 折）官网结账页实单抵扣验证',
      '20 家核心品牌动态测速、延迟、丢包与 AI/流媒体实时解锁率实测',
      '250 个主关键词外部商业月搜索量 (MSV) 与竞争度 (KD)（待上线后通过 GSC/Bing 校准）',
    ],
  };

  fs.writeFileSync(path.join(PLANNING_DIR, 'task01-final-verification.json'), JSON.stringify(verification, null, 2));

  console.log(
    `TASK 01-R AUDIT PASSED — ${REQUIRED_FILES.length} deliverables, 6 SHA-256 locked, ` +
      `20 providers (#1 huanqiuti, #7 shanyue), 61 plans, 250 unique articles ` +
      `(maxHistSim=${maxHistTitleSim.toFixed(3)}, kwCol=${kwCollisions}, slugCol=${slugCollisions}), ` +
      `576 FAQ blueprint, 36 SVG blueprints verified, task01-final-verification.json emitted.`
  );
}

main();
