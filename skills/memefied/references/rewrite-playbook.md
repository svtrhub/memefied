# Rewrite Playbook (`--rewrite`)

Load this reference whenever `/memefied --rewrite` is invoked on an existing PDF, study guide, report, Markdown doc, slide deck, or web landing page.

## Modifier Composition Matrix

`--rewrite` composes cleanly with every mode and modifier:

| Combination | Voice & Copy Behavior | Meme Access & Placement |
| :--- | :--- | :--- |
| `/memefied --rewrite` | Dry, deadpan internet wit in Overlay Zones; 100% literal Protected Zones | 3–5 bare memes per multi-page doc, 1–3 on landing pages (`meme-classic/` only) |
| `/memefied --unhinged --rewrite` | Roasty banter aimed at legacy bugs, messy specs, or dead deadlines; Protected Zones untouched | Unlocks `meme-unhinged/` alongside `meme-classic/` via `select-meme.mjs --unhinged` |
| `--rewrite --lang en\|id\|mix` | Forces English, Indonesian, or ID–EN *campur kode* in Overlay Zones | Matches `--lang` filter in `select-meme.mjs` |
| `--rewrite --no-memes` | Full Stage 1–2–4 source-preserving voice rewrite + anti-slop pass | **0 memes embedded** |

---

## Stage 1: Source Audit & Firewall Map

Read and inventory the full source document or component tree before editing a single word. Skipping this step causes "meme-sticker-only" rebuilds where stiff original prose stays untouched.

1. **Count Protected Zone items (0% edit):**
   - Exact count of sections/headings, formulas/equations, code blocks, CLI flags, API contracts, data tables, chart axis labels/curves/values, metrics, citations, and legal/safety/pricing disclaimers.
   - For web codebases: exact routes (`href`), React/Vue props, event handlers, form `name`/`id`/`type` attributes, ARIA landmarks, single `<h1>` + heading order, and SEO `metadata` intent.
2. **Map Overlay Zone slots (rewrite targets):**
   - Document intros, executive summary framing, section transitions, callout/tip titles, FAQ framing, hero subheads, feature blurbs, empty states, 404s, and post-action confirmations.
3. **Apply the High-Friction Lock:**
   - Keep checkout flows, payment math, customer support error recovery, billing/plan comparisons, and compliance copy matter-of-fact, clear, and zero-banter.

---

## Stage 2: Format-Specific Rewrite, Anti-Brand-Rot & Anti-Slop Pass

### Anti-Brand-Rot & Anti-*Sok Asik* Guardrails
- **Avoid copycat "brand rot":** Gen Z distrusts forced corporate chaos. Never pile chaotic slang onto serious products or mirror generic internet noise detached from the deliverable's core truth.
- **Avoid *admin sosmed sok asik*:** In Indonesian rewrites, never drop forced banter into customer complaints, financial/payment friction, or sensitive civic contexts.
- **Ethical anti-CTA only (zero confirmshaming):** Target self-aware candor at the cliché or product (`"anyway, here is the link if you care"`, `"no 45-minute discovery call"`). Keep opt-out and dismiss buttons neutral (`"Not now"`, `"Close"`), never guilt-tripping (`"No thanks, I hate saving money"`).
- **Never mask bad UX or hypocrisy:** Playful copy supports clear, honest mechanics; it never papers over hidden fees or broken flows.

### Live Culture Check (Anti-Assumption Rule)
Do not invent or assume recent Gen Z or Indonesian slang/trends from model memory. Before referencing any post-cutoff trend, brand moment, or volatile `[V]` term, verify via web search or open feeds (`knowyourmeme.com/newsfeed.rss`, `mojok.co/wp-json/wp/v2/posts`, `vice.com/id/rss`, `antaranews.com/rss/lifestyle.xml`, `en.wikipedia.org/w/api.php`). When verification is unavailable or uncertain, drop the slang and rely on timeless structural wit (deadpan understatement, bathos, hyper-specificity).

### Track A: PDFs, Study Guides & Reports
- **Concept-anchored humor only (IHPT):** Every parenthetical aside or bare meme must react directly to the concrete concept, edge case, or exam sequence right above it. Never open a technical definition with an unrelated tangent that breaks schema formation.
- **Keep Protected Zones literal:** Definitions, proofs, formulas (exact Unicode or KaTeX), data tables, and citations stay 100% intact.
- **Node.js-friendly HTML+CSS rebuild:** Rebuild tables in semantic `<table>`, preserve charts as crisp SVG/HTML with exact original labels and values, set explicit `@page` margins, and render via Playwright/Puppeteer `page.pdf({ printBackground: true, preferCSSPageSize: true })` (or Typst/Pandoc).

### Track B: Landing Pages & Web Copy (HTML / React / Next.js / Tailwind)
- **Copy-slot surgery only:** Edit visible string literals, JSX text nodes, or i18n JSON values. Leave component structure, CSS grid/flex classes, props, event handlers, `href` paths, and form controls untouched.
- **WCAG & SEO preservation:** Keep one `<h1>` per page, preserve sequential heading hierarchy (`h1` -> `h2` -> `h3`), keep native HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) and ARIA labels intact, and keep `<title>` / Next.js `generateMetadata` aligned with the `<h1>` topic.
- **Layout safety budget:** Keep rewritten buttons, nav items, and card headlines within roughly ±20% of the original character count so responsive cards and buttons do not wrap or overflow.
- **Clarity beats cleverness:** Users scan. A reader must grasp what the product does and what each button triggers in one glance.

### Indonesian Grounding & Local Origin Audit
- Draw from indigenous deadpan, civic-lore, *receh* puns, *Bapak2ID* warmth, and *menfess* / *sambat* frames rather than stiffly translated US memes.
- Keep *Bahasa baku* in Protected Zones and high-stakes financial/legal copy; cap Overlay *campur kode* at 1 natural English insertion per sentence (`crowding out`, `deploy`, `deadline`).
- **Audit local meme origins:** Widely shared Indonesian meme universes can carry hidden political volatility or adult/NSFW origins. Check origin before referencing any local trend, keeping Classic rewrites clean and non-partisan.

### Before & After Calibration

| Context | Before (Original Stiff / Corporate) | `--rewrite` After |
| :--- | :--- | :--- |
| **ID Study Guide Opener (Classic, `--lang mix`)** | *"Berdasarkan pemetaan materi kuliah dan bank soal UAS, 100% cakupan ujian berpusat pada 7 pilar utama makroekonomi."* | *"tujuh pilar ini yang paling sering keluar di UAS. hafalin polanya, biar pas buka lembar soal nggak langsung jadi orang aring:"* *(literal 7-row syllabus table follows)* |
| **EN SaaS Hero + CTA (Classic, `--lang en`)** | *"Supercharge your team's velocity with our next-generation AI deployment platform. Get Started Free ->"* | **H1:** *"Ship releases without the 2 a.m. rollback."* **Sub:** *"Automated previews, instant rollbacks, zero dashboard ceremony."* **CTA:** *"Deploy your first repo"* |
| **ID Pricing FAQ (`--lang id`)** | *"Apakah terdapat biaya tersembunyi pada paket Starter? Tidak, seluruh fitur dasar tersedia gratis tanpa syarat tambahan."* | *"[menfess] ada biaya tambahan di paket Starter gak sih? nggak ada. Rp0/bulan beneran gratis, baru bayar kalau kamu pilih upgrade ke Pro."* |
| **Internal Postmortem (`--unhinged --rewrite`, `--lang en`)** | *"The payment worker experienced elevated latency due to a legacy retry loop."* | *"the payment worker entered a philosophical retry loop at 03:14 UTC. p99 latency hit `4,200ms` (baseline: `180ms`). root cause and patch diff below:"* |

### Deterministic Anti-Slop Pass (Binary Scrub)
Scrub every rewritten Overlay line before placing memes:
- **0 em-dashes (`—`):** Replace with periods, commas, colons, or parentheses.
- **0 negative parallelisms:** Cut `"It's not just X, it's Y"`, `"Not only X, but Y"`, and `"Y rather than X"` crutches; state Y directly.
- **0 copulative dodging:** Replace `"serves as"`, `"stands as"`, and `"acts as"` inflation with `"is"`, `"are"`, or an active verb.
- **0 Rule-of-Three padding:** Cut triad adjective chains (`"fast, flexible, and secure"`). Two concrete specifics beat three adjectives.
- **0 filler adverbs & throat-clearing openers:** Strip `literally`, `actually`, `truly`, `seamlessly`, `effortlessly`, `"Here's the thing"`, and `"Let's dive in"`.
- **0 superficial `-ing` tack-ons & passive/inanimate agency:** Give real actors active verbs.
- **Vary sentence rhythm:** Break any run of three consecutive sentences with matching length.

---

## Stage 3: Comedic Bare-Meme Placement

Skip Stage 3 completely when `--no-memes` is active.

1. **Pacing over quotas:** Place **3–5 bare memes total** across a multi-page doc/PDF (leaving breather pages clean) and **1–3 on high-ROI web slots** (empty states, 404s, FAQ asides, changelog, closing beat).
2. **Bare images only:** Embed the image alone via verified jsDelivr CDN URL and exact manifest `alt_text`. Zero dashed boxes, zero `CATEGORY // TAG` pill headers, zero side-by-side commentary cards, zero explanatory captions, zero `[Insert meme]` placeholder strings.
3. **Chromium-safe anti-orphan pagination (HTML/PDF):** Never let a reaction land alone at the top of a new page. Group the **immediately preceding setup line or bullet** AND the bare `<figure>` inside a block container outside any flex/grid ancestor:
   ```html
   <style>
     @media print {
       body { display: block !important; }
       .meme-beat { display: block; break-inside: avoid; page-break-inside: avoid; overflow: visible; }
     }
   </style>
   <div class="meme-beat">
     <p style="margin-bottom: 0.35rem;">Urutan dampak defisit anggaran (1 -> 2 -> 3): penawaran dana pinjaman turun -> suku bunga naik -> crowding out investasi swasta.</p>
     <figure style="margin: 0.3rem 0 1rem; text-align: left;">
       <img src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/hamster-sip-sya-catat.jpg" alt="Cartoon hamster furiously jotting notes on a small notepad with bold caption SIP SYA CATAT" style="width: 210px; height: auto; border-radius: 6px; display: block;" />
     </figure>
   </div>
   ```
4. **Sizing, rhythm & web CLS:** Size `macro_template`/`card` memes at `180–280px` wide in docs/PDFs (`140–200px` for `inline-only`), vary placement across beats, add explicit `width`/`height` + `loading="lazy"` on web pages, and run `select-meme.mjs --commercial-safe` when rewriting public commercial pages.

---

## Stage 4: Parity & Quality Gate

Verify every item passes before shipping:

- [ ] **Protected Parity:** 100% of audited facts, formulas, tables, chart labels/values, code, CLI flags, `href` routes, React props, ARIA landmarks, and SEO meta tags match the source.
- [ ] **Overlay Voice Applied:** Transitions, intros, and microcopy carry the active `memefied` register (zero meme-sticker-only rebuilds).
- [ ] **Anti-Brand-Rot & Anti-Slop Clean:** 0 em-dashes, 0 banned AI contrast/triad/adverb patterns, 0 confirmshaming opt-outs, 0 `sok asik` jokes on friction/support flows, 0 wrapper boxes or placeholder text.
- [ ] **Visual & Render Gate:** Every PDF page checked for 0 orphaned memes and crisp `180–280px` sizing; web views checked for 0 broken layouts or overflowing buttons/cards.
- [ ] **Mode & Boundary Lock:** 0 profanity or political satire outside `--unhinged`; 0 jokes on sensitive contexts; all `manifest.json` `alt_text` and jsDelivr URLs verified.
