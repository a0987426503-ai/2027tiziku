#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function assert(cond, msg) {
  if (!cond) throw new Error(`SEO AUDIT FAILED: ${msg}`);
}

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(p));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function main() {
  const htmlFiles = walkHtml(DIST);
  const titles = new Map();
  let jsonLdCount = 0;

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf8');

    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    assert(titleMatch && titleMatch[1].trim().length >= 5, `Missing/short <title> in ${rel}`);
    const title = titleMatch[1].trim();
    assert(!titles.has(title), `Duplicate <title> "${title}" in ${rel} and ${titles.get(title)}`);
    titles.set(title, rel);

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    assert(descMatch && descMatch[1].trim().length >= 25, `Missing/short meta description in ${rel}`);

    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    assert(canonMatch && canonMatch[1].startsWith('https://2027tiziku.blog/'), `Invalid canonical in ${rel}`);

    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    assert(robotsMatch, `Missing meta robots in ${rel}`);
    if (rel.startsWith('go/') || rel === '404.html') {
      assert(/noindex/i.test(robotsMatch[1]), `Expected noindex on ${rel}`);
    } else {
      assert(/index,\s*follow/i.test(robotsMatch[1]), `Expected index,follow on ${rel}`);
    }

    for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      JSON.parse(m[1]);
      jsonLdCount++;
    }
  }

  assert(fs.existsSync(path.join(DIST, 'search-index.json')), 'Missing dist/search-index.json');
  const searchIdx = JSON.parse(fs.readFileSync(path.join(DIST, 'search-index.json'), 'utf8'));
  assert(Array.isArray(searchIdx) && searchIdx.length >= 900, `Expected >=900 search-index rows (providers+plans+shelves+576faqs+36svgs+250articles), got ${searchIdx.length}`);

  console.log(
    `verify:seo PASSED — ${htmlFiles.length} HTML pages with unique titles, canonicals, meta robots, ${jsonLdCount} valid JSON-LD blocks, ${searchIdx.length} search-index rows.`
  );
}

main();
