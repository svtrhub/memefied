# memefied

A portable **Agent Skill** (`skills/memefied`) that gives AI coding and writing agents a witty, self-aware Gen Z / chronically online style—with a curated **66-meme visual library** served over jsDelivr CDN—while keeping technical accuracy, formulas, code, citations, and structure 100% intact.

Works natively in **Antigravity**, **Claude Code**, **Cursor**, **Codex**, and any tool supporting the open [Agent Skills](https://agentskills.io) standard.

---

## Features

- **Technical Firewall:** Separates every deliverable into a **Protected Zone** (formulas, code, metrics, citations, legal/safety disclaimers — 0% overlay) and an **Overlay Zone** (transitions, asides, slide dividers, microcopy, ≤1 meme per section).
- **Two Clean Modes:**
  - `/memefied` *(default)* — dry, deadpan internet wit + `meme-approved/meme-classic/` (**53** clean memes).
  - `/memefied --unhinged` — roasty, exasperated banter aimed at bugs/deadlines + unlocks `meme-approved/meme-unhinged/` (**13** explicit/mild-insult/political-satire memes).
- **EN + Indonesian (*Campur Kode*) Native:** Grounded in late-2026 research (`docs/research/`) covering structural humor moves, syntax cadence, natural ID–EN code-mixing, and 3-month slang freshness rules.
- **CDN-First Asset Delivery:** Every meme resolves via `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...` so Markdown, PDFs, Slides, and Web Apps render everywhere with zero local path breaks.
- **Zero-Dependency Node.js Scripts:** `select-meme.mjs`, `approve-meme.mjs`, and `validate-manifest.mjs` run with Node 18+ out of the box (optional `ffmpeg` for image optimization).

---

## Installation

### Option 1: `skills` CLI (Cross-Agent)
```bash
npx skills add svtrhub/memefied
```

### Option 2: Antigravity
- **Global (all projects):** Copy or symlink `skills/memefied` into `~/.gemini/config/skills/memefied`
- **Workspace-only:** Copy `skills/memefied` into `.agents/skills/memefied` inside your repository

### Option 3: Claude Code / Cursor / Codex
Copy `skills/memefied/` into `.claude/skills/memefied/` (or your agent's configured skills directory).

---

## Usage

Invoke the skill in your prompt with either mode:

- **Default clean mode:**
  > `/memefied` Write a README and onboarding guide for this CLI tool. Keep all CLI flags and benchmark numbers exact.
- **Unhinged mode:**
  > `/memefied --unhinged` Turn our sprint retrospective notes into a slide deck (ID–EN mix). Roast the legacy auth bug, keep the latency metrics untouched.
- **Optional modifiers:** `--lang en|id|mix`, `--no-memes`, `--triage`

You can also query the meme library directly:
```bash
node skills/memefied/scripts/select-meme.mjs --emotion skepticism --lang en
node skills/memefied/scripts/select-meme.mjs --emotion frustration --lang id --unhinged
```

---

## Repository Structure

```text
├── docs/research/                         # Field guide & late-2026 meme research reports
├── .github/
│   ├── workflows/validate.yml             # CI manifest & image validator
│   └── ISSUE_TEMPLATE/submit-meme.yml     # Drag-and-drop meme submission form
└── skills/memefied/
    ├── SKILL.md                           # Core skill instructions & Technical Firewall
    ├── references/                        # Progressive-disclosure guides (voice, slang, formats, triage)
    ├── scripts/                           # select-meme.mjs, approve-meme.mjs, validate-manifest.mjs
    └── assets/
        ├── manifest.json                  # CHIME-enhanced metadata index (66 memes)
        ├── meme-approved/
        │   ├── meme-classic/              # 53 clean memes (default)
        │   └── meme-unhinged/             # 13 explicit / mild-insult / political-satire memes
        └── meme-pending/                  # Drop zone for new & PR-submitted memes awaiting review
```

---

## Adding New Memes

1. Drop raw images (`.jpg`, `.png`, `.webp`) into `skills/memefied/assets/meme-pending/`.
2. Tell your agent: **`triage meme-pending`** (follows `references/curate-memes.md` to visually inspect for hidden text/profanity, propose clean kebab-case slugs + tags, and run `approve-meme.mjs` after your confirmation).
3. Validate and push:
   ```bash
   node skills/memefied/scripts/validate-manifest.mjs
   git add -A && git commit -m "feat(memes): add <slug>" && git push
   ```
   Once pushed to `main`, new memes go live on jsDelivr automatically.

External contributors can submit memes via Pull Request or the **Submit a Meme** GitHub Issue form — see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License

- Skill instructions, documentation, and scripts: **MIT License** ([LICENSE](LICENSE)).
- Curated meme images: Third-party pop-culture/editorial stills carry `license_status: "editorial_noncommercial"` in `manifest.json` (except public-domain works marked `"public_domain"`). Review licensing before paid commercial use.
