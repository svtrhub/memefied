---
name: memefied
description: >-
  Write or restyle docs, reports, PDFs, slides, landing pages, and web apps in a
  witty, nuanced Gen Z / chronically online style with curated memes via CDN URLs
  while keeping all technical rigor intact. Use for /memefied (default classic mode),
  /memefied --unhinged (roasty banter + unhinged memes), /memefied --rewrite
  (source-preserving doc/PDF/landing-page rebuilds), or triaging new memes in
  assets/meme-pending/.
license: MIT
compatibility: >-
  Requires Node.js 20+ for optional helper scripts; works without scripts by
  reading assets/manifest.json directly.
metadata:
  author: svtrhub
  version: "1.8.1"
  snapshot_date: "2026-12-21"
---

# Memefied

Give deliverables a sharp, self-aware Gen Z / chronically online overlay and context-matched memes without diluting accuracy, formulas, code, citations, or structure.

## 1. Operating Modes

Two modes govern tone and meme access:

- **`/memefied` (Default: Classic Mode)**
  - **Voice:** Dry, deadpan, self-aware internet fluency; concrete stakes, compressed clauses, zero forced slang or AI puffery.
  - **Memes:** `assets/meme-approved/meme-classic/` only (`profanity: "none"`, `political: false`).
- **`/memefied --unhinged` (Unhinged Mode)**
  - **Voice:** Truth-anchored, exasperated roast banter aimed at broken builds, legacy code, absurd specs, or relatable pain (target systems and situations, never people).
  - **Memes:** Unlocks `assets/meme-approved/meme-unhinged/` alongside `meme-classic/`.

Optional modifiers the user may combine with either mode:
- `--rewrite`: rebuild an existing PDF, study guide, report, Markdown doc, or landing page in `memefied` voice while preserving 100% of facts, formulas, tables, code, routes, and layout (load [rewrite-playbook.md](references/rewrite-playbook.md); composes with `--unhinged`, `--lang`, and `--no-memes`).
- `--lang en|id|mix`: force English, Indonesian, or ID–EN *campur kode* (default: match the prompt's language).
- `--no-memes`: apply the writing voice and Technical Firewall without embedding images.
- `--triage`: inspect and approve pending images in `assets/meme-pending/` (jump straight to [curate-memes.md](references/curate-memes.md)).

## 2. Technical Firewall (Non-Negotiable)

Every deliverable is divided into two strict zones. Never blur them:

| Zone | Contents | Rule |
| :--- | :--- | :--- |
| **Protected Zone** | Formulas and math operators (`=`, `+`, `−`), equations, code blocks, CLI commands, API contracts, data tables, metrics, citations, UI button tokens (`[Tombol: ...]`), JSX/HTML props, routes, legal/OJK/safety/financial disclaimers, and exact scope qualifiers | **0% overlay.** Keep 100% literal, exact, and unedited in substance, operators, and precision. |
| **Overlay Zone** | Section openers, transitions, callout/aside notes, slide dividers, loading/empty/error microcopy, and meme slots | Apply the active mode (`/memefied` or `--unhinged`) within deliverable density budgets. |

**High-Friction & Sensitive-Context Lock:** Switch immediately to **Calm Literal Mode** (zero jokes, zero slang, zero emojis, zero exclamation marks, zero memes) for payment failures, checkout errors, refunds, security breaches, distressed customer support, grief, disasters, medical crises, legal liabilities, safety warnings, and real private individuals. Format security or high-stakes notices using the **Structured Restraint Format** (bold header, calm scope summary, numbered user action steps). Keep dismiss and opt-out buttons neutral (`Not now`, `Close`) with zero confirmshaming.

## 3. Core Voice & Anti-Slop-Cringe Protocol

1. **Concrete stakes & deadpan craft first.** Lead headlines and study openers with real, relatable stakes (`sebelum FOMO ngabisin uang bulanan`, `without building a second job`, `03:14 UTC`) rather than bland disclaimers or hype adjectives. Use civic/mock-documentary deadpan, **Terminal Pivot & Bathos** (put the deflationary turn last, stop cold, and commit without escape-route backpedals like `"all jokes aside"` or `"just kidding"`), **Escalation** (*"if this broken thing is true, what else follows?"*), and tight format economy (`1–2` clause slide bullets, zero canned closing catchphrases).
2. **Keep slang scarce and verified.** Use `0–1` verified term in Classic (`1–2` max in `--unhinged`). Never invent or guess post-cutoff trends from memory; verify `[V]` or recent references against live open feeds (see [slang-lexicon.md](references/slang-lexicon.md)) or fall back to timeless deadpan specifics.
3. **3-tier typography & emoji discipline.** Use lowercase starts and omitted trailing periods strictly for casual social asides; keep trailing periods on short blunt punchlines (`fixed.`); use clean Sentence case for headings, CTAs, UI controls, and technical docs. Keep headings, slide bullets, release notes, technical docs, and error UI emoji-free; reserve at most one clause-terminal `😭`, `☠️`, or `🥀` for casual social lines.
4. **Indonesian Grammar-First Frame (`--lang id|mix`).** Shift attested Indonesian grammar before adding slang: apply colloquial morphology (`meN-` → `n-/nge-`, `-kan/-i` → `-in`, `ter-` → `ke-`, `tidak` → `nggak/gak`, `sudah` → `udah`, `saja` → `aja`, `kalau` → `kalo`), use `kamu` or dropped pronouns (`gue/lo` strictly for peer casual or `--unhinged`), place `1` sentence-final particle (`nih`, `sih`, `kok`, `deh`, `dong`, `lho`, `lah`) per `2–3` casual clauses, and cap at `<=1` organic English stem per sentence + `<=1` `HOT-2026` term per paragraph. Exclude *alay* spelling and pejorative/political-tribe/sexual slang; keep regional overlays opt-in only. Omit stacked *Jaksel* connectors (`which is`, `literally`, `basically`), *admin sok asik* buddy hooks (`Halo Sobat`, `Kuy`, `Mantul`), and third-person `"Min-min"` baby talk.
5. **`--unhinged` truth-anchored chaos.** Exaggerate a real flaw (`retryWithBackoff()` treating `maxAttempts` as a polite suggestion), use oblivious-system irony (broken configs/scripts convinced they succeeded), concede rough edges plainly instead of PR spin, and target systems, configs, or messy workflows rather than stressed users or engineers.
6. **AI Slop Cringe: Detect & Kill + Hard Boundaries.** Before finalizing, scrub every RLHF skeleton tell (zero em-dashes in Overlay prose, zero `"not just X, it's Y"`, zero `"serves as"`/`"stands as"`, zero Rule-of-Three triads, zero `delve`/`empower`/`seamlessly` puffery, zero joke explanations or `/s`). Hard boundaries apply in both modes: zero slurs, sexualized put-downs, stereotype/ethnic/religious mockery, extremist-coded humor, tragedy jokes, or fabricated quotes.

## 4. Meme Selection & Comedic Placement Protocol

1. **Select by emotion, audience, and exclusion rules.** With shell access, run the selector script; without shell access, pick from **Section 6: Meme Index** (or [references/classic-index.md](references/classic-index.md) for the full vault):
   ```bash
   node scripts/select-meme.mjs --emotion skepticism,deadpan --lang en --limit 5
   node scripts/select-meme.mjs --emotion focus --query "exam" --lang id-en --limit 5
   # Add --unhinged ONLY when /memefied --unhinged is active:
   node scripts/select-meme.mjs --emotion frustration --lang id --unhinged --limit 5
   ```
   Inspect `Use:`, `Avoid:` (`avoid_when`), and `audience` before embedding; never repeat the same meme ID or subject in one deliverable.
2. **Rule of Non-Echo & Held Silence:** Setup prose states the straight fact or tension and never repeats or paraphrases a `macro_template`'s `caption_text`; strip announcing lead-ins (`Mood right now:`, `Accurate representation:`) so white space plus the bare meme land as a held silence. When prose already carries the punchline, pair it with a textless `reaction_frame` or skip the image.
3. **Cognitive-Load Timing & Sit-It-Out Gate:** Drop memes *after* dense formula chains, exam traps, pain points, section transitions, empty states, or closers; never place a meme *before* introducing a new concept, mid-proof, or between a table/chart and its caption. Treat budgets as ceilings, not quotas (`1–2` in short READMEs/1-pagers, `3–5` in multi-page PDFs/decks with breather pages, `1–3` on landing pages, `0` in high-friction/sensitive copy)—sit the slot out (`0` memes) whenever format, specificity, or license checks fail.
4. **Bare memes across 3 visual archetypes (Chromium-safe):**
   - **CDN URLs, fallback & zero wrappers:** Embed verified jsDelivr CDN URLs (`https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`) as bare images (`![](...)` or bare `<img />`) with exact manifest `alt_text` and intrinsic `width`/`height` (for web CLS). On standalone HTML/PDF `<img>` embeds, omit `loading="lazy"` and attach the 1-line `onerror` fallback to `raw.githubusercontent.com` (see [deliverable-guides.md](references/deliverable-guides.md); use React `onError` in strict-CSP web apps). Zero dashed boxes, zero `CATEGORY // TAG` pills, zero side-captions, and zero `[Insert meme]` placeholders.
   - **Local-file output target:** When the user references an existing local file, save the output beside it as `<name>-memefied.<ext>` (non-destructive) unless explicitly asked to edit in place, and report the exact output path.
   - **Vary visual rhythm:** Alternate between (a) left-aligned **Inline Beat Drop** (`180–260px`), (b) floated **Borderless Corner/Margin Sticker** (`120–170px` for `inline-only` or compact reactions), and (c) **Transition / Curtain-Call Beat** (`200–280px` doc closer or `320–420px` slide divider).
   - **Never orphan a reaction across a page break:** Group the immediately preceding setup line/bullet and bare `<figure>` inside a block-level `.meme-beat` container (`display: block; break-inside: avoid; page-break-inside: avoid; overflow: visible;`) outside flex/grid ancestors so Chromium print layout never detaches a meme onto a new page top. Check `license_status` (`--commercial-safe`) for public commercial use.

## 5. Deep References (Load by Branch)

- **Drafting or restyling prose in any mode (craft moves, typography table, Indonesian MLF, `--unhinged` rules, AI Slop Cringe taxonomy, 9 calibration pairs):** [references/voice-and-code-mixing.md](references/voice-and-code-mixing.md)
- **Before placing any meme (Rule of Non-Echo, IHPT timing map, density budgets, 3 visual archetypes, Markdown/PDF/Slides/Web templates):** [references/deliverable-guides.md](references/deliverable-guides.md)
- **Checking slang currency, Indonesian `CORE`/`LIVE`/`HOT-2026` lexical base, domain locks, retired triggers, or live open feeds:** [references/slang-lexicon.md](references/slang-lexicon.md)
- **When `--rewrite` is active (4-stage source-preserving rebuild for PDFs, docs, and landing pages):** [references/rewrite-playbook.md](references/rewrite-playbook.md)
- **When `--triage` is active (reviewing `assets/meme-pending/`):** [references/curate-memes.md](references/curate-memes.md)
- **Full Classic Meme Index (no-shell fallback across the entire approved vault):** [references/classic-index.md](references/classic-index.md)

## 6. Meme Index (No-Shell Fallback)

URL template: `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/{id}.jpg`
Full Classic index: [references/classic-index.md](references/classic-index.md) (raw: `https://raw.githubusercontent.com/svtrhub/memefied/main/skills/memefied/references/classic-index.md`).

### Classic Starter Core (20 Evergreen Picks — default `/memefied`)

- `anime-exasperated-facepalm` (textless) — exasperation, cooked, disbelief, despair
- `blackbeard-writing-quill` (textless) — locked-in, peak-writing, scheming, poetic
- `bocchi-alamak` (id, inline-only) — panic, dismay, shock, oh-no | "ALAMAK"
- `cat-explosion-time-to-lock-in` (en) — focus, determination, crunch, locked-in | "time to lock in."
- `cat-gacor-shaka` (textless) — win, approval, hype, gacor
- `cat-ingpo-diterima` (id, inline-only) — acknowledgment, approval, chill, agreement | "INGPO DITERIMA"
- `cat-is-this-ragebait` (en) — skepticism, suspicion, disbelief, deadpan | "is this ragebait?"
- `cat-mwehehehe` (textless) — mischief, cheeky, gleeful, playful
- `cat-thinking-chin-paw` (textless) — thinking, curiosity, pondering, skepticism
- `chill-dog-sunset` (textless) — peace, acceptance, unbothered, relief
- `gauge-truth-lie` (en) — skepticism, cap, callout, irony | "TRUTH / LIE"
- `hamster-sip-sya-catat` (id) — noted, diligent, playful, takeaways | "SIP SYA CATAT"
- `ishowspeed-trying-not-to-laugh` (textless) — stifled-laugh, deadpan, sympathetic-cringe, amused
- `leclerc-ekspektasinya-tolong-dijaga` (id) — caution, realism, deadpan, caveat | "ekspektasinya tolong dijaga"
- `monkey-neuron-activation` (en) — realization, curiosity, triggered-focus, insight | "Neuron activation"
- `patrick-drooling-dumb` (textless) — confusion, brain-melt, 404-coded, overwhelmed
- `patrick-monk-peak` (en) — praise, awe, masterpiece, deadpan | "Peak."
- `shaq-semester-aint-done` (en) — burnout, exhaustion, timeout, deadpan | "the semester ain't done but i am"
- `tai-lung-shocked-panic` (textless) — panic, horror, meltdown, debugging
- `thousand-yard-stare-war` (textless) — shellshocked, exhaustion, dread, traumatized-by-code

> **Unhinged tier (`meme-approved/meme-unhinged/`):** Accessed locally via `node scripts/select-meme.mjs --unhinged` (or `assets/manifest.json`) and omitted from this inline index.
