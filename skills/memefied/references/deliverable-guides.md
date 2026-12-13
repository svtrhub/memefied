# Deliverable Guides (Lightweight Embedding & Placement)

Load this reference when embedding memes from `assets/manifest.json` into specific output formats.

## Universal Embedding Rules

1. **CDN URLs only:** Always embed memes using the entry's `url` field (`https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`). Never embed local disk paths or Google Drive links.
2. **Respect `max_display`:**
   - `"card"` — safe up to standard content width (max ~480–560px in docs/web, or half-slide).
   - `"inline-only"` (`width < 350px`) — keep compact (`<= 240px` wide) as an inline reaction or corner badge so it never upscales blurrily.
3. **One meme per section or slide max.** Leave breathing room; skip a slot rather than forcing an average match.
4. **Always include `alt_text`:** Copy the manifest entry's `alt_text`. Keep visible captions short or omit them completely—never explain the meme.
5. **Commercial license check:** Most pop-culture entries carry `license_status: "editorial_noncommercial"`. For paid ads, commercial products, or public brand campaigns, run `select-meme.mjs --commercial-safe` or flag the licensing caveat to the user.

---

## Format-by-Format Guidelines

### 1. Markdown, READMEs & Technical Docs
- Place memes only in **Overlay Zones** (intro hook, section transition, TL;DR aside, or celebratory wrap-up)—never inside code blocks, API specs, or critical warnings.
- **Plain Markdown:**
  ```markdown
  ![Tabby cat resting its chin on one paw in calm skepticism with caption is this ragebait?](https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-is-this-ragebait.jpg)
  ```
- **Sized HTML in Markdown** (recommended to keep docs scannable without giant vertical bloat):
  ```html
  <img src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-is-this-ragebait.jpg" alt="Tabby cat resting its chin on one paw in calm skepticism with caption is this ragebait?" width="320" />
  ```
  *(Use `width="180"`–`220"` for `max_display: "inline-only"` entries.)*

### 2. PDFs & Reports (HTML-to-PDF / Typst / LaTeX / Pandoc)
- Keep charts, tables, citations, and executive numbers untouched in Protected Zones.
- Place at most one meme on section divider pages, appendix breaks, or margin callouts.
- Always set explicit CSS constraints so pagination never splits a meme from its section:
  ```html
  <figure style="margin: 1rem 0; break-inside: avoid; text-align: left;">
    <img
      src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/hamster-sip-sya-catat.jpg"
      alt="Cartoon hamster furiously jotting notes on a small notepad with bold caption SIP SYA CATAT"
      style="max-width: 280px; height: auto; border-radius: 6px;"
    />
  </figure>
  ```

### 3. Slide Decks (Reveal.js / Slidev / Marp / PPTX-HTML)
- **Role:** Use memes as 1-beat opener/transition slides, "before we look at the ugly numbers" tension breakers, or corner reactions alongside 1–2 short bullet takeaways.
- Never let a meme overlap or crowd data charts, formulas, or key metrics.
- Keep `card` memes `max-width: 360px` on content slides (up to `480px` on dedicated reaction slides); keep `inline-only` memes `<= 200px` in a corner or beside a bullet.

### 4. Landing Pages & Web Apps (React / Next.js / Static HTML)
- **Best high-ROI slots:** Empty states, 404 pages, loading/success feedback, FAQ/pricing asides, and changelog cards—while keeping checkout flows, pricing math, legal footers, and accessibility landmarks 100% clear.
- Use standard responsive `<img>` tags with `loading="lazy"`, explicit `width`/`height` (from `dimensions` in `manifest.json` to prevent CLS), and descriptive `alt`:
  ```html
  <img
    src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/cat-gacor-shaka.jpg"
    alt="Wide-eyed happy tabby cat smiling with a yellow shaka hand emoji in the corner"
    width="360"
    height="337"
    loading="lazy"
    style="max-width: 100%; height: auto;"
  />
  ```
- Avoid placing unhinged/profane memes on public-facing web routes unless the user explicitly requested `/memefied --unhinged` for an internal or friend-group app.
