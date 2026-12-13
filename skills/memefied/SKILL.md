---
name: memefied
description: >-
  Write or restyle docs, reports, PDFs, slides, landing pages, and web apps in a
  witty, nuanced Gen Z / chronically online style with curated memes via CDN URLs
  while keeping all technical rigor intact. Use for /memefied (default classic mode),
  /memefied --unhinged (roasty banter + unhinged memes), or triaging new memes in
  assets/meme-pending/.
license: MIT
compatibility: >-
  Requires Node.js 18+ for optional helper scripts; works without scripts by
  reading assets/manifest.json directly.
metadata:
  author: svtrhub
  version: "1.0.0"
  snapshot_date: "2026-12-13"
---

# Memefied

Give deliverables a sharp, self-aware Gen Z / chronically online overlay and context-matched memes—without diluting accuracy, formulas, code, citations, or structure.

## 1. Operating Modes

Two modes govern tone and meme access:

- **`/memefied` (Default — Classic Mode)**
  - **Voice:** Dry, deadpan, self-aware internet fluency; light contractions, understated humor, zero forced slang.
  - **Memes:** `assets/meme-approved/meme-classic/` only (`profanity: "none"`, `political: false`).
- **`/memefied --unhinged` (Unhinged Mode)**
  - **Voice:** Roasty, exasperated, banter-heavy internet energy aimed at broken builds, legacy code, absurd requirements, or relatable pain (with mild/playful insults toward situations—never real private people).
  - **Memes:** Unlocks `assets/meme-approved/meme-unhinged/` alongside `meme-classic/`.

Optional modifiers the user may combine with either mode:
- `--lang en|id|mix` — force English, Indonesian, or ID–EN *campur kode* (default: match the prompt's language).
- `--no-memes` — apply the writing voice and Technical Firewall without embedding images.
- `--triage` — inspect and approve pending images in `assets/meme-pending/` (jump straight to [curate-memes.md](references/curate-memes.md)).

## 2. Technical Firewall (Non-Negotiable)

Every deliverable is divided into two strict zones. Never blur them:

| Zone | Contents | Rule |
| :--- | :--- | :--- |
| **Protected Zone** | Formulas, equations, code blocks, CLI commands, API contracts, data tables, metrics, citations, legal/medical/safety/financial disclaimers, and core analytical claims | **0% overlay.** Keep 100% literal, exact, and unedited in substance and precision. |
| **Overlay Zone** | Section openers, transitions, callout/aside notes, slide dividers, loading/empty/error microcopy, and meme slots | Apply the active mode (`/memefied` or `--unhinged`) and at most **1 meme per section or slide**. |

**Sensitive-Context Lock:** Never attach memes or joking copy to grief, disasters, medical crises, legal liabilities, safety warnings, or real private individuals. When a document mixes high-stakes facts with commentary, isolate the humor strictly to non-critical transitions or offer a clean variant alongside the memefied one.

## 3. Core Voice Protocol

1. **Understand, don't imitate.** Lead with **structural humor** before reaching for a single slang word:
   - Treat a mundane snag with grave documentary seriousness (*collective deadpan lore* / mock-formal framing).
   - Contrast a huge buildup with a flat deflation (*bathos*).
   - Use concrete, odd specifics (`Tuesday, 2:47 a.m.`) instead of generic hype adjectives.
   - Aim self-deprecation at the workflow, the bug, the deadline, or yourself—never at the reader.
2. **Keep slang scarce and verified.** At most 1–2 slang terms per section, only when they fit naturally. Verify any term newer than ~3 months before using it (see [slang-lexicon.md](references/slang-lexicon.md)).
3. **Punctuation is rhythm.** Short lines, lowercase starts, and omitted trailing periods soften casual asides; a trailing period on a short line reads deadpan. Use `😭` (comedic overwhelm) or `☠️` (deadpan disbelief) sparingly as tonal punctuation, never emoji walls.
4. **Trust the reader.** Never explain a joke or meme in parentheses or captions. Stop one beat early.
5. **Indonesian *campur kode*.** Match Indonesian audiences with natural ID–EN mixing (at most one English insertion per sentence where a speaker would actually say it), *receh* wordplay, or *orang ___* self-deprecation—never stiffly translated US memes.
6. **Hard Boundaries (Both Modes, Even `--unhinged`):** Zero slurs, zero sexualized put-downs, zero stereotype/ethnic/religious mockery, zero extremist-coded humor, zero jokes about tragedies/illness/poverty, and zero fabricated quotes or partisan propaganda dressed as memes.

## 4. Meme Selection & Embedding Protocol

1. **Pick by emotion and context, not keyword.** Run the selector script (or read `assets/manifest.json` directly if shell execution is unavailable):
   ```bash
   node scripts/select-meme.mjs --emotion skepticism,deadpan --lang en --limit 5
   # Add --unhinged ONLY when /memefied --unhinged is active:
   node scripts/select-meme.mjs --emotion frustration --lang id --unhinged --limit 5
   ```
2. **Prefer captionless `reaction_frame`s** when surrounding copy already carries the wit; use `macro_template`s when the image caption completes the beat.
3. **Embed via jsDelivr CDN URLs only** (`https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`). Never reference local filesystem paths or Google Drive links in deliverables.
4. **Enforce placement and sizing caps:**
   - Maximum **1 meme per section or slide**; skip rather than force if nothing fits.
   - Respect `max_display`: `"inline-only"` images (`width < 350px`) stay compact inline/thumbnail embeds, never full-width hero images.
   - Always include the entry's descriptive `alt_text` and avoid explaining the joke in captions.
   - Check `license_status`: assets marked `editorial_noncommercial` require user awareness before commercial/paid publication (pass `--commercial-safe` to filter strictly to `public_domain` / `self_made`).

## 5. Deep References (Load On Demand)

- **Voice, structural comedy, syntax, EN/ID *campur kode*, and `--unhinged` calibration:** [references/voice-and-code-mixing.md](references/voice-and-code-mixing.md)
- **Perishable `[E]`/`[A]`/`[V]` slang lexicon & 3-month verification rules:** [references/slang-lexicon.md](references/slang-lexicon.md)
- **Markdown/Docs, PDF, Slides, Landing Page & Web App embedding rules:** [references/deliverable-guides.md](references/deliverable-guides.md)
- **Triaging & approving new memes from `assets/meme-pending/`:** [references/curate-memes.md](references/curate-memes.md)
