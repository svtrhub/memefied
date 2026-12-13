# Deliverable Guides (Lightweight Embedding & Placement)

Load this reference when embedding memes from `assets/manifest.json` into specific output formats.

## Universal Embedding Rules

1. **CDN URLs only:** Always embed memes using the entry's `url` field (`https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/...`). Never embed local disk paths or Google Drive links.
2. **Respect `max_display`:**
   - `"card"` / `macro_template` — size at `180–280px` in docs/PDFs (up to `480px` on dedicated reaction slides/web cards) so embedded text stays readable—never squish captioned memes into ~90px thumbnails.
   - `"inline-only"` (`width < 350px`) — keep compact (`140–200px` wide) as an inline reaction or borderless corner sticker so it never upscales blurrily.
3. **One meme per section or slide max.** Leave breathing room; skip a slot rather than forcing an average match.
4. **Always include `alt_text`:** Copy the manifest entry's `alt_text`. Leave visible captions absent—never explain the meme.
5. **Commercial license check:** Most pop-culture entries carry `license_status: "editorial_noncommercial"`. For paid ads, commercial products, or public brand campaigns, run `select-meme.mjs --commercial-safe` or flag the licensing caveat to the user.

### Anti-Slop Placement Rules

1. **No side-context or wrapper widgets:** Never wrap a meme inside a side-by-side `[thumbnail + ALL-CAPS badge + 2-line commentary]` card, dashed box, or callout text that re-summarizes the section above. The image stands bare.
2. **Setup → Bare Reaction → Move On:** Drop the bare meme immediately after the specific sentence, formula, or bullet it reacts to, and let silence deliver the punchline.
3. **Pacing over quotas:** In a 5–8 page doc or PDF, **3–5 sharp hits total** beat 8 predictable stamps. Skip sections where a joke feels forced.
4. **Anti-orphan pagination:** Keep the meme glued to the preceding setup line (`break-before: avoid` and `break-inside: avoid`) so a reaction never detaches onto the top of the next page.
5. **Varied visual rhythm:** Alternate between bare left/center breaks, borderless floated margin stickers, and a clean closing beat instead of repeating one container template everywhere.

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
- Place 3–5 bare memes total across a multi-page report—no side-by-side explainer cards, no pill badges, and no dashed wrapper boxes.
- Glue each bare `<figure>` to its setup beat using `break-before: avoid; break-inside: avoid;` so reactions never orphan onto the top of the next page:
  ```html
  <p style="margin-bottom: 0.4rem;">
    Urutan dampak defisit anggaran (1 → 2 → 3): menurunkan penawaran dana pinjaman → menaikkan suku bunga → crowding out investasi swasta.
  </p>
  <figure style="margin: 0.35rem 0 1rem; break-before: avoid; break-inside: avoid; text-align: left;">
    <img
      src="https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets/meme-approved/meme-classic/hamster-sip-sya-catat.jpg"
      alt="Cartoon hamster furiously jotting notes on a small notepad with bold caption SIP SYA CATAT"
      style="width: 210px; height: auto; border-radius: 6px; display: block;"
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
