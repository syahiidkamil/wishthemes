---
version: alpha
name: Social Reels Template
description: A 9:16 vertical short-video template pack and deterministic 30 fps screening room for Rindle Stoneware, an invented small-batch ceramic studio in Nelson, New Zealand. Three distinct reel structures (product teaser, kinetic type tip, and before-and-after how-to) driven by window.renderAt(reelId, seconds), with platform safe-area guides and a standalone looping parts library.

colors:
  bg: "#111110"
  on-bg: "#F2EFE9"
  surface: "#1A1917"
  on-surface: "#F2EFE9"
  surface-2: "#23221F"
  on-surface-2: "#F2EFE9"
  line: "#2D2C28"
  line-strong: "#46443F"
  ink: "#F2EFE9"
  ink-2: "#B8B3A9"
  ink-3: "#959086"
  accent: "#A6C85A"
  on-accent: "#13160B"
  accent-soft: "#262E19"
  on-accent-soft: "#CBE48A"
  danger: "#F07864"
  on-danger: "#1A0B08"
  focus: "#A6C85A"
  reel-dark: "#141311"
  on-reel-dark: "#F4EFE6"
  reel-bone: "#F4EFE6"
  on-reel-bone: "#171614"
  reel-clay: "#D8CBB8"
  reel-ink: "#171614"
  reel-ink-2: "#524E47"
  reel-terracotta: "#C96A42"
  reel-moss: "#8AA384"

typography:
  reel-display:
    fontFamily: "Spectral, Georgia, Times New Roman, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 57px
    letterSpacing: -0.025em
  section-title:
    fontFamily: "Outfit, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.02em
  reel-caption:
    fontFamily: "Outfit, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: -0.01em
  panel-title:
    fontFamily: "Outfit, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.01em
  body:
    fontFamily: "Outfit, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  control:
    fontFamily: "Outfit, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  timecode:
    fontFamily: "Fira Code, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  overline:
    fontFamily: "Fira Code, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 15px
    letterSpacing: 0.08em

rounded:
  sm: 6px
  md: 10px
  lg: 14px
  reel: 18px
  pill: 999px

spacing:
  gutter: 24px
  stage-gap: 32px
  card-pad: 18px
  dock-pad: 14px
  mobile-gutter: 14px

layout:
  topbar-h: 56px
  stage-max: 1200px
  reel-logical-w: 540px
  reel-logical-h: 960px
  reel-export-w: 1080px
  reel-export-h: 1920px
  inspector-w: 356px
  single-col-below: 720px

components:
  switcher:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
  switcher-active:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: 7px
  transport-play:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    size: 34px
  transport-dock:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
  reel-frame:
    backgroundColor: "{colors.reel-dark}"
    borderColor: "{colors.line}"
    activeBorderColor: "{colors.accent}"
    rounded: "{rounded.reel}"
  caption-box:
    backgroundColor: "{colors.reel-dark}"
    textColor: "{colors.reel-bone}"
    highlightBackground: "{colors.accent}"
    highlightText: "{colors.on-accent}"
    rounded: "{rounded.md}"
  lower-third:
    backgroundColor: "{colors.reel-dark}"
    textColor: "{colors.reel-bone}"
    accentBar: "{colors.accent}"
    rounded: "{rounded.md}"
  focus-ring:
    color: "{colors.focus}"
    width: 2px
    offset: 2px
---

# design.md: Rindle Stoneware, Social Reels Template

This document records the design logic, reference study, colour tokens, typography, deterministic timing contract, and imagery direction for the `social-reels-template` theme. `index.html` is the self-contained player and three-reel screening room; `components.html` is the standalone looping parts library; `export.md` gives exact Playwright and ffmpeg commands; `PHOTOS.md` credits every photograph.

## Intent

This is the first theme in the Motion category. It models a real vertical short-form video pack built for **Rindle Stoneware** (`rindle.example`, `@rindlestoneware`), an invented small-batch reduction-fired ceramic workshop in Nelson, New Zealand.

Short-form brand video fails when it behaves like a static web poster stretched to 9:16. Real consumer brand reels obey four structural rules:

1. **A hook in the first second.** Each reel opens with a concrete visual and typographic claim before 1.2s (`Fired 38 hours in iron & ash.`, `3 tests before you buy stoneware.`, `1.2 kg raw clay to tableware.`).
2. **A muted-first caption track inside the universal safe zone.** Every spoken line is real DOM text anchored above the bottom 670px platform UI stack and left of the 180px right-hand engagement column.
3. **Paced cuts every 2 to 4 seconds.** No visual stays static past 3 seconds: gentle Ken Burns scale drift, horizontal wipes, vertical pushes, active word highlighting, and a live before-and-after wipe keep the frame moving.
4. **A crisp end card with a single call to action.** The final 2.0 to 2.4 seconds land on one action (`rindle.example/batch-14`, `Bookmark guide`, `rindle.example/visit`) and loop cleanly back to frame 0.

## Research and references

Nine live motion and reels pages were inspected via headless capture (`gitignored/agy-motion/refs/`) before design decisions were locked.

| Source | The one pattern taken | How this theme changes it |
|---|---|---|
| Jitter templates (`https://jitter.video/templates/`) | Quiet gallery framing where motion canvases sit on a neutral mat without decorative page noise | Replaced the light gallery ground with a screening-room charcoal mat so dark and bone-linen ceramic reels both hold high contrast |
| Jitter social media (`https://jitter.video/templates/social-media/`) | Pairing tight editorial display headlines with full-bleed product photography inside vertical frames | Replaced generic promo offers with real kiln specs (`1,260°C`, `395 g`, `42 pieces`) for one specific ceramic studio |
| Jitter video titles (`https://jitter.video/templates/video-titles/`) | Masked line-by-line rise over vertical photography | Set lines in Spectral serif with italic accents and exposed the exact `easeOutCubic(seg(t, a, b))` formula in `components.html` |
| Remotion Player docs (`https://www.remotion.dev/docs/player/player`) | Explicit deterministic composition contract (`fps: 30`, `durationInFrames`, `1080x1920`, keyboard Space play/pause) | Implemented pure vanilla JS `window.renderAt(reelId, seconds)` plus `?export=<reelId>` mode with zero build step or framework |
| Remotion Showcase (`https://www.remotion.dev/showcase`) | Short structured breakdown beneath previews explaining what each video composition does | Added interactive clickable beat cue sheets below the fold that jump the screening stage directly to each cut |
| Envato Elements Reels (`https://elements.envato.com/video-templates/instagram+reels`) | Multi-frame horizontal staging of vertical 9:16 reels side by side so buyers judge pack cohesion at a glance | Reduced noisy neon flyer graphics to three distinct, calm brand structures staged cleanly in the first 1440 x 900 viewport |
| Canva Instagram Reels (`https://www.canva.com/instagram-reels/templates/`) | Placing primary typography in the upper-middle safe zone so native bottom captions never collide | Added a live Safe Area toggle rendering exact 1080 x 1920 Instagram Reels and TikTok boundary masks directly over every reel |
| Motion Array AE (`https://motionarray.com/browse/after-effects-templates/`) | Dark editing-suite ground with high-contrast studio accent and clear transition taxonomy (Whip Pan, Lower Thirds, Titles) | Calmed neon chartreuse down to an organic celadon-lime (`#A6C85A`) that harmonizes with stoneware glazes and stays rare |

- **Looked at, nothing taken:** Rive Marketplace (`https://rive.app/community/`), LottieFiles Social Media (`https://lottiefiles.com/free-animations/social-media`), and CapCut Templates (`https://www.capcut.com/templates`). Rive and LottieFiles lean heavily on character mascot illustrations; CapCut's landing directory was dominated by promo banners and category tiles rather than editorial brand reels.
- **Could not research:** `https://motionarray.com/browse/after-effects-templates/instagram-reels/` returned HTTP 404 and was skipped; the parent After Effects template directory was captured instead.

## Decisions, runner-ups, and tells

- **Brand:** Rindle Stoneware (Nelson, New Zealand; NZD). *Runner-up:* a cold-pressed olive oil brand. Olive oil lost because stoneware provides a genuine physical transformation (wet grey wheel clay to 1,260°C speckled glaze) for the Before & After reel with zero visible third-party bottle labels. Name checked via web search; no active commercial stoneware brand found.
- **Shell:** Dark warm-charcoal screening room (`#111110`) with a 56px top bar, three side-by-side 9:16 frames, and a single 64px transport dock inside the first 900px viewport. *Runner-up:* a light gallery mat like Jitter. Lost because dark studio surfaces match real NLE suites (DaVinci Resolve, Premiere, After Effects) and let both moody product reels and the bright bone-linen kinetic reel stand apart without fake drop shadows.
- **Accent:** Organic celadon-lime (`#A6C85A`), using the catalog's unused lime hue family while avoiding neon gaming clichés. *Runner-up:* burnt terracotta orange. Lost because seven existing WishThemes already use orange accents.
- **Type:** `Outfit` (UI and reel captions), `Spectral` (reel display headlines), and `Fira Code` (timecodes, frame counters, easing values). None are used elsewhere in the catalog. *Runner-up:* `Golos Text`, which failed `tabular-figures.mjs` with 2px bold digit drift.

### Tells table

| What a generated version would contain | What this theme does instead |
|---|---|
| Generic "Elevate your brand" marketing reels with stock rocket icons | One specific workshop (Rindle Stoneware, Nelson) with kiln temperatures (`1,260°C`, Cone 9), vessel weights (`395 g`), and numbered batch counts (`42 pieces`) |
| CSS `@keyframes` animations that cannot be seeked or exported frame by frame | One pure mathematical function `window.renderAt(reelId, seconds)` computing every clip-path, transform, progress fill, and active caption word from `seconds` |
| Captions placed at the very bottom edge where Instagram and TikTok UI cover them | Every caption, lower third, and CTA sits inside the measured 836 x 980px universal safe box, verifiable live with the Safe Area overlay toggle |
| Drawn geometric blobs standing in for product footage | Nine cohesive CC0 studio photographs of real stoneware vessels and potter hands on the wheel |
| Glitch RGB split forced into a craft brand | Six restrained transitions (wipe, push, mask reveal, zoom through, morph, whip pan); glitch intentionally omitted and documented |

## Colour

The screening room stays strictly neutral warm graphite (`#111110`, `#1A1917`, `#23221F`) so the brand colours inside the three reels carry the visual identity. Celadon-lime (`#A6C85A`) is reserved for the play button, playhead thumb, active reel border, active cue highlight, and active caption word. Inside the reels, Rindle Stoneware uses kiln charcoal (`#141311`), warm bone linen (`#F4EFE6`), raw clay (`#D8CBB8`), and terracotta (`#C96A42`).

### Measured contrast

Measured from the CSS tokens with `wishthemes-taste/scripts/contrast.mjs`:

| Text | Ground | Ratio |
|---|---|---|
| `ink` (`#F2EFE9`) | `bg` (`#111110`) | 16.46:1 |
| `ink` (`#F2EFE9`) | `surface` (`#1A1917`) | 15.31:1 |
| `ink-2` (`#B8B3A9`) | `surface` (`#1A1917`) | 8.42:1 |
| `ink-3` (`#959086`) | `bg` (`#111110`) | 5.95:1 |
| `ink-3` (`#959086`) | `surface` (`#1A1917`) | 5.53:1 |
| `ink-3` (`#959086`) | `surface-2` (`#23221F`) | 5.01:1 |
| `accent` (`#A6C85A`) | `bg` (`#111110`) | 9.92:1 |
| `accent` (`#A6C85A`) | `surface` (`#1A1917`) | 9.23:1 |
| `on-accent` (`#13160B`) | `accent` (`#A6C85A`) | 9.61:1 |
| `on-accent-soft` (`#CBE48A`) | `accent-soft` (`#262E19`) | 10.09:1 |
| `reel-ink` (`#171614`) | `reel-bone` (`#F4EFE6`) | 15.79:1 |
| `reel-ink-2` (`#524E47`) | `reel-bone` (`#F4EFE6`) | 7.22:1 |
| `reel-bone` (`#F4EFE6`) | `reel-dark` (`#141311`) | 16.21:1 |
| `danger` (`#F07864`) | `surface` (`#1A1917`) | 6.34:1 |
| `on-danger` (`#1A0B08`) | `danger` (`#F07864`) | 6.92:1 |

Every text pair exceeds 5.0:1. Text sitting over photographs inside Reels 01 and 03 uses either an 86% top gradient scrim or a solid `rgba(17, 16, 14, 0.84)` plate so legibility holds across bright glazes and pale walls.

## Typography

Loaded in one Google Fonts `<link>`:

- **Outfit** (400, 500, 600, 700): player UI, section headings, lower thirds, and caption tracks. Measured with `tabular-figures.mjs`: `spreadTabular: 0`, identical digit width at 400 and 700 (`59px` at 100px).
- **Spectral** (400, 500, italic 400): editorial display headlines and end-card titles inside the reels.
- **Fira Code** (400, 500, 600): timecode (`00:02.12`), frame readout (`F072 / 360`), spec chips, safe-zone pixel labels, and copyable easing curves. Measured with `tabular-figures.mjs`: `spreadDefault: 0`, `spreadTabular: 0`.

## Layout and deterministic timing

Each reel renders in a fixed logical coordinate space of `540 x 960` px (exact half-scale of `1080 x 1920`) and scales to fit its viewport container via `ResizeObserver` and CSS `transform: scale(...)`. That preserves exact typographic wraps and safe-zone coordinates at every screen width from 360px to 1920px, while exporting at `deviceScaleFactor: 2` produces native 1080 x 1920 pixel PNG frames.

### Deterministic API

Every reel is driven by `window.renderAt(reelId, seconds)`:

- `reel-drop` (12.0s, 360 frames): Hook (0.0–1.5s), Iron-Slip Teapot (1.5–4.9s), Oak Table Mug (4.9–7.7s), 42 Numbered Vessels meter (7.7–9.8s), End Card (9.8–12.0s).
- `reel-tip` (10.0s, 300 frames): Hook (0.0–1.3s), Beat 01 Tap the rim (1.3–3.4s), Beat 02 Check the raw foot (3.4–6.4s), Beat 03 Weigh in one hand (6.4–8.2s), End Card (8.2–10.0s).
- `reel-process` (14.0s, 420 frames): Hook wheel spin (0.0–1.6s), Step 01 Center & pull (1.6–4.6s), Step 02 Leather-hard trim (4.6–7.5s), Step 03 Live Before & After split wipe (7.5–11.6s), End Card (11.6–14.0s).

### MP4 export

Opening `index.html?export=<reelId>` hides all player chrome and mounts only the borderless `540 x 960` reel canvas at `(0, 0)`. A Playwright script steps `f` from `0` to `totalFrames - 1`, calls `window.renderAt(reelId, f / 30)` at `deviceScaleFactor: 2`, captures `frame_0000.png` through `frame_0359.png`, and encodes with `ffmpeg -framerate 30 -i frame_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 out.mp4`. Full runnable script and commands live in `export.md`.

## Elevation, shape, and motion

Cards sit flat on `surface` (`#1A1917`) with 1px `#2D2C28` hairlines and 14px radii. Only the 9:16 reel frames carry a soft ambient grounding shadow (`0 24px 56px rgba(0,0,0,0.52)`). Motion curves inside the reels and `components.html` follow three core easings:

- Entrances and mask rises: `cubic-bezier(0.22, 1, 0.36, 1)` (`easeOutCubic`, 340–480ms).
- Wipes and end-card curtains: `cubic-bezier(0.76, 0, 0.24, 1)` (`easeInOutQuart`, 450–500ms).
- Fast whip pans: `cubic-bezier(0.83, 0, 0.17, 1)` (280ms).

Under `prefers-reduced-motion: reduce`, `index.html` autoplays nothing and displays all three reels statically at their signature keyframes (`2.40s`, `4.80s`, `9.40s`) with full captions visible; `components.html` pauses every looping specimen on an illustrative mid-motion frame.

## Imagery

Nine CC0 1.0 studio photographs from Openverse (rawpixel public domain collection and StockSnap), all with natural daylight or warm studio side light, matte earthy ceramic surfaces, zero visible trademarks, and zero recognisable faces (hands at the wheel only). Every file is converted to WebP quality 80 and sits flat in the theme folder (`402.5 KB` total across all 9 files):

- Finished stoneware: `photo-iron-teapot.webp`, `photo-oak-mug.webp`, `photo-celadon-vessels.webp`, `photo-kiln-shelves.webp`, `photo-teacup-stack.webp`.
- Wheel-throwing and raw clay process: `photo-wheel-overhead.webp`, `photo-wheel-pull.webp`, `photo-wheel-trim.webp`, `photo-raw-wheel-bw.webp`.

To replace the imagery for another consumer brand, swap the nine `photo-*.webp` files keeping minimum 660px width (960–1024px recommended) so 1080 x 1920 exports remain sharp.

## Components

`components.html` documents 22 standalone looping motion parts across six groups:

1. **Transitions (6):** Horizontal Wipe, Vertical Push, Mask Reveal, Zoom Through, Shape Morph, Whip Pan.
2. **Caption styles (3):** Active Word Highlight, Scrim Pill Subtitle, Editorial Serif Caption.
3. **Kinetic type presets (4):** Staggered Line Mask Rise, Tracking Pull, Numeric Beat Stamp, Vertical Word Roll.
4. **Lower thirds (3):** Product Spec Bar, Process Step Lower Third, Location & Batch Tag.
5. **Progress bars and stickers (4):** 4-Segment Beat Progress, Batch Meter Bar, Bookmark CTA Sticker, Live Status / Batch Sticker.
6. **End cards (3):** Dark Drop End Card, Light Editorial End Card, Workshop Visit End Card.

Every card displays its exact timing curve and duration with a working Copy button.

## Responsive behaviour

- **1161px and up:** Three 356 x 632px reels staged side by side above the transport dock inside the first 900px viewport.
- **961px to 1160px:** Three flexible 9:16 reels scale smoothly via `ResizeObserver`.
- **721px to 960px:** Top bar wraps cleanly so the reel switcher spans full width; single-reel inspector stacks below the canvas.
- **720px and below (including 360px and 390px):** Reels stack cleanly into one centered column (`max-width: 332px`), transport controls wrap without clipping, and cue-sheet/spec grids collapse to one column with `min-width: 0` so page horizontal overflow is strictly `0px`.

## Accessibility

- Single `<h1>`, `header`, `nav`, `main`, `aside`, and `footer` landmarks, plus a skip link to `#stage`.
- Full keyboard support: `Space` plays or pauses, `Left` and `Right` arrows step 1 frame at 30 fps, `Home` jumps to frame 0, `S` toggles the Safe Area overlay, and `Enter` on a focused reel switches between triptych and single-reel focus mode.
- Visible 2px celadon-lime focus rings with 2px offset.
- ARIA roles and states: `role="tablist"` / `aria-selected` on the switcher, `role="switch"` / `aria-checked` on Safe Area, `aria-pressed` on Loop and Pause All Loops.

## Do and don't

- Do drive every reel visual property from `seconds` inside `window.renderAt(reelId, seconds)` so browser playback, scrubbing, and MP4 frame capture match to the pixel.
- Do keep all text, lower thirds, captions, and CTAs inside the 836 x 980px universal safe box.
- Don't move reel animations into unseekable CSS `@keyframes` inside `index.html`.
- Don't add a second neon accent, fake phone bezel mockups, or baked-in text inside photographs.
- Don't use em dashes anywhere in visible copy, captions, or docs.
