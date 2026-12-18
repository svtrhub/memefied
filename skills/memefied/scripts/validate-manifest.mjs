#!/usr/bin/env node
/**
 * Validates skills/memefied/assets/manifest.json against meme-approved/ files,
 * schema constraints, JPEG headers, dimensions, SHA-256/dHash values, CDN URLs,
 * and bidirectional SKILL.md Section 6 sync.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parseArgs as utilParseArgs } from 'node:util';
import {
  ASSETS_DIR,
  PENDING_DIR,
  MANIFEST_PATH,
  SKILL_MD_PATH,
  CLASSIC_INDEX_PATH,
  EXPECTED_CDN_BASE,
  SLUG_RE,
  DATE_RE,
  DHASH_RE,
  VALID_TIERS,
  VALID_MAX_DISPLAY,
  VALID_FORMAT_TYPES,
  VALID_LANGUAGES,
  VALID_PROFANITY,
  VALID_LIFECYCLES,
  VALID_LICENSES,
  getJpegDimensions
} from './_shared.mjs';

const REQUIRED_FIELDS = [
  'id',
  'tier',
  'file',
  'rel_path',
  'url',
  'sha256',
  'dhash',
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

function printHelp() {
  console.log(`Usage: node validate-manifest.mjs [--manifest <path>] [--help]

Validates manifest.json schema, JPEG magic bytes, dimensions, SHA-256 & dHash values,
CDN URLs, duplicate IDs/hashes, orphan files in meme-approved/, and SKILL.md Section 6.`);
}

function parseArgs(argv) {
  let values;
  try {
    ({ values } = utilParseArgs({
      args: argv,
      strict: true,
      allowPositionals: false,
      options: {
        manifest: { type: 'string', default: MANIFEST_PATH },
        help: { type: 'boolean', short: 'h', default: false }
      }
    }));
  } catch (err) {
    console.error(`ERROR: ${err.message}`);
    process.exit(1);
  }

  if (values.help) {
    printHelp();
    process.exit(0);
  }

  return { manifestPath: path.resolve(values.manifest) };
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
  const classicIds = new Set();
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
    if (entry.tier === 'classic') {
      classicCount++;
      classicIds.add(entry.id);
    }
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

    if (entry.dhash && !DHASH_RE.test(entry.dhash)) {
      errors.push(`${label}: invalid dhash "${entry.dhash}" (expected 16-char lowercase hex)`);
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

  if (manifestPath === path.resolve(MANIFEST_PATH)) {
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

    if (!fs.existsSync(CLASSIC_INDEX_PATH)) {
      errors.push(`Missing full classic index file: ${CLASSIC_INDEX_PATH}`);
    } else {
      const indexText = fs.readFileSync(CLASSIC_INDEX_PATH, 'utf8');
      const sectionRe = /^### Classic \((\d+) — default `\/memefied`\)\r?\n\r?\n((?:- `[^`]+`[^\r\n]*(?:\r?\n|$))+)/m;
      const sectionMatch = indexText.match(sectionRe);
      if (!sectionMatch) {
        errors.push('Could not locate Classic index section in references/classic-index.md');
      } else {
        const headerCount = Number.parseInt(sectionMatch[1], 10);
        if (headerCount !== classicCount) {
          errors.push(`references/classic-index.md header count (${headerCount}) does not match classicCount (${classicCount})`);
        }
        const listedIds = new Set();
        for (const line of sectionMatch[2].split(/\r?\n/)) {
          const m = line.match(/^-\s*`([^`]+)`/);
          if (m) listedIds.add(m[1]);
        }
        for (const id of classicIds) {
          if (!listedIds.has(id)) {
            errors.push(`${id}: missing from references/classic-index.md`);
          }
        }
        for (const id of listedIds) {
          if (!classicIds.has(id)) {
            errors.push(`${id}: stale or non-classic ID listed in references/classic-index.md`);
          }
        }
      }
    }

    if (fs.existsSync(SKILL_MD_PATH)) {
      const skillText = fs.readFileSync(SKILL_MD_PATH, 'utf8');
      const starterRe = /^### Classic Starter Core[^\r\n]*\r?\n\r?\n((?:- `[^`]+`[^\r\n]*(?:\r?\n|$))+)/m;
      const starterMatch = skillText.match(starterRe);
      if (!starterMatch) {
        errors.push('Could not locate Classic Starter Core section in SKILL.md');
      } else {
        for (const line of starterMatch[1].split(/\r?\n/)) {
          const m = line.match(/^-\s*`([^`]+)`/);
          if (m && !classicIds.has(m[1])) {
            errors.push(`${m[1]}: Starter Core ID in SKILL.md is not a classic entry in manifest.json`);
          }
        }
      }
    }

    if (fs.existsSync(PENDING_DIR)) {
      const pending = fs.readdirSync(PENDING_DIR).filter((f) => f !== '.gitkeep');
      if (pending.length > 0) {
        warnings.push(`${pending.length} untriaged file(s) in meme-pending/: ${pending.join(', ')}`);
      }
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
