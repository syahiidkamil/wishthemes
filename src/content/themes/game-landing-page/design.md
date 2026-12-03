---
version: alpha
name: Game Landing Page (Lee Wave)
description: The marketing site of an invented long-distance soaring game, flown solo or with three friends. Charcoal blue-black ground, one signal yellow, square corners, a condensed display face in capitals over wide mountain photographs, and screenshots built as real photographs under an HTML flight display.

colors:
  ground: "#0B0F14"
  on-ground: "#E9EEF3"
  surface: "#121820"
  on-surface: "#E9EEF3"
  surface-raised: "#19212C"
  on-surface-raised: "#E9EEF3"
  line: "#263241"
  line-strong: "#3A4757"
  ink: "#E9EEF3"
  ink-muted: "#A7B2BF"
  ink-faint: "#7F8B9A"
  accent: "#F5C400"
  on-accent: "#0B0F14"
  accent-hover: "#FFD53D"
  climb: "#86E0A6"
  sink: "#FF9585"
  hud-panel: "rgba(8, 12, 18, 0.7)"
  hud-ink: "#F4F7FA"
  on-hud-panel: "#F4F7FA"

typography:
  title:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(6rem, 19vw, 17.5rem)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: -0.01em
    textTransform: uppercase
  h2:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(3.25rem, 6.2vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: -0.01em
    textTransform: uppercase
  h3:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(2.125rem, 2.8vw, 2.625rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.01em
    textTransform: uppercase
  readout:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.05
    fontVariantNumeric: tabular-nums
  button:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: 1.375rem
    fontWeight: 700
    letterSpacing: 0.04em
    textTransform: uppercase
  lead:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: 0.8125rem
    fontWeight: 700
    letterSpacing: 0.14em
    textTransform: uppercase

rounded:
  none: 0px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 96px
  space-10: 128px

layout:
  container: 1296px
  gutter: "72px, 48px at 1180px and below, 20px at 760px and below"
  header-height: "72px, 64px at 760px and below"
  section-y: "128px, 112px at 1180px and below, 80px at 760px and below"
  breakpoints: "1180px, 1024px, 760px"
  photo-grade: "saturate(0.92) contrast(1.04)"
  ease-out: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  duration-reveal: 560ms
  duration-ui: 180ms

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    height: 52px
    padding: "0 26px"
    rounded: "{rounded.none}"
    typography: "{typography.button}"
  button-secondary:
    backgroundColor: "rgba(11, 15, 20, 0.5)"
    textColor: "{colors.ink}"
    border: "1px solid rgba(233, 238, 243, 0.55)"
    use: "on photographs only"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    border: "1px solid {colors.line-strong}"
  chip-hud:
    backgroundColor: "rgba(8, 12, 18, 0.8)"
    textColor: "{colors.hud-ink}"
    typography: "{typography.readout}"
  flight-display:
    backgroundColor: "{colors.hud-panel}"
    textColor: "{colors.hud-ink}"
    sizing: "container query units on .shot"
  edition-card:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.line}"
    featuredBorder: "1px solid {colors.accent}"
    padding: "32px 32px 28px"
  tab:
    height: 56px
    activeIndicator: "3px {colors.accent} under the label"
  status-tag:
    shipped: "{colors.climb} text, green outline"
    next: "{colors.on-accent} on {colors.accent}"
    planned: "{colors.ink-muted} text, {colors.line-strong} outline"
  input:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.line-strong}"
    height: 48px
    errorBorder: "{colors.sink}"
---

# Lee Wave: game landing page

## Intent

The marketing site for an invented soaring game: an engineless glider crossing a mountain range on
rising air, flown alone or with up to three friends. It has the parts a real game site has, in the
order players expect them: wishlist in the header, key art with the title and release window, four
features, a screenshot gallery, editions, system requirements, a dated roadmap with patch notes,
press quotes, a newsletter and a footer with age guidance in words.

The page sells calm and skill rather than explosions. The key art is wide and quiet, the type is
tall and loud, and the only bright colour is the yellow that marks what to press. Every number on
the page belongs to one invented world, so the page reads as one product: the Kettle Range is
41,000 km², today's task is 62.4 + 88.1 + 104.7 + 45.3 = 300.5 km, and the six screenshots are one
morning from 06:52 to 08:41 with headings, heights and climb rates that change believably.

## Colour

- **Ground `#0B0F14`**, a charcoal with a blue cast, is the page. **Surface `#121820`** holds cards,
  the patch panel and the press band; **surface-raised `#19212C`** is the toast.
- **Ink** comes in three strengths: `#E9EEF3` for headings and values, `#A7B2BF` for body copy and
  labels, `#7F8B9A` only for notes and legal lines. Faint ink passes AA on all three fills (5.55,
  5.15 and 4.68).
- **Accent `#F5C400`**, signal yellow, marks actions and the current state: the primary button, the
  active tab, the featured edition, the "Next" roadmap tag, rules under eyebrows, focus rings. Text
  on it is the ground colour (11.69:1). Never use yellow for body text on photographs.
- **Climb `#86E0A6`** and **sink `#FF9585`** exist only for flight numbers and form states: climb
  rates, the vario bar, "Shipped" tags, the success edge, the error message.
- **HUD panel `rgba(8, 12, 18, 0.7)`** sits behind every readout on a photograph.
- Photographs share one grade, `saturate(0.92) contrast(1.04)`, set as `--photo-grade`.

## Type

- **Sofia Sans Extra Condensed** (600, 700, 800) in capitals for the title, headings, buttons, tabs,
  dates, prices and every HUD readout. Tracking is tight on display sizes (-0.01em) and opened up
  on buttons (0.04em). The title runs from 6rem to 17.5rem with a line height of 0.8.
- **Atkinson Hyperlegible Next** (400, 500, 700) for everything people read. Its zero is slashed,
  which matters on a page full of 0.0, 300.5 and 7,000: no number reads as a letter.
- Labels are 0.8125rem bold capitals with 0.14em tracking, in muted ink.
- Numbers in tables, prices and readouts use tabular figures.

## Layout

- Container 1296px with a 72px gutter at desktop, 48px at 1180px and below, 20px on phones.
- Sections are 128px apart (112px, then 80px). Each section opens with a head: label and h2 on the
  left (7 columns), a lead paragraph on the right (5 columns), stacked below 1024px.
- Hero: full-bleed photograph, content bottom-left, a latest-build card bottom-right at 1440. Two
  scrims: a left-to-right darkening and a bottom fade into the ground.
- Features alternate 7/5 and 5/7 columns. Gallery: a 12-column grid, the first shot spans 8 columns
  and two rows, the other five span 4.
- Editions: three equal cards; horizontal cards (name and price left, list right) from 1024 to
  761px; stacked on phones.

## Elevation and shape

There are no shadows on the page except the toast. Depth comes from fills (ground, surface,
surface-raised), from 1px lines (`#263241`, `#3A4757` for stronger edges) and from photographs.
Every corner is square: buttons, cards, inputs, tags, dialogs.

## Motion

- Sections fade up 16px over 560ms with `cubic-bezier(0.2, 0.7, 0.2, 1)` as they enter the view,
  once. The class that hides them is only added by JavaScript, so the page reads without it.
- Photographs scale to 1.025 to 1.03 on hover over 700 to 900ms.
- Buttons, tabs and borders change over 180ms.
- Under `prefers-reduced-motion: reduce`, reveals, scaling and smooth scrolling are switched off.

## Imagery

The photographs stand in for game captures. Replace them with real captures from your build.

| Slot | File | What it should show | Shape |
| --- | --- | --- | --- |
| Hero key art | `photo-hero.webp` | The widest, calmest view of your world, horizon in the top third, dark lower half for the title | 2000 x 1045, full bleed |
| Feature 1 | `photo-sky.webp` | The sky as gameplay: clouds, lift, the wing in frame | 4:3 |
| Feature 2 | `photo-ridge.webp` | Terrain close up, a ridge to run | 4:3 |
| Feature 3 | `photo-task.webp` | Wide terrain with room top-right for the task card | 4:3 |
| Feature 4 | `photo-together.webp` | A glider in flight, kept left of centre so the roster card does not cover it | 4:3 |
| Gallery | `photo-shot-1.webp` to `photo-shot-6.webp` | Six moments from one flight; the HUD on top is HTML, so edit its numbers to match | 16:9, 1600 wide |
| Signup | `photo-signup.webp` | A single lit ridge, right half of the frame | 1920 x 1208 |

How to replace: keep the file names or change the `src` in `index.html`, keep `alt` text honest,
and keep the HUD values consistent with each other (time goes forward, altitude and heading change
together). If your own captures already include a HUD, delete the `.hud` block in each tile. The
template note under the gallery and the credit line in the footer should go once the photographs
are yours.

## Components

- **Buttons**: primary (yellow, one per view), secondary (dark fill and light outline, only on
  photographs), ghost (outline on flat fills), small (40px, header). 52px tall, display face.
- **HUD chip**: two readouts in solid panels on a feature photograph.
- **Task card and roster card**: solid panels with a yellow top rule over a feature photograph;
  below 760px they leave the photo and sit under it.
- **Screenshot tile and lightbox**: a button wrapping the shot; the lightbox is a native modal
  dialog with previous, next and close, arrow keys, Escape, and focus back on the tile.
- **Flight display**: heading tape with ticks every 5 degrees and labels every 10, airspeed and
  altitude boxes, vario with bar, turnpoint marker, task line, time and wind. Sized in `cqw`.
- **Edition card**: name, one-line pitch, price in USD, price note, includes list, button.
- **Tabs**: Minimum and Recommended requirements, roving tabindex, arrow keys, Home and End.
- **Timeline and patch panel**: dated rows with status tags; older patches in `details`.
- **Press quotes**: invented outlets in type, never as logos.
- **Signup form**: email with live validation, platform select, test invite checkbox, success panel.
- **Age note**: guidance written in words in the footer.
- **Trailer dialog** and **toast**: placeholders for a video and store links.

## Responsive behaviour

- 1180px: hero aside hides; press quotes go to two columns.
- 1024px: the header nav folds into a menu button with an Escape-closable panel; section heads,
  features, specs and roadmap stack; editions turn horizontal.
- 760px: 20px gutter, 64px header, title at clamp(5.5rem, 30vw, 9rem), full-width hero buttons,
  single-column gallery with 16:9 tiles, cards drop under their photos, footer in two columns.
- No horizontal overflow at 360, 768, 1024 or 1440 (measured).

## Accessibility

- One `h1`, landmarks, a skip link, real `alt` text, visible 2px yellow focus rings.
- Worst-pixel contrast over photographs, measured with the glyphs masked: header nav 8.55, hero
  title 4.95 (large text), eyebrow 5.72 at 1440 and 4.59 at 360, pitch 13.9, HUD chips 7.2 or more,
  gallery readouts 5.15 or more. Flat pairs: muted on ground 8.94, faint on surface 5.15, dark on
  yellow 11.69.
- Dialogs are native `dialog` elements opened with `showModal`; the lightbox announces its counter
  politely. The form sets `aria-invalid` and ties the error to the field with `aria-describedby`.
- The decorative HUD is `aria-hidden`; each tile's button carries a full label.

## Do and don't

- Do keep one yellow action per view and let the photographs be the colour.
- Do keep every number in the page true to the same world: task legs that add up, times that move
  forward, prices that match across the page.
- Do put text over a photograph on a panel or behind a scrim, then measure the brightest pixel.
- Don't round corners, add glows or gradients on buttons, or use platform or store logos; name
  platforms in words.
- Don't use yellow or green for paragraphs.
- Don't present the stand-in photographs as captures from a real game.
