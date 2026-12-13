#!/usr/bin/env node
/**
 * Validates skills/memefied/assets/manifest.json against meme-approved/ files,
 * schema constraints, JPEG headers, dimensions, SHA-256 hashes, and CDN URLs.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, '..', 'assets');
const DEFAULT_MANIFEST = path.join(ASSETS_DIR, 'manifest.json');
const EXPECTED_CDN_BASE = 'https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets';

const REQUIRED_FIELDS = [
  'id',
  'tier',
  'file',
  'rel_path',
  'url',
  'sha256',
  'dimensions',
  'max_display',
  'format_type',
  'language',
  'alt_text',
  'emotions',
  'use_when',
  'avoid_when',
  'audience',
  'profanity',
  'political',
  'lifecycle',
  'origin_checked',
  'license_status',
  'date_added',
  'review_after'
];

const VALID_TIERS = new Set(['classic', 'unhinged']);
const VALID_MAX_DISPLAY = new Set(['inline-only', 'card']);
const VALID_FORMAT_TYPES = new Set(['reaction_frame', 'macro_template']);
const VALID_LANGUAGES = new Set(['textless', 'en', 'id', 'id-en']);
const VALID_PROFANITY = new Set(['none', 'mild', 'explicit']);
const VALID_LIFECYCLES = new Set(['evergreen', 'fresh', 'saturated', 'retired']);
const VALID_LICENSES = new Set(['editorial_noncommercial', 'public_domain', 'self_made', 'cc0', 'cc-by']);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function printHelp() {
  console.log(`Usage: node validate-manifest.mjs [--manifest <path>] [--help]

Validates manifest.json schema, JPEG magic bytes, dimensions, SHA-256 hashes,
CDN URLs, duplicate IDs/hashes, and orphan files in meme-approved/.`);
}

function getJpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error('Missing JPEG SOI header (0xFF 0xD8)');
  }
  let offset = 2;
  while (offset + 3 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2;
      continue;
    }
    if (marker === 0xff) {
      offset++;
      continue;
    }
    if (offset + 4 > buf.length) break;
    const len = buf.readUInt16BE(offset + 2);
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 9 <= buf.length) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7)
      };
    }
    if (len < 2) break;
    offset += 2 + len;
  }
  throw new Error('Could not find JPEG SOF dimension marker');
}

function parseArgs(argv) {
  let manifestPath = DEFAULT_MANIFEST;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    } else if (arg === '--manifest' && argv[i + 1]) {
      manifestPath = path.resolve(argv[++i]);
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return { manifestPath };
}

function main() {
  const { manifestPath } = parseArgs(process.argv.slice(2));
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(manifestPath)) {
    console.error(`FAIL: Manifest not found at ${manifestPath}`);
    process.exit(1);
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch (err) {
    console.error(`FAIL: Invalid JSON in manifest: ${err.message}`);
    process.exit(1);
  }

  if (!manifest.schema_version) errors.push('Missing top-level schema_version');
  if (!DATE_RE.test(manifest.snapshot_date || '')) errors.push('Invalid or missing top-level snapshot_date');
  if (manifest.cdn_base !== EXPECTED_CDN_BASE) {
    errors.push(`cdn_base mismatch: expected "${EXPECTED_CDN_BASE}", got "${manifest.cdn_base}"`);
  }
  if (!Array.isArray(manifest.memes)) {
    errors.push('Top-level "memes" must be an array');
    reportAndExit(errors, warnings, 0, 0, 0);
  }

  const seenIds = new Set();
  const seenFiles = new Set();
  const seenHashes = new Set();
  const expectedRelPaths = new Set();
  const today = new Date().toISOString().slice(0, 10);

  let classicCount = 0;
  let unhingedCount = 0;

  for (let idx = 0; idx < manifest.memes.length; idx++) {
    const entry = manifest.memes[idx];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      errors.push(`index[${idx}]: entry is not an object`);
      continue;
    }
    const label = entry.id || `index[${idx}]`;

    for (const field of REQUIRED_FIELDS) {
      if (entry[field] === undefined || entry[field] === null || entry[field] === '') {
        if (field === 'political' && entry[field] === false) continue;
        if (field === 'origin_checked' && entry[field] === false) continue;
        errors.push(`${label}: missing required field "${field}"`);
      }
    }

    if (!SLUG_RE.test(entry.id || '')) errors.push(`${label}: id must be ASCII kebab-case`);
    if (!VALID_TIERS.has(entry.tier)) errors.push(`${label}: invalid tier "${entry.tier}"`);
    if (entry.tier === 'classic') classicCount++;
    if (entry.tier === 'unhinged') unhingedCount++;

    if (entry.file !== `${entry.id}.jpg`) {
      errors.push(`${label}: file "${entry.file}" must equal "${entry.id}.jpg"`);
    }

    const expectedRel = `meme-approved/meme-${entry.tier}/${entry.file}`;
    if (entry.rel_path !== expectedRel) {
      errors.push(`${label}: rel_path "${entry.rel_path}" must equal "${expectedRel}"`);
    }
    const expectedUrl = `${manifest.cdn_base}/${expectedRel}`;
    if (entry.url !== expectedUrl) {
      errors.push(`${label}: url "${entry.url}" must equal "${expectedUrl}"`);
    }

    if (!VALID_MAX_DISPLAY.has(entry.max_display)) errors.push(`${label}: invalid max_display "${entry.max_display}"`);
    if (!VALID_FORMAT_TYPES.has(entry.format_type)) errors.push(`${label}: invalid format_type "${entry.format_type}"`);
    if (!VALID_LANGUAGES.has(entry.language)) errors.push(`${label}: invalid language "${entry.language}"`);
    if (!VALID_PROFANITY.has(entry.profanity)) errors.push(`${label}: invalid profanity "${entry.profanity}"`);
    if (typeof entry.political !== 'boolean') errors.push(`${label}: political must be boolean`);
    if (!VALID_LIFECYCLES.has(entry.lifecycle)) errors.push(`${label}: invalid lifecycle "${entry.lifecycle}"`);
    if (entry.origin_checked !== true) errors.push(`${label}: origin_checked must be true`);
    if (!VALID_LICENSES.has(entry.license_status)) errors.push(`${label}: invalid license_status "${entry.license_status}"`);
    if (!DATE_RE.test(entry.date_added || '')) errors.push(`${label}: invalid date_added "${entry.date_added}"`);
    if (!DATE_RE.test(entry.review_after || '')) errors.push(`${label}: invalid review_after "${entry.review_after}"`);

    if (!Array.isArray(entry.emotions) || entry.emotions.length === 0) {
      errors.push(`${label}: emotions must be a non-empty array`);
    }
    if (!Array.isArray(entry.use_when) || entry.use_when.length === 0) {
      errors.push(`${label}: use_when must be a non-empty array`);
    }
    if (!Array.isArray(entry.avoid_when) || entry.avoid_when.length === 0) {
      errors.push(`${label}: avoid_when must be a non-empty array`);
    }
    if (!Array.isArray(entry.audience) || entry.audience.length === 0) {
      errors.push(`${label}: audience must be a non-empty array`);
    }

    if (entry.tier === 'classic' && (entry.profanity !== 'none' || entry.political !== false)) {
      errors.push(`${label}: classic tier cannot have profanity="${entry.profanity}" or political=${entry.political}`);
    }

    if (seenIds.has(entry.id)) errors.push(`${label}: duplicate id`);
    seenIds.add(entry.id);

    if (seenFiles.has(entry.rel_path)) errors.push(`${label}: duplicate rel_path`);
    seenFiles.add(entry.rel_path);
    expectedRelPaths.add(entry.rel_path);

    if (seenHashes.has(entry.sha256)) errors.push(`${label}: duplicate sha256`);
    seenHashes.add(entry.sha256);

    const fullPath = path.join(ASSETS_DIR, expectedRel);
    if (!fs.existsSync(fullPath)) {
      errors.push(`${label}: missing file on disk at ${fullPath}`);
      continue;
    }

    try {
      const buf = fs.readFileSync(fullPath);
      const actualHash = crypto.createHash('sha256').update(buf).digest('hex');
      if (actualHash !== entry.sha256) {
        errors.push(`${label}: sha256 mismatch (manifest=${entry.sha256}, disk=${actualHash})`);
      }
      const dims = getJpegDimensions(buf);
      if (!entry.dimensions || dims.width !== entry.dimensions.width || dims.height !== entry.dimensions.height) {
        errors.push(
          `${label}: dimensions mismatch (manifest=${JSON.stringify(entry.dimensions)}, disk=${dims.width}x${dims.height})`
        );
      }
      if (dims.width < 350 && entry.max_display !== 'inline-only') {
        errors.push(`${label}: width ${dims.width}px < 350px requires max_display="inline-only"`);
      }
    } catch (err) {
      errors.push(`${label}: image verification failed (${err.message})`);
    }

    if (entry.review_after && entry.review_after < today) {
      warnings.push(`${label}: past review_after date (${entry.review_after})`);
    }
  }

  for (const tier of ['classic', 'unhinged']) {
    const dir = path.join(ASSETS_DIR, 'meme-approved', `meme-${tier}`);
    if (!fs.existsSync(dir)) {
      errors.push(`Missing directory: ${dir}`);
      continue;
    }
    for (const file of fs.readdirSync(dir)) {
      const rel = `meme-approved/meme-${tier}/${file}`;
      if (!expectedRelPaths.has(rel)) {
        errors.push(`Orphan file not in manifest.json: ${rel}`);
      }
    }
  }

  const skillMdPath = path.resolve(__dirname, '..', 'SKILL.md');
  if (fs.existsSync(skillMdPath)) {
    const skillText = fs.readFileSync(skillMdPath, 'utf8');
    for (const m of manifest.memes) {
      if (m && m.tier === 'classic' && !skillText.includes(`\`${m.id}\``)) {
        errors.push(`${m.id}: missing from SKILL.md Section 6 inline classic index`);
      }
    }
  }

  const pendingDir = path.join(ASSETS_DIR, 'meme-pending');
  if (fs.existsSync(pendingDir)) {
    const pending = fs.readdirSync(pendingDir).filter((f) => f !== '.gitkeep');
    if (pending.length > 0) {
      warnings.push(`${pending.length} untriaged file(s) in meme-pending/: ${pending.join(', ')}`);
    }
  }

  reportAndExit(errors, warnings, manifest.memes.length, classicCount, unhingedCount);
}

function reportAndExit(errors, warnings, total, classicCount, unhingedCount) {
  for (const w of warnings) console.warn(`WARN: ${w}`);
  for (const e of errors) console.error(`ERROR: ${e}`);
  if (errors.length > 0) {
    console.error(`\nFAIL: ${errors.length} error(s), ${warnings.length} warning(s).`);
    process.exit(1);
  }
  console.log(
    `OK: ${total} valid meme entries (${classicCount} classic, ${unhingedCount} unhinged), 0 errors, ${warnings.length} warning(s).`
  );
}

main();
