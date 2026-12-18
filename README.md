# memefied

**your project got boring? memefied your babiezz**

Dont want your pdf look like horrible ai slop and your slide look like your mama create it? Drop [skills/memefied/SKILL.md](skills/memefied/SKILL.md) into your AI agent to get deadpan Gen Z writing and add curated list of memes on jsDelivr CDN, while your code, formulas, citations, and data tables stay untouched.

<img src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-mwehehehe.jpg" alt="Close-up of a squinting cream cat sticking out the tip of its pink tongue in a mischievous grin" width="240" />

Run it in **Antigravity**, **Claude Code**, **Cursor**, **Codex**, or any agent built on the open [Agent Skills](https://agentskills.io) standard.

---

## Under the Hood

### Technical Firewall

Your agent splits each deliverable into two zones:

- **Protected Zone (0% jokes):** code blocks, CLI flags, equations, API contracts, data tables, metrics, citations, and legal or safety disclaimers. Your agent leaves this zone literal and exact.
- **Overlay Zone:** section openers, transitions, side notes, slide dividers, empty states, and at most one meme per section or slide.

### Two Modes

- **`/memefied` (default):** dry, understated internet prose plus `meme-approved/meme-classic/` (104 clean memes). No profanity, no politics, safe for docs and client decks.
- **`/memefied --unhinged`:** roasty banter aimed at broken builds, legacy code, and 2 a.m. deadlines, plus `meme-approved/meme-unhinged/` (26 explicit, mild-insult, and political-satire memes). Hard limits stay locked: zero slurs, hate speech, or tragedy jokes.

### Built for EN + Indonesian (*Campur Kode*)

You get global deadpan structure plus Indonesian *campur kode*, *receh* wordplay, and late-2026 *orang ___* framing (`docs/research/`). Your agent embeds memes over `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`, so Markdown, PDFs, Slides, and Web Apps render without dead local paths.

Run four zero-dependency Node.js 20+ scripts out of the box: `select-meme.mjs`, `check-duplicates.mjs`, `approve-meme.mjs`, and `validate-manifest.mjs` (add `ffmpeg` if you want `.jpg` compression and dHash screening).

---

## Install

<img src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-explosion-time-to-lock-in.jpg" alt="Tabby cat sitting upright with an intense locked-in stare in front of a huge fiery explosion with caption time to lock in." width="220" />

### `skills` CLI (Cross-Agent)

```bash
npx skills add svtrhub/memefied
```

### Antigravity

- **Global (all repos):** copy `skills/memefied` into `~/.gemini/config/skills/memefied` (use a real folder copy on Windows, not a symlink or junction)
- **Single workspace:** copy `skills/memefied` into `.agents/skills/memefied`

### Claude Code / Cursor / Codex

Copy `skills/memefied/` into `.claude/skills/memefied/` (or your agent's skills folder).

### Web Agents (Gemini / ChatGPT / Claude)

Paste or import the raw [SKILL.md](https://raw.githubusercontent.com/svtrhub/memefied/main/skills/memefied/SKILL.md) file (source: [skills/memefied/SKILL.md](skills/memefied/SKILL.md)). It bundles 20 evergreen starters inline and links to [classic-index.md](https://raw.githubusercontent.com/svtrhub/memefied/main/skills/memefied/references/classic-index.md) for all 104 classic CDN URLs.

---

## How to use meee 

Pick your mode in any prompt:

- **Clean mode:**
  > `/memefied` To add some classic witty memes
- **Unhinged mode:**
  > `/memefied --unhinged` To turn your agents into a meaner version of that Reza Auditore addicted friend
- **Rewrite mode:**
  > `/memefied --rewrite` Rewrite your boring sh*t into actually enjoyable stuff 
- **Optional modifiers:** `--lang en|id|mix`, `--no-memes`, `--triage`

Query the vault from your terminal:

```bash
node skills/memefied/scripts/select-meme.mjs --emotion skepticism --lang en
node skills/memefied/scripts/select-meme.mjs --emotion frustration --lang id --unhinged
```

---

## Architecture & Repo Layout

[![Architecture diagram of svtrhub/memefied](https://gitdiagram.com/svtrhub/memefied/diagram.png)](https://gitdiagram.com/svtrhub/memefied?utm_source=readme&utm_medium=picture)

```text
├── docs/research/                         # Field guide & late-2026 meme research reports
├── .github/
│   ├── workflows/validate.yml             # CI manifest & image validator
│   └── ISSUE_TEMPLATE/submit-meme.yml     # Drag-and-drop meme submission form
└── skills/memefied/
    ├── SKILL.md                           # Core skill instructions & Technical Firewall
    ├── evals/                             # Behavioral eval rubric (evals.json)
    ├── references/                        # Progressive-disclosure guides (voice, slang, formats, rewrite, triage, classic-index)
    ├── scripts/                           # select-meme.mjs, check-duplicates.mjs, approve-meme.mjs, validate-manifest.mjs
    └── assets/
        ├── manifest.json                  # CHIME-enhanced metadata index (130 memes)
        ├── meme-approved/
        │   ├── meme-classic/              # 104 clean memes (default)
        │   └── meme-unhinged/             # 26 explicit / mild-insult / political-satire memes
        └── meme-pending/                  # Drop zone for new, PR, & /intake submissions awaiting review
```

---

## Add Your Own Memes

1. **Issue Form (no git required):** Open the **Submit a Meme** issue form and drag-and-drop your image. When a maintainer comments `/intake`, GitHub Actions runs duplicate checks and puts it into `skills/memefied/assets/meme-pending/`.
2. **Direct / PR:** Or drop raw images (`.jpg`, `.png`, `.webp`) into `skills/memefied/assets/meme-pending/` directly.
3. Tell your agent `run the meme jury` (or `triage meme-pending`). It inspects each image for hidden profanity or watermarks, proposes a clean kebab-case slug and tags, waits for your green light, and runs `approve-meme.mjs` (crediting `--contributor @handle`).
4. Validate and push (`validate-manifest.mjs` runs automatically on push), and jsDelivr serves the new `.jpg` within seconds.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the full submission checklist.

---

## License

- You can reuse the skill instructions, docs, and scripts under the **MIT License** ([LICENSE](LICENSE)).
- Curated memes carry `license_status: "editorial_noncommercial"` in `manifest.json` (except public-domain art tagged `"public_domain"`). Check clearance before running pop-culture frames in paid campaigns.
