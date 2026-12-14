#!/usr/bin/env node
/**
 * Screens pending memes against manifest.json, meme-approved/, and each other
 * using raw/optimized SHA-256, 64-bit perceptual dHash, and filename/caption overlap.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, '..', 'assets');
const PENDING_DIR = path.join(ASSETS_DIR, 'meme-pending');
const MANIFEST_PATH = path.join(ASSETS_DIR, 'manifest.json');

const STOPWORDS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'meme', 'memes', 'the', 'and', 'for', 'with', 'that', 'this']);
const VISUAL_DUP_MAX_DIST = 5;

function printHelp() {
  console.log(`Usage: node check-duplicates.mjs [--input <file-or-dir>] [--threshold <0-64>] [--json] [--help]

Options:
  --input <path>      Pending image file or directory (default: assets/meme-pending)
  --threshold <num>   dHash Hamming distance threshold for near-matches (default: 12)
  --json              Emit JSON report instead of human-readable summary
  --help, -h          Show this help message`);
}

function parseArgs(argv) {
  const opts = { input: PENDING_DIR, threshold: 12, json: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    } else if (arg === '--json') {
      opts.json = true;
    } else if (arg === '--input' && argv[i + 1]) {
      opts.input = path.resolve(argv[++i]);
    } else if (arg === '--threshold' && argv[i + 1]) {
      const val = Number.parseInt(argv[++i], 10);
      if (!Number.isInteger(val) || val < 0 || val > 64) {
        throw new Error(`Invalid --threshold "${argv[i]}". Must be an integer 0..64.`);
      }
      opts.threshold = val;
    } else {
      throw new Error(`Unknown or incomplete argument: ${arg}`);
    }
  }
  return opts;
}

function tokenize(str) {
  if (!str) return [];
  return String(str)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}

function normalizeAlnum(str) {
  return String(str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

async function computeDHash(filePath) {
  const { stdout } = await execFileAsync(
    'ffmpeg',
    [
      '-v', 'error',
      '-i', filePath,
      '-frames:v', '1',
      '-vf', 'scale=9:8:flags=area,format=gray',
      '-f', 'rawvideo',
      '-pix_fmt', 'gray',
      'pipe:1'
    ],
    { encoding: 'buffer', maxBuffer: 1024 * 1024 }
  );
  if (!Buffer.isBuffer(stdout) || stdout.length < 72) {
    throw new Error(`Unexpected grayscale frame length (${stdout?.length ?? 0}) for ${path.basename(filePath)}`);
  }
  let hash = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (stdout[y * 9 + x] > stdout[y * 9 + x + 1]) {
        hash |= 1n << BigInt(y * 8 + x);
      }
    }
  }
  return hash;
}

function hammingDistance(a, b) {
  let x = a ^ b;
  let dist = 0;
  while (x > 0n) {
    x &= x - 1n;
    dist++;
  }
  return dist;
}

async function computeOptimizedSha256(filePath) {
  const tmpOut = path.join(os.tmpdir(), `memefied-dup-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`);
  try {
    await execFileAsync(
      'ffmpeg',
      [
        '-y', '-v', 'error',
        '-i', filePath,
        '-vf', "scale='min(800,iw)':'min(800,ih)':force_original_aspect_ratio=decrease",
        '-map_metadata', '-1',
        '-q:v', '4',
        tmpOut
      ],
      { encoding: 'utf8' }
    );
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
    for (const m of r.nameMatches) parts.push(`NAME_MATCH(${m.id}, ${m.reason}, ${m.rel_path})`);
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

  const approvedHashed = await runPool(manifest.memes, 8, async (m) => {
    const fullPath = path.join(ASSETS_DIR, m.rel_path);
    let dhash = null;
    if (fs.existsSync(fullPath)) {
      dhash = await computeDHash(fullPath);
    }
    return { meme: m, dhash };
  });

  const pendingInfo = await runPool(candidateFiles, 4, async (filePath) => {
    const rawBuf = fs.readFileSync(filePath);
    const rawSha256 = crypto.createHash('sha256').update(rawBuf).digest('hex');
    const [optSha256, dhash] = await Promise.all([computeOptimizedSha256(filePath), computeDHash(filePath)]);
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
    const exactIds = new Set(exactMatches.map((m) => m.id));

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
          kind: distance <= VISUAL_DUP_MAX_DIST ? 'VISUAL_DUP' : 'NEAR_MATCH'
        });
      }
    }
    visualMatches.sort((a, b) => a.distance - b.distance || a.id.localeCompare(b.id));
    const topVisual = visualMatches.slice(0, 3);
    const skipNameIds = new Set([...exactIds, ...topVisual.map((v) => v.id)]);

    const stem = path.parse(p.file).name;
    const stemNorm = normalizeAlnum(stem);
    const stemTokens = new Set(tokenize(stem));
    const nameMatches = [];

    for (const m of manifest.memes) {
      if (skipNameIds.has(m.id)) continue;
      if (m.source_filename && m.source_filename.toLowerCase() === p.file.toLowerCase()) {
        nameMatches.push({ id: m.id, tier: m.tier, rel_path: m.rel_path, reason: 'source_filename', score: 100 });
        continue;
      }
      if (stemNorm && stemNorm === normalizeAlnum(m.id)) {
        nameMatches.push({ id: m.id, tier: m.tier, rel_path: m.rel_path, reason: 'normalized_id', score: 90 });
        continue;
      }
      if (stemTokens.size > 0) {
        const targetTokens = new Set(tokenize(`${m.id} ${m.caption_text || ''}`));
        let overlap = 0;
        for (const t of stemTokens) if (targetTokens.has(t)) overlap++;
        if (overlap >= 2) {
          nameMatches.push({ id: m.id, tier: m.tier, rel_path: m.rel_path, reason: `${overlap}_token_overlap`, score: overlap });
        }
      }
    }
    nameMatches.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
    const topNames = nameMatches.slice(0, 3).map(({ score, ...rest }) => rest);

    const batchMatches = [];
    for (let j = 0; j < pendingInfo.length; j++) {
      if (i === j) continue;
      const other = pendingInfo[j];
      const distance = hammingDistance(p.dhash, other.dhash);
      if (p.optSha256 === other.optSha256) {
        batchMatches.push({ file: other.file, kind: 'exact_sha256', distance });
      } else if (distance <= VISUAL_DUP_MAX_DIST) {
        batchMatches.push({ file: other.file, kind: 'visual_dhash', distance });
      }
    }

    let status = 'CLEAR';
    if (exactMatches.length > 0) status = 'EXACT_DUP';
    else if (topVisual.some((v) => v.distance <= VISUAL_DUP_MAX_DIST)) status = 'VISUAL_DUP';
    else if (batchMatches.length > 0) status = 'BATCH_DUP';
    else if (topVisual.length > 0) status = 'NEAR_MATCH';
    else if (topNames.length > 0) status = 'NAME_MATCH';

    return {
      file: p.file,
      status,
      dhash: p.dhash.toString(16).padStart(16, '0'),
      exactMatches,
      visualMatches: topVisual,
      nameMatches: topNames,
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
