#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const KEY = process.env.INDEXNOW_KEY || '7c4e9a21b85f40d39e621c4a8d30f5b2';

function main() {
  if (!/^[0-9a-f]{32}$/i.test(KEY)) {
    throw new Error(`Invalid IndexNow key format: ${KEY}`);
  }
  const keyPath = path.join(DIST, `${KEY}.txt`);
  if (!fs.existsSync(keyPath)) {
    throw new Error(`Missing IndexNow verification file in dist: ${KEY}.txt`);
  }
  if (fs.readFileSync(keyPath, 'utf8').trim() !== KEY) {
    throw new Error(`IndexNow key file content mismatch in ${KEY}.txt`);
  }
  if (!fs.existsSync(path.join(DIST, 'sitemap.xml'))) {
    throw new Error('Missing dist/sitemap.xml for IndexNow discovery');
  }
  console.log(`verify:indexnow PASSED — key ${KEY}.txt & sitemap.xml verified (manual submit decoupled from build).`);
}

main();
