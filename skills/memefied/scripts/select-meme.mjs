#!/usr/bin/env node
/**
 * Selects curated memes from skills/memefied/assets/manifest.json by emotion,
 * query, language, format type, and mode (/memefied vs /memefied --unhinged).
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs as utilParseArgs } from 'node:util';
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
  let values;
  try {
    ({ values } = utilParseArgs({
      args: argv,
      strict: true,
      allowPositionals: false,
      options: {
        emotion: { type: 'string' },
        query: { type: 'string' },
        lang: { type: 'string', default: 'any' },
        format: { type: 'string', default: 'any' },
        unhinged: { type: 'boolean', default: false },
        audience: { type: 'string', default: '' },
        'commercial-safe': { type: 'boolean', default: false },
        'max-display': { type: 'string', default: 'any' },
        limit: { type: 'string', default: '5' },
        json: { type: 'boolean', default: false },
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

  const limitRaw = values.limit.trim();
  if (!/^[1-9]\d*$/.test(limitRaw)) {
    console.error(`ERROR: --limit must be a positive integer (got "${values.limit}")`);
    process.exit(1);
  }

  return {
    emotions: values.emotion
      ? values.emotion
          .split(',')
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean)
      : [],
    query: (values.query || '').trim().toLowerCase(),
    lang: values.lang.trim().toLowerCase(),
    format: values.format.trim().toLowerCase(),
    unhinged: values.unhinged,
    audience: values.audience.trim().toLowerCase(),
    commercialSafe: values['commercial-safe'],
    maxDisplay: values['max-display'].trim().toLowerCase(),
    limit: Number.parseInt(limitRaw, 10),
    json: values.json
  };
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
  let relevance = 0;
  let bonus = 0;

  // Emotion hits (exact match or hyphen-word match; no arbitrary substrings)
  if (opts.emotions.length > 0) {
    const memeEmotions = meme.emotions.map((e) => e.toLowerCase());
    for (const target of opts.emotions) {
      if (memeEmotions.includes(target)) {
        relevance += 10;
      } else if (memeEmotions.some((e) => e.split('-').includes(target))) {
        relevance += 5;
      }
    }
  }

  // Free-text query hits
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
      if (haystack.includes(tok)) relevance += 4;
    }
  }

  // Audience hit vs non-requested niche penalty
  if (opts.audience) {
    if (meme.audience.map((a) => a.toLowerCase()).includes(opts.audience)) relevance += 6;
  } else if (meme.audience.length === 1 && meme.audience[0] === 'id-campus-unair') {
    bonus -= 4;
  }

  // Tie-breakers (never inflate relevance past the filter gate)
  if (opts.lang !== 'any' && meme.language === opts.lang) bonus += 2;
  if (meme.format_type === 'reaction_frame') bonus += 1;
  if (meme.lifecycle === 'evergreen') bonus += 1;

  return { relevance, score: relevance + bonus };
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

  const hasSearchCriteria = opts.emotions.length > 0 || Boolean(opts.query) || Boolean(opts.audience);
  const ranked = filtered
    .map((m) => ({ meme: m, ...scoreMeme(m, opts) }))
    .filter((r) => (hasSearchCriteria ? r.relevance > 0 : true))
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
    dimensions: meme.dimensions,
    max_display: meme.max_display,
    license_status: meme.license_status,
    use_when: meme.use_when,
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
    console.log(`- **${r.id}** [${r.tier} | ${r.format_type} | ${r.language} | ${r.max_display} | ${r.dimensions.width}x${r.dimensions.height}]`);
    console.log(`  URL: ${r.url}`);
    console.log(`  Alt: ${r.alt_text}`);
    if (r.caption_text) console.log(`  Caption: ${r.caption_text}`);
    console.log(`  Use: ${r.use_when.join('; ')}`);
    console.log(`  License: ${r.license_status} | Avoid: ${r.avoid_when.join('; ')}`);
  }
}

main();
