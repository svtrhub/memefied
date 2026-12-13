#!/usr/bin/env node
/**
 * Optimizes a raw image from meme-pending/ (or given path) to clean JPEG,
 * checks duplicates via SHA-256 and slug, moves it into meme-approved/<tier>/,
 * and registers full CHIME metadata in skills/memefied/assets/manifest.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, '..', 'assets');
const PENDING_DIR = path.join(ASSETS_DIR, 'meme-pending');
const MANIFEST_PATH = path.join(ASSETS_DIR, 'manifest.json');
const SKILL_MD_PATH = path.resolve(__dirname, '..', 'SKILL.md');

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_TIERS = new Set(['classic', 'unhinged']);
const VALID_FORMATS = new Set(['reaction_frame', 'macro_template']);
const VALID_LANGS = new Set(['textless', 'en', 'id', 'id-en']);
const VALID_PROFANITY = new Set(['none', 'mild', 'explicit']);
const VALID_LIFECYCLES = new Set(['evergreen', 'fresh', 'saturated', 'retired']);
const VALID_LICENSES = new Set(['editorial_noncommercial', 'public_domain', 'self_made', 'cc0', 'cc-by']);

function printHelp() {
  console.log(`Usage: node approve-meme.mjs --input <file> --slug <kebab-case> --tier <classic|unhinged> --meta <json-or-file> [--dry-run]

Options:
  --input <path>    Path to raw image (relative to CWD or inside assets/meme-pending/)
  --slug <id>       ASCII kebab-case ID (without .jpg)
  --tier <tier>     classic | unhinged
  --meta <val>      JSON string or path to .json file containing required metadata:
                    { format_type, language, caption_text, alt_text, emotions[],
                      use_when[], avoid_when[], audience[], profanity, political,
                      origin_checked: true, origin_notes, source, license_status, watermark }
  --dry-run         Validate, optimize to temp file, and preview manifest entry without mutating repo
  --help, -h        Show this help message`);
}

function getJpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error('Output is not a valid JPEG');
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
  throw new Error('Could not parse JPEG dimensions');
}

function parseArgs(argv) {
  const opts = { dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--input' && argv[i + 1]) {
      opts.input = argv[++i];
    } else if (arg === '--slug' && argv[i + 1]) {
      opts.slug = argv[++i].trim();
    } else if (arg === '--tier' && argv[i + 1]) {
      opts.tier = argv[++i].trim();
    } else if (arg === '--meta' && argv[i + 1]) {
      opts.meta = argv[++i];
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return opts;
}

function addMonthsIso(isoDate, months) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

function loadMeta(metaArg) {
  if (!metaArg) throw new Error('--meta is required');
  const trimmed = metaArg.trim();
  if (trimmed.startsWith('{')) return JSON.parse(trimmed);
  const raw = fs.readFileSync(path.resolve(trimmed), 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(raw);
}

function validateMeta(meta, tier) {
  const req = [
    'format_type',
    'language',
    'alt_text',
    'emotions',
    'use_when',
    'avoid_when',
    'audience',
    'profanity',
    'political',
    'origin_checked',
    'origin_notes',
    'source',
    'license_status'
  ];
  for (const key of req) {
    if (meta[key] === undefined || meta[key] === '') {
      throw new Error(`Metadata missing required field: ${key}`);
    }
  }
  if (!VALID_FORMATS.has(meta.format_type)) throw new Error(`Invalid format_type: ${meta.format_type}`);
  if (!VALID_LANGS.has(meta.language)) throw new Error(`Invalid language: ${meta.language}`);
  if (!VALID_PROFANITY.has(meta.profanity)) throw new Error(`Invalid profanity: ${meta.profanity}`);
  if (!VALID_LICENSES.has(meta.license_status)) throw new Error(`Invalid license_status: ${meta.license_status}`);
  if (meta.lifecycle !== undefined && !VALID_LIFECYCLES.has(meta.lifecycle)) {
    throw new Error(`Invalid lifecycle: ${meta.lifecycle}`);
  }
  if (typeof meta.political !== 'boolean') throw new Error('Metadata "political" must be boolean');
  if (meta.origin_checked !== true) throw new Error('Metadata "origin_checked" must be true before approval');
  if (tier === 'classic' && (meta.profanity !== 'none' || meta.political !== false)) {
    throw new Error('classic tier cannot contain profanity or political content (use --tier unhinged)');
  }
  for (const arrField of ['emotions', 'use_when', 'avoid_when', 'audience']) {
    if (!Array.isArray(meta[arrField]) || meta[arrField].length === 0) {
      throw new Error(`Metadata "${arrField}" must be a non-empty array`);
    }
  }
}

function optimizeToJpeg(srcPath, tmpDst) {
  try {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-i',
        srcPath,
        '-vf',
        "scale='min(800,iw)':'min(800,ih)':force_original_aspect_ratio=decrease",
        '-map_metadata',
        '-1',
        '-q:v',
        '4',
        tmpDst
      ],
      { stdio: 'pipe' }
    );
    return true;
  } catch (err) {
    if (err.code === 'ENOENT') {
      const buf = fs.readFileSync(srcPath);
      if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
        console.warn('WARN: ffmpeg not found; copying existing JPEG without re-optimization.');
        fs.copyFileSync(srcPath, tmpDst);
        return false;
      }
      throw new Error('ffmpeg is not installed and input is not already a valid JPEG');
    }
    throw new Error(`ffmpeg failed: ${err.message}`);
  }
}

function syncSkillClassicIndex(manifest, entry) {
  if (entry.tier !== 'classic' || !fs.existsSync(SKILL_MD_PATH)) return;
  const raw = fs.readFileSync(SKILL_MD_PATH, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const metaTag = entry.max_display === 'inline-only' ? `${entry.language}, inline-only` : entry.language;
  const cleanCaption = entry.caption_text
    ? String(entry.caption_text).replace(/\r?\n/g, ' ').replace(/"/g, "'").trim()
    : '';
  const bullet = `- \`${entry.id}\` (${metaTag}) — ${entry.emotions.join(', ')}${cleanCaption ? ` | "${cleanCaption}"` : ''}`;

  const sectionRe = /^(### Classic \(\d+ — default `\/memefied`\)\r?\n\r?\n)((?:- `[^`]+`[^\r\n]*(?:\r?\n|$))+)/m;
  const match = raw.match(sectionRe);
  if (!match) {
    throw new Error('Could not locate Section 6 Classic index in SKILL.md');
  }

  const bullets = match[2].split(/\r?\n/).filter((line) => line.trim().length > 0);
  const prefix = `- \`${entry.id}\` `;
  if (!bullets.some((line) => line.startsWith(prefix))) {
    bullets.push(bullet);
  }
  bullets.sort((a, b) => {
    const slugA = (a.match(/^-\s*`([^`]+)`/) || ['', a])[1];
    const slugB = (b.match(/^-\s*`([^`]+)`/) || ['', b])[1];
    return slugA.localeCompare(slugB);
  });

  const classicCount = manifest.memes.filter((m) => m.tier === 'classic').length;
  const replacement = `### Classic (${classicCount} — default \`/memefied\`)${eol}${eol}${bullets.join(eol)}${eol}`;
  const updated = raw.replace(sectionRe, replacement);

  const tmpSkill = `${SKILL_MD_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmpSkill, updated, 'utf8');
  fs.renameSync(tmpSkill, SKILL_MD_PATH);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.input || !opts.slug || !opts.tier || !opts.meta) {
    printHelp();
    process.exit(1);
  }
  if (!SLUG_RE.test(opts.slug)) {
    throw new Error(`Invalid --slug "${opts.slug}". Must be lowercase ASCII kebab-case.`);
  }
  if (!VALID_TIERS.has(opts.tier)) {
    throw new Error(`Invalid --tier "${opts.tier}". Must be classic or unhinged.`);
  }

  let srcPath = path.resolve(opts.input);
  if (!fs.existsSync(srcPath)) {
    const inPending = path.join(PENDING_DIR, opts.input);
    if (fs.existsSync(inPending)) srcPath = inPending;
    else throw new Error(`Input file not found: ${opts.input}`);
  }

  const meta = loadMeta(opts.meta);
  validateMeta(meta, opts.tier);

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  if (manifest.memes.some((m) => m.id === opts.slug)) {
    throw new Error(`Duplicate id in manifest.json: ${opts.slug}`);
  }

  const tmpOut = path.join(os.tmpdir(), `memefied-${opts.slug}-${Date.now()}.jpg`);
  try {
    optimizeToJpeg(srcPath, tmpOut);
    const buf = fs.readFileSync(tmpOut);
    const dims = getJpegDimensions(buf);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');

    const dupHash = manifest.memes.find((m) => m.sha256 === sha256);
    if (dupHash) {
      throw new Error(`Duplicate image content (matches existing "${dupHash.id}" by sha256)`);
    }

    const file = `${opts.slug}.jpg`;
    const relPath = `meme-approved/meme-${opts.tier}/${file}`;
    const today = new Date().toISOString().slice(0, 10);

    const entry = {
      id: opts.slug,
      tier: opts.tier,
      file,
      rel_path: relPath,
      url: `${manifest.cdn_base}/${relPath}`,
      source_filename: path.basename(srcPath),
      sha256,
      dimensions: dims,
      max_display: dims.width < 350 ? 'inline-only' : 'card',
      format_type: meta.format_type,
      language: meta.language,
      caption_text: meta.caption_text ?? null,
      alt_text: meta.alt_text,
      emotions: meta.emotions,
      use_when: meta.use_when,
      avoid_when: meta.avoid_when,
      audience: meta.audience,
      profanity: meta.profanity,
      political: meta.political,
      lifecycle: meta.lifecycle || 'evergreen',
      origin_checked: true,
      origin_notes: meta.origin_notes,
      source: meta.source,
      license_status: meta.license_status,
      watermark: meta.watermark ?? null,
      date_added: today,
      review_after: addMonthsIso(today, 3)
    };

    if (opts.dryRun) {
      console.log('DRY RUN — no files modified. Proposed manifest entry:');
      console.log(JSON.stringify(entry, null, 2));
      return;
    }

    const dstPath = path.join(ASSETS_DIR, relPath);
    const tmpManifest = `${MANIFEST_PATH}.${process.pid}.tmp`;
    const prevManifestRaw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    fs.copyFileSync(tmpOut, dstPath);

    try {
      manifest.memes.push(entry);
      manifest.memes.sort((a, b) => a.tier.localeCompare(b.tier) || a.id.localeCompare(b.id));
      fs.writeFileSync(tmpManifest, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
      fs.renameSync(tmpManifest, MANIFEST_PATH);
      if (opts.tier === 'classic') {
        syncSkillClassicIndex(manifest, entry);
      }
    } catch (writeErr) {
      if (fs.existsSync(tmpManifest)) fs.unlinkSync(tmpManifest);
      const tmpSkill = `${SKILL_MD_PATH}.${process.pid}.tmp`;
      if (fs.existsSync(tmpSkill)) fs.unlinkSync(tmpSkill);
      fs.writeFileSync(MANIFEST_PATH, prevManifestRaw, 'utf8');
      if (fs.existsSync(dstPath)) fs.unlinkSync(dstPath);
      throw writeErr;
    }

    const resolvedPending = path.resolve(PENDING_DIR) + path.sep;
    if (path.resolve(srcPath).startsWith(resolvedPending)) {
      fs.unlinkSync(srcPath);
    }

    console.log(`Approved "${entry.id}" -> ${relPath} (${dims.width}x${dims.height})`);
  } finally {
    if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
  }
}

try {
  main();
} catch (err) {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
}
