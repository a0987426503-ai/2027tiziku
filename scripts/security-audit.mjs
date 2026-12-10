#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function walkFiles(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkFiles(p));
    else if (/\.(html|js|css|json|txt|xml)$/i.test(entry.name)) out.push(p);
  }
  return out;
}

function main() {
  const files = walkFiles(DIST);
  const issues = [];

  for (const file of files) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf8');

    if (/[A-Z]:\\(?:Users|公司赞助|Windows)/i.test(content)) {
      issues.push(`${rel}: local Windows drive path leaked`);
    }
    if (/dangerouslySetInnerHTML/i.test(content)) {
      issues.push(`${rel}: dangerouslySetInnerHTML found`);
    }
    if (/sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}/.test(content)) {
      issues.push(`${rel}: potential secret token pattern found`);
    }
    if (file.endsWith('.html')) {
      for (const m of content.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/gi)) {
        const tag = m[0];
        if (!/rel="[^"]*noopener[^"]*"/i.test(tag)) {
          issues.push(`${rel}: external link missing rel="noopener": ${tag.slice(0, 80)}`);
        }
      }
    }
  }

  const headersFile = path.join(DIST, '_headers');
  if (!fs.existsSync(headersFile)) {
    issues.push('Missing dist/_headers security header policy');
  }

  if (issues.length) {
    console.error(issues);
    throw new Error(`SECURITY AUDIT FAILED: ${issues.length} issue(s) found.`);
  }

  console.log(`verify:security PASSED — scanned ${files.length} dist artifacts, 0 leaks, _headers present.`);
}

main();
