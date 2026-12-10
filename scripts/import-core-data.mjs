#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DEST_DIR = path.join(ROOT, 'src', 'data', 'core');

const CORE_FILES = [
  'providers.json',
  'plans.json',
  'aff-links.json',
  'raw-aff-links.json',
  'coupons.json',
  'data-issues-ledger.json',
];

function resolveSourceDir() {
  const arg = process.argv.find((a) => a.startsWith('--from='));
  if (arg) return path.resolve(arg.slice('--from='.length));
  if (process.env.CORE_DATA_SOURCE) return path.resolve(process.env.CORE_DATA_SOURCE);
  return path.resolve(ROOT, '..', '2027jichangku.homes', 'src', 'data', 'core');
}

function sha256Buffer(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function main() {
  const sourceDir = resolveSourceDir();
  if (!fs.existsSync(sourceDir)) {
    throw new Error(`Core data source directory not found: ${sourceDir}`);
  }
  fs.mkdirSync(DEST_DIR, { recursive: true });

  const checksums = {};
  for (const name of CORE_FILES) {
    const srcPath = path.join(sourceDir, name);
    const dstPath = path.join(DEST_DIR, name);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing core JSON file: ${srcPath}`);
    }
    const buf = fs.readFileSync(srcPath);
    fs.writeFileSync(dstPath, buf);
    checksums[name] = {
      file: `src/data/core/${name}`,
      sha256: sha256Buffer(buf),
      bytes: buf.length,
    };
  }

  const providers = JSON.parse(fs.readFileSync(path.join(DEST_DIR, 'providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(DEST_DIR, 'plans.json'), 'utf8'));
  const manifest = {
    schemaVersion: '1.0.0',
    project: '梯子库 (2027tiziku.blog)',
    importMode: 'read_only_core_20_snapshot',
    lockedAt: new Date().toISOString(),
    officialProvidersCount: providers.length,
    plansCount: plans.length,
    flagshipRank1Id: 'huanqiuti',
    shanyueRankLock: 7,
    shanyueCouponLock: 'shanyue',
    shanyuePlansCount: plans.filter((p) => p.brandId === 'shanyue').length,
    shanyueLockedAffUrl: 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp',
    guangsuyunCouponLock: {
      code: 'AMM',
      benefit: '新人注册8折',
      verificationStatus: 'recorded_pending_checkout',
    },
    excludedCandidatePoolCount: 3,
    checksums,
  };

  fs.writeFileSync(path.join(DEST_DIR, 'sync-manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`data:import COMPLETE — copied ${CORE_FILES.length} core files & emitted sync-manifest.json.`);
}

main();
