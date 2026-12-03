---
version: alpha
name: Juno Halvard, Developer Portfolio
description: A design engineer's one-page portfolio on a single field of cobalt. The name is set in a variable-width typeface whose letters stretch towards the pointer, three projects run live on the page, and the colour comes in three permutations of the same few inks.

colors:
  field-cobalt: "#1F35E0"
  on-field-cobalt: "#F7F4EC"
  field-paper: "#F7F4EC"
  on-field-paper: "#1F35E0"
  field-carbon: "#0E0F14"
  on-field-carbon: "#F7F4EC"
  panel-carbon: "#11131F"
  on-panel-carbon: "#8E9BFF"
  muted-on-cobalt: "#C9D0FF"
  muted-on-paper: "#565B70"
  muted-on-carbon: "#A3A7B8"
  muted-on-panel-carbon: "#80859A"
  rule-on-cobalt: "#8C99F2"
  rule-on-carbon: "#8E9BFF"
  text-on-paper: "#11131F"

typography:
  name:
    fontFamily: 'Anybody, "Arial Black", Impact, sans-serif'
    fontSize: 372px
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: 0
    fontVariation: "wdth 50 to 150, solved per letter"
    textTransform: uppercase
  project:
    fontFamily: 'Anybody, "Arial Black", Impact, sans-serif'
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0
    fontVariation: "wdth 100, 130 on hover or focus"
  heading:
    fontFamily: 'Anybody, "Arial Black", Impact, sans-serif'
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0
    fontVariation: "wdth 150"
  address:
    fontFamily: 'Anybody, "Arial Black", Impact, sans-serif'
    fontSize: 138px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: 0
    fontVariation: "one line above 1000px, solved to fill the measure; three lines below at one shared width, the longest filling the measure"
  intro:
    fontFamily: 'Geist, "Helvetica Neue", Arial, sans-serif'
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  wide:
    fontFamily: 'Anybody, "Arial Black", Impact, sans-serif'
    fontSize: 0.86em
    fontWeight: 400
    letterSpacing: 0
    fontVariation: "wdth 150"
  body:
    fontFamily: 'Geist, "Helvetica Neue", Arial, sans-serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  small:
    fontFamily: 'Geist, "Helvetica Neue", Arial, sans-serif'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  none: 0px
  circle: 999px

spacing:
  margin: 32px
  gutter: 24px
  row: 40px
  section: 160px
  baseline: 8px
  space-1: 4px
  space-2: 8px
  space-3: 16px
  space-4: 24px
  space-5: 32px
  space-6: 48px
  space-7: 64px
  space-8: 96px
  space-9: 160px

layout:
  columns: 12
  margin-below-600: 16px
  gutter-below-600: 16px
  section-below-600: 96px
  topline: 72px
  topline-below-600: 56px
  measure: 62ch
  hit: 48px
  hit-small: 40px
  dot: 20px
  status-dot: 12px
  key: 28px
  tide-row: 56px
  rule-width: 2px
  name-fit: 3.7
  name-fit-short: 4.3
  address-fit: 10
  address-fit-stacked: 5.8
  breakpoint-stack: 1000px
  breakpoint-mobile: 600px

motion:
  dur: 200ms
  dur-fade: 150ms
  ease-pull: "cubic-bezier(0.3, 1.5, 0.5, 1)"
  ease-out: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  toast-life: 6000ms
  name-spring: "stiffness 260, damping 20"
  touch-wave: 2400ms

modes:
  cobalt:
    field: "{colors.field-cobalt}"
    ink: "{colors.on-field-cobalt}"
    text: "{colors.on-field-cobalt}"
    muted: "{colors.muted-on-cobalt}"
    rule: "{colors.rule-on-cobalt}"
    panel: "{colors.field-paper}"
    panel-ink: "{colors.on-field-paper}"
    panel-muted: "{colors.muted-on-paper}"
  paper:
    field: "{colors.field-paper}"
    ink: "{colors.on-field-paper}"
    text: "{colors.text-on-paper}"
    muted: "{colors.muted-on-paper}"
    rule: "{colors.on-field-paper}"
    panel: "{colors.field-cobalt}"
    panel-ink: "{colors.on-field-cobalt}"
    panel-muted: "{colors.muted-on-cobalt}"
  carbon:
    field: "{colors.field-carbon}"
    ink: "{colors.on-field-carbon}"
    text: "{colors.on-field-carbon}"
    muted: "{colors.muted-on-carbon}"
    rule: "{colors.rule-on-carbon}"
    panel: "{colors.panel-carbon}"
    panel-ink: "{colors.on-panel-carbon}"
    panel-muted: "{colors.muted-on-panel-carbon}"

components:
  button-filled:
    backgroundColor: "ink"
    textColor: "field"
    borderColor: "ink"
    borderWidth: 2px
    typography: "{typography.body}"
    fontWeight: 500
    rounded: "{rounded.none}"
    height: 48px
    paddingInline: "{spacing.space-4}"
  button-filled-hover:
    backgroundColor: "transparent"
    textColor: "ink"
  button-line:
    backgroundColor: "transparent"
    textColor: "ink"
    borderColor: "ink"
    borderWidth: 2px
    rounded: "{rounded.none}"
    height: 48px
  button-line-hover:
    backgroundColor: "ink"
    textColor: "field"
  button-disabled:
    textColor: "panel-muted"
    borderColor: "panel-muted"
  text-link:
    textDecoration: "underline 2px, offset 5px"
    hoverBackground: "ink"
    hoverText: "field"
  mode-switch:
    dotSize: 20px
    hitSize: 40px
    rounded: "{rounded.circle}"
    border: "2px ink"
    selected: "a 2px bar under the dot"
  work-row:
    borderTop: "2px rule"
    padding: "24px 0"
    name: "{typography.project}"
    columns: "index 1, name 5, line 3, year 1, role 2"
  demo-panel:
    backgroundColor: "panel"
    textColor: "panel-ink"
    edge: "inset 2px panel-edge"
    padding: "{spacing.space-5}"
    rounded: "{rounded.none}"
  toast:
    backgroundColor: "panel"
    textColor: "panel-ink"
    border: "2px panel-ink"
    width: 360px
    life: 6000ms
    max: 4
  tide-item:
    minHeight: 56px
    borderTop: "2px panel-ink"
    draggingBackground: "panel-ink"
    draggingText: "panel"
  focus-ring:
    color: "ink of the current surface"
    width: 2px
    offset: 2px
    offsetOnProjectNames: 6px
---

# design.md: Juno Halvard, Developer Portfolio

> The tokens above are normative and equal the custom properties in `index.html`. Colours map one to one (`field-cobalt` is `--field-cobalt`); `rounded.none` is `--rounded-none`; spacing names are the property names (`spacing.row` is `--row`). The prose explains why each value exists, so a rebuild in React, Vue or anything else keeps the idea and not only the numbers.

## Overview

This is the portfolio of Juno Halvard, a design engineer in Bergen who designs and builds the small parts of interfaces: how a menu closes, what a list does while you drag it, how long a message stays on screen. The page has one job: to prove that claim in the first second and keep proving it all the way down.

It does that with two ideas, both structural rather than decorative.

1. **The name is the hero artifact.** "JUNO" and "HALVARD" fill the full width on two lines, set in Anybody, a variable font with a width axis from 50 to 150. At rest the short word is set wide and the long word narrow so both lines end flush with the margins. When the pointer moves, each letter's width follows it: near letters widen towards 150, far ones narrow towards 50, and the line is re-solved every frame so it never leaves the measure. The name behaves like an interface detail, which is the whole pitch.
2. **The field has no accent.** The page is one flat field of colour. Three modes (Cobalt, Paper, Carbon) rearrange the same few inks, so there is never a highlight colour to lean on. Emphasis is made with width, not with weight or colour.

The work section then lets three projects run live: a baseline grid that lays itself over the page (Plumb), toasts that stack in a corner (Skerry), and a list you can reorder by drag or by keyboard (Tidemark). The demos are the screenshots. There are no thumbnails, device frames or mock browser windows anywhere.

**Personality:** exact, playful under control, quiet about itself. Elastic but short, like type being pulled.

**Files:** `index.html` is the full page and the ground truth. `components.html` shows each component alone, in every state, on all three fields. This file explains the system.

## Colour

### The three fields

| Role | Cobalt (default) | Paper | Carbon |
|---|---|---|---|
| Field | `field-cobalt` #1F35E0 | `field-paper` #F7F4EC | `field-carbon` #0E0F14 |
| Ink (display type, controls, rules that must read) | `on-field-cobalt` #F7F4EC, 7.2:1 | `on-field-paper` #1F35E0, 7.2:1 | `on-field-carbon` #F7F4EC, 17.4:1 |
| Long passages | the ink | `text-on-paper` #11131F, 16.8:1 | the ink |
| Muted text | `muted-on-cobalt` #C9D0FF, 5.3:1 | `muted-on-paper` #565B70, 6.1:1 | `muted-on-carbon` #A3A7B8, 8.0:1 |
| Rules, control borders | `rule-on-cobalt` #8C99F2, 3.0:1 | the ink | `rule-on-carbon` #8E9BFF, 7.6:1 |
| Demo panel | paper, cobalt ink 7.2:1, slate muted 6.1:1 | cobalt, paper ink 7.2:1, tint muted 5.3:1 | `panel-carbon` #11131F, `on-panel-carbon` #8E9BFF 7.3:1, `muted-on-panel-carbon` #80859A 5.1:1 |

All ratios were computed with the WCAG 2.x formula. Every text pair passes AA at 4.5:1 or better.

### How the modes work

The components never read a palette colour directly. They read eight role properties: `--field`, `--ink`, `--text`, `--muted`, `--rule`, `--panel`, `--panel-ink`, `--panel-muted` (plus `--panel-edge`). Each mode is one block that reassigns those roles (`:root[data-mode="paper"] { ... }`), so switching mode is a single attribute change on `<html>`. In a component framework, keep that shape: a context or a class on the root that swaps role variables, never per-component colour props.

The demo panels are always the inverse of the field. On Cobalt they are paper with cobalt ink, on Paper they are cobalt with paper ink, and on Carbon they are a slightly lifted night with periwinkle ink and a periwinkle edge. That inversion is what makes the demos read as "a thing running inside the page" without a frame.

### Rules for colour

- There is no accent colour. Do not add one for links, success states or the call to action. A link is underlined; a primary action is filled with the ink.
- Inside a panel the muted colour always has less contrast than the panel ink, in every mode, because disabled controls are drawn in it: a disabled "Clear all" must never look brighter than the enabled "Fire a toast" beside it. That is why Carbon panels get their own dimmer `muted-on-panel-carbon` instead of the field's `muted-on-carbon`.
- `rule-on-cobalt` sits at exactly 3:1 against cobalt. It is for 2px rules and control borders only, never for text.
- Long passages on Paper use `text-on-paper` (near-black), because cobalt type at 17px over many lines is tiring. Headings, names and controls stay cobalt.
- Default mode is Cobalt on every load. The choice is not stored: the page should always introduce itself in its own colour.
- `<meta name="theme-color">` follows the field.

## Typography

Two families, loaded with one Google Fonts link:
`family=Anybody:wdth,wght@50..150,100..900&family=Geist:wght@300..700&display=swap`

- **Anybody** (display): the name, project names, section headings, the address, and the big "2.1 kB" figure. Always uppercase for the name; mixed case elsewhere.
- **Geist** (text): everything that is read rather than seen.
- No monospace anywhere, not even for numbers or the keyboard hint. Index numbers and years use Geist with `tabular-nums` because they stack in columns.

### The gesture: width as emphasis

Nothing on this page is made bold or coloured to stand out. It is made wider. Section headings are set at width 150. In the intro, "200 milliseconds" switches to Anybody at width 150, weight 400 and 0.86em, so its strokes and x-height match the Geist 400 around it: the phrase is wider, not heavier. The family switch is what makes this possible (Geist has no width axis); a heavier weight is what would break the rule. Project names rest at width 100 and widen to 130 on hover or focus (`--wdth-rest`, `--wdth-pulled`, `--wdth-wide`). If you need emphasis somewhere new, widen it.

### The name

- Size: `clamp(100cqw / 4.3, (100svh - 350px) / 1.54, 100cqw / 3.7)`, measured against the hero's own width (a size container). The upper bound makes the name fill the width; the middle term shrinks it on short viewports so the intro and the call to action stay in the first screen; the lower bound keeps it from getting too small, at which point the letters are simply set wider. At 1440 by 900 this comes to 357px; the 372px in the tokens is the upper bound at 1440 wide.
- Line height 0.82 with a bottom margin of -0.1em: the capitals have no descenders, so the line box would otherwise leave a hole under "HALVARD". When the variable font is missing, the fallback capitals sit lower in the line box, so that margin is removed (`.no-variable-font .name`).
- The fit is solved in script. Each letter is a span with its own `font-variation-settings: "wdth" n`. For a line, the script measures each letter's advance at width 50, 100 and 150 once, interpolates between them, and bisects one shared offset so the advances sum exactly to the measure. The side bearings of the edge letters (J and H on the left, O and D on the right) are subtracted so the ink, not the advance box, lands on the margin.
- The pointer: every frame, a letter's target width is a Gaussian of its distance to the pointer (radius 20% of the measure), blended in by how close the pointer is to the block. Each letter moves towards its target on a spring (stiffness 260, damping 20) that lands in about 200ms with a small overshoot. The shared offset is re-solved after every step, so the line never leaves the measure.
- The text stays one accessible name: the `<h1>` holds a visually hidden "Juno Halvard" and the letter spans are `aria-hidden`.
- Under the name, a small readout prints each letter's current width (`J 125  U 125 ...`). It is decoration for sighted users (`aria-hidden`) and is hidden when the variable font is not available. On touch screens (`hover: none`) the letters move once, on load, and then rest, so the readout's numbers are hidden there and only its rule stays.

### Scale

| Token | Family | Size | Weight | Line | Width axis |
|---|---|---|---|---|---|
| name | Anybody | fitted, up to 372px at 1440 | 800 | 0.82 | solved per letter |
| project | Anybody | clamp(32px, 4.5vw, 64px) | 700 | 1 | 100, 130 on hover or focus |
| heading | Anybody | 22px | 700 | 1 | 150 |
| address | Anybody | fitted (100cqw / 10; 100cqw / 5.8 below 1000) | 700 | 0.9 | solved |
| intro | Geist | 22px (20px below 600) | 400 | 1.4 | |
| wide (emphasis in running text) | Anybody | 0.86em | 400 | inherited | 150 |
| body | Geist | 17px | 400 | 1.55 | |
| small | Geist | 14px | 500 | 1.4 | |

Running text never runs wider than 62ch (`--measure`). Fallbacks are `Anybody, "Arial Black", Impact, sans-serif` and `Geist, "Helvetica Neue", Arial, sans-serif`; with the fonts blocked the fitter falls back to scaling each line by font size, so the name still fills the width.

## Layout and grid

- Full bleed, 12 columns, 32px side margins (`--margin`), 24px gutters. Below 600px: 16px margins and gutters.
- No max width on the name. Everything else sits on the 12 columns.
- Order: a top line (name small, three in-page links, the mode switch); the name; the width readout on a 2px rule; intro (columns 1 to 6) and status with actions (7 to 12); Work; About; Contact; a one-line footer.
- **Work rows** are full-width rows between 2px rules: index (column 1), project name (2 to 6), one line (7 to 9), year (10), role (11 to 12), and a plus or minus sign at the far right. The first three rows open onto a demo panel spanning columns 2 to 12.
- Sections are 160px apart (`--section`), 96px below 600px. The hero's intro sits 40px (`--row`) below the readout.
- The first 1440 by 900 screen holds the brand, the H1, the status, both actions and the full name.

## Elevation and borders

There is no elevation. No shadows, no blur, no layering except the toasts, which are fixed to the corner and drawn with a 2px ink border instead of a shadow. Structure comes from 2px rules (`--rule-w`) and from the inverse demo panels. On Carbon the panel adds a 2px inset edge in periwinkle, because night on carbon alone is too close to separate.

## Shape

Extremes only. Rectangles have 0px corners (`--rounded-none`): buttons, panels, toasts, keys, the move buttons. Circles are true circles (`--rounded-circle`): the three mode dots and the status dot. Nothing in between. Rules are 2px and run the full width of their container.

There are no icons. Arrows are typographic (→ ↓ ↑), the dismiss mark is ×, the drag handle is two 2px bars, and the expand sign is a plus that rotates into a minus.

## Motion

Elastic but short. `--dur` is 200ms with `--ease-pull` (a cubic Bezier with overshoot, 0.3, 1.5, 0.5, 1); fades are 150ms.

- The name follows the pointer on a spring and settles back to its justified state when the pointer leaves the page.
- On touch screens there is no pointer to follow: one slow wave (2400ms) runs through the letters after load and then rests.
- Project names widen from 100 to 130 over 200ms.
- Rows open by animating `grid-template-rows` from 0fr to 1fr.
- Toasts rise 24px into place; when one leaves, the others glide to their new places (FLIP).
- Tidemark items glide when they swap, and the dropped item eases from where you let go.
- Mode switches cross-fade colours over 200ms.

**Reduced motion** (`prefers-reduced-motion: reduce`): the name rests in its justified state and ignores the pointer, there is no touch wave, toasts appear and leave without sliding, rows open instantly, mode changes are instant, smooth scrolling is off. Nothing loops in either mode. Dragging still follows the finger, because that is direct manipulation, not animation.

## Components

### Top line

Brand (Anybody 700 at width 130, links to the top), three in-page links (14px, a 2px underline on hover), and the mode switch. Below 600px the links wrap to their own line and the mode name drops under the dots, at the right end of the link row.

### Mode switch

A `<fieldset>` radio group with a hidden legend "Field colour". Each option is a 40px hit area holding a 20px circle filled with its field colour and outlined 2px in the current ink. The checked option gets a 2px bar under the dot; hover scales the dot to 1.2. The visible mode name sits to the left. Arrow keys move between modes, as with any radio group; the focus ring is drawn on the dot.

### Buttons

0px rectangles, 48px tall, 2px border, Geist 17px at 500.
- **Filled**: ink background, field text. Hover empties it to a line button.
- **Line**: transparent with an ink border. Hover fills it.
- **Toggle** (Plumb): a line button with `aria-pressed`; pressed looks filled, and the state word (Off, On) is part of the label.
- **Disabled**: muted text and border, no fill, default cursor. Used for "Clear all" with no toasts and "Reset the order" before anything moved.
Inside a demo panel, every button uses the panel's ink instead.

### Text link

Underlined 2px at a 5px offset. Hover fills the link with the ink and turns the text to the field colour.

### Work row

A button inside the `<h3>` carries the project name and `aria-expanded`; a pseudo-element stretches its hit area over the whole row, so clicking anywhere on the row toggles it, while the row still has a single focus stop. The body is a region whose content gets `visibility: hidden` when closed, so closed content leaves the tab order and the accessibility tree. Plain rows (Lodestar, Gimbal, Morse) open onto one paragraph.

### Demo panel

The inverse of the field, 32px padding, a 4 to 7 column split: description and controls on the left (the controls 24px under the description, so the panel reads top-down), the live stage on the right. One column below 1000px.

- **Plumb**: the toggle and the G key turn on an 8px baseline grid over the whole page. The field draws its lines in the ink at 42% and each panel draws its own in its ink at 34%, offset so the lines continue across the panel edge. The three specimen lines (56, 32 and 24px line heights) are nudged so each baseline lands on a grid line.
- **Skerry**: "Fire a toast" adds a toast to a fixed stack in the bottom right corner (`aria-live="polite"`). Toasts stay 6 seconds, pause while the pointer or focus is inside the stack, keep at most four, and leave by their × button or by Escape (newest first). Dismissing by keyboard moves focus to the next toast, or back to "Fire a toast". The facts list counts toasts on screen. The "2.1 kB" figure is set at width 150 and capped by its stage (`min(clamp(64px, 9vw, 128px), 100cqw / 4.8)`, 4.8em being its advance), so it never runs past the panel on a narrow phone.
- **Tidemark**: a five-item ordered list. Drag by the handle (pointer capture, so it works with mouse, pen and finger), or use the move up and move down buttons, which keep focus on the moved line and hop to the other button when they reach an end. Escape cancels a drag and puts everything back. A status line announces every result ("is now 3 of 5"). Reset restores the original order.

### Toast

Panel colours, 2px panel-ink border, 14px text, a 32px × button. Up to 360px wide, fixed 32px from the bottom right corner.

### Contact

The address set in Anybody, fitted to the full width: one line above 1000px, three lines ("hello@", "junohalvard", ".example") below. The three lines share one width (about 90): the longest line fills the measure and the other two end ragged, so the address reads as one face rather than three lines stretched to different widths. It is a `mailto:` link. "Copy the address" writes it to the clipboard and confirms with a toast; when the clipboard is not available it says so and suggests selecting the address.

### Footer

One line of small muted text: copyright 2026, the typefaces, "Last changed Thursday 3 December 2026", and a link back to the top.

## Responsive behaviour

- **Above 1000px**: the layout described above.
- **1000px and below**: demo panels go to one column and full width; row metadata moves to two lines (line on the first, year and role on the second); the address breaks onto three lines at one shared width; the width readout wraps.
- **600px and below**: margins and gutters drop to 16px, sections to 96px, the top line to 56px; nav links take their own line; work rows stack to name, line, then year and role; index numbers are hidden; each demo panel sits full width under its row with 24 by 16px padding.
- **At 360px** the name still fills the width on two lines (about 89px) and still reacts: by pointer where there is one, by the one-time wave on touch. The signature is never hidden on mobile.

## Accessibility

- One `<h1>` (the name, with a plain-text accessible name), `<h2>` per section, `<h3>` per project. Landmarks: `header`, `nav` ("On this page"), `main`, `footer`, and a labelled region for notifications.
- A skip link ("Skip to the work") is the first focus stop and appears on focus.
- Focus ring: 2px solid in the ink of the surface it sits on, 2px offset (6px on project names, whose width changes on focus). It always meets 3:1.
- Every interaction works from the keyboard: mode switch (arrows), rows (Enter, Space), Plumb (button or G, ignored while typing or with a modifier key), toasts (Tab to ×, Escape for the newest), Tidemark (move buttons; the drag handle is pointer-only by design, and the buttons are its equivalent).
- Results are announced: toasts through the live region, Tidemark through its status line.
- The G shortcut is a single-character shortcut. It is documented on the page and does nothing destructive; if you add text inputs, keep the guard that ignores it while typing.

## Do and don't

**Do**
- Keep one field and no accent. Emphasis is width.
- Keep the demos as the imagery: if a project cannot run on the page, give it a plain row.
- Keep the name a real heading with a plain accessible name, however the letters are split.
- Keep shapes at the extremes: 0px or a full circle.
- Re-solve the fit whenever the font loads, the container resizes or the pointer moves.

**Don't**
- Don't add a dark terminal look, monospace, skill bars, technology logo grids, a contribution graph, project cards with screenshots, or a "Hi, I'm Juno" with a wave.
- Don't add a cursor-following blob. The letters are the only thing that follows the pointer.
- Don't use the 3:1 rule colour on cobalt for text.
- Don't round the buttons or add shadows.
- Don't put the page in a fixed left column beside a scrolling right one, and don't add a disc or a ruler motif.
- Don't remember the mode between visits; Cobalt is the introduction.
