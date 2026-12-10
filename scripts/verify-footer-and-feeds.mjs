#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function assert(cond, msg) {
  if (!cond) throw new Error(`FOOTER/FEED GATE FAILED: ${msg}`);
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
  assert(htmlFiles.length > 40, `Expected >40 HTML files in dist, got ${htmlFiles.length}`);

  const forbiddenFooterPatterns = [
    /sitemap/i,
    /llms\.txt/i,
    /rss\.xml/i,
    /rss\s*订阅/i,
    /站点地图/,
    />\s*rss\s*</i,
  ];

  const requiredFooterLabels = [
    '一级核心栏目',
    '二级专题分类',
    '核心关键词导航',
    '关于梯子库',
    '免责声明',
    '商业合作披露',
  ];

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
    assert(footerMatch, `Missing <footer> in ${path.relative(DIST, file)}`);
    const footerHtml = footerMatch[0];

    for (const pat of forbiddenFooterPatterns) {
      assert(
        !pat.test(footerHtml),
        `Forbidden footer entry matched (${pat}) in ${path.relative(DIST, file)}`
      );
    }

    for (const req of requiredFooterLabels) {
      assert(
        footerHtml.includes(req),
        `Missing required footer section "${req}" in ${path.relative(DIST, file)}`
      );
    }
  }

  // Verify sitemap.xml, rss.xml, llms.txt, robots.txt exist and valid
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const rssPath = path.join(DIST, 'rss.xml');
  const llmsPath = path.join(DIST, 'llms.txt');
  const robotsPath = path.join(DIST, 'robots.txt');

  assert(fs.existsSync(sitemapPath), 'Missing dist/sitemap.xml');
  assert(fs.existsSync(rssPath), 'Missing dist/rss.xml');
  assert(fs.existsSync(llmsPath), 'Missing dist/llms.txt');
  assert(fs.existsSync(robotsPath), 'Missing dist/robots.txt');

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  assert(sitemapXml.includes('<urlset') && sitemapXml.includes('https://2027tiziku.blog/'), 'Invalid sitemap.xml');
  assert(!sitemapXml.includes('/go/'), 'sitemap.xml must exclude /go/ routes');

  const rssXml = fs.readFileSync(rssPath, 'utf8');
  assert(rssXml.includes('<rss version="2.0"') && rssXml.includes('<channel>'), 'Invalid rss.xml');

  const llmsTxt = fs.readFileSync(llmsPath, 'utf8');
  assert(llmsTxt.includes('2027tiziku.blog') && llmsTxt.includes('https://2027tiziku.blog/'), 'Invalid llms.txt');

  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  assert(
    robotsTxt.includes('Allow: /') &&
      robotsTxt.includes('Disallow: /go/') &&
      robotsTxt.includes('Sitemap: https://2027tiziku.blog/sitemap.xml'),
    'Invalid robots.txt directives'
  );
  assert(!/Disallow:\s*\/(sitemap\.xml|rss\.xml|llms\.txt)/i.test(robotsTxt), 'robots.txt must not block feeds/llms');

  console.log(
    `verify:footer PASSED — ${htmlFiles.length} HTML footers clean (0 Sitemap/RSS/llms.txt links) & 4 protocol files verified.`
  );
}

main();
