# Rewrite Playbook (`--rewrite`)

Load this reference whenever `/memefied --rewrite` is invoked on an existing PDF, study guide, report, Markdown doc, slide deck, or web landing page. Load [voice-and-code-mixing.md](voice-and-code-mixing.md) for prose rules/Detect & Kill checks and [deliverable-guides.md](deliverable-guides.md) for comedic meme placement.

## Modifier Composition Matrix

`--rewrite` composes cleanly with every mode and modifier:

| Combination | Voice & Copy Behavior | Meme Access & Placement |
| :--- | :--- | :--- |
| `/memefied --rewrite` | Arena-calibrated deadpan wit in Overlay Zones; 100% literal Protected Zones | Classic tier via `deliverable-guides.md` (`meme-classic/` only) |
| `/memefied --unhinged --rewrite` | Truth-anchored roasts aimed at legacy code, configs, or messy specs; Protected Zones untouched | Unlocks `meme-unhinged/` alongside `meme-classic/` via `select-meme.mjs --unhinged` |
| `--rewrite --lang en\|id\|mix` | Forces English, Indonesian, or ID–EN Matrix *campur kode* in Overlay Zones | Matches `--lang` filter in `select-meme.mjs` |
| `--rewrite --no-memes` | Full Stage 1, Stage 2, and Stage 4 source-preserving voice rebuild | **0 memes embedded** |

---

## Stage 1: Source Audit & Firewall Map

Read and inventory the full source document or component tree before editing a single word. Skipping this step causes "meme-sticker-only" rebuilds where stiff original prose stays untouched.

1. **Inventory Protected Zone items (0% edit, byte-exact):**
   - Exact count of sections/headings, formulas, **mathematical operators (`=`, `+`, `−`) and equation syntax** (never paraphrase an equation into prose), code blocks, CLI flags, API contracts, data tables, chart axis labels/curves/values, metrics, citations, and legal/OJK/safety/pricing disclaimers.
   - Exact **UI button labels and tokens** (e.g., preserve `[Tombol: Daftar Sekarang]` casing), exact scope qualifiers (`approximately`, affected counts, time windows), and **zero unrequested scope claims** (do not invent phrases like *"from scratch"* or *"dari nol"* when absent in the source).
   - For web codebases: exact routes (`href`), React/Vue props, event handlers, form `name`/`id`/`type` attributes, ARIA landmarks, single `<h1>` + sequential heading order, and SEO `metadata` intent.
2. **Map Overlay Zone slots (rewrite targets):**
   - Document intros, executive summary framing, section transitions, callout/tip titles, FAQ framing, hero subheads, feature blurbs, empty states, 404s, and non-critical changelogs.
3. **Apply the High-Friction & Sensitive-Context Lock:**
   - Lock checkout flows, payment failures, refunds, security breaches, distressed support, and compliance copy to **Calm Literal Mode** and the **Structured Restraint Format** defined in [voice-and-code-mixing.md](voice-and-code-mixing.md#4-memefied-vs-memefied---unhinged--calm-restraint).
4. **Local-file output target:** When rebuilding an existing local file, save the output beside it as `<name>-memefied.<ext>` (non-destructive) unless explicitly asked to edit in place, and report the exact output path.

---

## Stage 2: Format-Specific Rebuild & Anti-Slop Scrub

Apply the voice rules, Indonesian Matrix Language Frame, Anti-Brand-Rot guardrails, Live Culture Check, and the 7-part **AI Slop Cringe: Detect & Kill** scrub in [voice-and-code-mixing.md](voice-and-code-mixing.md), obeying these format-specific constraints:

### Track A: PDFs, Study Guides & Reports
- **Concept-anchored humor only (IHPT):** Tie every parenthetical aside or bare meme directly to the concrete concept, edge case, or exam sequence immediately above it. Never open a technical definition with an unrelated tangent that disrupts schema formation.
- **Keep Protected Zones literal:** Definitions, proofs, formulas (exact Unicode or KaTeX with verbatim `=`, `+`, `−` operators), data tables, and citations stay 100% intact.
- **Node.js-friendly HTML+CSS rebuild:** Rebuild tables in semantic `<table>`, preserve charts as crisp SVG/HTML with exact original labels and values, set explicit `@page` margins, and render via Playwright/Puppeteer `page.pdf({ printBackground: true, preferCSSPageSize: true })` (or Typst/Pandoc).

### Track B: Landing Pages & Web Copy (HTML / React / Next.js / Tailwind)
- **Copy-slot surgery only:** Edit visible string literals, JSX text nodes, or i18n JSON values. Leave component structure, CSS grid/flex classes, props, event handlers, `href` paths, and form controls untouched.
- **WCAG & SEO preservation:** Keep one `<h1>` per page, preserve sequential heading hierarchy (`h1` -> `h2` -> `h3`), keep native HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) and ARIA labels intact, and keep `<title>` / Next.js `generateMetadata` aligned with the `<h1>` topic.
- **Layout safety budget:** Keep rewritten buttons, nav items, and card headlines within roughly ±20% of the original character count so responsive cards and buttons do not wrap or overflow.
- **Clarity & ethical anti-CTA:** Ensure a scanning reader grasps the product and action immediately; replace any confirmshaming dismiss button (`No thanks, I like forgetting things`) with neutral labels (`Not now`, `Close`).

### Track C: Indonesian Formal -> Gaul Pass (`--rewrite --lang id|mix`)
Apply this 4-step grammar-first pass when rebuilding stiff *Bahasa baku* into natural Indonesian (`docs/research/bahasa-gaul-lexical-base.md`):
1. **Lock `R0`:** Freeze numbers, dates, names, formulas, operators, UI button tokens, and legal/OJK/medical/safety claims in clean *Bahasa baku*.
2. **Shift the Grammar Skeleton (`R1`/`R2`):** Apply attested colloquial rules (`tidak->nggak`, `sudah->udah`, `saja->aja`, `meN-->n-/nge-`, `-kan->-in`), swap `Anda` -> `kamu` (or drop the pronoun), shorten long clauses, and place `1` particle (`nih`, `sih`, `kok`, `deh`, `dong`) per `2–3` casual clauses. If it still sounds like a press release with slang pasted on top, fix clause rhythm and grammar before adding vocabulary.
3. **Calibrate Audience Register & Trend Cap:** Keep Classic `/memefied --rewrite` in `R1` (executive/mixed docs), `R2` (default study guides/landing pages), or `R3` (*Jaksel* `<=1` organic EN stem/sentence for `--lang mix`) using `kamu` or dropped pronouns. Reserve `R4` (`<=1` `HOT-2026` term/paragraph) and `gue/lo` strictly for casual social comedy or `--unhinged`.
4. **Indonesian Safety & Currency Check:** Zero *alay* spelling, zero ethnic/religious/political-tribe/sexual/body-shaming slang, zero unverified glosses (`IBL`, `josjis`), zero dated words (`mantul`, `kuy`, `kece`, `beud`), and zero gambling-context `gacor`.

- **Content-Locked Rewrite Calibration (Formal `R0` -> `R2` -> `R4`):**
  - *Source:* `Penjualan kuartal ketiga meningkat 12% dibandingkan kuartal sebelumnya.`
    - `R2:` `Penjualan Q3 naik 12% dari kuartal kemarin. Lumayan banget nih.`
    - `R4:` `Penjualan Q3 naik 12%. Tim lagi gacor banget sih.`
  - *Source:* `Mohon pelajari dokumen terlampir sebelum rapat.`
    - `R2:` `Tolong baca lampirannya dulu ya sebelum rapat.`
    - `R4:` `Baca lampirannya dulu sebelum rapat, biar nggak jadi orang aring pas disuruh presentasi.`
  - *Source:* `Anggaran proyek perlu dikurangi.`
    - `R2:` `Budget proyeknya harus dipangkas nih.`
    - `R4:` `Budget proyek harus dipangkas. In this economy, kita semua orang haven't.`

---

## Stage 3: Comedic Bare-Meme Placement

Skip Stage 3 completely when `--no-memes` is active. Otherwise follow [deliverable-guides.md](deliverable-guides.md) end-to-end:
- Enforce the **Rule of Non-Echo & Meme as Held Silence** (setup prose never repeats a `macro_template`'s `caption_text` and omits announcing lead-ins like `"Mood right now:"`).
- Pass the **4-Check Go / No-Go Sit-It-Out Gate** and **Deliverable Density Budgets** (`3 to 5` max in multi-page PDFs/decks with breather pages; `1 to 3` on landing pages; `0` memes is always valid when a slot fails the gate).
- Vary placement across the **3 Visual Rhythm Archetypes** (Inline Beat Drop `.meme-beat`, Borderless Corner Sticker `.meme-sticker-row`, Transition/Curtain-Call Beat) using jsDelivr CDN URLs, exact `alt_text`, and intrinsic `width`/`height` dimensions from `select-meme.mjs`.

---

## Stage 4: Parity & Quality Gate

Verify every item passes before shipping:

- [ ] **Protected Parity:** 100% of audited facts, formulas and math operators (`=`, `+`, `−`), tables, chart labels/values, code, CLI flags, UI button tokens (`[Tombol: ...]`), scope qualifiers (`approximately`), `href` routes, React props, ARIA landmarks, and SEO meta tags match the source, with zero unrequested scope claims.
- [ ] **Overlay Voice Applied:** Transitions, intros, and microcopy lead with concrete stakes and carry the active `memefied` register (zero meme-sticker-only rebuilds).
- [ ] **Detect & Kill Clean:** 0 em-dashes in Overlay prose, 0 RLHF contrast/triad/copulative/adverb tells, 0 tonal escape-route backpedals (`"all jokes aside"`, `"just kidding"`), 0 announcing lead-ins above memes, 0 canned closing catchphrases, 0 confirmshaming opt-outs, 0 `sok asik` jokes on friction/support flows, 0 wrapper boxes or placeholder text, 0 *alay* spelling, 0 unverified slang glosses, 0 restricted Indonesian pejoratives, and grammar-first `R1`/`R2` flow on ID rewrites.
- [ ] **Visual & Render Gate:** Every PDF page inspected for 0 orphaned memes and readable sizing across varied archetypes; web views checked for 0 broken layouts, 0 CLS, and 0 overflowing buttons/cards.
- [ ] **Mode & Boundary Lock:** 0 profanity or political satire outside `--unhinged`; 0 jokes or emojis in headings, slide bullets, release notes, or Calm Literal Mode notices; all `manifest.json` `alt_text` and jsDelivr URLs verified.
