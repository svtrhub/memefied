#!/usr/bin/env node
/**
 * Screens pending memes against manifest.json, meme-approved/, and each other
 * using raw/optimized SHA-256 and cached 64-bit perceptual dHash.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { parseArgs as utilParseArgs, promisify } from 'node:util';
import {
  ASSETS_DIR,
  PENDING_DIR,
  MANIFEST_PATH,
  buildOptimizeArgs,
  computeDHashAsync,
  formatDHash,
  parseDHash,
  hammingDistance
} from './_shared.mjs';

const execFileAsync = promisify(execFile);
const VISUAL_DUP_MAX_DIST = 5;

function printHelp() {
  console.log(`Usage: node check-duplicates.mjs [--input <file-or-dir>] [--threshold <0-64>] [--json] [--help]

Options:
  --input <path>      Pending image file or directory (default: assets/meme-pending)
  --threshold <num>   dHash Hamming distance threshold for near-matches (default: 12;
                      VISUAL_DUP triggers at <= min(${VISUAL_DUP_MAX_DIST}, threshold))
  --json              Emit JSON report instead of human-readable summary
  --help, -h          Show this help message`);
}

function parseArgs(argv) {
  let values;
  try {
    ({ values } = utilParseArgs({
      args: argv,
      strict: true,
      allowPositionals: false,
      options: {
        input: { type: 'string', default: PENDING_DIR },
        threshold: { type: 'string', default: '12' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    }));
  } catch (err) {
    throw new Error(err.message);
  }

  if (values.help) {
    printHelp();
    process.exit(0);
  }

  const rawThresh = values.threshold.trim();
  const threshold = Number.parseInt(rawThresh, 10);
  if (!/^\d+$/.test(rawThresh) || threshold < 0 || threshold > 64) {
    throw new Error(`Invalid --threshold "${values.threshold}". Must be an integer 0..64.`);
  }

  return {
    input: path.resolve(values.input),
    threshold,
    json: values.json
  };
}

async function computeOptimizedSha256(filePath) {
  const tmpOut = path.join(os.tmpdir(), `memefied-dup-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`);
  try {
    await execFileAsync('ffmpeg', buildOptimizeArgs(filePath, tmpOut), { encoding: 'utf8' });
    const buf = fs.readFileSync(tmpOut);
    return crypto.createHash('sha256').update(buf).digest('hex');
  } finally {
    if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
  }
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const current = idx++;
      results[current] = await fn(items[current], current);
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

function resolveCandidateFiles(inputPath) {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input path not found: ${inputPath}`);
  }
  const stat = fs.statSync(inputPath);
  if (stat.isFile()) return [inputPath];
  return fs
    .readdirSync(inputPath, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name !== '.gitkeep')
    .map((d) => path.join(inputPath, d.name))
    .sort((a, b) => a.localeCompare(b));
}

function formatTextReport(report) {
  if (report.pendingCount === 0) {
    console.log('No pending files to check.');
    return;
  }
  console.log(`Checked ${report.pendingCount} pending file(s) against ${report.approvedCount} approved memes (dHash threshold <= ${report.threshold}):\n`);
  for (const r of report.results) {
    const parts = [];
    for (const m of r.exactMatches) parts.push(`EXACT_HASH(${m.id}, ${m.kind}, ${m.rel_path})`);
    for (const m of r.visualMatches) parts.push(`${m.kind}(${m.id}, dist=${m.distance}/64, ${m.rel_path})`);
    for (const m of r.batchMatches) parts.push(`BATCH_DUP(${m.file}, ${m.kind}, dist=${m.distance}/64)`);
    console.log(`[${r.status}] ${r.file} -> ${parts.length > 0 ? parts.join(' | ') : 'no matches'}`);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const candidateFiles = resolveCandidateFiles(opts.input);
  if (candidateFiles.length === 0) {
    if (opts.json) {
      console.log(JSON.stringify({ pendingCount: 0, approvedCount: 0, threshold: opts.threshold, results: [] }, null, 2));
    } else {
      console.log('No pending files to check.');
    }
    return;
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const bySha = new Map();
  for (const m of manifest.memes) bySha.set(m.sha256, m);

  const visualDupCutoff = Math.min(VISUAL_DUP_MAX_DIST, opts.threshold);

  const approvedHashed = await runPool(manifest.memes, 8, async (m) => {
    let dhash = parseDHash(m.dhash);
    if (dhash === null) {
      const fullPath = path.join(ASSETS_DIR, m.rel_path);
      if (fs.existsSync(fullPath)) {
        dhash = await computeDHashAsync(fullPath);
      }
    }
    return { meme: m, dhash };
  });

  const pendingInfo = await runPool(candidateFiles, 4, async (filePath) => {
    const rawBuf = fs.readFileSync(filePath);
    const rawSha256 = crypto.createHash('sha256').update(rawBuf).digest('hex');
    const [optSha256, dhash] = await Promise.all([computeOptimizedSha256(filePath), computeDHashAsync(filePath)]);
    return { file: path.basename(filePath), filePath, rawSha256, optSha256, dhash };
  });

  const results = pendingInfo.map((p, i) => {
    const exactMatches = [];
    const exactRaw = bySha.get(p.rawSha256);
    if (exactRaw) exactMatches.push({ id: exactRaw.id, tier: exactRaw.tier, rel_path: exactRaw.rel_path, kind: 'raw_sha256' });
    const exactOpt = bySha.get(p.optSha256);
    if (exactOpt && (!exactRaw || exactOpt.id !== exactRaw.id)) {
      exactMatches.push({ id: exactOpt.id, tier: exactOpt.tier, rel_path: exactOpt.rel_path, kind: 'optimized_sha256' });
    }

    const visualMatches = [];
    for (const a of approvedHashed) {
      if (a.dhash === null) continue;
      const distance = hammingDistance(p.dhash, a.dhash);
      if (distance <= opts.threshold) {
        visualMatches.push({
          id: a.meme.id,
          tier: a.meme.tier,
          rel_path: a.meme.rel_path,
          distance,
          kind: distance <= visualDupCutoff ? 'VISUAL_DUP' : 'NEAR_MATCH'
        });
      }
    }
    visualMatches.sort((a, b) => a.distance - b.distance || a.id.localeCompare(b.id));
    const topVisual = visualMatches.slice(0, 3);

    const batchMatches = [];
    for (let j = 0; j < pendingInfo.length; j++) {
      if (i === j) continue;
      const other = pendingInfo[j];
      const distance = hammingDistance(p.dhash, other.dhash);
      if (p.optSha256 === other.optSha256) {
        batchMatches.push({ file: other.file, kind: 'exact_sha256', distance });
      } else if (distance <= visualDupCutoff) {
        batchMatches.push({ file: other.file, kind: 'visual_dhash', distance });
      }
    }

    let status = 'CLEAR';
    if (exactMatches.length > 0) status = 'EXACT_DUP';
    else if (topVisual.some((v) => v.distance <= visualDupCutoff)) status = 'VISUAL_DUP';
    else if (batchMatches.length > 0) status = 'BATCH_DUP';
    else if (topVisual.length > 0) status = 'NEAR_MATCH';

    return {
      file: p.file,
      status,
      dhash: formatDHash(p.dhash),
      exactMatches,
      visualMatches: topVisual,
      batchMatches
    };
  });

  const report = {
    pendingCount: candidateFiles.length,
    approvedCount: manifest.memes.length,
    threshold: opts.threshold,
    results
  };

  if (opts.json) console.log(JSON.stringify(report, null, 2));
  else formatTextReport(report);
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});
