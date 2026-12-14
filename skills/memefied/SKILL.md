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
  Requires Node.js 18+ for optional helper scripts; works without scripts by
  reading assets/manifest.json directly.
metadata:
  author: svtrhub
  version: "1.3.0"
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
- `--rewrite` — rebuild an existing PDF, study guide, report, Markdown doc, or landing page in `memefied` voice while preserving 100% of facts, formulas, tables, code, routes, and layout (load [rewrite-playbook.md](references/rewrite-playbook.md); composes with `--unhinged`, `--lang`, and `--no-memes`).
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

1. **Pick by emotion and context, not keyword.** With shell access, run the selector script; without shell access (web agents), pick directly from **Section 6: Meme Index** below:
   ```bash
   node scripts/select-meme.mjs --emotion skepticism,deadpan --lang en --limit 5
   # Add --unhinged ONLY when /memefied --unhinged is active:
   node scripts/select-meme.mjs --emotion frustration --lang id --unhinged --limit 5
   ```
2. **Prefer captionless `reaction_frame`s** when surrounding copy already carries the wit; use `macro_template`s when the image caption completes the beat.
3. **Embed via jsDelivr CDN URLs only** (`https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`). Never reference local filesystem paths, Google Drive links, or emit `[Meme: ...]` / `[Insert meme]` placeholder text—either embed a verified jsDelivr URL from Section 6 or omit the meme.
4. **Enforce anti-slop placement, timing, and sizing:**
   - **Bare memes only—zero side-context:** Embed the image alone (`![](...)` or bare `<img />`). Never wrap memes in side-by-side commentary cards, dashed boxes, `CATEGORY // TAG` pill headers, or explanatory blurbs next to or below the image. If a meme needs surrounding commentary to land, pick another meme or skip it.
   - **Setup → Bare Reaction → Silence:** Let the existing heading, formula, or punchy bullet serve as the setup; drop the bare meme right after the exact line it reacts to, then move on.
   - **Selective timing, never a quota:** "Max 1 per section or slide" is a ceiling, not a target. Across multi-page docs/PDFs, aim for **3–5 well-timed hits total** (roughly 1 every 1–2 pages) rather than stamping every section.
   - **Never orphan a reaction across a page break:** Group the immediately preceding setup line/bullet and the bare `<figure>` inside a block-level `display: block; break-inside: avoid; page-break-inside: avoid;` container (outside flex/grid ancestors) so Chromium print layout never detaches a meme onto the top of a new page.
   - **Vary rhythm & preserve legibility:** Mix bare inline breaks, borderless margin reactions, and a closing beat. Size `macro_template` memes at `180–280px` wide (never squished into ~90px thumbnails), keep `"inline-only"` images (`width < 350px`) at `140–200px`, always include `alt_text`, and check `license_status` before commercial use (`--commercial-safe` filters to `public_domain` / `self_made`).

## 5. Deep References (Load On Demand)

- **Voice, structural comedy, syntax, EN/ID *campur kode*, and `--unhinged` calibration:** [references/voice-and-code-mixing.md](references/voice-and-code-mixing.md)
- **Perishable `[E]`/`[A]`/`[V]` slang lexicon & 3-month verification rules:** [references/slang-lexicon.md](references/slang-lexicon.md)
- **Markdown/Docs, PDF, Slides, Landing Page & Web App embedding rules:** [references/deliverable-guides.md](references/deliverable-guides.md)
- **Rewriting existing PDFs, reports, study guides, and landing pages (`--rewrite`):** [references/rewrite-playbook.md](references/rewrite-playbook.md)
- **Triaging & approving new memes from `assets/meme-pending/`:** [references/curate-memes.md](references/curate-memes.md)

## 6. Meme Index (No-Shell Fallback)

URL template: `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/{id}.jpg`

### Classic (81 — default `/memefied`)

- `akal-akalan-hopeless-romantic` (id-en) — teasing, hopeless-romantic, ironic-excuse, playful | "akal-akalan hopeless romantic"
- `aku-unair` (id) — pride, hype, campus-flex, ironic-flex | "AKU UNAIR"
- `anime-exasperated-facepalm` (textless) — exasperation, cooked, disbelief, despair
- `barbie-screaming-phone-brainrot` (textless) — unhinged-joy, cackling, chaotic, overwhelmed
- `bed-of-nails-beban-akademik` (id) — burnout, stress, pain, campus | "tidur dengan beban akademik"
- `blackbeard-writing-quill` (textless) — locked-in, peak-writing, scheming, poetic
- `blob-brainrot-colorful` (textless) — chaotic, euphoria, brainrot, sensory-overload
- `bocchi-alamak` (id, inline-only) — panic, dismay, shock, oh-no | "ALAMAK"
- `cat-crt-locked-in` (en) — focus, locked-in, grind, determination | "LOCKED IN"
- `cat-explosion-life-update` (en) — chaotic-calm, status-update, irony, unfazed | "Life update."
- `cat-explosion-time-to-lock-in` (en) — focus, determination, crunch, locked-in | "time to lock in."
- `cat-gacor-shaka` (textless) — win, approval, hype, gacor
- `cat-gavel-approved` (en, inline-only) — approval, stamp, consensus, verdict | "Approved!"
- `cat-gigachad-sigma` (textless) — smug, aura, stoic, locked-in
- `cat-ingpo-diterima` (id, inline-only) — acknowledgment, approval, chill, agreement | "INGPO DITERIMA"
- `cat-is-this-ragebait` (en) — skepticism, suspicion, disbelief, deadpan | "is this ragebait?"
- `cat-let-me-think` (en) — thinking, curiosity, pondering, analysis | "Let me think"
- `cat-mewing` (textless) — aura, smug, locked-in, playful
- `cat-mwehehehe` (textless) — mischief, cheeky, gleeful, playful
- `cat-my-reaction-to-that-information` (en) — shock, deadpan, overwhelmed, disbelief | "My reaction to that information"
- `cat-nerd-glasses-1` (textless) — nerd, ackchyually, pedantic, explanatory
- `cat-nerd-glasses-2` (textless) — nerd, ackchyually, pedantic, explanatory
- `cat-sajadah-ya-allah-tolong` (id-en) — pleading, overwhelmed, desperation, relatable-pain | "i know i'm strong but, ya Allah tolong"
- `cat-sorry-praying` (textless) — apology, pleading, humility, caveat
- `cat-thinking-chin-paw` (textless) — thinking, curiosity, pondering, skepticism
- `chill-dog-sunset` (textless) — peace, acceptance, unbothered, relief
- `chimp-no-thanks-i-use-ai` (en) — self-deprecation, satire, irony, tech-humor | "No thanks i use ai"
- `classroom-sekedar-informasi` (id) — announcement, deadpan, mock-formal, fyi | "sekedar informasi"
- `crow-an-iq-too-high` (en) — clever, ironic-genius, smug, nerd | "AN IQ TOO HIGH?"
- `crying-glowing-paper-peak` (textless) — awe, masterpiece, moved, peak
- `emo-mewing` (textless) — smug, aura, locked-in, playful
- `emo-sad-downcast` (textless) — sad, defeat, disappointment, overwhelmed
- `emo-shrug-dont-know` (textless) — indifference, shrug, deadpan, uncertain
- `gauge-truth-lie` (en) — skepticism, cap, callout, irony | "TRUTH / LIE"
- `hamster-brainrot-unicorn` (textless) — delulu, whimsy, joy, optimism
- `hamster-sip-sya-catat` (id) — noted, diligent, playful, takeaways | "SIP SYA CATAT"
- `ipk-lu-gimana-aman` (id) — teasing, campus-dread, self-deprecation, nervous | "IPK LU GIMANA aman?"
- `ishowspeed-suspicious-point` (textless) — suspicion, skepticism, callout, side-eye
- `ishowspeed-trying-not-to-laugh` (textless) — stifled-laugh, deadpan, sympathetic-cringe, amused
- `itu-gak-respek-banget-wok` (id) — disapproval, teasing, disappointment, playful | "ITU GAK RESPEK BANGET WOK.. 😓"
- `jarvis-balas-semester-depan` (id) — determination, copium, comeback, campus | "Jarvis, kita balas semester depan"
- `jcole-hold-up` (textless) — pause, curiosity, let-him-cook, skepticism
- `jerry-cheese-gak-ngotak` (id) — disbelief, absurd, exasperation, surreal | "GAK NGOTAK.."
- `kevin-hart-yth-kesuksesan` (id) — mock-formal, manifesting, ambition, ready | "Yth. Kesuksesan Ditunggu kehadirannya, saya sudah siap."
- `leclerc-ekspektasinya-tolong-dijaga` (id) — caution, realism, deadpan, caveat | "ekspektasinya tolong dijaga"
- `lego-bruce-wayne-awe` (textless) — awe, admiration, speechless, starstruck
- `lego-bukankah-ini-my` (id-en) — admiration, awe, excitement, crush | "BUKANKAH INI... MY..."
- `mail-kebal-when-yah` (id-en) — tired, melodrama, burnout, relatable-pain | "KEBAL WHEN YAH"
- `minion-hoverboard-how-bro-felt` (en) — ironic-cool, teasing, smug, deadpan | "how bro felt after saying that"
- `monkey-mischievous-wink` (textless) — mischief, scheming, playful, smug
- `monkey-neuron-activation` (en) — realization, curiosity, triggered-focus, insight | "Neuron activation"
- `monkey-verifikasi-berhasil` (id) — approval, passed, auth, deadpan | "VERIFIKASI BERHASIL"
- `nerd-owalah-iya-paham` (id) — realization, understanding, nerd, ironic-nod | "OWALAH IYA PAHAM PAHAM"
- `patrick-drooling-dumb` (textless) — confusion, brain-melt, 404-coded, overwhelmed
- `patrick-mantap-jejak-digital` (id) — callout, receipts, smug, caught-in-4k | "MANTAP JEJAK DIGITAL"
- `patrick-monk-peak` (en) — praise, awe, masterpiece, deadpan | "Peak."
- `patrick-syap-sya-catat` (id) — noted, deadpan, reluctant-compliance, takeaways | "SYAP SYA CATAT"
- `patrick-water-jug-dumb` (textless) — clueless, brain-empty, 404-coded, goofy
- `physics-banyak-gaya` (id) — teasing, pun, receh, skepticism | "banyak gaya"
- `rock-mona-lisa-eyebrow` (textless) — skepticism, deadpan, suspicion, absurd-class
- `roll-safe-cerdas` (id, inline-only) — clever, ironic-genius, smug, sarcastic | "CERDAS"
- `shakespeare-peeking-you` (en) — praise, poetic, ironic-genius, writing | "Shakespeare You"
- `shannon-sharpe-suit-welcome` (textless) — confidence, ready, welcome, smug
- `shaq-semester-aint-done` (en) — burnout, exhaustion, timeout, deadpan | "the semester ain't done but i am"
- `skeleton-duh-gusti` (id, inline-only) — exasperation, drama, despair, tired | "DUH GUSTI 😭"
- `smiley-cihuyyy` (id) — celebration, relief, playful-win, hype | "CIHUYYY"
- `sonic-singkat-ajh` (id) — irony, tldr, verbose, self-aware | "SINGKAT AJH"
- `spongebob-reading-long-script` (textless) — deadpan, exhaustion, overwhelmed, unimpressed
- `squid-game-cheering` (textless) — celebration, victory, team-win, relief
- `squidward-kelas-king` (id-en) — praise, classy, smug, respect | "KELAS KING 👑"
- `streamers-feels-the-aura` (en) — aura, awe, hype, dramatic | "*FEELS THE AURA*"
- `subway-magnifying-glass-peak` (textless) — discovery, gem, praise, curiosity
- `tai-lung-shocked-mild` (textless) — shock, disbelief, concern, debugging
- `tai-lung-shocked-panic` (textless) — panic, horror, meltdown, debugging
- `telepathic-brains-connection` (textless) — sync, shared-braincell, scheming, telepathy
- `thousand-yard-stare-war` (textless) — shellshocked, exhaustion, dread, traumatized-by-code
- `tom-lu-itu-ga-diajak` (id, inline-only) — dismissive, teasing, deadpan, scope-creep | "LU ITU GA DI AJAK"
- `udah-yapping-nya` (id-en) — impatient, tldr, deadpan, exasperation | "UDAH YAPPING NYA?"
- `umbrella-wo-ya-boleh-wong-ditawari` (id) — eager, yes, opportunistic, playful | "WO YA BOLEH WONG DITAWARI"
- `underwater-deep-learning` (en, inline-only) — pun, nerd, study, deadpan | "DEEP LEARNING"
- `yellow-man-son-crying` (en) — dying-laughing, disbelief, comedic-despair, overwhelmed | "Son 😭"

> **Unhinged tier (`meme-approved/meme-unhinged/`):** Accessed locally via `node scripts/select-meme.mjs --unhinged` (or `assets/manifest.json`) and omitted from this inline index.
