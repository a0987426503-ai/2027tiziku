#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCKED_BRANDS = new Set([
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
]);

const FORBIDDEN_TERMS = ['机场妈妈', '云图机场', '鲲鹏加速', '瞬云'];

const ALLOWED_REF_HOSTS = new Set([
  '2027tiziku.blog',
  'datatracker.ietf.org',
  'www.rfc-editor.org',
  'wiki.metacubex.one',
  'sing-box.sagernet.org',
  'xtls.github.io',
  'v2.hysteria.network',
  'www.v2fly.org',
  'github.com',
  'docs.github.com',
  'trojan-gfw.github.io',
  'learn.microsoft.com',
  'nodejs.org',
  'docs.docker.com',
  'openwrt.org',
  'pve.proxmox.com',
  'developers.cloudflare.com',
  'docs.anthropic.com',
  'platform.openai.com',
  'ai.google.dev',
  'curl.se',
  'www.tcpdump.org',
  'www.wireshark.org',
  'www.kernel.org',
  'man7.org',
  'www.freedesktop.org',
  'modelcontextprotocol.io',
  'docs.astral.sh',
  'pnpm.io',
  'bun.sh',
  'playwright.dev',
  'doc.rust-lang.org',
  'go.dev',
  'docs.gradle.org',
  'maven.apache.org',
  'code.visualstudio.com',
  'docs.cursor.com',
  'developer.android.com',
  'developer.apple.com',
  'support.apple.com',
  'support.zoom.com',
  'docs.brew.sh',
  'telegram.org',
  'adguard-dns.io',
  'adguard.com',
  'tailscale.com',
  'www.wireguard.com',
  'www.haproxy.org',
  'nginx.org',
  'sub-store.vercel.app',
  'clashverge.dev',
  'www.clashverge.dev',
  'karing.app',
  'help.obsidian.md',
  'www.zotero.org',
  'www.postman.com',
  'www.proxifier.com',
  'www.wintun.net',
  'www.openssl.org',
  'www.openssh.com',
  'www.gnu.org',
  'thekelleys.org.uk',
  'irine.gitbook.io',
  'wiki.archlinux.org',
  'wiki.nftables.org',
  'www.netfilter.org',
  'ubuntu.com',
  'huggingface.co',
  'www.cloudflare.com',
  'peeringdb.com',
  'www.peeringdb.com',
  'bgp.he.net',
  'www.youtube.com',
  'help.netflix.com',
  'www.w3.org',
  'developer.chrome.com',
  'www.chromium.org',
  'scoops.sh',
  'scoop.sh',
  'git-scm.com',
  'www.iana.org',
  'www.sip002.org',
  'shadowsocks.org',
]);

function assert(cond, msg) {
  if (!cond) throw new Error(`ARTICLE AUDIT FAILED: ${msg}`);
}

function ngrams(str, n = 8) {
  const clean = str.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - n; i++) set.add(clean.slice(i, i + n));
  return set;
}

function overlapRate(aSet, bSet) {
  if (!aSet.size || !bSet.size) return 0;
  let hit = 0;
  for (const g of aSet) if (bSet.has(g)) hit++;
  return (hit / Math.min(aSet.size, bSet.size)) * 100;
}

async function loadBatch(ts, filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = await import('data:text/javascript;base64,' + Buffer.from(out).toString('base64'));
  const arr = Object.values(mod).find((v) => Array.isArray(v));
  assert(Array.isArray(arr), `No array export found in ${path.basename(filePath)}`);
  return arr;
}

function validateCodeSyntax(id, codeBlock) {
  const { lang, code } = codeBlock;
  assert(code && code.trim().length >= 25, `${id}: codeBlock too short`);
  if (lang === 'json' && code.trim().startsWith('{')) {
    try {
      JSON.parse(code);
    } catch (e) {
      throw new Error(`${id}: invalid JSON codeBlock: ${e.message}`);
    }
  }
}

async function main() {
  const tsMod = await import(pathToFileURL(path.join(ROOT, 'node_modules/typescript/lib/typescript.js')).href);
  const ts = tsMod.default || tsMod;

  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/articles/registry.json'), 'utf8'));
  const regMap = new Map(registry.map((r) => [r.id, r]));
  const slugSet = new Set(registry.map((r) => r.slug));

  const batchArg = process.argv.find((a) => a.startsWith('--batch='));
  const articlesDir = path.join(ROOT, 'src/data/articles');
  const allBatchFiles = fs
    .readdirSync(articlesDir)
    .filter((f) => /^batch-\d{2}\.ts$/.test(f))
    .sort();

  const targetFiles = batchArg
    ? [`batch-${batchArg.slice('--batch='.length).padStart(2, '0')}.ts`]
    : allBatchFiles;

  assert(targetFiles.length > 0, 'No batch-XX.ts files found');

  const loadedArticles = [];
  for (const f of allBatchFiles) {
    const p = path.join(articlesDir, f);
    if (!fs.existsSync(p)) continue;
    const arr = await loadBatch(ts, p);
    loadedArticles.push(...arr);
  }

  const targetArticles = [];
  for (const f of targetFiles) {
    const p = path.join(articlesDir, f);
    assert(fs.existsSync(p), `Batch file missing: ${f}`);
    const arr = await loadBatch(ts, p);
    assert(arr.length === 25, `${f}: expected 25 articles, got ${arr.length}`);
    targetArticles.push(...arr);
  }

  const leadsSeen = new Set();
  const openingsSeen = new Set();
  const seoTitlesSeen = new Set();
  const seoDescsSeen = new Set();
  const codeBlocksSeen = new Set();
  const refHostCounts = {};

  const bodyGramsAll = [];
  const leadGramsAll = [];

  for (const a of loadedArticles) {
    const reg = regMap.get(a.id);
    assert(reg, `${a.id}: not found in registry.json`);
    assert(a.slug === reg.slug, `${a.id}: slug mismatch`);
    assert(a.title === reg.title, `${a.id}: title mismatch`);
    assert(a.shelf === reg.shelf, `${a.id}: shelf mismatch`);
    assert(a.primaryKeyword === reg.primaryKeyword, `${a.id}: primaryKeyword mismatch`);

    assert(a.lead && a.lead.trim().length >= 55, `${a.id}: lead too short`);
    assert(a.principleSummary && a.principleSummary.trim().length >= 55, `${a.id}: principleSummary too short`);
    assert(a.seoTitle && a.seoTitle.trim().length >= 10, `${a.id}: seoTitle too short`);
    assert(a.seoDescription && a.seoDescription.trim().length >= 55 && a.seoDescription.trim().length <= 185, `${a.id}: seoDescription length invalid (${a.seoDescription?.length})`);

    assert(!leadsSeen.has(a.lead.trim()), `${a.id}: duplicate lead`);
    leadsSeen.add(a.lead.trim());
    assert(!seoTitlesSeen.has(a.seoTitle.trim()), `${a.id}: duplicate seoTitle`);
    seoTitlesSeen.add(a.seoTitle.trim());
    assert(!seoDescsSeen.has(a.seoDescription.trim()), `${a.id}: duplicate seoDescription`);
    seoDescsSeen.add(a.seoDescription.trim());

    assert(Array.isArray(a.sections) && a.sections.length >= 3, `${a.id}: need >= 3 sections`);
    const firstPara = a.sections[0]?.paragraphs?.[0]?.trim();
    assert(firstPara && firstPara.length >= 45, `${a.id}: first paragraph missing/short`);
    assert(!openingsSeen.has(firstPara), `${a.id}: duplicate opening paragraph`);
    openingsSeen.add(firstPara);

    let hasCode = false;
    let bodyText = a.lead + ' ' + a.principleSummary + ' ';
    for (const s of a.sections) {
      assert(s.heading && s.paragraphs && s.paragraphs.length >= 1, `${a.id}: invalid section`);
      bodyText += s.heading + ' ' + s.paragraphs.join(' ') + ' ' + (s.bullets ? s.bullets.join(' ') : '') + ' ';
      if (s.codeBlock) {
        hasCode = true;
        validateCodeSyntax(a.id, s.codeBlock);
        codeBlocksSeen.add(s.codeBlock.code.trim());
      }
    }
    assert(hasCode, `${a.id}: must include >= 1 reproducible codeBlock`);

    assert(a.troubleshooting?.symptom && a.troubleshooting.diagnosis?.length >= 2, `${a.id}: incomplete troubleshooting`);
    assert(a.riskAndRollback?.riskNote && a.riskAndRollback.rollbackSteps?.length >= 2, `${a.id}: incomplete riskAndRollback`);
    assert(Array.isArray(a.faqs) && a.faqs.length >= 2, `${a.id}: need >= 2 article FAQs`);
    for (const fq of a.faqs) {
      assert(fq.q.length >= 8 && fq.a.length >= 45, `${a.id}: FAQ item too shallow`);
    }

    assert(Array.isArray(a.references) && a.references.length >= 2, `${a.id}: need >= 2 references`);
    for (const ref of a.references) {
      assert(ref.label && ref.url.startsWith('https://'), `${a.id}: invalid ref URL ${ref.url}`);
      const host = new URL(ref.url).hostname;
      assert(ALLOWED_REF_HOSTS.has(host), `${a.id}: unverified reference host ${host}`);
      refHostCounts[host] = (refHostCounts[host] || 0) + 1;
    }

    assert(Array.isArray(a.relatedSlugs) && a.relatedSlugs.length === 3, `${a.id}: need 3 relatedSlugs`);
    assert(new Set(a.relatedSlugs).size === 3, `${a.id}: duplicate relatedSlugs`);
    for (const rs of a.relatedSlugs) {
      assert(slugSet.has(rs) && rs !== a.slug, `${a.id}: invalid relatedSlug ${rs}`);
    }

    for (const b of a.relatedBrands || []) {
      assert(LOCKED_BRANDS.has(b), `${a.id}: unauthorized brandId ${b}`);
    }
    assert(/^TK-SVG-(0[1-9]|[12]\d|3[0-6])$/.test(a.diagramId), `${a.id}: invalid diagramId ${a.diagramId}`);

    const fullStr = bodyText + ' ' + a.troubleshooting.symptom + ' ' + a.troubleshooting.diagnosis.join(' ') + ' ' + a.riskAndRollback.riskNote + ' ' + a.riskAndRollback.rollbackSteps.join(' ');
    assert(fullStr.replace(/\s+/g, '').length >= 750, `${a.id}: total body prose too short (${fullStr.replace(/\s+/g, '').length} chars)`);
    for (const bad of FORBIDDEN_TERMS) {
      assert(!fullStr.includes(bad), `${a.id}: forbidden term "${bad}" found`);
    }

    bodyGramsAll.push({ id: a.id, g: ngrams(bodyText, 10) });
    leadGramsAll.push({ id: a.id, g: ngrams(a.lead, 6) });
  }

  // Check pairwise similarity across all loaded articles
  let maxBodyOverlap = 0;
  let maxLeadOverlap = 0;
  for (let i = 0; i < bodyGramsAll.length; i++) {
    for (let j = i + 1; j < bodyGramsAll.length; j++) {
      const bo = overlapRate(bodyGramsAll[i].g, bodyGramsAll[j].g);
      const lo = overlapRate(leadGramsAll[i].g, leadGramsAll[j].g);
      if (bo > maxBodyOverlap) maxBodyOverlap = bo;
      if (lo > maxLeadOverlap) maxLeadOverlap = lo;
      assert(bo < 15, `High body overlap (${bo.toFixed(1)}%) between ${bodyGramsAll[i].id} and ${bodyGramsAll[j].id}`);
      assert(lo < 30, `High lead overlap (${lo.toFixed(1)}%) between ${leadGramsAll[i].id} and ${leadGramsAll[j].id}`);
    }
  }

  const report = {
    auditedTotal: loadedArticles.length,
    batchScoped: batchArg ? targetFiles[0] : 'ALL',
    uniqueLeads: leadsSeen.size,
    uniqueOpenings: openingsSeen.size,
    uniqueCodeBlocks: codeBlocksSeen.size,
    maxBody10GramOverlapPct: Number(maxBodyOverlap.toFixed(2)),
    maxLead6GramOverlapPct: Number(maxLeadOverlap.toFixed(2)),
    refDomainsCount: Object.keys(refHostCounts).length,
  };

  console.log(`audit-articles PASSED: ${JSON.stringify(report)}`);
}

main();
