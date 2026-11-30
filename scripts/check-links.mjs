#!/usr/bin/env node
/**
 * Verify every library PDF release asset is still reachable.
 * Reads src/data/pdfReleaseMap.ts directly so the check needs no TypeScript
 * runtime and can run in CI against the exact URLs the site generates.
 */
import fs from 'node:fs';
import path from 'node:path';

const MAP_FILE = path.resolve('src/data/pdfReleaseMap.ts');
const source = fs.readFileSync(MAP_FILE, 'utf8');
const releaseTag = source.match(/PDF_RELEASE_TAG\s*=\s*'([^']+)'/)?.[1];
const baseTemplate = source.match(/PDF_RELEASE_BASE\s*=\s*`([^`]+)`/)?.[1];
if (!releaseTag || !baseTemplate) {
  console.error('Could not find PDF_RELEASE_TAG / PDF_RELEASE_BASE in', MAP_FILE);
  process.exit(1);
}
const releaseBase = baseTemplate.replaceAll('${PDF_RELEASE_TAG}', releaseTag);

const entries = [...source.matchAll(/"([^"\n]+)"\s*:\s*"([^"\n]+)"/g)]
  .map(([, sitePath, asset]) => ({ sitePath, url: `${releaseBase}/${asset}` }));

if (entries.length === 0) {
  console.error('No release assets found in', MAP_FILE);
  process.exit(1);
}

const CONCURRENCY = 12;
const TIMEOUT_MS = 20_000;
const failures = [];
let checked = 0;

async function check(entry) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(entry.url, {
        method: 'GET',
        headers: { Range: 'bytes=0-0' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.ok || response.status === 206) {
        response.body?.cancel?.();
        return;
      }
      if (attempt === 1) failures.push(`${entry.sitePath} -> ${entry.url} (HTTP ${response.status})`);
      response.body?.cancel?.();
    } catch (error) {
      if (attempt === 1) failures.push(`${entry.sitePath} -> ${entry.url} (${error.message})`);
    }
  }
}

async function worker(queue) {
  for (;;) {
    const entry = queue.shift();
    if (!entry) return;
    await check(entry);
    checked += 1;
    if (checked % 100 === 0) console.log(`Checked ${checked}/${entries.length}...`);
  }
}

const queue = [...entries];
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)));

if (failures.length) {
  console.error(`\n${failures.length} of ${entries.length} release assets are unreachable:`);
  for (const failure of failures.slice(0, 50)) console.error(' -', failure);
  if (failures.length > 50) console.error(` - ...and ${failures.length - 50} more`);
  process.exit(1);
}

console.log(`All ${entries.length} library PDF release assets are reachable.`);
