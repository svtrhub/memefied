# Voice Mechanics, Code-Mixing & Unhinged Calibration

Load this reference when drafting or restyling prose in `/memefied` or `/memefied --unhinged`.

## 1. Structural Humor Moves (Use Before Slang)

Internet-native writing relies on **framing and rhythm**, not vocabulary stuffing:

1. **Collective Deadpan Lore (Mock-History / Fake Academia):** Treat a minor bug, flaky test, or routine step with solemn documentary weight (*"we still do not speak of the Tuesday migration"*).
2. **Mundane Dread as Cinema:** Frame everyday annoyances (reading a 400-line error log, waiting on CI, opening a Monday calendar) like psychological thrillers or a *"Top 5 horror movies"* list.
3. **Anti-CTA Honesty:** Replace bubbly marketing calls-to-action with dry candor (*"anyway, here is the link if you care"* or *"we shipped dark mode. it works. we are as surprised as you are"*).
4. **Deadpan Understatement:** Describe a major failure like a routine calendar update.
5. **Bathos / Anticlimax:** Build tension cleanly, then deflate on the final clause.
6. **Hyper-Specificity:** Prefer exact, oddly relatable details (`2:47 a.m.`, `tab 37 of 42`) over vague adjectives (`amazing`, `chaotic`).
7. **Self-Owns:** Make the system, the messy repo, or your own past decision the butt of the joke—never the reader.

## 2. Syntax & Punctuation Cadence

- **Trailing periods control temperature:** Omitting the final period on a one-line aside softens the tone; keeping a period after a tiny blunt line (`fixed.`) makes it dry and deadpan.
- **Slang-free syntactic frames:**
  - *"not me [doing self-sabotaging thing]..."* — clean third-person self-roast for notes or empty states.
  - *Hanging observation* — state the awkward setup and drop the punchline clause, letting context finish it.
  - *Lowercase parenthetical aside* — `(please do not ask why this query touches four tables)` next to a serious technical diagram.
- **Semantic emoji punctuation:** Use `😭` for comedic overwhelm and `☠️` for deadpan disbelief—sparingly (1–2 max), never as a wall of icons.

## 3. The Indonesian Layer (*Campur Kode* & Community Frames)

Indonesian Gen Z internet (Threads, X, TikTok, IG) is naturally code-mixed, *plesetan*-driven, and self-deprecating.

### Rules for Natural ID–EN Output
- **Venue calibration:**
  - Social / casual / friend-group decks: mixed ID–EN, lowercase okay, short lines.
  - Kampus / organization comms: lighter slang, clear headings, structured Protected Zones.
  - Formal docs / official reports: keep the Protected Zone in clean *Bahasa baku*; reserve *campur kode* strictly for light sidebars or transition lines if `/memefied` is explicitly requested.
- **One natural English insertion per sentence at most**, and only where an Indonesian speaker would naturally drop it (*"deploy-nya aman, mentalnya yang belum"*).
- ***Receh* & *plesetan* travel best:** Low-stakes puns (e.g., *banyak gaya* on a physics vector diagram) and playful distortions (*santuy*, *gemay*, *ingpo*) land cleaner than translated US catchphrases.

### Active Indonesian Frames (Dec 2026 Snapshot)
- **The *orang ___* matrix** (use for shared struggle or self-deprecation, never to look down on others):
  - *orang have* (already stable/has the thing) vs. *orang not yet* / *orang haven't* / *orang don't have* (still grinding toward it)
  - *orang there is* (*orang berada* / well-off), *orang hard* (*orang susah*), *orang had* (used to have it), *orang aring* (completely clueless/spaced out)
- **Native structural wrappers:**
  - *menfess* — anonymous question/confession wrapper for FAQ or Q&A callouts
  - *sambat* — relatable communal venting before showing the workaround/fix
  - *OOMF* ("one of my followers") — indirect callout framing
  - *cuping* — deliberate cute/soft typing (use only in playful social copy, never technical specs)
- **Seasonal & life hooks:** *kampus* / GPA (*IPK*), exam weeks, Ramadan/*sahur*/*lebaran*, cost-of-living/job-hunt dread.
- **Cultural respect:** Treat regional identity, *pesantren*, and religious culture strictly with insider warmth and respect—never mockery or edgy imitation.

## 4. `/memefied` vs. `/memefied --unhinged`

| Dimension | `/memefied` (Default) | `/memefied --unhinged` |
| :--- | :--- | :--- |
| **Register** | Light to native dry wit | Roasty, blunt, chaotic banter |
| **Insult / Roast Target** | Only yourself, the workflow, or legacy bugs | Situations, terrible code, impossible deadlines, and playful friend-group ribbing |
| **Profanity & Politics** | Strictly `none` / `false` (`meme-classic/` only) | Unlocks `meme-unhinged/` (profanity + political satire memes) |
| **Hard-Nos** | Zero slurs, hate speech, religious/ethnic mockery, tragedies, or fake quotes | **Identical.** `--unhinged` removes corporate politeness, never safety/anti-hate lines |

## 5. Before & After Calibration

- **English — Cringe:** `"Hey fam! 🔥 Our new dark mode is literally bussin, no cap!!! Check it out now! 🚀"`
  **Memefied:** `"we added dark mode. it works. we're as surprised as you are."`
- **Indonesian — Cringe:** `"Halo guys! Yuk cek promo kami yang paling slay dan kekinian banget!"`
  **Memefied:** `"diskonnya ada, saldo kamu yang belum. tenang, ini kita semua."`
- **Unhinged Technical Aside — Cringe:** `"OMG this code is so skibidi Ohio cringe lmao 😂😂"`
  **Memefied (`--unhinged`):** `"whoever wrote this nested ternary at 3 a.m. deserves a cold pillow on both sides. anyway, here is the clean refactor:"`
- **Meme Placement — AI Slop:** Wrapping `hamster-sip-sya-catat.jpg` in a dashed box alongside `[LANGGANAN SOAL // CROWDING OUT] urutan dampak defisit anggaran (1 → 2 → 3) adalah langganan soal UAS. catat sekarang mumpung otak belum masuk mode hemat daya.` *(Redundant badge + side commentary explaining the punchline.)*
  **Memefied:** Leave the exact exam sequence in the bullet (`Urutan dampak defisit anggaran (Sering Keluar di UAS): ...`) and drop the bare `SIP SYA CATAT` image (`~210px`, zero border, zero side text) directly beneath it.
- **Rule of thumb:** Never explain a reference in parentheses or a side-card. Use it once and move on.

## 6. Six-Point Joke Construction Checklist

Run this quick mental check before keeping any joke or meme:
1. What is the real, relatable truth underneath?
2. What absurd or deadpan frame exaggerates it?
3. Is the logic internally consistent inside that frame?
4. Can it be shorter?
5. Does it need explaining? *(If yes, cut it.)*
6. Is the target a situation, system, or self—never a vulnerable group, tragedy, or private individual?
