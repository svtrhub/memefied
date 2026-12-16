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
  version: "1.7.0"
  snapshot_date: "2026-12-16"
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

1. **Select by emotion, audience, and exclusion rules.** With shell access, run the selector script; without shell access, pick directly from **Section 6: Meme Index**:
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
   - **CDN URLs & zero wrappers:** Embed verified jsDelivr CDN URLs (`https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`) as bare images (`![](...)` or bare `<img />`) with exact manifest `alt_text` and intrinsic `width`/`height` (for web CLS). Zero dashed boxes, zero `CATEGORY // TAG` pills, zero side-captions, and zero `[Insert meme]` placeholders.
   - **Vary visual rhythm:** Alternate between (a) left-aligned **Inline Beat Drop** (`180–260px`), (b) floated **Borderless Corner/Margin Sticker** (`120–170px` for `inline-only` or compact reactions), and (c) **Transition / Curtain-Call Beat** (`200–280px` doc closer or `320–420px` slide divider).
   - **Never orphan a reaction across a page break:** Group the immediately preceding setup line/bullet and bare `<figure>` inside a block-level `.meme-beat` container (`display: block; break-inside: avoid; page-break-inside: avoid; overflow: visible;`) outside flex/grid ancestors so Chromium print layout never detaches a meme onto a new page top. Check `license_status` (`--commercial-safe`) for public commercial use.

## 5. Deep References (Load by Branch)

- **Drafting or restyling prose in any mode (craft moves, typography table, Indonesian MLF, `--unhinged` rules, AI Slop Cringe taxonomy, 9 calibration pairs):** [references/voice-and-code-mixing.md](references/voice-and-code-mixing.md)
- **Before placing any meme (Rule of Non-Echo, IHPT timing map, density budgets, 3 visual archetypes, Markdown/PDF/Slides/Web templates):** [references/deliverable-guides.md](references/deliverable-guides.md)
- **Checking slang currency, Indonesian `CORE`/`LIVE`/`HOT-2026` lexical base, domain locks, retired triggers, or live open feeds:** [references/slang-lexicon.md](references/slang-lexicon.md)
- **When `--rewrite` is active (4-stage source-preserving rebuild for PDFs, docs, and landing pages):** [references/rewrite-playbook.md](references/rewrite-playbook.md)
- **When `--triage` is active (reviewing `assets/meme-pending/`):** [references/curate-memes.md](references/curate-memes.md)

## 6. Meme Index (No-Shell Fallback)

URL template: `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/{id}.jpg`

### Classic (104 — default `/memefied`)

- `akal-akalan-hopeless-romantic` (id-en) — teasing, hopeless-romantic, ironic-excuse, playful | "akal-akalan hopeless romantic"
- `aku-unair` (id) — pride, hype, campus-flex, ironic-flex | "AKU UNAIR"
- `anime-exasperated-facepalm` (textless) — exasperation, cooked, disbelief, despair
- `barbie-screaming-phone-brainrot` (textless) — unhinged-joy, cackling, chaotic, overwhelmed
- `bed-of-nails-beban-akademik` (id) — burnout, stress, pain, campus | "tidur dengan beban akademik"
- `belajar-tipis-self-reward-tebal` (id-en, inline-only) — procrastination, self-reward, campus, relatable | "belajar tipis-tipis, self reward tebal-tebal"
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
- `cat-kalo-ini-sih-tergantung` (id) — pun, nuance, depends, playful | "KALO INI SIH TERGANTUNG"
- `cat-lalala-cant-hear-you` (en) — denial, ignoring-warnings, stubborn, playful | "LALALA I CAN'T HEAR YOU"
- `cat-let-me-think` (en) — thinking, curiosity, pondering, analysis | "Let me think"
- `cat-mewing` (textless) — aura, smug, locked-in, playful
- `cat-mwehehehe` (textless) — mischief, cheeky, gleeful, playful
- `cat-my-reaction-to-that-information` (en) — shock, deadpan, overwhelmed, disbelief | "My reaction to that information"
- `cat-nerd-glasses-1` (textless) — nerd, ackchyually, pedantic, explanatory
- `cat-nerd-glasses-2` (textless) — nerd, ackchyually, pedantic, explanatory
- `cat-pointing-at-watch` (textless) — impatient, deadline, reminder, deadpan
- `cat-puanaseee-yaallah` (id) — overwhelmed, panic, hot-takes, heat | "PUANASEEEE YAALLAHHHH"
- `cat-sajadah-ya-allah-tolong` (id-en) — pleading, overwhelmed, desperation, relatable-pain | "i know i'm strong but, ya Allah tolong"
- `cat-salute-yessir` (en) — obedience, acknowledgment, affirmative, playful | "yessir"
- `cat-skeptical-eyebrow` (textless) — skepticism, suspicion, raised-eyebrow, deadpan
- `cat-sorry-praying` (textless) — apology, pleading, humility, caveat
- `cat-thinking-chin-paw` (textless) — thinking, curiosity, pondering, skepticism
- `chill-dog-sunset` (textless) — peace, acceptance, unbothered, relief
- `chimp-no-thanks-i-use-ai` (en) — self-deprecation, satire, irony, tech-humor | "No thanks i use ai"
- `classroom-sekedar-informasi` (id) — announcement, deadpan, mock-formal, fyi | "sekedar informasi"
- `crow-an-iq-too-high` (en) — clever, ironic-genius, smug, nerd | "AN IQ TOO HIGH?"
- `crying-glowing-paper-peak` (textless) — awe, masterpiece, moved, peak
- `divers-deep-talk` (en) — pun, deep-dive, dad-joke, reflective | "Deep Talk"
- `dog-statement-so-trash` (en) — roast, bad-take, clowning, disbelief | "HE MADE A STATEMENT SO TRASH even HIS GANG CLOWNED HIM"
- `eminem-throwing-ring` (textless) — proposal, commitment, offer, dramatic
- `emo-mewing` (textless) — smug, aura, locked-in, playful
- `emo-sad-downcast` (textless) — sad, defeat, disappointment, overwhelmed
- `emo-shrug-dont-know` (textless) — indifference, shrug, deadpan, uncertain
- `gallon-man-gila-kamu` (id) — shock, disbelief, absurd, exaggerated | "GILA KAMU !!!"
- `gauge-truth-lie` (en) — skepticism, cap, callout, irony | "TRUTH / LIE"
- `gecko-not-everyone-can-be-funny` (en) — deadpan, dry-roast, unimpressed, teasing | "ITS OK BRO NOT EVERYONE CAN BE FUNNY"
- `goku-listen-fam-we-dont-care` (en) — dismissive, blunt, deadpan, unbothered | "Listen fam We don't care"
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
- `krabs-ts-not-tuff` (en) — cringe, second-hand-embarrassment, deflate, deadpan | "Who's gonna tell em ts not tuff 🥀💔"
- `leclerc-ekspektasinya-tolong-dijaga` (id) — caution, realism, deadpan, caveat | "ekspektasinya tolong dijaga"
- `lego-bruce-wayne-awe` (textless) — awe, admiration, speechless, starstruck
- `lego-bukankah-ini-my` (id-en) — admiration, awe, excitement, crush | "BUKANKAH INI... MY..."
- `lion-how-bro-felt` (en) — ironic-cool, sigma-parody, smug, teasing | "How bro felt after saying that"
- `mail-kebal-when-yah` (id-en) — tired, melodrama, burnout, relatable-pain | "KEBAL WHEN YAH"
- `man-crying-snapping-phone` (textless) — frustration, escalation, heartbreak, rage-quit
- `minion-hoverboard-how-bro-felt` (en) — ironic-cool, teasing, smug, deadpan | "how bro felt after saying that"
- `minus-satu-literasi` (id) — exasperation, callout, deadpan, rtfm | "-1 literasi"
- `monkey-mischievous-wink` (textless) — mischief, scheming, playful, smug
- `monkey-neuron-activation` (en) — realization, curiosity, triggered-focus, insight | "Neuron activation"
- `monkey-verifikasi-berhasil` (id) — approval, passed, auth, deadpan | "VERIFIKASI BERHASIL"
- `nerd-owalah-iya-paham` (id) — realization, understanding, nerd, ironic-nod | "OWALAH IYA PAHAM PAHAM"
- `patrick-berniat-jahat` (id, inline-only) — mischief, scheming, cheeky, playful | "*berniat jahat"
- `patrick-drooling-dumb` (textless) — confusion, brain-melt, 404-coded, overwhelmed
- `patrick-mantap-jejak-digital` (id) — callout, receipts, smug, caught-in-4k | "MANTAP JEJAK DIGITAL"
- `patrick-monk-peak` (en) — praise, awe, masterpiece, deadpan | "Peak."
- `patrick-syap-sya-catat` (id) — noted, deadpan, reluctant-compliance, takeaways | "SYAP SYA CATAT"
- `patrick-water-jug-dumb` (textless) — clueless, brain-empty, 404-coded, goofy
- `physics-banyak-gaya` (id) — teasing, pun, receh, skepticism | "banyak gaya"
- `reza-auditore-apasih-bang` (id) — confusion, unimpressed, deadpan, skepticism | "APASIH BANG"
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
- `squid-game-cheering-to-panic` (textless) — plot-twist, celebration-ruined, panic, side-eye
- `squidward-kelas-king` (id-en) — praise, classy, smug, respect | "KELAS KING 👑"
- `squidward-nelen-fakta` (id, inline-only) — hard-truth, bitter-pill, reluctant-acceptance, deadpan | "Nelen Fakta"
- `stick-figures-damn-this-is-crazy` (en) — deadpan, disbelief, ironic-calm, understatement | "Damn this is crazy"
- `streamers-feels-the-aura` (en) — aura, awe, hype, dramatic | "*FEELS THE AURA*"
- `study-hard-istirahard` (id-en, inline-only) — burnout, rest, campus, pun | "study HARD istiraHARD"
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
