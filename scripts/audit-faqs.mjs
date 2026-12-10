#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCKED_BRANDS = new Set([
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'shanyue', 'jilian', 'guangsuyun', 'yinxingren',
  'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
]);

const FORBIDDEN_TERMS = ['机场妈妈', '云图机场', '鲲鹏加速', '瞬云'];

function assert(cond, msg) {
  if (!cond) throw new Error(`FAQ AUDIT FAILED: ${msg}`);
}

function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[`*_#\-\s\u3000，。！？：；、“”‘’（）()【】\[\]{}<>\/\\|.,!?;:'"~=+]/g, '');
}

function ngrams(str, n) {
  const clean = normalize(str);
  const out = new Set();
  if (clean.length < n) return out;
  for (let i = 0; i <= clean.length - n; i++) out.add(clean.slice(i, i + n));
  return out;
}

function overlapPct(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let hits = 0;
  for (const x of setA) if (setB.has(x)) hits++;
  return (hits / Math.min(setA.size, setB.size)) * 100;
}

async function loadShelf(shelfLower) {
  const file = path.join(ROOT, 'src', 'data', 'faqs', `${shelfLower}.ts`);
  assert(fs.existsSync(file), `Missing FAQ file: ${file}`);
  const raw = fs.readFileSync(file, 'utf8').replace(/^import type .*$/gm, '');
  const js = stripTypeScriptTypes(raw);
  const dataUrl = `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`;
  const mod = await import(dataUrl);
  const key = `FAQS_${shelfLower.toUpperCase()}`;
  const arr = mod[key];
  assert(Array.isArray(arr), `Missing export ${key} in ${file}`);
  return arr;
}

async function main() {
  const shelfArg = process.argv.find((a) => a.startsWith('--shelf='));
  const targetShelf = shelfArg ? shelfArg.split('=')[1].toLowerCase() : null;
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'articles', 'registry.json'), 'utf8'));
  const regById = new Map(registry.map((r) => [r.id, r]));

  const shelvesToLoad = targetShelf ? [targetShelf] : ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
  const allFaqs = [];

  for (const s of shelvesToLoad) {
    const items = await loadShelf(s);
    assert(items.length === 96, `${s.toUpperCase()} must contain 96 FAQs, got ${items.length}`);
    items.forEach((f) => {
      assert(f.shelfCode === s.toUpperCase(), `${f.id}: wrong shelfCode ${f.shelfCode}`);
    });
    allFaqs.push(...items);
  }

  const seenIds = new Set();
  const seenQuestions = new Set();
  const q6Grams = [];
  const a10Grams = [];
  const articleBindCount = new Map();
  let withExamples = 0;

  for (const f of allFaqs) {
    assert(/^TK-FAQ-\d{3}$/.test(f.id), `Invalid FAQ id format: ${f.id}`);
    assert(!seenIds.has(f.id), `Duplicate FAQ id: ${f.id}`);
    seenIds.add(f.id);

    const nq = normalize(f.question);
    assert(nq.length >= 10, `${f.id}: question too short`);
    assert(!seenQuestions.has(nq), `${f.id}: duplicate question "${f.question}"`);
    seenQuestions.add(nq);

    assert(typeof f.categoryLabel === 'string' && f.categoryLabel.trim().length >= 2, `${f.id}: missing categoryLabel`);
    assert(typeof f.answer === 'string' && f.answer.trim().length >= 65, `${f.id}: answer < 65 chars`);
    assert(typeof f.riskBoundary === 'string' && f.riskBoundary.trim().length >= 25, `${f.id}: riskBoundary < 25 chars`);
    assert(Array.isArray(f.keywords) && f.keywords.length >= 2, `${f.id}: need >= 2 keywords`);

    if (f.example) {
      assert(typeof f.example === 'string' && f.example.trim().length >= 6, `${f.id}: invalid example`);
      withExamples++;
    }

    const regArt = regById.get(f.articleId);
    assert(regArt, `${f.id}: unknown articleId ${f.articleId}`);
    assert(regArt.shelf === f.shelfCode, `${f.id}: article ${f.articleId} is shelf ${regArt.shelf}, expected ${f.shelfCode}`);
    assert(
      f.relatedTargetHref === `/articles/${regArt.slug}/`,
      `${f.id}: mismatched relatedTargetHref "${f.relatedTargetHref}", expected "/articles/${regArt.slug}/"`
    );
    assert(typeof f.relatedTargetLabel === 'string' && f.relatedTargetLabel.trim().length >= 4, `${f.id}: missing relatedTargetLabel`);
    articleBindCount.set(f.articleId, (articleBindCount.get(f.articleId) || 0) + 1);

    if (Array.isArray(f.relatedBrandIds)) {
      for (const br of f.relatedBrandIds) {
        assert(LOCKED_BRANDS.has(br), `${f.id}: forbidden/unknown brand ${br}`);
      }
    }

    const fullText = `${f.question} ${f.answer} ${f.example || ''} ${f.riskBoundary}`;
    for (const bad of FORBIDDEN_TERMS) {
      assert(!fullText.includes(bad), `${f.id}: forbidden term "${bad}" found`);
    }

    q6Grams.push({ id: f.id, set: ngrams(f.question, 6) });
    a10Grams.push({ id: f.id, set: ngrams(f.answer, 10) });
  }

  // Pairwise similarity guard across loaded scope (sample vs all within shelf / cross-shelf)
  let maxQ6Pct = 0;
  let maxQPair = '';
  let maxA10Pct = 0;
  let maxAPair = '';

  for (let i = 0; i < allFaqs.length; i++) {
    for (let j = i + 1; j < allFaqs.length; j++) {
      const qp = overlapPct(q6Grams[i].set, q6Grams[j].set);
      if (qp > maxQ6Pct) {
        maxQ6Pct = qp;
        maxQPair = `${q6Grams[i].id} vs ${q6Grams[j].id}`;
      }
      const ap = overlapPct(a10Grams[i].set, a10Grams[j].set);
      if (ap > maxA10Pct) {
        maxA10Pct = ap;
        maxAPair = `${a10Grams[i].id} vs ${a10Grams[j].id}`;
      }
    }
  }

  assert(maxQ6Pct < 65, `High question similarity ${maxQ6Pct.toFixed(1)}% (${maxQPair})`);
  assert(maxA10Pct < 22, `High answer 10-gram overlap ${maxA10Pct.toFixed(1)}% (${maxAPair})`);

  if (!targetShelf) {
    assert(allFaqs.length === 576, `Expected 576 total FAQs, got ${allFaqs.length}`);
    for (let i = 1; i <= 576; i++) {
      const expId = `TK-FAQ-${String(i).padStart(3, '0')}`;
      assert(seenIds.has(expId), `Missing sequential FAQ ID: ${expId}`);
    }
    const unboundArticles = registry.filter((r) => (articleBindCount.get(r.id) || 0) < 2);
    assert(
      unboundArticles.length === 0,
      `${unboundArticles.length} article(s) have < 2 bound FAQs, e.g. ${unboundArticles.slice(0, 5).map((x) => x.id).join(',')}`
    );
  }

  console.log(
    JSON.stringify({
      status: 'verify:faqs PASSED',
      scope: targetShelf ? targetShelf.toUpperCase() : 'ALL',
      auditedCount: allFaqs.length,
      withExamples,
      boundArticlesCount: articleBindCount.size,
      maxQuestion6GramPct: Number(maxQ6Pct.toFixed(2)),
      maxQPair,
      maxAnswer10GramPct: Number(maxA10Pct.toFixed(2)),
      maxAPair,
    })
  );
}

main();
