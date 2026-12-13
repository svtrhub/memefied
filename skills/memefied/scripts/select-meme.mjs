#!/usr/bin/env node
/**
 * Selects curated memes from skills/memefied/assets/manifest.json by emotion,
 * query, language, format type, and mode (/memefied vs /memefied --unhinged).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = path.resolve(__dirname, '..', 'assets', 'manifest.json');

function printHelp() {
  console.log(`Usage: node select-meme.mjs [options]

Options:
  --emotion <csv>          Comma-separated target emotions (e.g. skepticism,burnout)
  --query <text>           Free-text context keywords to match against use_when/caption/alt
  --lang <val>             textless | en | id | id-en | any (default: any)
  --format <val>           reaction_frame | macro_template | any (default: any)
  --unhinged               Include meme-unhinged tier (profanity/political)
  --audience <tag>         Boost or match audience tag (e.g. tech, campus, id-campus-unair)
  --commercial-safe        Filter to public_domain or self_made/cc0/cc-by licenses only
  --max-display <val>      card | inline-only | any (default: any)
  --limit <n>              Max results to return (default: 5)
  --json                   Output structured JSON instead of Markdown
  --help, -h               Show this help message`);
}

function parseArgs(argv) {
  const opts = {
    emotions: [],
    query: '',
    lang: 'any',
    format: 'any',
    unhinged: false,
    audience: '',
    commercialSafe: false,
    maxDisplay: 'any',
    limit: 5,
    json: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    } else if (arg === '--emotion' && argv[i + 1]) {
      opts.emotions = argv[++i]
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === '--query' && argv[i + 1]) {
      opts.query = argv[++i].trim().toLowerCase();
    } else if (arg === '--lang' && argv[i + 1]) {
      opts.lang = argv[++i].trim().toLowerCase();
    } else if (arg === '--format' && argv[i + 1]) {
      opts.format = argv[++i].trim().toLowerCase();
    } else if (arg === '--unhinged') {
      opts.unhinged = true;
    } else if (arg === '--audience' && argv[i + 1]) {
      opts.audience = argv[++i].trim().toLowerCase();
    } else if (arg === '--commercial-safe') {
      opts.commercialSafe = true;
    } else if (arg === '--max-display' && argv[i + 1]) {
      opts.maxDisplay = argv[++i].trim().toLowerCase();
    } else if (arg === '--limit' && argv[i + 1]) {
      opts.limit = Math.max(1, Number.parseInt(argv[++i], 10) || 5);
    } else if (arg === '--json') {
      opts.json = true;
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return opts;
}

const COMMERCIAL_LICENSES = new Set(['public_domain', 'self_made', 'cc0', 'cc-by']);

function isLanguageMatch(memeLang, targetLang) {
  if (targetLang === 'any') return true;
  if (memeLang === 'textless') return true;
  if (targetLang === 'id-en') return memeLang === 'id' || memeLang === 'en' || memeLang === 'id-en';
  if (targetLang === 'id') return memeLang === 'id' || memeLang === 'id-en';
  return memeLang === targetLang;
}

function scoreMeme(meme, opts) {
  let score = 0;

  // Emotion match
  if (opts.emotions.length > 0) {
    const memeEmotions = meme.emotions.map((e) => e.toLowerCase());
    for (const target of opts.emotions) {
      if (memeEmotions.includes(target)) {
        score += 10;
      } else if (memeEmotions.some((e) => e.includes(target) || target.includes(e))) {
        score += 5;
      }
    }
  } else {
    score += 1;
  }

  // Free-text query match
  if (opts.query) {
    const tokens = opts.query.split(/\s+/).filter(Boolean);
    const haystack = [
      meme.id,
      meme.caption_text || '',
      meme.alt_text,
      ...meme.emotions,
      ...meme.use_when
    ]
      .join(' ')
      .toLowerCase();
    for (const tok of tokens) {
      if (haystack.includes(tok)) score += 4;
    }
  }

  // Language preference bonus (exact non-textless match slightly ahead of textless if requested)
  if (opts.lang !== 'any' && meme.language === opts.lang) {
    score += 2;
  }

  // Audience boost; softly penalize hyper-niche UNAIR tag unless requested
  if (opts.audience) {
    if (meme.audience.map((a) => a.toLowerCase()).includes(opts.audience)) score += 6;
  } else if (meme.audience.length === 1 && meme.audience[0] === 'id-campus-unair') {
    score -= 4;
  }

  // Prefer reaction_frame slightly when tied (captionless frames integrate cleaner)
  if (meme.format_type === 'reaction_frame') score += 1;
  if (meme.lifecycle === 'evergreen') score += 1;

  return score;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

  const filtered = manifest.memes.filter((m) => {
    if (m.lifecycle === 'saturated' || m.lifecycle === 'retired') return false;
    if (!opts.unhinged) {
      if (m.tier !== 'classic' || m.profanity !== 'none' || m.political !== false) return false;
    }
    if (!isLanguageMatch(m.language, opts.lang)) return false;
    if (opts.format !== 'any' && m.format_type !== opts.format) return false;
    if (opts.commercialSafe && !COMMERCIAL_LICENSES.has(m.license_status)) return false;
    if (opts.maxDisplay !== 'any' && m.max_display !== opts.maxDisplay) return false;
    return true;
  });

  const ranked = filtered
    .map((m) => ({ meme: m, score: scoreMeme(m, opts) }))
    .filter((r) => (opts.emotions.length > 0 || opts.query ? r.score > 1 : true))
    .sort((a, b) => b.score - a.score || a.meme.id.localeCompare(b.meme.id))
    .slice(0, opts.limit);

  const results = ranked.map(({ meme, score }) => ({
    id: meme.id,
    tier: meme.tier,
    format_type: meme.format_type,
    language: meme.language,
    score,
    url: meme.url,
    alt_text: meme.alt_text,
    caption_text: meme.caption_text,
    max_display: meme.max_display,
    license_status: meme.license_status,
    avoid_when: meme.avoid_when
  }));

  if (opts.json) {
    console.log(JSON.stringify({ count: results.length, mode: opts.unhinged ? 'unhinged' : 'classic', results }, null, 2));
    return;
  }

  if (results.length === 0) {
    console.log('No matching memes found. Per skill rules: skip rather than force a meme.');
    return;
  }

  for (const r of results) {
    console.log(`- **${r.id}** [${r.tier} | ${r.format_type} | ${r.language} | ${r.max_display}]`);
    console.log(`  URL: ${r.url}`);
    console.log(`  Alt: ${r.alt_text}`);
    if (r.caption_text) console.log(`  Caption: ${r.caption_text}`);
    console.log(`  License: ${r.license_status} | Avoid: ${r.avoid_when.join('; ')}`);
  }
}

main();
