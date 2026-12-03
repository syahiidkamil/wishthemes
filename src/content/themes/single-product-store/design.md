---
version: alpha
name: Single-Product Store / Nightjar
description: A single-product store for a portable rechargeable table lamp where the product is sold by its light. Aubergine dusk ground, flat cut-paper geometry, and a hard-edged yellow cone of light that clips and reveals objects on the table as you turn the dimmer.

colors:
  dusk: "#33203F"
  on-dusk: "#FBF4E4"
  night: "#241530"
  on-night: "#FBF4E4"
  light: "#FFDB5C"
  on-light: "#1F1326"
  paper: "#FBF4E4"
  on-paper: "#1F1326"
  ink: "#1F1326"
  on-ink: "#FBF4E4"
  muted-on-dusk: "#B9A9C4"
  rule-on-dusk: "#856F96"
  hairline-on-dusk: "#533C63"
  muted-on-paper: "#5A4966"
  rule-on-paper: "#D6C9B4"
  body-butter: "#F5C84B"
  on-body-butter: "#1F1326"
  body-tomato: "#E5533C"
  on-body-tomato: "#1F1326"
  body-sage: "#8FAE8B"
  on-body-sage: "#1F1326"
  body-bone: "#EDE4D0"
  on-body-bone: "#1F1326"

typography:
  headline:
    fontFamily: "'Unbounded', 'Arial Rounded MT Bold', 'Trebuchet MS', sans-serif"
    fontSize: 54px
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: -0.025em
  heading:
    fontFamily: "'Unbounded', 'Arial Rounded MT Bold', 'Trebuchet MS', sans-serif"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  figure:
    fontFamily: "'Unbounded', 'Arial Rounded MT Bold', 'Trebuchet MS', sans-serif"
    fontSize: 72px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.03em
  body:
    fontFamily: "'Onest', 'Segoe UI', 'Helvetica Neue', sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  small:
    fontFamily: "'Onest', 'Segoe UI', 'Helvetica Neue', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  none: 0px
  sheet: 6px
  circle: 999px

spacing:
  base: 8px
  space-2: 16px
  gutter: 24px
  space-4: 32px
  space-5: 48px
  space-6: 64px
  space-7: 96px
  section: 136px

layout:
  page-max: 1240px
  page-gutter: 32px
  page-gutter-mobile: 16px
  columns: 12
  header-height: 76px
  header-height-mobile: 64px
  measure: 60ch
  border-weight: 2px
  hairline-weight: 1px
  target-min: 44px
  control-height: 52px
  breakpoint-tablet: 1080px
  breakpoint-stack: 860px
  breakpoint-mobile: 768px

motion:
  cone: 260ms
  swatch: 160ms
  ui: 140ms
  sheet: 220ms
  ease-cut: "cubic-bezier(0.22, 1, 0.36, 1)"

components:
  button-primary:
    backgroundColor: "{colors.light}"
    textColor: "{colors.on-light}"
    borderColor: "{colors.light}"
    borderWidth: "{layout.border-weight}"
    typography: "{typography.small}"
    fontWeight: 700
    rounded: "{rounded.circle}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.gutter}"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    borderColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    height: "{layout.control-height}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.on-dusk}"
    borderColor: "{colors.rule-on-dusk}"
    borderWidth: "{layout.border-weight}"
    rounded: "{rounded.circle}"
    height: "{layout.target-min}"
  finish-swatch:
    size: "{layout.target-min}"
    rounded: "{rounded.circle}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-weight}"
    selectedRing: "{colors.light}"
    selectedRingOffset: 3px
  power-switch:
    backgroundColor: "{colors.dusk}"
    borderColor: "{colors.rule-on-dusk}"
    activeBorderColor: "{colors.light}"
    onBackground: "{colors.light}"
    onTextColor: "{colors.on-light}"
    offBackground: "{colors.paper}"
    offTextColor: "{colors.on-paper}"
    rounded: "{rounded.circle}"
    minHeight: "{layout.target-min}"
  dimmer-slider:
    trackHeight: "{layout.border-weight}"
    trackColor: "{colors.rule-on-dusk}"
    thumbSize: 24px
    thumbColor: "{colors.light}"
    thumbBorder: "{colors.ink}"
    rounded: "{rounded.circle}"
    stops: 4
  stop-button:
    backgroundColor: transparent
    activeBackground: "{colors.dusk}"
    activeBorder: "{colors.light}"
    activeText: "{colors.light}"
    rounded: "{rounded.sheet}"
    minHeight: "{layout.target-min}"
  lamp-stage:
    backgroundColor: "{colors.dusk}"
    apronColor: "{colors.night}"
    coneColor: "{colors.light}"
    borderColor: "{colors.hairline-on-dusk}"
    rounded: "{rounded.sheet}"
    aspectRatio: "680 / 612"
  exploded-part-row:
    backgroundColor: transparent
    activeBackground: "{colors.night}"
    badgeBorder: "{colors.rule-on-dusk}"
    activeBadgeBackground: "{colors.light}"
    activeBadgeText: "{colors.on-light}"
    dividerColor: "{colors.hairline-on-dusk}"
  paper-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    mutedColor: "{colors.muted-on-paper}"
    ruleColor: "{colors.rule-on-paper}"
    strongRuleColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "{spacing.space-6}"
  faq-item:
    borderColor: "{colors.hairline-on-dusk}"
    toggleBorder: "{colors.rule-on-dusk}"
    openToggleBackground: "{colors.light}"
    openToggleMark: "{colors.on-light}"
    minHeight: 68px
  buy-bar:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    borderColor: "{colors.rule-on-dusk}"
    position: "fixed bottom, below 768px once hero CTA scrolls out of view"
  bag-dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    mutedColor: "{colors.muted-on-paper}"
    borderColor: "{colors.ink}"
    dividerColor: "{colors.rule-on-paper}"
    rounded: "{rounded.sheet}"
    maxWidth: 460px
  focus-ring:
    colorOnDusk: "{colors.light}"
    colorOnPaper: "{colors.ink}"
    colorOnLight: "{colors.ink}"
    width: 2px
    offset: 2px
---

# design.md: Single-Product Store / Nightjar

> This file is the source of truth for the Nightjar theme. Tokens in the front matter are normative and match the `:root` custom properties in `index.html` verbatim. The prose explains why those decisions exist so an engineer rebuilding the theme in React, Vue, or another stack keeps the design idea intact.

## Overview and intent

Nightjar sells one physical object: a portable, rechargeable table lamp in four matte powder-coated finishes at €89. Because a lamp is judged by the pool of light it throws rather than by a spec checklist alone, the entire storefront is built around dusk and a single cone of light.

**The cone is the product demo.** The page opens into warm aubergine dusk (`#33203F`). On the right stands the Nightjar lamp in flat cut paper, resting on a table line. Beneath its shade pours a razor-sharp yellow paper cone (`#FFDB5C`). Five everyday table objects (a pencil, a stacked book and notebook, a ceramic cup, a pair of glasses, and a potted plant) exist in colour only inside that cone: they are clipped directly by its polygon. Switching the lamp off collapses the cone to dusk outlines; moving the four-stop dimmer widens the cone and reveals more of the table.

**Personality**: tactile, architectural, unhurried, and honest about materials and repairability. A European hardware object made with screws rather than glue, never a gadget store.

**Material grammar**: flat cut paper, circles, and cones. There is zero glow, zero blur, zero gradient, and zero drop shadow anywhere on the page. Light is represented by solid yellow paper laid over solid purple dusk, just as in a screenprint or collage.

### What must survive a rebuild

1. **The clipped cone mechanic is the signature.** Table objects must be clipped by the actual cone polygon driven from one normalized value (`--cone`), not faded in with opacity or wrapped in a radial glow.
2. **Default state is On at Stop 3.** On initial load (and in the 1440x900 thumbnail), Nightjar stands in Butter, switched on at stop 3 (`--cone: 0.76`), where the diagonal right edge of the cone slices cleanly through the potted plant. That single crop communicates the clipping mechanism before the visitor touches any control.
3. **Off means outlines only.** When switched off (`--cone: 0`), the yellow cone disappears, the lamp drops into dark outlines, and only quiet dusk outlines of the table objects remain.
4. **One shared state drives the entire page.** Picking a finish updates the hero lamp, the exploded view parts, the four-finish strip, the closing bar, the mobile sticky buy bar, and the next item added to the bag. Moving the dimmer updates the cone, the stage readout, the stop buttons, and the highlighted runtime bar in the facts band.
5. **No photographs and no icon libraries.** All imagery is flat geometric SVG drawn from the same palette tokens, and controls use typographic marks or pure CSS hairlines.

### Page order

1. Quiet 76px header (wordmark with geometric shade-and-cone mark, section links, Bag button with live count).
2. Hero: headline, lead copy, €89 price, four circular finish swatches, power switch, four-stop dimmer slider, and Add to bag CTA in 5 columns; the cut-paper lamp stage in 7 columns.
3. Three large facts on a deeper `night` band (`40 h / 9 h` with interactive runtime strip, `1.1 kg`, `IP44`).
4. Exploded view on `dusk`: five vertically separated cut-paper parts with numbered leader lines linked to an interactive component list and repair note.
5. Specification sheet on a warm `paper` sheet: a ruled 12-row table with tabular measurement values.
6. In the box, delivery and 30-day returns, and care and repair as a three-row editorial ledger.
7. Five questions on `night` using native `details` and `summary`.
8. Four-finish silhouette lineup, yellow closing callout, and footer.
9. Sticky mobile buy bar (below 768px) and accessible slide-over Bag sheet (`<dialog>`).

### Product arithmetic and state rules

- Unit price is fixed at **€89** across all four finishes (`Butter`, `Tomato`, `Sage`, `Bone`).
- EU tracked delivery is **Free**. Prices include **21% VAT**, computed from the bag subtotal as `subtotal - subtotal / 1.21` (for one lamp at €89.00, VAT included is €15.45; for two lamps at €178.00, €30.89).
- Money in the bag is written with two decimals and a thousands comma (`€89.00`, `€1,068.00`). The product name never breaks at its hyphen; a long line price wraps below it, and the checkout label (which carries the total) may wrap to two lines so the sheet never scrolls sideways at 360px.
- Bag items are grouped by finish, so a visitor can add multiple finishes in one order and adjust each finish's quantity independently.
- Dimmer stops correspond to realistic battery math for a 5,200 mAh (19.24 Wh) pack:
  - Stop 1 (`--cone: 0.38`): 30 lm, 40 h (reveals the cup and inner edge of the glasses).
  - Stop 2 (`--cone: 0.58`): 85 lm, 24 h (reveals cup, full glasses, and half of the book).
  - Stop 3 (`--cone: 0.76`, default): 160 lm, 15 h (reveals full book, cup, glasses, and half of the potted plant).
  - Stop 4 (`--cone: 1.00`): 260 lm, 9 h (widens across the full table, revealing the pencil and complete plant).

## Colour

Every text and control contrast pair is measured with the WCAG 2 formula.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `dusk` | `#33203F` | Primary warm aubergine page ground. | |
| `on-dusk` / `paper` | `#FBF4E4` | Primary text on dusk and night, opal diffuser fill, spec sheet and bag surface. | 13.5:1 on dusk, 15.7:1 on night |
| `night` | `#241530` | Deeper aubergine bands (facts, FAQ, table apron, light control panel, mobile buy bar). | |
| `light` | `#FFDB5C` | The cone of light, primary CTA, active indicators, large fact figures, focus ring on dark surfaces. | 11.0:1 on dusk, 12.7:1 on night |
| `on-light` / `ink` | `#1F1326` | Text on light and paper, cut-paper lamp outlines, primary buttons on paper/light, focus ring on paper/light. | 13.2:1 on light, 16.3:1 on paper |
| `muted-on-dusk` | `#B9A9C4` | Secondary body copy, metadata, and nav links on dusk and night. | 6.7:1 on dusk, 7.8:1 on night |
| `rule-on-dusk` | `#856F96` | Control borders, slider track, table horizon, unlit object outlines, key structural rules. | 3.3:1 on dusk, 3.85:1 on night |
| `hairline-on-dusk` | `#533C63` | Quiet decorative seams and row separators on dusk and night. | decorative only |
| `muted-on-paper` | `#5A4966` | Table row headings, secondary captions, and bag metadata on paper. | 7.4:1 on paper |
| `rule-on-paper` | `#D6C9B4` | Decorative row rules inside the spec sheet and bag dialog. | decorative only |
| `body-butter` | `#F5C84B` | Butter matte lamp finish. | ink on it 11.2:1; 9.3:1 on dusk |
| `body-tomato` | `#E5533C` | Tomato matte lamp finish, terracotta plant pot, hardcover book. | ink on it 4.8:1; 4.0:1 on dusk |
| `body-sage` | `#8FAE8B` | Sage matte lamp finish, cut-paper plant leaves. | ink on it 7.3:1; 6.1:1 on dusk |
| `body-bone` | `#EDE4D0` | Bone matte lamp finish, notebook band, pencil shaft. | ink on it 14.1:1; 11.7:1 on dusk |

How colour is spent:

- **Dusk is the room; light is the lamp.** Yellow (`light`) appears only where light or action is present: the cone, the primary Add to bag button, active dimmer markers, large runtime figures, and the closing callout.
- **Paper means printed documentation.** Cream (`paper`) is reserved for the folded specification sheet and the slide-over bag sheet, giving both a crisp physical contrast against the aubergine room.
- **Ink contours separate paper layers.** Because Butter (`#F5C84B`) and Bone (`#EDE4D0`) sit close in lightness to the yellow cone (`#FFDB5C`), every cut-paper lamp shape and table object carries a crisp `2px` `ink` contour so no finish ever melts into the beam.
- **No stray colours.** Every illustration, including the four table objects and exploded parts, is built exclusively from the page palette.

## Typography

Two families loaded in one Google Fonts request with `display=swap` and readable fallbacks:

`family=Onest:wght@400..700&family=Unbounded:wght@500..800&display=swap`

- **Unbounded (700 and 800)** is the display voice: headline, section headings, large figures, price, part names, and primary action labels. Its wide, rounded geometric proportions echo the spun dome shade and circular foot of the lamp. Because Unbounded has wide horizontal metrics, keep headline size capped at `54px` (`clamp(32px, 4.5vw, 54px)`) with `1.04` line height and `-0.025em` tracking so lines break cleanly without pushing the hero below 900px or overflowing at 360px. Keep the hero price clamped (`clamp(24px, 2.5vw, 34px)`) so the headline always leads the hierarchy on tablet and mobile.
- **Onest (400, 500, 600, 700)** handles all body copy, navigation, form controls, specification rows, FAQ answers, and bag calculations. Its humanist warmth balances Unbounded's wide display geometry.
- **Figures rule**: standalone display figures (`40 h`, `1.1 kg`, `IP44`, `€89`) stay proportional in Unbounded 800. Stacked or updating numbers (dimmer readouts, stop labels, specification values, bag counts, quantities, VAT, and subtotals) use `font-variant-numeric: tabular-nums` in Onest.
- **No uppercase eyebrow labels** above section headings. Headings stand directly on the section grid in sentence case.
- **Measure**: running paragraphs are capped at `60ch` (`--measure`), staying well under the 70-character ceiling.

## Layout and grid

- **12-column grid**, max width `1240px`, `24px` column gutters, `32px` outer page gutters (`20px` below `860px`, `16px` below `768px`).
- **Spacing scale**: `8px` base (`8, 16, 24, 32, 48, 64, 96, 136px`). Major sections breathe with `136px` vertical padding on desktop (`88px` on smaller viewports).
- **Header**: `76px` high and quiet, separated by a `1px` `hairline-on-dusk` rule. Wordmark left, plain section links and the circular Bag button right.
- **Hero**: 5 columns on the left (headline, short lead, price, four circular swatches, dark light-control panel, full-width Add to bag button) beside 7 columns on the right (the `680 / 612` cut-paper lamp canvas above its `night` stage readout strip). At `1440x900`, the brand, H1, controls, CTA, and complete lamp with its cone and table objects align cleanly inside the first viewport.
- **Facts band**: full-bleed `night` background with three open columns divided by `1px` vertical rules (no card boxes).
- **Exploded view**: 6 columns for the vertical cut-paper diagram in a `night` frame, 6 columns for the numbered component list and repair callout.
- **Spec sheet**: full-width `paper` sheet with a `34%` label column and `66%` value column.
- **Box, delivery, and care**: 4-column heading beside 8-column body in three ruled horizontal rows.
- **Questions**: 4-column introduction beside 8-column `details` accordion on a `night` band.

## Elevation and borders

There is no elevation system. No `box-shadow`, no backdrop blur, no radial glow, and no gradients. Depth is created purely by cut-paper layering and two border weights:

1. **Surface shifts**: alternating `dusk`, `night`, `paper`, and `light` flat bands.
2. **2px structural rules (`--border-weight`)**: buttons, active rings, switch borders, section header rules, cut-paper SVG contours, and dialog edges.
3. **1px hairlines (`--hairline-weight`)**: row dividers in the spec sheet, exploded list, FAQ, ledger, and header separator.

## Shape

Three deliberate radii only (`--radius-none`, `--radius-sheet`, `--radius-circle`), echoing the physical lamp's circles, cones, and folded paper insert:

- **Circles (`999px`)**: all primary and secondary buttons, the four finish swatches, the power switch pill, the dimmer thumb and tick dots, numbered part badges, FAQ toggle rings, and quantity steppers.
- **Sheets (`6px`)**: the lamp stage frame, light-control panel, exploded diagram frame, paper specification sheet, closing banner, and bag dialog edge.
- **Sharp (`0px`)**: the light cone itself, runtime bar fills, horizontal structural rules, and the spec table rows.

## Motion

Motion behaves like cut paper sliding across a drafting mat: quick, crisp deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`) with zero bounce, zero looping animation, and zero scroll-triggered fade-ins.

- **Cone clip (`260ms`)**: changing the dimmer stop or power state updates `--cone`, smoothly interpolating the four vertices of `.cone-layer`'s `clip-path: polygon(...)`.
- **Off outlines (`260ms`)**: when the lamp switches off, unlit table-object outlines fade cleanly in as the yellow cone collapses.
- **Finish swap (`160ms`)**: switching finishes updates `--lamp-body` across the hero lamp, exploded parts, and swatch indicators.
- **Controls (`140ms`)**: button hovers, switch pill highlight, and part selections swap crisply.
- **Reduced motion**: under `@media (prefers-reduced-motion: reduce)`, all durations collapse to `0.01ms` and smooth scrolling is disabled; cone widths and state changes snap immediately to their final state.

## Components

### Header and Bag trigger

Quiet `76px` bar. The Bag trigger is a circular-ended outlined pill containing a live numeric badge (`0` in subtle `hairline-on-dusk`, shifting to `light` yellow with `ink` text as soon as at least one lamp is in the bag). Below `768px`, links tuck behind a `Menu` button with `aria-expanded` and Escape-to-close. The Menu button comes before the nav in the DOM (it is hidden at `768px` and up), so on mobile Tab moves from Menu straight into the open links and then on to Bag.

### Finish swatches

A native radio group inside a `fieldset`. Four `44x44px` circular cut-paper discs in Butter, Tomato, Sage, and Bone, each with a `2px` `ink` outline and its name centered below. Hover shows a `rule-on-dusk` outer ring; checked shows a `2px` `light` ring offset `3px`; keyboard focus outlines the full item in `light`.

### Power switch and four-stop dimmer

Grouped inside a `night` control panel directly beneath the swatches.

- **Power switch**: a native `<button role="switch" aria-checked="true">` styled as a two-slot pill (`Off` / `On`). Active `On` fills `light` with `ink` text; active `Off` fills `paper` with `ink` text.
- **Dimmer**: a native `<input type="range" min="1" max="4" step="1" value="3">` over four circular tick dots, paired with a live `<output>` (`Stop 3 · 160 lm · 15 h`) and four direct `44px` stop buttons (`1 · 40 h` through `4 · 9 h`). Moving the slider, pressing any stop button, or clicking any of the four runtime bars in the facts band while the lamp is off switches the lamp back on at that stop so no control ever feels dead. In the off state, the thumb shifts to `dusk` fill with a `rule-on-dusk` border rather than dimming with opacity, preserving 3.85:1 contrast.

### Hero lamp stage

Three stacked inline SVGs sharing `viewBox="0 0 680 612"` inside `.lamp-canvas`. The table line runs at `y 578`; the 34 units below it are the table top, left in `dusk`. Every object (and the lamp's foot) stands on that line with table below it, so nothing appears to sink into the caption strip. The cone polygon is written in percentages of this box: its top edge is the shade rim (`y 186`, `30.39%`) and its base lands on the table line (`y 579`, `94.61%`), where its half-width is `48% * --cone`. If you change the canvas height, recompute those two percentages.

1. **Back layer**: `rule-on-dusk` table line across the full width and `.off-outlines` (fine outlines of all five table objects, visible only when `[data-lamp="off"]`).
2. **Clipped cone layer (`.cone-layer`)**: full-width yellow `#FFDB5C` fill plus the five full-colour cut-paper table objects (pencil, stacked books, ceramic cup, round glasses, terracotta potted plant), clipped by `clip-path: polygon(...)` computed solely from `--cone`.
3. **Front layer**: the Nightjar lamp silhouette (stem, weighted base with touch button and USB-C slot, opal diffuser, spun dome shade with cut-paper highlight), always crisp in front of the beam.

A quiet `night` readout strip (`.stage-bar`) sits in normal flow directly beneath `.lamp-canvas`, echoing the active scene revealed by the cone (`Evening table · book, cup, glasses, plant`) and the selected finish at readable `13px` type across all viewports.

### Exploded view

Interactive 5-part cut-paper SVG (`Shade`, `Diffuser`, `Stem`, `Base with battery`, `USB-C port`) wired to five numbered buttons (`aria-pressed`). Focusing or clicking any button or SVG part highlights its dashed cut-paper halo, leader line, and numbered badge in `light`, and updates a polite `aria-live` repairability note below the list. All lamp body parts inherit `--lamp-body` so they recolour with the selected finish.

### Paper specification sheet

A warm `paper` (`#FBF4E4`) panel (`6px` radius) containing a semantic `<table>` with `<caption>`, `scope="row"` headers in `muted-on-paper`, and 12 technical rows in `ink` with `tabular-nums`. Framed by `2px` `ink` top and bottom rules and `1px` `rule-on-paper` row dividers.

### FAQ accordion

Five native `<details>` and `<summary>` items on the `night` band, first item open by default. The `+` / `-` circle marker is built from two CSS pseudo-element hairlines (zero external icons) that collapse to a horizontal bar inside a `light` circle when open.

### Mobile sticky buy bar

Hidden at `768px` and up, and kept hidden on initial load below `768px` (`inert` and `aria-hidden="true"`) so nothing overlaps the hero finish swatches or controls. Once the hero Add to bag block scrolls above the viewport, the bar slides into view (`--dur-sheet`) fixed to the viewport bottom in `night` with a `2px` `rule-on-dusk` top edge, showing a live coloured swatch dot, `€89`, `"Nightjar · <Finish>"`, and an `Add to bag` pill button. Extra bottom padding on the closing band keeps footer links clear of the bar.

### Slide-over Bag sheet

Native `<dialog>` anchored to the right edge (`460px` max on desktop, full viewport on mobile) on `paper` with `ink` rules and a dark ink scrim (`color-mix(in srgb, var(--ink) 74%, transparent)`), entering with `--dur-sheet` cut-paper motion. Displays miniature cut-paper lamp thumbnails in each item's finish, `44px` `−` / `+` quantity steppers without focus-clipping overflow, a `Remove` control, an empty state with a quick-add button (the totals footer is hidden while the bag is empty; give `[hidden]` precedence over the footer's `display: grid`), live VAT and subtotal math, and a non-dead demo checkout confirmation status box.

## Responsive behaviour

- **1081px to 1440px**: full 12-column hero (5 columns controls, 7 columns lamp stage), 3-column facts band, 2-column exploded view, 2-column spec table, 4-column finish strip.
- **861px to 1080px**: hero balances to 6/6 columns; facts shift to an asymmetric 2-column layout (40 h spanning full width with its interactive runtime bars beside its copy, followed by 1.1 kg and IP44 side by side); exploded diagram centers above its list; finish strip shifts to 2x2.
- **640px to 860px (tablet)**: header tightens nav spacing cleanly; hero stacks in a deliberate order (**Headline -> Lamp Stage -> 2-column control console** with swatches and CTA beside the light panel) with a `15ch` headline measure and `54ch` lead measure; facts keep the 2-column tablet layout at `768px` and above.
- **360px to 767px**: header switches to a `Menu` drawer (with Escape and click-outside dismiss) + `Bag` button; facts stack to one column; spec table rows stack cleanly (`th` above `td`) with zero horizontal scroll; all four circular swatches stay in one 4-column row; closing actions stack cleanly at full width; sticky bottom buy bar reveals once the hero CTA scrolls out of view; bag dialog opens full-bleed. Zero horizontal overflow at 360px, 768px, and 1440px.

## Accessibility

- **Contrast**: every foreground/background pair exceeds WCAG AA (`4.5:1` for text, `3:1` for borders and controls); primary pairs exceed AAA (`11:1` to `16.3:1`).
- **Keyboard**: all interactions use native HTML controls (`input type="radio"`, `input type="range"`, `button`, `details`, `dialog`). Every interactive control is reachable in DOM order and shows a `2px` focus ring with `2px` offset (`light` on dark grounds, `ink` on light/paper grounds).
- **ARIA and live feedback**: the power button exposes `role="switch"` and `aria-checked`; the dimmer updates `aria-valuetext` with stop name, lumens, and hours; finish changes, dimmer steps, and bag updates announce through a polite `role="status"` live region.
- **Dialog focus management**: opening the Bag sheet uses `showModal()` (inert background, built-in Escape close, backdrop click close) and returns focus to the triggering button when closed.
- **Landmarks**: `header`, primary `nav`, `main` (one `h1`), and a `footer` outside `main` so it is the page's contentinfo; the mobile buy bar is a labelled `region` that is `inert` and `aria-hidden` until it shows.
- **Touch targets**: all buttons, links, swatches, and controls maintain at least a `44px` hit target.

## Icons

None. Per the collection art direction, Nightjar uses no external icon library. Brand mark, lamp, table objects, and exploded parts are bespoke flat cut-paper SVGs; UI toggles use typographic marks (`+`, `−`, `×`) and pure CSS geometric hairlines.

## Do and don't

- **Do** keep the cone of light flat, hard-edged yellow (`#FFDB5C`) clipping the table objects via one custom property (`--cone`).
- **Do** show the lamp switched on at stop 3 in Butter by default so the angled beam slices visibly across the potted plant on first load.
- **Do** switch the scene to quiet dusk outlines when the lamp is turned off.
- **Do** preserve the `2px` `ink` contours on the lamp and table objects so Butter and Bone stay sharp against the yellow cone.
- **Do** place the lamp stage above the dimmer controls on narrow screens so mobile visitors watch the cone respond right above their thumb.
- **Do** keep the specification sheet and bag dialog on warm `paper` (`#FBF4E4`) as crisp printed sheets against the aubergine room.
- **Don't** add radial gradients, CSS `box-shadow`, `filter: blur()`, glowing halos, or ambient light blooms behind the lamp.
- **Don't** replace the cut-paper SVG lamp and objects with stock photography or 3D renders.
- **Don't** add tiny uppercase tracked kicker labels above section headings, star ratings, testimonial carousels, or three-column icon cards.
- **Don't** use Lucide or any external icon set; keep all marks geometric or typographic.
- **Don't** use em dashes in visible copy.
