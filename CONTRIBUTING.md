# Contributing Memes to `memefied`

New memes are always welcome! Every submission is visually inspected by the maintainer before moving into `meme-approved/`.

## Option 1: Non-Technical (GitHub Issue Form — Easiest)
1. Open the **Issues** tab and select **Submit a Meme**.
2. Drag-and-drop your image, pick the suggested tier (`meme-classic` or `meme-unhinged`), and describe the emotion/situation when it fits.
3. A maintainer comments `/intake` on the issue, triggering GitHub Actions to run duplicate checks (`check-duplicates.mjs`) and place the image into `skills/memefied/assets/meme-pending/`.
4. Once approved via `approve-meme.mjs`, you are credited in `manifest.json` (`contributed_by`), your meme goes live on jsDelivr CDN, and the issue closes automatically.

## Option 2: Pull Request (Direct to `meme-pending/` or Full `approve-meme.mjs`)

### Quick PR (`meme-pending/`)
1. Fork the repo and drop your image into `skills/memefied/assets/meme-pending/` (leave `.gitkeep` intact).
2. Open a Pull Request describing when to use the meme and whether it contains profanity or political figures.
3. The maintainer will triage, rename, optimize, and merge it into `meme-approved/`.

### Full PR (Pre-Tagged)
1. Run `approve-meme.mjs` locally (requires Node 20+ and `ffmpeg` recommended):
   ```bash
   node skills/memefied/scripts/approve-meme.mjs \
     --input path/to/image.jpg \
     --slug your-kebab-case-slug \
     --tier classic \
     --contributor your-github-handle \
     --meta path/to/meta.json
   ```
2. Run validation before pushing:
   ```bash
   node skills/memefied/scripts/validate-manifest.mjs
   ```
3. Open a Pull Request. CI will automatically run `validate-manifest.mjs` to verify JPEG integrity, dimensions, SHA-256 hash, CDN URLs, and schema completeness.

## Submission Guidelines
- **Hard reject:** Slurs, hate speech, sexualized put-downs, extremist-coded imagery, tragedy/disaster mockery, or private photos of non-public individuals.
- **Classic vs. Unhinged:** Anything with profanity (even partially covered/hidden), insults, or political figures belongs in `meme-unhinged`.
- **Origin check:** Verify unfamiliar formats on Know Your Meme first so coded toxic memes do not slip in.
