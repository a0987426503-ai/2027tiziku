#!/usr/bin/env node
/**
 * 独立人工触发的 IndexNow 提交脚本（严禁绑定到 build 或 postbuild）。
 * 用法：node scripts/indexnow-submit.mjs [--dry-run] [--push]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const HOST = (process.env.SITE_ORIGIN || 'https://2027tiziku.blog').replace(/^https?:\/\//, '').replace(/\/+$/, '');
const KEY = process.env.INDEXNOW_KEY || '7c4e9a21b85f40d39e621c4a8d30f5b2';

function extractUrlsFromSitemap() {
  const smPath = path.join(DIST, 'sitemap.xml');
  if (!fs.existsSync(smPath)) throw new Error('dist/sitemap.xml not found; run npm run build first.');
  const xml = fs.readFileSync(smPath, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const urls = extractUrlsFromSitemap();
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  };

  if (!process.argv.includes('--push')) {
    console.log(`IndexNow DRY-RUN ready: ${urls.length} URLs prepared for ${HOST}. Pass --push to submit manually.`);
    return;
  }

  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow push status: ${res.status}`);
  if (!res.ok) throw new Error(`IndexNow submission failed: ${res.status}`);
}

main();
