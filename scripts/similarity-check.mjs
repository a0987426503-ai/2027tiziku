#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const HISTORICAL_SITES = [
  'tiziznz2027.mom',
  'tizizhijia2027.click',
  'jichangtu2027.top',
  '2027kexueshangwang.homes',
  '2027jichangku.homes',
];

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkFiles(p, exts));
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(p);
  }
  return out;
}

function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[`*_#\-\s\u3000，。！？：；、“”‘’（）()【】\[\]{}<>\/\\|.,!?;:'"~=+]/g, '');
}

function makeNgrams(str, n = 12) {
  const s = normalize(str);
  const set = new Set();
  if (s.length < n) return set;
  for (let i = 0; i <= s.length - n; i++) {
    set.add(s.slice(i, i + n));
  }
  return set;
}

function splitSentences(text) {
  return String(text || '')
    .split(/[。！？；\n]+/)
    .map((s) => normalize(s))
    .filter((s) => s.length >= 28);
}

async function loadOwnBatches() {
  const articles = [];
  for (let i = 1; i <= 10; i++) {
    const pad = String(i).padStart(2, '0');
    const file = path.join(ROOT, 'src', 'data', 'articles', `batch-${pad}.ts`);
    const raw = fs.readFileSync(file, 'utf8').replace(/^import type .*$/gm, '');
    const js = stripTypeScriptTypes(raw);
    const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
    articles.push(...mod[`BATCH_${pad}_ARTICLES`]);
  }
  return articles;
}

function loadHistoricalDocs() {
  const titles = new Set();
  const sentenceSet = new Set();
  const docs = [];
  const perSiteCounts = {};

  for (const site of HISTORICAL_SITES) {
    const siteRoot = path.resolve(ROOT, '..', site);
    if (!fs.existsSync(siteRoot)) {
      perSiteCounts[site] = { found: false, files: 0, docs: 0 };
      continue;
    }
    const candidateDirs = [
      path.join(siteRoot, 'src', 'data'),
      path.join(siteRoot, 'src', 'content'),
    ];
    let files = [];
    for (const d of candidateDirs) files = files.concat(walkFiles(d, ['.ts', '.json', '.md', '.mdx']));
    let siteDocCount = 0;

    for (const f of files) {
      const text = fs.readFileSync(f, 'utf8');
      for (const m of text.matchAll(/"title"\s*:\s*"([^"]+)"|title\s*:\s*'([^']+)'/g)) {
        const t = m[1] || m[2] || '';
        if (t.length >= 6) titles.add(normalize(t));
      }

      if (f.endsWith('.md') || f.endsWith('.mdx')) {
        siteDocCount++;
        const grams = makeNgrams(text, 12);
        if (grams.size >= 10) docs.push({ site, docId: path.basename(f), grams });
        for (const s of splitSentences(text)) sentenceSet.add(s);
        continue;
      }

      // Split TS/JSON article data files per article record block
      const chunks = text.split(/(?=(?:["']?id["']?\s*:\s*["'](?:ART|JK|KX|TZ|A)[A-Z0-9-]*["']|\{\s*\n\s*["']?id["']?\s*:))/);
      for (let idx = 0; idx < chunks.length; idx++) {
        const c = chunks[idx];
        const strings = [];
        for (const m of c.matchAll(/'([^'\n]{25,})'|"([^"\n]{25,})"/g)) {
          const val = m[1] || m[2] || '';
          if (/^https?:\/\//.test(val)) continue;
          strings.push(val);
          for (const s of splitSentences(val)) sentenceSet.add(s);
        }
        const joined = strings.join('。');
        const grams = makeNgrams(joined, 12);
        if (grams.size >= 15) {
          siteDocCount++;
          const idMatch = c.match(/id["']?\s*:\s*["']([^"']+)["']/);
          docs.push({ site, docId: idMatch ? idMatch[1] : `${path.basename(f)}#${idx}`, grams });
        }
      }
    }
    perSiteCounts[site] = { found: true, files: files.length, docs: siteDocCount };
  }
  return { titles, sentenceSet, docs, perSiteCounts };
}

function checkCssNamespace() {
  const tokenCss = fs.readFileSync(path.join(ROOT, 'src', 'styles', 'tokens.css'), 'utf8');
  if (!tokenCss.includes('--tk-')) {
    throw new Error('CSS namespace missing --tk-* tokens');
  }
  const forbiddenPrefixes = ['--jck-', '--kx-', '--tz-', '--jct-', '--tzzj-'];
  const cssFiles = [
    path.join(ROOT, 'src', 'styles', 'tokens.css'),
    path.join(ROOT, 'src', 'styles', 'components.css'),
    ...walkFiles(path.join(DIST, '_astro'), ['.css']),
  ];
  for (const f of cssFiles) {
    if (!fs.existsSync(f)) continue;
    const css = fs.readFileSync(f, 'utf8');
    for (const pfx of forbiddenPrefixes) {
      if (css.includes(pfx)) {
        throw new Error(`Historical CSS variable prefix "${pfx}" leaked in ${path.relative(ROOT, f)}`);
      }
    }
  }
}

async function main() {
  checkCssNamespace();

  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'articles', 'registry.json'), 'utf8'));
  const missingDist = registry.filter((r) => !fs.existsSync(path.join(DIST, 'articles', r.slug, 'index.html')));
  if (missingDist.length > 0) {
    throw new Error(`SIMILARITY CHECK FAILED: ${missingDist.length} missing article HTML pages in dist/articles/`);
  }

  const ownArticles = await loadOwnBatches();
  const hist = loadHistoricalDocs();

  let exactTitleCollisions = 0;
  let copiedSentences = [];
  let maxPairPct = 0;
  let maxPairInfo = '';
  const topPairs = [];

  for (const art of ownArticles) {
    if (hist.titles.has(normalize(art.title))) {
      exactTitleCollisions++;
    }
    const prose = [
      art.lead,
      art.principleSummary,
      ...art.sections.flatMap((s) => s.paragraphs),
    ].join('。');

    for (const sent of splitSentences(prose)) {
      if (hist.sentenceSet.has(sent)) {
        copiedSentences.push({ id: art.id, sentence: sent.slice(0, 40) });
      }
    }

    const grams = makeNgrams(prose, 12);
    if (grams.size === 0) continue;

    let bestForArt = 0;
    let bestHistDoc = '';
    for (const hdoc of hist.docs) {
      let hits = 0;
      for (const g of grams) {
        if (hdoc.grams.has(g)) hits++;
      }
      if (hits > 0) {
        const pct = Number(((hits / grams.size) * 100).toFixed(2));
        if (pct > bestForArt) {
          bestForArt = pct;
          bestHistDoc = `${hdoc.site}:${hdoc.docId}`;
        }
      }
    }
    topPairs.push({ id: art.id, pct: bestForArt, matched: bestHistDoc });
    if (bestForArt > maxPairPct) {
      maxPairPct = bestForArt;
      maxPairInfo = `${art.id} vs ${bestHistDoc}`;
    }
  }

  topPairs.sort((a, b) => b.pct - a.pct);

  if (exactTitleCollisions > 0) {
    throw new Error(`SIMILARITY CHECK FAILED: ${exactTitleCollisions} exact title collisions with historical sites!`);
  }
  if (copiedSentences.length > 0) {
    console.error('Copied sentences:', copiedSentences.slice(0, 10));
    throw new Error(`SIMILARITY CHECK FAILED: ${copiedSentences.length} verbatim historical sentence(s) found!`);
  }
  if (maxPairPct >= 15) {
    console.error('Top pairwise overlaps:', JSON.stringify(topPairs.slice(0, 10), null, 2));
    throw new Error(`SIMILARITY CHECK FAILED: max pairwise 12-gram overlap ${maxPairPct}% (${maxPairInfo})`);
  }

  console.log(
    JSON.stringify({
      status: 'verify:similarity PASSED',
      distArticlesRendered: registry.length,
      historicalDocsScanned: hist.docs.length,
      historicalSitesChecked: hist.perSiteCounts,
      exactTitleCollisions,
      verbatimSentencesCopied: copiedSentences.length,
      maxPairwise12GramPct: maxPairPct,
      maxPairInfo: maxPairInfo || 'none',
      top5Pairs: topPairs.slice(0, 5),
      cssNamespace: '--tk-* isolated',
    })
  );
}

main();
