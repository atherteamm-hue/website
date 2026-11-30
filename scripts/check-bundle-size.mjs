#!/usr/bin/env node
/** Fail the build if a lazy chunk grows past its gzip budget. */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ASSET_DIR = path.resolve('dist/assets');
if (!fs.existsSync(ASSET_DIR)) {
  console.error('No dist/assets directory. Run npm run build first.');
  process.exit(1);
}

// PDF.js worker is a standalone asset loaded only by the PDF viewer.
const BUDGET_KB = 180;
const results = [];

for (const file of fs.readdirSync(ASSET_DIR)) {
  if (!file.endsWith('.js') || file.includes('worker')) continue;
  const bytes = fs.readFileSync(path.join(ASSET_DIR, file));
  const gzipKb = Math.round(zlib.gzipSync(bytes).length / 1024);
  results.push({ file, gzipKb });
}

const oversized = results.filter(({ gzipKb }) => gzipKb > BUDGET_KB);
const report = results
  .sort((a, b) => b.gzipKb - a.gzipKb)
  .map(({ file, gzipKb }) => `${String(gzipKb).padStart(4)} kB  ${file}`)
  .join('\n');

fs.writeFileSync(path.resolve('dist/bundle-report.txt'), `${report}\n`);
console.log(report);

if (oversized.length) {
  console.error(`\n${oversized.length} chunk(s) exceed the ${BUDGET_KB} kB gzip budget.`);
  process.exit(1);
}
