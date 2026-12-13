# Rewrite Research: Source-Preserving Voice, Brand Rot Guardrails & Indonesian Meme Culture for `--rewrite`

*Compiled December 13, 2026 from live open-web scraping (Mojok.co WP REST API, Know Your Meme RSS, VICE Indonesia RSS, Antara News RSS, Magdalene RSS, Wikimedia REST API, Urban Dictionary API) and primary web sources. Macro Gen Z psychology, late-2026 meme mechanics, `[E]/[A]/[V]` slang tags, and the Indonesian `orang ___` taxonomy live in [gen-z-culture-report.md](gen-z-culture-report.md) and [meme-research.md](meme-research.md) and are cross-referenced rather than repeated here. Claims without primary verification are marked `[uncertain]`.*

---

## 0. Visual Audit of Prior PDF Rebuild (`output/rangkuman-uas-makroekonomi-memefied.pdf`)

Inspecting all 7 pages of the `v1.1.0` macroeconomics study guide rebuild exposed three concrete defects that `--rewrite` must prevent:

1. **Meme-sticker-only syndrome (0% voice rewrite):** Every section intro, the *Ringkasan Eksekutif*, and every study bullet stayed stiff *Bahasa baku* textbook prose. The build pasted memes between paragraphs instead of rewriting Overlay Zone transitions and callouts.
2. **Orphaned reactions across page breaks:** Even without dashed wrapper boxes, two memes detached from their setups:
   - `hamster-sip-sya-catat.jpg` landed alone at the top of **Page 4**, separated from the `Urutan Dampak Defisit Anggaran` bullet at the bottom of **Page 3**.
   - `cat-thinking-chin-paw.jpg` landed alone at the top of **Page 7**, separated from `Grafik 4` at the bottom of **Page 6**.
3. **Metronomic pacing & identical layout:** The PDF placed 8 memes across 7 pages (`aku-unair`, `cat-explosion-time-to-lock-in`, `cat-nerd-glasses-1`, `hamster-sip-sya-catat`, `nerd-owalah-iya-paham`, `classroom-sekedar-informasi`, `cat-thinking-chin-paw`, `kevin-hart-yth-kesuksesan`), all centered as identical full-row blocks. Predictable placement kills comedic surprise; 3–5 well-timed hits with varied rhythm land better.

---

## 1. Landing Page & Conversion Copy Rewrites (Gen Z / Internet-Native)

### NN/g Tone of Voice & Trust-Conversion Rules
- **Four Tone Dimensions:** Nielsen Norman Group maps interface copy across four spectrums: *Funny vs. Serious*, *Formal vs. Casual*, *Respectful vs. Irreverent*, and *Enthusiastic vs. Matter-of-Fact* (`nngroup.com`).
- **Clarity drives trust; trust drives conversion:** NN/g research finds users scan pages rather than reading word-for-word. Ambiguous jokes on buttons, pricing rows, or form labels create cognitive friction and spike abandonment. Humor belongs strictly in low-stakes, low-friction slots (hero subheads, section transitions, pricing footnotes, FAQs, empty states, 404 pages, post-action confirmations) and stays **out** of checkout flows, billing disclosures, error recovery, and compliance screens.

### Self-Aware Anti-CTA vs. Confirmshaming
- **Ethical Anti-CTA:** Directs self-aware candor at the marketing cliché or the product itself (`"anyway, here is the link if you care"`, `"try it free (no sales call ambush)"`), while keeping dismiss/opt-out actions completely neutral (`"Not now"`, `"Close"`).
- **Confirmshaming (Banned):** NN/g classifies manipulative opt-outs (`"No thanks, I hate saving money"`, `"I prefer doing things the hard way"`) as deceptive patterns ("manipulinks") that exploit negative self-image, breed resentment, and damage long-term brand trust (`nngroup.com`, `deceptive.design`).

### Industry Benchmarks for Copy-Slot Rewrites
- **Canva `English (Chronically Online)` (launched Jan 22, 2026):** Canva's official UI language setting proved that swapping interface copy slots (tooltips, prompts, buttons) while keeping 100% of product mechanics identical transforms perceived voice without breaking usability (`canva.com`). *Calibration note:* Canva's campaign copy leans slang-heavy; `memefied` prefers dry compression and structural wit over slang density.
- **Linear & Vercel (Developer-tool authority):** Sparse, imperative, adjective-free precision (`"Develop. Preview. Ship."`, `"Purpose-built for modern product teams"`). Authority comes from cutting fluff; any wit stays dry and restrained.
- **Duolingo:** High-personality framing lives in reminders, empty states, and milestones while core task controls remain unambiguous.
- **Gojek UX Writing (`The Four Elements`: Clear, Casual, Witty, Empathetic):** Gojek pairs conversational Indonesian with grounded cultural specifics (`"biar driver gak masuk angin, jarak maksimal Go-Ride 26 km, ya"`) on consumer prompts, then immediately shifts to direct, empathetic prose on partner payouts, safety, and payment errors (`go-jek.com`, Gojek Product + Tech UX writing case studies).

---

## 2. "Brand Rot", Unhinged Fatigue & the 2026 Gen Z Trust Deficit

Rewriting a landing page or product doc in Gen Z voice can backfire badly if it crosses into **brand rot**—a 2025–2026 backlash documented across industry research and community threads:

- **The 97% Trust Deficit (Morning Consult, April 2026):** Morning Consult's *The State of Gen Z: A Generation in Transition* reports that **97% of brands earn less trust from Gen Z than from the general population** (`morningconsult.com`). Gen Z places baseline trust in peer and community spaces (TikTok, Discord, Twitch, Spotify) while treating corporate accounts with default skepticism.
- **"Brain-Rot Branding" vs. "Brand Rot":**
  - *Fast Company* (Grace Snelling, Jan 5, 2026 — *"Is brain-rot TikTok cringe yet? The guy who started the trend says 'almost'"*): Documents how Duolingo and Nutter Butter spawned copycat surreal accounts (Pine-Sol, Brita, Amtrak, Mug Root Beer, Brisk Canada, Dr Pepper) using deep-fried visuals and absurd storylines. Even **Ryan Benson** (the strategist behind Nutter Butter's brain-rot approach) warned the trend is *"almost"* cringe when copycats chase shallow chaos detached from an authentic brand truth.
  - *Marketing Brew* (Katie Hicks, Jul 17, 2025 — *"Behind Amtrak's 'chaotic brain rot' social strategy"*): Amtrak's social team (Jessica Davidson, Naleen Camara) avoided backlash because their playful vernacular (*"touch grass"*) evolved over time and served a clear goal (modernizing a legacy rail brand for younger riders) rather than random shock noise.
  - **What "Brand Rot" means in practice:** When every brand copies the same unhinged shitposter template ("sea of same"), or bolts chaotic slang onto high-stakes/serious products, audiences on `r/GenZ`, `r/marketing`, LinkedIn, and Substack reject it as **corporate cringe**, **slop**, or **the ick**.
- **The Duolingo Cautionary Case (April 2025 – 2026):** After years of viral chaotic-owl stunts (including a fake 2025 Cybertruck obituary), CEO Luis von Ahn's April 2025 "AI-first" contractor-replacement memo triggered severe Gen Z backlash—public streak-killing boycotts, flooded comment sections, a temporary social blackout ("dead owl" fatigue), and dampened DAU growth, pushing CMO Manu Orssaud to dial back shock humor in 2026 (*Inc.*, *TechCrunch*, *Business Insider*, *PCMag*, *The Drum*). **Takeaway for `--rewrite`:** Playful voice cannot mask hostile UX, pricing surprises, or corporate hypocrisy.
- **2026 Digital Exhaustion Split (Human8 / Ogilvy Gen Z Pulse):** With over 70% of Gen Z reporting digital exhaustion (`wearehuman8.com`, `ogilvy.com`), brands succeed either through **restrained, self-aware wit** or **quiet, frictionless sincerity**—never loud, desperate "brand rot" chaos.

---

## 3. Memes in Indonesian Culture & the "Admin Sosmed Sok Asik" Trap

Indonesian meme culture is not a localized translation of US formats. Live scraping and reporting across *Mojok.co*, *VICE Indonesia*, *Tirto.id*, *Kompas*, and `r/indonesia` show distinct local mechanics:

### Indigenous Lineage & Formats
- **Fluxcup & *Semiotika Adiluhung 1945*:** Pioneers of Indonesian *shitposting* built their voice on visual vandalism, absurd *tokusatsu* dubbing (*seblay* humor — *VICE Indonesia*, *Tirto.id*), and raw, captionless street photography (*Mojok.co*, Sept 27, 2020: *"kebutuhan pokok itu bertambah menjadi: sandang, pangan, papan, dan shitpost"*).
- **Civic-Meme Deadpan Rituals (*VICE Indonesia* RSS, live-scraped):** Jakarta/Bekasi train commuters (*AnKer Bekasi*) staged a solemn *"Peringatan 100 Hari Matinya Eskalator Stasiun"* for a broken station escalator—turning everyday public-infrastructure frustration into straight-faced collective lore.
- **Organic Absurdity vs. Corporate Try-Hard (`r/indonesia`):** Iconic Indonesian ad memes (*Mastin / Kulit Manggis*, *Klinik Tong Fang*, *Teh Pucuk*) went viral because of sincere, unselfconscious local absurdity, whereas legacy accounts forcing trendy slang read immediately as fake.
- **Cross-Generational & Platform-Native Formats:**
  - *Bapak2ID* & WhatsApp stickers (*stiker WA*): Gen Z warmly adopted ironic *dad jokes* and intentionally dry *receh* puns as low-stress counter-programming to algorithmic noise.
  - *Tahilalats*: Short absurd visual strips unpacking work, salary, and social burnout.
  - *Autobase & Menfess* (X): Anonymous peer confession/Q&A bots used for campus, career, and daily *sambat* solidarity.
  - *Homeless Media* (*Folkative* and similar IG/TikTok-first channels without standalone news websites — *Kompas*, *Vero ASEAN*): Fast, visual, conversational framing that Gen Z uses as a primary cultural feed.
  - *2025–2026 viral phrases:* *menyala abangku* (shifted from sincere praise to ironic comment-section hype with 🔥) and *anomali* (label for bizarre, unscripted NPC-like public behavior — *RRI*).

### The "Admin Sosmed Sok Asik" Backlash (Indonesia's Brand Rot)
- Indonesian brands (KAI, Gojek, DANA, Indomaret/Alfamart, Mixue) popularized conversational social personas, yet Indonesian netizens immediately roast accounts as **"sok asik"** (trying too hard to be a buddy) when:
  1. Humor feels forced or pasted onto unrelated trends.
  2. An admin cracks jokes during real social/PR crises (*tone-deaf*).
  3. Customer support replies with banter during high-stakes friction (failed DANA/bank transfers, lost packages, or KAI ticket complaints).

### Local Origin & Safety Audits (Live-Scraped from Mojok.co, 2026)
- **Algorithmic Political Irony (`Evolusi Meme Mas Bahlil Ganteng`, Mojok.co, May 27, 2026):** Political satire (*"M B G, Mas Bahlil Ganteng"* / *"Buahlil"*) mutates unpredictably on TikTok/Reels, turning sharp mockery into ironic algorithmic affection. Keep political memes strictly out of Classic mode and commercial rewrites.
- **NSFW-Rooted Regional Meme Universes (`Berkah Tak Terduga Meme "Nyeleneh" bagi Orang Ngawi`, Mojok.co, Dec 7, 2026):** Viral Indonesian meme universes (such as the Ngawi *Mas Amba / Mas Rusdi* trend) circulate heavily in mainstream youth feeds despite adult/NSFW origins. **Rule:** Apply the exact same Know Your Meme / Indonesian media origin audit to local memes before referencing them—never assume a widely shared Indonesian joke is safe for work or docs.

---

## 4. Long-Form Document & PDF Rewrites (Reports, Study Guides, Decks)

### Cognitive Load & Retention: IHPT vs. Seductive Details
- **Seductive Details Effect (Harp & Mayer, 1997/1998):** Adding interesting or funny tangents unrelated to core instructional goals (*"seductive details"*) increases extraneous cognitive load, primes learners to organize mental schemas around the wrong focal point (especially when placed at the opening of a topic), and lowers main-idea recall and transfer (`ed.gov` / ERIC, `nih.gov`).
- **Instructional Humor Processing Theory (IHPT — Wanzer, Frymier & Irwin, 2010):** Concept-related humor triggers task-relevant elaboration (Elaboration Likelihood Model central route) and acts as a mnemonic retrieval cue that aids recall, whereas unrelated humor only shifts mood and can distract (`nih.gov` / PMC).
- **Rule for `--rewrite`:** Every joke, parenthetical aside, or bare meme in a study guide or report MUST react directly to the concrete concept, edge case, or exam sequence right above it. Never open a technical definition with a tangential joke, and keep definitions, proofs, formulas, tables, and citations 100% literal.

### Editorial Print Pagination (Chromium / W3C CSS Fragmentation)
- **Why standalone `break-before: avoid` fails in Chromium:** Per W3C CSS Fragmentation and Chromium Blink print behavior, `break-before: avoid` on block images/figures is frequently ignored across page boundaries, and `break-inside: avoid` breaks down inside `display: flex`, `display: grid`, `inline-block`, or ancestors with `overflow: hidden` or fixed `height` (`w3.org`, Chromium/MDN print fragmentation docs).
- **Reliable anti-orphan wrapper:** Group the **immediately preceding setup line or bullet** together with the bare `<figure>` inside a dedicated block-level wrapper:
  ```css
  @page { size: A4; margin: 16mm; }
  .meme-beat {
    display: block;
    break-inside: avoid;
    page-break-inside: avoid;
    overflow: visible;
  }
  ```
- **Render flags:** When generating PDFs via Playwright or Puppeteer (`page.pdf()`), pass `printBackground: true` and `preferCSSPageSize: true` (`playwright.dev`), avoid flex/grid on multi-page body containers, and reset scrollable container heights to `height: auto !important; overflow: visible !important;` in `@media print`.

---

## 5. EN + Indonesian (*Campur Kode*) Rewrite Calibration

### Register Spectrum (Gojek / Tokopedia / Bibit Patterns)
- **Protected Zones & High-Stakes Flows → *Bahasa baku* / clean EN:** Mirroring Bibit (OJK-regulated investment/risk copy) and Tokopedia (checkout, terms, help center), keep financial math, legal/risk disclaimers, formulas, and analytical definitions strictly literal and standard.
- **Overlay Zones → Conversational *campur kode*:** Mirroring Gojek consumer microcopy and Tokopedia onboarding/promos, rewrite stiff wrappers using at most **1 natural English insertion per sentence** where an Indonesian speaker actually drops it (`crowding out`, `break-even`, `deploy`, `deadline`), *receh* wordplay, and existing frames from [meme-research.md](meme-research.md) (`orang ___`, `sambat`, `menfess`).

### Concrete Before & After Calibration

| Context | Before (Stiff / Corporate) | `--rewrite` After (`memefied` / `--unhinged`) |
| :--- | :--- | :--- |
| **ID Study Guide Opener (Classic, `--lang mix`)** | *"Berdasarkan pemetaan materi kuliah dan bank soal UAS, 100% cakupan ujian berpusat pada 7 pilar utama makroekonomi."* | *"tujuh pilar ini yang paling sering keluar di UAS. hafalin polanya, biar pas buka lembar soal nggak langsung jadi orang aring:"* *(followed by literal 7-item syllabus table)* |
| **EN SaaS Hero + Subhead + CTA (Classic, `--lang en`)** | *"Supercharge your team's velocity with our next-generation AI deployment platform. Get Started Free ->"* | **H1:** *"Ship releases without the 2 a.m. rollback."* **Sub:** *"Automated previews, instant rollbacks, zero dashboard ceremony."* **CTA:** *"Deploy your first repo"* / **Aside:** *"no credit card, no 45-minute discovery call."* |
| **ID Pricing / FAQ Caveat (Classic, `--lang id`)** | *"Apakah terdapat biaya tersembunyi pada paket Starter? Tidak, seluruh fitur dasar tersedia gratis tanpa syarat tambahan."* | *"\[menfess\] ada biaya tambahan di paket Starter gak sih? nggak ada. beneran gratis Rp0/bulan, kecuali nanti kamu upgrade ke Pro (itupun konfirmasi dulu, gak diem-diem motong)."* |
| **Internal Postmortem / Tech Doc (`--unhinged --rewrite`, `--lang en`)** | *"The payment worker experienced elevated latency due to a legacy retry loop."* | *"the payment worker entered a philosophical retry loop at 03:14 UTC. p99 latency hit `4,200ms` (baseline: `180ms`). root cause and patch diff below:"* |

---

## 6. Source-Preserving Rebuild Mechanics

### Track A: PDFs, Study Guides & Reports (Node.js-Native Workflow)
1. **Audit & Firewall Map first:** Read the source PDF/doc visually and extract exact text. Record exact counts of sections, formulas, data tables, chart series/labels, metrics, and citations before rewriting a word.
2. **Rebuild in semantic HTML + CSS (or Typst/Pandoc):** Reproduce every formula in exact Unicode/KaTeX, every table in semantic `<table>`, and every chart as crisp SVG/HTML preserving 100% of original axis labels, curves, and values.
3. **Rewrite Overlay slots only:** Convert stiff transitions, callout titles, and section intros into deadpan `memefied` voice, then embed 3–5 bare jsDelivr memes glued inside `.meme-beat` wrappers.
4. **Render & inspect every page:** Print via headless Chromium (`playwright` / `puppeteer` `page.pdf({ printBackground: true, preferCSSPageSize: true })`), then inspect each page visually for 0 orphaned memes, readable `180–280px` sizing, and 100% factual parity.

### Track B: Web Landing Pages & Apps (HTML / React / Next.js / Tailwind)
1. **Copy-slot surgery only:** Edit visible string literals, JSX text nodes, or i18n JSON values. Never alter component hierarchy, React props, event handlers, `href` routes, form `name`/`id`/`type` attributes, or responsive Tailwind/CSS layout classes.
2. **WCAG & SEO Preservation (`w3.org`, Next.js Metadata API):**
   - Keep a single `<h1>` per page and preserve sequential heading levels (`h1 -> h2 -> h3`) without skipping levels.
   - Preserve native HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) and interactive ARIA labels.
   - Keep Next.js `metadata` / `generateMetadata` `<title>` and meta description aligned with the visible `<h1>` keyword intent.
   - Keep rewritten button labels, nav links, and headline slots within roughly **±20% of the original character count** `[uncertain]` (practical layout heuristic to prevent button wrapping or card height mismatch across breakpoints).
3. **Zero-CLS Meme Slots:** Embed optional bare memes (1–3 max on high-ROI slots like empty states, 404s, FAQ asides, or changelog cards) using jsDelivr CDN URLs, exact `width` and `height` from `assets/manifest.json`, `loading="lazy"`, and exact `alt_text`.

---

## 7. Deterministic Anti-Slop Editing Pass

Synthesizing English Wikipedia's live `Wikipedia:Signs of AI writing` sections (verified via `en.wikipedia.org/w/api.php` on Dec 13, 2026: `2.3 Superficial analyses`, `3.2 Avoidance of basic copulatives`, `3.3 Negative parallelisms`, `3.5 Rule of three`, `13.5 Overuse of em dashes`) and Hardik Pandya's `stop-slop` rubric, every `--rewrite` pass ends with a binary check:

- **0 em-dashes (`—`):** Replace with periods, commas, colons, or parentheses.
- **0 negative parallelisms:** Cut `"It's not just X, it's Y"` / `"Not only X, but Y"` / `"Y rather than X"` contrast crutches; state Y directly.
- **0 copulative dodging:** Replace `"serves as"` / `"stands as"` / `"acts as"` inflation with plain `"is"` / `"are"` or an active verb.
- **0 Rule-of-Three padding:** Cut triad adjective/feature stuffing (`"fast, flexible, and secure"`). Two concrete specifics beat three adjectives.
- **0 filler adverbs & throat-clearing openers:** Strip `literally`, `actually`, `truly`, `seamlessly`, `effortlessly`, `"Here's the thing"`, `"Let's dive in"`, `"In today's fast-paced world"`.
- **0 superficial `-ing` tack-ons & passive/inanimate agency:** Give real actors active verbs; cut dangling `"...highlighting its significance"` clauses.
- **Rhythm variance:** Break any run of 3 consecutive sentences with identical length or cadence.
- **0 AI-slop meme wrappers:** Zero dashed borders, zero `CATEGORY // TAG` pills, zero side-by-side commentary cards, zero `[Insert meme]` placeholder strings.

---

## 8. Verified Open-Web Sources & Anti-Assumption Protocol

Agents running `--rewrite` MUST NOT guess current Gen Z or Indonesian slang/meme dynamics from pretraining weights. Empirically tested on December 13, 2026 via Node.js `fetch()`:

| Source Endpoint | Access Status | What It Verifies |
| :--- | :--- | :--- |
| `https://knowyourmeme.com/newsfeed.rss` & `https://knowyourmeme.com/memes/popular.rss` | **HTTP 200 (Open)** | Global meme origin, brand stunts, safety/toxicity audit |
| `https://mojok.co/wp-json/wp/v2/posts?search=...` & `https://mojok.co/feed/` | **HTTP 200 (Open)** | Live Indonesian internet-culture essays, political/NSFW meme context |
| `https://www.vice.com/id/rss` | **HTTP 200 (Open)** | Indonesian youth, civic-meme, and digital subculture reporting |
| `https://www.antaranews.com/rss/lifestyle.xml` | **HTTP 200 (Open)** | Indonesian mainstream viral slang/lifestyle explainers |
| `https://magdalene.co/feed/` | **HTTP 200 (Open)** *(WP REST API 401)* | Indonesian youth & cultural commentary |
| `https://en.wikipedia.org/w/api.php` & `https://id.wikipedia.org/w/api.php` *(named `User-Agent`)* | **HTTP 200 (Open)** | Authoritative style/AI-tell taxonomy & Indonesian meme background |
| `https://api.urbandictionary.com/v0/define?term=...` | **HTTP 200 (Open)** | Live slang pulse (check vote counts; cross-verify with editorial sources) |
| `reddit.com` / `old.reddit.com` JSON & RSS, `public.api.bsky.app`, `tirto.id` | **HTTP 403 / 429 (Blocked to raw fetch)** | Query via live web search instead of raw `fetch()` |

**Fallback rule:** Whenever a recent slang term or cultural reference cannot be verified via live open feeds or web search, drop the slang and lean on timeless structural wit (deadpan understatement, bathos, hyper-specificity) plus classic `reaction_frame`s.

---

## 9. Sources Consulted

- **Nielsen Norman Group (`nngroup.com`):** *The Four Dimensions of Tone of Voice*; *Trustworthiness in Web Design*; *Confirmshaming and Deceptive Patterns* (and `deceptive.design`).
- **Morning Consult (`morningconsult.com`):** *The State of Gen Z: A Generation in Transition* (April 2026 — 97% brand trust deficit).
- **Fast Company (`fastcompany.com`):** Grace Snelling, *"Is brain-rot TikTok cringe yet? The guy who started the trend says 'almost'"* (Jan 5, 2026).
- **Marketing Brew (`marketingbrew.com`):** Katie Hicks, *"Behind Amtrak's 'chaotic brain rot' social strategy"* (Jul 17, 2025).
- **Duolingo 2025–2026 "AI-First" Backlash & Rebalance:** *Inc.* (`inc.com`), *TechCrunch* (`techcrunch.com`), *Business Insider* (`businessinsider.com`), *PCMag* (`pcmag.com`), *The Drum* (`thedrum.com`).
- **Human8 & Ogilvy (`wearehuman8.com`, `ogilvy.com`):** 2026 Gen Z digital fatigue & energy optimization findings.
- **Mojok.co (Live-Scraped WP API):** *"Evolusi Meme Mas Bahlil Ganteng: Saat Algoritma Menyelamatkan Citra Kanda Buahlil"* (May 27, 2026); *"Berkah Tak Terduga Meme 'Nyeleneh' bagi Orang Ngawi"* (Dec 7, 2026); *"Receh bersama Admin Semiotika Adiluhung 1945 dan Perecehan Stekstual"* (Sept 27, 2020).
- **VICE Indonesia (`vice.com/id/rss`, Live-Scraped) & Tirto.id:** Fluxcup / Semiotika Adiluhung coverage and *"AnKer Bekasi Betulan Bikin Peringatan 100 Hari Matinya Eskalator Stasiun"*.
- **Indonesian Digital Culture & UX Sources:** Gojek Product + Tech *Voice and Tone* (`go-jek.com`), Tokopedia & Bibit Indonesian UX writing analyses, *Kompas* / *Vero ASEAN* (*Homeless Media* / *Folkative*), *RRI* (*menyala abangku*, *anomali*), `r/GenZ`, `r/marketing`, `r/indonesia` via web search.
- **Know Your Meme (`knowyourmeme.com/newsfeed.rss`, `memes/popular.rss`, Live-Scraped)** & **Urban Dictionary API (`api.urbandictionary.com`, Live-Scraped)**.
- **Harp, S. F., & Mayer, R. E. (1998):** *"How Seductive Details Do Their Damage: A Theory of Cognitive Interest in Science Learning"* (`ed.gov` / ERIC, `nih.gov`).
- **Wanzer, M. B., Frymier, A. B., & Irwin, J. (2010):** *"Instructional Humor Processing Theory"* (`nih.gov` / PMC).
- **W3C (`w3.org`) & Playwright (`playwright.dev`):** CSS Fragmentation Module Level 3, WCAG headings/ARIA landmarks, `Page.pdf()` API.
- **Canva (`canva.com`):** *English (Chronically Online)* launch (Jan 22, 2026).
- **Wikipedia (`en.wikipedia.org/w/api.php`, Live-Scraped) & `stop-slop`:** `Wikipedia:Signs of AI writing` (WikiProject AI Cleanup) and Hardik Pandya's anti-slop prose rubric.
