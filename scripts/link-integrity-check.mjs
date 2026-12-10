#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(p));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function targetExists(hrefPath) {
  const clean = hrefPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  const asDir = path.join(DIST, rel, 'index.html');
  const asFile = path.join(DIST, rel);
  return fs.existsSync(asDir) || fs.existsSync(asFile);
}

function main() {
  const htmlFiles = walkHtml(DIST);
  const broken = [];
  let checkedCount = 0;

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) {
      const target = m[1];
      if (target.startsWith('//')) continue;
      checkedCount++;
      if (!targetExists(target)) {
        broken.push({ source: rel, target });
      }
    }
  }

  if (broken.length > 0) {
    console.error('Broken internal links found:', broken.slice(0, 20));
    throw new Error(`LINK INTEGRITY FAILED: ${broken.length} broken internal link(s).`);
  }

  console.log(`verify:links PASSED — checked ${checkedCount} internal href/src references across ${htmlFiles.length} pages, 0 broken.`);
}

main();
