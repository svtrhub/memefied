# Deliverable Guides (Comedic Selection, Timing & Placement)

Load this reference before embedding memes from `assets/manifest.json` or `scripts/select-meme.mjs` into any `/memefied`, `--unhinged`, or `--rewrite` deliverable.

## 1. Selection & Comedic Timing Matrix

### `macro_template` vs. `reaction_frame`
- **Textless `reaction_frame`:** Pick when the surrounding prose already carries the wit or punchline. The image adds expression without competing text.
- **Captioned `macro_template`:** Pick when the prose sets up a straight fact or dilemma and the meme's caption completes the beat.

### The Rule of Non-Echo & Meme as Held Silence
Never repeat, summarize, or paraphrase a `macro_template`'s `caption_text` in the line directly before or beside it, and strip announcing/bridging filler (`"Accurate representation:"`, `"Mood right now:"`, `"As seen below:"`, `"Which brings us to..."`). Let the concrete setup sentence end cold so white space plus the bare meme act as a held silence:
- **Double-Punch (Skip):** *"Saatnya lock in buat UAS besok! Mood right now:"* -> `cat-explosion-time-to-lock-in.jpg` (*"time to lock in."*)
- **Clean Beat (Ship):** *"Week 9 sampai 15 masih tujuh bab lagi."* -> bare `cat-explosion-time-to-lock-in.jpg`

### Cognitive-Load Placement Map (IHPT & Seductive Details)
Instructional Humor Processing Theory and Harp & Mayer's seductive-details research show that concept-anchored humor aids recall, while decorative tangents at the start of a new concept disrupt mental schemas.

| Deliverable Slot | Place Meme? | Why |
| :--- | :---: | :--- |
| Right after a dense formula chain, exam trap, or pain-point bullet | **Yes** | Concept-anchored mnemonic cue; relieves tension right after the hard beat |
| Section transition, doc sign-off, empty state, 404, or non-critical changelog | **Yes** | Rewards attention during natural breathers |
| Opening sentence of a new technical definition or proof | **No** | Disrupts schema formation before the concept is established |
| Between a data table or chart and its explanatory caption | **No** | Splits visual evidence from its reading key |
| Payment errors, security notices, legal/OJK disclaimers, crisis text | **No** | High-Friction & Sensitive-Context Lock (`0` memes) |

### Go / No-Go "Sit It Out" Gate (Before Embedding Any Meme)
A forced meme erodes trust faster than no meme. Density budgets are ceilings, never quotas; ship `0` memes for a section if any check fails:
1. **Format understood:** Origin and connotation fit cleanly with zero explanation.
2. **In-group specificity:** Hits a genuine pain point for *this* audience/topic (works even without the brand or doc title), not generic decoration.
3. **Held-silence fit:** Zero caption echo and zero announcing lead-in filler.
4. **Safety & license clear:** Outside Calm Literal zones; commercial routes cleared via `--commercial-safe`.

### Deliverable Density Budgets

| Deliverable Type | Target Memes | Spacing Rule |
| :--- | :---: | :--- |
| Short README / 1-page note | **1 to 2** | Intro/pain hook or closing beat only |
| Multi-page PDF / study guide (5 to 8 pages) | **3 to 5** | Roughly 1 every 1 to 2 pages; leave breather pages image-free |
| Slide deck (10 to 15 slides) | **3 to 5** | Mix 1-beat divider slides and corner reactions; never crowd data charts |
| Landing page / web app | **1 to 3** | Empty states, 404, FAQ or changelog aside only; keep checkout and pricing tables clean |

---

## 2. Universal Embedding & Anti-Slop Rules

1. **CDN URLs & selector check:** Always query `node scripts/select-meme.mjs` (or Section 6 fallback) and verify `Use:`, `Avoid:` (`avoid_when`), `audience`, and `dimensions`. Embed `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...` URLs only; never embed local paths, Google Drive links, or `[Insert meme]` placeholders, and never repeat the same meme ID or subject in one deliverable. On standalone HTML/PDF `<img>` embeds, omit `loading="lazy"` and attach the 1-line native `onerror` fallback to `raw.githubusercontent.com` (use React `onError` in strict-CSP web apps; leave Markdown Section 4.1 `<img>` examples without `onerror`). When working from an existing local file, save the output beside it as `<name>-memefied.<ext>` unless explicitly asked to edit in place, and report the exact output path.
2. **Respect `max_display`:**
   - `"card"` / `macro_template`: `180 to 260px` wide in docs/PDFs (`320 to 420px` on dedicated reaction slides/web cards) so embedded text stays sharp.
   - `"inline-only"` (`width < 350px`): `120 to 170px` wide as a borderless corner sticker or compact inline beat so it never upscales blurrily.
3. **Zero side-context or wrapper widgets:** Never wrap a meme inside a `[thumbnail + ALL-CAPS badge + commentary]` card, dashed box, or caption blurb. Always include exact manifest `alt_text` and leave visible captions absent.
4. **Commercial license check:** Most pop-culture entries carry `license_status: "editorial_noncommercial"`. Paid or commercial brand deliverables must also avoid copyrighted characters, **trademarked catchphrases**, and **real or AI-generated person/celebrity lookalikes** (right-of-publicity risk); never treat an AI lookalike as a workaround for `--commercial-safe`. Pass `--commercial-safe` to `select-meme.mjs` or stick to original visuals.
5. **Quiet chrome & host-UI deferral:** When generating a standalone PDF, slide deck, or HTML doc from scratch, keep surrounding page chrome quiet (matte neutral background, clean readable typography, hairline dividers, at most one restrained accent color, zero neon/purple gradients, and zero decorative emoji badges on headings) so the bare memes provide the visual pop cleanly. When working inside an existing app or alongside a UI design skill, defer all layout, palette, and component styling to the host codebase or UI skill — `memefied` edits copy slots and bare memes only.

---

## 3. Three Visual Rhythm Archetypes (Replace Single-Template Sameness)

Vary placement across a multi-page deliverable instead of centering every meme as an identical full-row break:

1. **Archetype A: Inline Beat Drop (`180 to 260px`, left-aligned):** Drops directly beneath the exact setup sentence or bullet inside a Chromium-safe `.meme-beat` container. Best for PDFs, study guides, and Markdown docs.
2. **Archetype B: Borderless Corner / Margin Sticker (`120 to 170px`, right-floated):** Floats cleanly beside a short bullet list or callout paragraph (`float: right; margin: 0 0 0.75rem 1rem;` inside `display: flow-root; break-inside: avoid;`). Ideal for `inline-only` images or compact `reaction_frame`s in study guides, READMEs, and slides.
3. **Archetype C: Transition / Curtain-Call Beat (`200 to 280px` doc closer; `320 to 420px` slide divider):** Standalone breather reaction at a major chapter pivot or the very end of a deliverable, spaced at least 1 to 2 pages apart from centered beats.

---

## 4. Format-by-Format Guidelines

### 1. Markdown, READMEs & Technical Docs
- Place `1 to 2` memes only in Overlay Zones (intro pain hook, TL;DR aside, or closing beat), never inside code blocks, CLI tables, or warnings.
- **Sized HTML in Markdown** (prevents oversized vertical bloat while preserving aspect ratio):
  ```html
  <img src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-is-this-ragebait.jpg" alt="Tabby cat resting its chin on one paw in calm skepticism with caption is this ragebait?" width="240" />
  ```
  *(Use `width="150"` to `180` for `max_display: "inline-only"` entries, or plain `![alt](url)` when HTML tags are stripped.)*

### 2. PDFs & Reports (HTML-to-PDF / Typst / LaTeX / Pandoc)
- Keep charts, tables, citations, formulas, and executive numbers untouched in Protected Zones.
- **Chromium-safe anti-orphan lock:** Standalone `break-before: avoid` on images often fails in Chromium Blink print rendering, and `break-inside: avoid` breaks inside `flex` or `grid` containers. Group the **immediately preceding setup line or bullet** AND the bare `<figure>` inside a block-level `.meme-beat` container outside flex/grid ancestors, and print with `printBackground: true` and `preferCSSPageSize: true`:
  ```html
  <style>
    @page { size: A4; margin: 16mm; }
    @media print {
      body { display: block !important; height: auto !important; overflow: visible !important; }
      .meme-beat { display: block; break-inside: avoid; page-break-inside: avoid; overflow: visible; }
      .meme-sticker-row { display: flow-root; break-inside: avoid; page-break-inside: avoid; overflow: visible; }
    }
  </style>

  <!-- Archetype A: Inline Beat Drop -->
  <div class="meme-beat">
    <p style="margin-bottom: 0.35rem;">Urutan dampak defisit anggaran (Sering Keluar di UAS): (1) Menurunkan penawaran dana pinjaman → (2) Memicu naiknya suku bunga → (3) Meng-crowd out investasi swasta.</p>
    <figure style="margin: 0.3rem 0 1rem; text-align: left;">
      <img
        src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/hamster-sip-sya-catat.jpg"
        alt="Cartoon hamster furiously jotting notes on a small notepad with bold caption SIP SYA CATAT"
        style="width: 210px; height: auto; border-radius: 6px; display: block;"
        onerror="this.onerror=null;this.src=this.src.replace('https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/','https://raw.githubusercontent.com/svtrhub/memefied/main/')"
      />
    </figure>
  </div>

  <!-- Archetype B: Borderless Corner Sticker -->
  <div class="meme-sticker-row" style="margin: 0.5rem 0 1rem;">
    <img
      src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-ingpo-diterima.jpg"
      alt="Blurry tuxedo cat giving an oversized yellow thumbs-up emoji with caption INGPO DITERIMA"
      style="float: right; width: 145px; height: auto; margin: 0 0 0.5rem 1rem; border-radius: 6px;"
      onerror="this.onerror=null;this.src=this.src.replace('https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/','https://raw.githubusercontent.com/svtrhub/memefied/main/')"
    />
    <p><strong>Checklist H-1:</strong> Pastikan rumus IHK Laspeyres, identitas S = I + NCO, dan kurva AD-AS sudah nempel sebelum tidur.</p>
  </div>
  ```

### 3. Slide Decks (Reveal.js / Slidev / Marp / PPTX-HTML)
- Use memes as 1-beat opener/transition slides (`320 to 420px`) or corner reactions (`120 to 180px`) beside 1 to 2 crisp bullet takeaways.
- Never let a meme overlap or crowd data charts, formulas, or key metrics.

### 4. Landing Pages & Web Apps (React / Next.js / Static HTML)
- **Best high-ROI slots:** Empty states, 404 pages, non-critical changelog cards, and FAQ asides, while keeping checkout flows, pricing math, legal footers, and accessibility landmarks 100% clear.
- Copy exact `width` and `height` from `select-meme.mjs` (`dimensions`) and exact `alt_text` to prevent Cumulative Layout Shift (CLS). Omit `loading="lazy"` on standalone HTML articles/reports (`loading="lazy"` is optional only for heavy below-the-fold web apps):
  ```html
  <img
    src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-gacor-shaka.jpg"
    alt="Wide-eyed happy tabby cat smiling with a yellow shaka hand emoji in the corner"
    width="360"
    height="337"
    style="max-width: 100%; height: auto;"
  />
  ```
  *(In strict-CSP / React web apps, avoid inline HTML `onerror="..."` attributes and use a React `onError` prop that swaps `https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/` to `https://raw.githubusercontent.com/svtrhub/memefied/main/`.)*
- Keep `--unhinged` memes off public-facing commercial routes unless explicitly requested for an internal or friend-group app.

### 5. Short-Form Social Posts (X / LinkedIn / Reddit / IG & Threads)

| Platform | Meme Shape | Guardrail |
| :--- | :--- | :--- |
| **X / Twitter** | Pithy 1–2 line reactive setup + bare meme | Fast deadpan; zero thread padding or announcing lead-ins |
| **LinkedIn** | Work/industry in-group humor (`1` meme max) | Classic-only, witty not edgy; pair with concrete substance |
| **Reddit** | Subreddit-native, hyper-specific in-group framing | Participate genuinely; zero brand broadcasting or promo hooks |
| **Instagram / Threads** | Compact macro or clean reaction beat | Keep carousels 1-beat per frame; honor `max_display` width |

---

## 5. Post-Render Visual Gate

Verify five checks on rendered output before shipping:
1. **Zero orphaned reactions:** Inspect every PDF page break to confirm no meme sits alone at the top of a page detached from its setup line.
2. **Legible sizing:** Confirm embedded caption text in `macro_template` memes reads cleanly at render width and `inline-only` assets are not upscaled blurrily.
3. **Zero wrapper slop:** Confirm every meme stands bare (no borders, badges, dashed boxes, or explanatory side-captions) and does not echo its own caption in prose.
4. **Clear layout:** Confirm zero overlap or awkward wrapping against charts, data tables, buttons, and WCAG landmarks.
5. **Images actually load:** Confirm every embedded `<img>` resolves (`complete && naturalWidth > 0` in browser/headless check or HTTP 200), not stalled on cold CDN cache.
