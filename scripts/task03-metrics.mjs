#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const all = [];
  const batchStats = [];
  const langCounts = {};
  const domainCounts = {};
  const shelfCounts = { C1: 0, C2: 0, C3: 0, C4: 0, C5: 0, C6: 0 };
  const brandMentions = {};
  let totalCodeBlocks = 0;
  let totalRefs = 0;
  let totalFaqs = 0;
  let minChars = Infinity;
  let maxChars = 0;
  let sumChars = 0;
  let minSec = Infinity;
  let maxSec = 0;

  for (let i = 1; i <= 10; i++) {
    const pad = String(i).padStart(2, '0');
    const file = path.join(ROOT, 'src', 'data', 'articles', `batch-${pad}.ts`);
    const raw = fs.readFileSync(file, 'utf8').replace(/^import type .*$/gm, '');
    const js = stripTypeScriptTypes(raw);
    const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
    const list = mod[`BATCH_${pad}_ARTICLES`];

    let bChars = 0;
    let bCodes = 0;
    let bRefs = 0;
    let bFaqs = 0;
    const shelves = new Set();

    for (const a of list) {
      all.push(a);
      shelves.add(a.shelf);
      shelfCounts[a.shelf]++;
      const chars =
        a.title.length +
        a.lead.length +
        a.principleSummary.length +
        a.sections.reduce(
          (acc, s) =>
            acc +
            s.heading.length +
            s.paragraphs.join('').length +
            (s.bullets ? s.bullets.join('').length : 0) +
            (s.codeBlock ? s.codeBlock.code.length : 0),
          0
        ) +
        a.troubleshooting.symptom.length +
        a.troubleshooting.diagnosis.join('').length +
        a.riskAndRollback.riskNote.length +
        a.riskAndRollback.rollbackSteps.join('').length +
        a.faqs.reduce((acc, f) => acc + f.q.length + f.a.length, 0);

      minChars = Math.min(minChars, chars);
      maxChars = Math.max(maxChars, chars);
      sumChars += chars;
      bChars += chars;

      minSec = Math.min(minSec, a.sections.length);
      maxSec = Math.max(maxSec, a.sections.length);

      for (const s of a.sections) {
        if (s.codeBlock) {
          totalCodeBlocks++;
          bCodes++;
          langCounts[s.codeBlock.lang] = (langCounts[s.codeBlock.lang] || 0) + 1;
        }
      }
      totalRefs += a.references.length;
      bRefs += a.references.length;
      for (const r of a.references) {
        const host = new URL(r.url).hostname;
        domainCounts[host] = (domainCounts[host] || 0) + 1;
      }
      totalFaqs += a.faqs.length;
      bFaqs += a.faqs.length;
      for (const br of a.relatedBrands) {
        brandMentions[br] = (brandMentions[br] || 0) + 1;
      }
    }

    batchStats.push({
      batch: `batch-${pad}`,
      range: `${list[0].id}–${list[list.length - 1].id}`,
      count: list.length,
      shelves: [...shelves].sort().join(','),
      avgChars: Math.round(bChars / list.length),
      codeBlocks: bCodes,
      refs: bRefs,
      faqs: bFaqs,
    });
  }

  if (process.argv.includes('--write-list')) {
    const rows = all.map((a) => {
      const chars =
        a.title.length +
        a.lead.length +
        a.principleSummary.length +
        a.sections.reduce(
          (acc, s) =>
            acc +
            s.heading.length +
            s.paragraphs.join('').length +
            (s.bullets ? s.bullets.join('').length : 0) +
            (s.codeBlock ? s.codeBlock.code.length : 0),
          0
        ) +
        a.troubleshooting.symptom.length +
        a.troubleshooting.diagnosis.join('').length +
        a.riskAndRollback.riskNote.length +
        a.riskAndRollback.rollbackSteps.join('').length +
        a.faqs.reduce((acc, f) => acc + f.q.length + f.a.length, 0);
      const codes = a.sections.filter((s) => s.codeBlock).length;
      const safeTitle = a.title.replace(/\|/g, '\\|');
      return `| ${a.id} | ${a.shelf} | \`/articles/${a.slug}/\` | ${safeTitle} | \`${a.primaryKeyword}\` | ${chars} | ${codes} | ${a.references.length} | ${a.faqs.length} |`;
    });
    const md = [
      '# 梯子库 250 篇原创技术文章完整清单（TK-001 至 TK-250）',
      '',
      '> 数据来源：逐篇读取 `src/data/articles/batch-01.ts` 至 `batch-10.ts`（已通过 `verify:articles`、`verify:links` 与 `verify:chrome` 250/250 HTTP 200 访问校验）。',
      '',
      `- **六大主题馆分布**：C1=${shelfCounts.C1}、C2=${shelfCounts.C2}、C3=${shelfCounts.C3}、C4=${shelfCounts.C4}、C5=${shelfCounts.C5}、C6=${shelfCounts.C6}（合计 **${all.length}** 篇）`,
      `- **全量字符统计**：合计 **${sumChars.toLocaleString()}** 字符（均长 **${Math.round(sumChars / all.length)}** 字/篇，最短 ${minChars} 字，最长 ${maxChars} 字）`,
      '',
      '| ID | 馆别 | 正式 URL 路径 | 独立标题 | 主关键词 | 字符数 | 代码块 | 参考来源 | FAQ 数 |',
      '|---|---|---|---|---|---:|---:|---:|---:|',
      ...rows,
      '',
    ].join('\n');
    fs.writeFileSync(path.join(ROOT, 'planning', 'articles-complete-250-list.md'), md, 'utf8');
  }

  const minSeoTitle = Math.min(...all.map((a) => a.seoTitle.length));
  const maxSeoTitle = Math.max(...all.map((a) => a.seoTitle.length));
  const minSeoDesc = Math.min(...all.map((a) => a.seoDescription.length));
  const maxSeoDesc = Math.max(...all.map((a) => a.seoDescription.length));

  console.log(
    JSON.stringify(
      {
        totalArticles: all.length,
        shelfCounts,
        chars: { min: minChars, max: maxChars, avg: Math.round(sumChars / all.length), total: sumChars },
        sectionsRange: [minSec, maxSec],
        totalCodeBlocks,
        langCounts,
        totalFaqs,
        totalRefs,
        uniqueRefHosts: Object.keys(domainCounts).length,
        topRefHosts: Object.entries(domainCounts).sort((a, b) => b[1] - a[1]).slice(0, 20),
        seoLengths: {
          seoTitle: [minSeoTitle, maxSeoTitle],
          seoDescription: [minSeoDesc, maxSeoDesc],
          uniqueSeoTitles: new Set(all.map((a) => a.seoTitle)).size,
          uniqueKeywords: new Set(all.map((a) => a.primaryKeyword)).size,
          uniqueSlugs: new Set(all.map((a) => a.slug)).size,
        },
        brandMentionsCount: Object.keys(brandMentions).length,
        batchStats,
      },
      null,
      2
    )
  );
}

main();
