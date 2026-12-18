import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DHASH_RE, EXPECTED_CDN_BASE, getJpegDimensions } from './_shared.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SELECT_SCRIPT = path.join(__dirname, 'select-meme.mjs');
const VALIDATE_SCRIPT = path.join(__dirname, 'validate-manifest.mjs');
const CHECK_DUP_SCRIPT = path.join(__dirname, 'check-duplicates.mjs');
const APPROVE_SCRIPT = path.join(__dirname, 'approve-meme.mjs');
const SAMPLE_CLASSIC_JPG = path.resolve(__dirname, '..', 'assets', 'meme-approved', 'meme-classic', 'cat-mwehehehe.jpg');

// Valid 8x8 white JPEG (221 bytes) for ffmpeg-independent dry-run testing
const TINY_8X8_JPG_BASE64 =
  '/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAQEBAQEBQUFBQUFBgYGBgYGBgYGBgYGBgcHBwgICAcHBwYGBwcICAgICQkJCAgICAkJCgoKDAwLCw4ODhERFP/EAEsAAQEAAAAAAAAAAAAAAAAAAAAHAQEAAAAAAAAAAAAAAAAAAAAAEAEAAAAAAAAAAAAAAAAAAAAAEQEAAAAAAAAAAAAAAAAAAAAA/8AAEQgACAAIAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8Av4AP/9k=';

const HAS_FFMPEG = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0;

function runNode(scriptPath, args) {
  return spawnSync(process.execPath, [scriptPath, ...args], { encoding: 'utf8' });
}

test('select-meme.mjs: empty match returns count 0 and classic query filters strictly', () => {
  const emptyOut = execFileSync(process.execPath, [SELECT_SCRIPT, '--emotion', 'zzzznomatch', '--json'], {
    encoding: 'utf8'
  });
  const emptyJson = JSON.parse(emptyOut);
  assert.equal(emptyJson.count, 0);

  const okOut = execFileSync(process.execPath, [SELECT_SCRIPT, '--emotion', 'skepticism', '--lang', 'en', '--json'], {
    encoding: 'utf8'
  });
  const okJson = JSON.parse(okOut);
  assert.ok(okJson.count >= 1);
  assert.equal(okJson.results.every((r) => r.tier === 'classic'), true);

  const badLimit = runNode(SELECT_SCRIPT, ['--limit', '0']);
  assert.notEqual(badLimit.status, 0);
});

test('validate-manifest.mjs: passes repo manifest and cleanly rejects malformed entries', () => {
  const okRes = runNode(VALIDATE_SCRIPT, []);
  assert.equal(okRes.status, 0, okRes.stderr);
  assert.match(okRes.stdout, /^OK:/);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'memefied-val-'));
  try {
    const badManifest = path.join(tmpDir, 'bad-manifest.json');
    fs.writeFileSync(
      badManifest,
      JSON.stringify({
        schema_version: '1.1.0',
        snapshot_date: '2026-12-14',
        cdn_base: EXPECTED_CDN_BASE,
        memes: [null]
      }),
      'utf8'
    );
    const badRes = runNode(VALIDATE_SCRIPT, ['--manifest', badManifest]);
    assert.notEqual(badRes.status, 0);
    assert.match(badRes.stderr, /index\[0\]: entry is not an object/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('check-duplicates.mjs: handles empty dir and flags EXACT_DUP via cached dHash', (t) => {
  const emptyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'memefied-empty-'));
  try {
    const emptyRes = runNode(CHECK_DUP_SCRIPT, ['--input', emptyDir, '--json']);
    assert.equal(emptyRes.status, 0, emptyRes.stderr);
    const emptyJson = JSON.parse(emptyRes.stdout);
    assert.equal(emptyJson.pendingCount, 0);
    assert.deepEqual(emptyJson.results, []);
  } finally {
    fs.rmSync(emptyDir, { recursive: true, force: true });
  }

  if (!HAS_FFMPEG) {
    t.diagnostic('ffmpeg not installed on host; skipping image duplicate-hashing assertion');
    return;
  }

  const dupRes = runNode(CHECK_DUP_SCRIPT, ['--input', SAMPLE_CLASSIC_JPG, '--json']);
  assert.equal(dupRes.status, 0, dupRes.stderr);
  const dupJson = JSON.parse(dupRes.stdout);
  assert.equal(dupJson.pendingCount, 1);
  assert.equal(dupJson.results[0].status, 'EXACT_DUP');
  assert.equal(dupJson.results[0].exactMatches[0].id, 'cat-mwehehehe');
  assert.equal(dupJson.results[0].nameMatches, undefined);
});

test('approve-meme.mjs --dry-run: parses BOM metadata, validates output, and rejects duplicate sha256', () => {
  const jpgBuf = Buffer.from(TINY_8X8_JPG_BASE64, 'base64');
  assert.deepEqual(getJpegDimensions(jpgBuf), { width: 8, height: 8 });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'memefied-app-'));
  try {
    const imgPath = path.join(tmpDir, 'pixel.jpg');
    const metaPath = path.join(tmpDir, 'meta.json');
    fs.writeFileSync(imgPath, jpgBuf);
    const meta = {
      format_type: 'reaction_frame',
      language: 'textless',
      caption_text: null,
      alt_text: 'Solid white 8x8 test pixel image',
      emotions: ['deadpan'],
      use_when: ['smoke testing only'],
      avoid_when: ['production deliverables'],
      audience: ['tech'],
      profanity: 'none',
      political: false,
      origin_checked: true,
      origin_notes: 'Synthetic smoke test image',
      source: 'synthetic-smoke-test',
      license_status: 'cc0',
      watermark: null
    };
    // Write with UTF-8 BOM to guard PowerShell 5.1 Set-Content compatibility
    fs.writeFileSync(metaPath, `\uFEFF${JSON.stringify(meta, null, 2)}`, 'utf8');

    const dryRes = runNode(APPROVE_SCRIPT, [
      '--input', imgPath,
      '--slug', 'test-smoke-pixel',
      '--tier', 'classic',
      '--meta', metaPath,
      '--contributor', 'octocat',
      '--dry-run'
    ]);
    assert.equal(dryRes.status, 0, dryRes.stderr);
    const jsonStart = dryRes.stdout.indexOf('{');
    assert.notEqual(jsonStart, -1);
    const entry = JSON.parse(dryRes.stdout.slice(jsonStart));
    assert.equal(entry.id, 'test-smoke-pixel');
    assert.equal(entry.max_display, 'inline-only');
    assert.equal(entry.contributed_by, '@octocat');
    if (HAS_FFMPEG) {
      assert.match(entry.dhash, DHASH_RE);
    }

    const dupRes = runNode(APPROVE_SCRIPT, [
      '--input', SAMPLE_CLASSIC_JPG,
      '--slug', 'test-dup-smoke',
      '--tier', 'classic',
      '--meta', metaPath,
      '--dry-run'
    ]);
    assert.notEqual(dupRes.status, 0);
    assert.match(dupRes.stderr, /Duplicate image content/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('skill hygiene, size budget, and evals.json schema', () => {
  const skillRoot = path.resolve(__dirname, '..');
  const skillText = fs.readFileSync(path.join(skillRoot, 'SKILL.md'), 'utf8');
  const classicIndexText = fs.readFileSync(path.join(skillRoot, 'references', 'classic-index.md'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(skillRoot, 'assets', 'manifest.json'), 'utf8'));
  const evalsDoc = JSON.parse(fs.readFileSync(path.join(skillRoot, 'evals', 'evals.json'), 'utf8'));

  const skillLines = skillText.split(/\r?\n/).length;
  assert.ok(skillLines <= 160, `SKILL.md exceeded 160 lines (${skillLines})`);

  const unhingedIds = manifest.memes.filter((m) => m.tier === 'unhinged').map((m) => m.id);
  const leakedInSkill = unhingedIds.filter((id) => skillText.includes(id));
  const leakedInClassicIndex = unhingedIds.filter((id) => classicIndexText.includes(id));
  assert.deepEqual(leakedInSkill, []);
  assert.deepEqual(leakedInClassicIndex, []);

  assert.equal(evalsDoc.skill, 'memefied');
  assert.ok(Array.isArray(evalsDoc.evals) && evalsDoc.evals.length >= 8);
  for (const item of evalsDoc.evals) {
    assert.equal(typeof item.name, 'string');
    assert.ok(item.name.length > 0);
    assert.equal(typeof item.input, 'string');
    assert.ok(item.input.length > 0);
    assert.ok(Array.isArray(item.expect) && item.expect.length > 0);
  }

  const readmePath = path.resolve(skillRoot, '..', '..', 'README.md');
  if (fs.existsSync(readmePath)) {
    const readme = fs.readFileSync(readmePath, 'utf8');
    assert.equal((readme.match(/\u2014/g) || []).length, 0);
  }
});
