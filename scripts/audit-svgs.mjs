#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function assert(cond, msg) {
  if (!cond) throw new Error(`SVG AUDIT FAILED: ${msg}`);
}

function estimateTextWidth(text, fontSize) {
  let width = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) || 0;
    if (code > 0x2e80) {
      width += fontSize * 0.96; // CJK full-width char
    } else if (/[MWQG@#%]/.test(ch)) {
      width += fontSize * 0.72;
    } else if (/[ilI1.,:;|!'` ]/.test(ch)) {
      width += fontSize * 0.34;
    } else {
      width += fontSize * 0.56;
    }
  }
  return width;
}

function parseAttrs(attrStr) {
  const attrs = {};
  for (const m of attrStr.matchAll(/([a-zA-Z0-9_-]+)="([^"]*)"/g)) {
    attrs[m[1]] = m[2];
  }
  return attrs;
}

async function loadSvgBatches(batchList) {
  const specs = [];
  for (const b of batchList) {
    const file = path.join(ROOT, 'src', 'data', 'svgs', `batch-${b}.ts`);
    assert(fs.existsSync(file), `Missing SVG batch file: ${file}`);
    const raw = fs.readFileSync(file, 'utf8').replace(/^import type .*$/gm, '');
    const js = stripTypeScriptTypes(raw);
    const dataUrl = `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`;
    const mod = await import(dataUrl);
    const key = `SVG_BATCH_${b}`;
    assert(Array.isArray(mod[key]), `Missing export ${key}`);
    specs.push(...mod[key]);
  }
  return specs;
}

async function main() {
  const batchArg = process.argv.find((a) => a.startsWith('--batch='));
  const targetBatch = batchArg ? batchArg.split('=')[1] : null;
  const batches = targetBatch ? [targetBatch] : ['01', '02', '03'];

  const specs = await loadSvgBatches(batches);
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'articles', 'registry.json'), 'utf8'));
  const regMap = new Map(registry.map((r) => [r.id, r]));

  const signatures = new Set();
  const seenIds = new Set();
  const reportRows = [];

  for (const spec of specs) {
    assert(/^TK-SVG-\d{2}$/.test(spec.id), `Invalid SVG id: ${spec.id}`);
    assert(!seenIds.has(spec.id), `Duplicate SVG id: ${spec.id}`);
    seenIds.add(spec.id);

    const art = regMap.get(spec.articleId);
    assert(art, `${spec.id}: unknown articleId ${spec.articleId}`);
    assert(art.shelf === spec.shelf, `${spec.id}: shelf ${spec.shelf} != article ${art.id} shelf ${art.shelf}`);
    assert(spec.viewBoxW === 840 && spec.viewBoxH >= 360 && spec.viewBoxH <= 520, `${spec.id}: invalid viewBox ${spec.viewBoxW}x${spec.viewBoxH}`);
    assert(spec.ariaTitle && spec.ariaTitle.trim().length >= 6, `${spec.id}: ariaTitle missing/short`);
    assert(spec.ariaDesc && spec.ariaDesc.trim().length >= 12, `${spec.id}: ariaDesc missing/short`);
    assert(spec.structureType && spec.structureType.trim().length >= 4, `${spec.id}: structureType missing`);

    const svg = spec.bodySvg;
    let rectCount = 0;
    let circleCount = 0;
    let lineCount = 0;
    let polyCount = 0;
    let pathCount = 0;
    let textCount = 0;

    // 1. Validate rects
    for (const m of svg.matchAll(/<rect\b([^>]*)\/?>/g)) {
      rectCount++;
      const a = parseAttrs(m[1]);
      const x = Number(a.x ?? 0);
      const y = Number(a.y ?? 0);
      const w = Number(a.width ?? 0);
      const h = Number(a.height ?? 0);
      assert(x >= 0 && y >= 0, `${spec.id}: rect negative coord (${x},${y})`);
      assert(x + w <= spec.viewBoxW + 1, `${spec.id}: rect overflows right edge (${x + w} > ${spec.viewBoxW})`);
      assert(y + h <= spec.viewBoxH + 1, `${spec.id}: rect overflows bottom edge (${y + h} > ${spec.viewBoxH})`);
    }

    // 2. Validate circles
    for (const m of svg.matchAll(/<circle\b([^>]*)\/?>/g)) {
      circleCount++;
      const a = parseAttrs(m[1]);
      const cx = Number(a.cx ?? 0);
      const cy = Number(a.cy ?? 0);
      const r = Number(a.r ?? 0);
      assert(cx - r >= 0 && cx + r <= spec.viewBoxW, `${spec.id}: circle x out of bounds`);
      assert(cy - r >= 0 && cy + r <= spec.viewBoxH, `${spec.id}: circle y out of bounds`);
    }

    // 3. Validate lines
    for (const m of svg.matchAll(/<line\b([^>]*)\/?>/g)) {
      lineCount++;
      const a = parseAttrs(m[1]);
      for (const k of ['x1', 'x2']) {
        const v = Number(a[k] ?? 0);
        assert(v >= 0 && v <= spec.viewBoxW, `${spec.id}: line ${k}=${v} out of bounds`);
      }
      for (const k of ['y1', 'y2']) {
        const v = Number(a[k] ?? 0);
        assert(v >= 0 && v <= spec.viewBoxH, `${spec.id}: line ${k}=${v} out of bounds`);
      }
    }

    // 4. Validate polygons & polylines & paths existence
    for (const m of svg.matchAll(/<(polygon|polyline)\b([^>]*)\/?>/g)) {
      polyCount++;
      const a = parseAttrs(m[2]);
      const pts = String(a.points || '').trim().split(/\s+/);
      for (const pt of pts) {
        const [px, py] = pt.split(',').map(Number);
        assert(!Number.isNaN(px) && px >= 0 && px <= spec.viewBoxW, `${spec.id}: poly X=${px} out of bounds`);
        assert(!Number.isNaN(py) && py >= 0 && py <= spec.viewBoxH, `${spec.id}: poly Y=${py} out of bounds`);
      }
    }
    for (const _m of svg.matchAll(/<path\b/g)) {
      pathCount++;
    }

    // 5. Validate text bounds & intra-SVG overlap
    const textBoxes = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      textCount++;
      const a = parseAttrs(m[1]);
      const content = m[2].replace(/<[^>]+>/g, '').trim();
      assert(content.length > 0, `${spec.id}: empty <text> element`);
      const x = Number(a.x ?? 0);
      const y = Number(a.y ?? 0);
      const fs = Number(a['font-size'] ?? 12);
      const anchor = a['text-anchor'] || 'start';
      const estW = estimateTextWidth(content, fs);
      const leftX = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
      const rightX = leftX + estW;

      assert(leftX >= 10, `${spec.id}: text "${content}" clips left (${leftX.toFixed(1)})`);
      assert(rightX <= spec.viewBoxW - 10, `${spec.id}: text "${content}" overflows right (${rightX.toFixed(1)} > ${spec.viewBoxW - 10})`);
      assert(y >= fs && y <= spec.viewBoxH - 6, `${spec.id}: text "${content}" Y=${y} out of bounds`);

      // Check collision against previously drawn texts at virtually identical Y band
      for (const prev of textBoxes) {
        if (Math.abs(prev.y - y) < Math.min(prev.fs, fs) * 0.85) {
          const horizOverlap = !(rightX + 4 <= prev.leftX || leftX >= prev.rightX + 4);
          assert(!horizOverlap, `${spec.id}: text overlap "${content}" vs "${prev.content}" at y=${y}/${prev.y}`);
        }
      }
      textBoxes.push({ content, leftX, rightX, y, fs });
    }

    const totalPrimitives = rectCount + circleCount + lineCount + polyCount + pathCount;
    assert(totalPrimitives >= 7 && textCount >= 8, `${spec.id}: insufficient graphic richness (primitives=${totalPrimitives}, texts=${textCount})`);

    // Signature helps confirm visual structural diversity across 36 diagrams
    const sig = `${spec.viewBoxH}|r${rectCount}|c${circleCount}|l${lineCount}|p${polyCount}|k${pathCount}|t${textCount}|${spec.structureType}`;
    assert(!signatures.has(sig), `${spec.id}: duplicate structural signature (${sig})`);
    signatures.add(sig);

    reportRows.push({
      id: spec.id,
      shelf: spec.shelf,
      articleId: spec.articleId,
      viewBox: `0 0 ${spec.viewBoxW} ${spec.viewBoxH}`,
      primitives: totalPrimitives,
      texts: textCount,
      structureType: spec.structureType,
    });
  }

  if (!targetBatch) {
    assert(specs.length === 36, `Expected 36 total SVGs, got ${specs.length}`);
    for (let i = 1; i <= 36; i++) {
      const id = `TK-SVG-${String(i).padStart(2, '0')}`;
      assert(seenIds.has(id), `Missing ${id}`);
    }
    const specMap = new Map(specs.map((s) => [s.id, s]));
    const usageCount = new Map(specs.map((s) => [s.id, 0]));
    for (let b = 1; b <= 10; b++) {
      const num = String(b).padStart(2, '0');
      const artRaw = fs.readFileSync(path.join(ROOT, 'src', 'data', 'articles', `batch-${num}.ts`), 'utf8').replace(/^import type .*$/gm, '');
      const artJs = stripTypeScriptTypes(artRaw);
      const artMod = await import(`data:text/javascript;base64,${Buffer.from(artJs).toString('base64')}`);
      for (const art of artMod[`BATCH_${num}_ARTICLES`]) {
        const sp = specMap.get(art.diagramId);
        assert(sp, `Article ${art.id}: unknown diagramId ${art.diagramId}`);
        assert(sp.shelf === art.shelf, `Article ${art.id} (${art.shelf}) mapped to cross-shelf SVG ${sp.id} (${sp.shelf})`);
        usageCount.set(sp.id, (usageCount.get(sp.id) || 0) + 1);
      }
    }
    for (const [sid, cnt] of usageCount) {
      assert(cnt >= 2, `SVG ${sid} under-bound across articles (${cnt} < 2)`);
    }
  }

  console.log(
    JSON.stringify({
      status: 'verify:svgs PASSED',
      scope: targetBatch ? `batch-${targetBatch}` : 'ALL',
      auditedSvgs: specs.length,
      uniqueStructuralSignatures: signatures.size,
      rowsSummary: reportRows,
    })
  );
}

main();
