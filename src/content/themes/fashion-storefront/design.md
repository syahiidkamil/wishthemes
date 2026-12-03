---
version: alpha
name: Calque
description: "A clothing storefront that shows its garments the way a pattern room does: measured technical flats, filled with their cloth, on studio grey. The only colour on the page is cloth."

colors:
  studio: "#EDEBE6"
  on-studio: "#151515"
  tile: "#E2DFD8"
  on-tile: "#151515"
  paper: "#F8F7F3"
  on-paper: "#151515"
  ink: "#151515"
  on-ink: "#F8F7F3"
  muted: "#5C5953"
  muted-on-tile: "#57544E"
  hairline: "#BDB9AF"
  field-border: "#7A766F"
  cloth-kelp: "#4E5B3C"
  on-cloth-kelp: "#F8F7F3"
  cloth-rust: "#A4532B"
  on-cloth-rust: "#F8F7F3"
  cloth-slate: "#56606C"
  on-cloth-slate: "#F8F7F3"
  cloth-ink-navy: "#1E2433"
  on-cloth-ink-navy: "#F8F7F3"
  cloth-oat: "#CDBE9F"
  on-cloth-oat: "#151515"

overlays:
  scrim: "rgb(21 21 21 / 0.28)"
  shade: "rgb(21 21 21 / 0.2)"
  weave-chalk: "rgb(248 247 243 / 0.2)"
  weave-ink: "rgb(21 21 21 / 0.16)"

typography:
  season-title:
    fontFamily: "Archivo, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: 0.1em
    fontStretch: "125%"
    textTransform: uppercase
  heading:
    fontFamily: "Archivo, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.1em
    fontStretch: "125%"
    textTransform: uppercase
  product-name:
    fontFamily: "Archivo, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.06em
    fontStretch: "110%"
    textTransform: uppercase
  label:
    fontFamily: "Archivo, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.06em
    fontStretch: "110%"
    textTransform: uppercase
  body:
    fontFamily: "Archivo, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    fontStretch: "100%"
  small:
    fontFamily: "Archivo, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    fontStretch: "100%"
  spec-value:
    fontFamily: "\"Chivo Mono\", ui-monospace, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.04em
    textTransform: uppercase
  spec-label:
    fontFamily: "\"Chivo Mono\", ui-monospace, Menlo, monospace"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.04em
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
  gutter: 16px
  tile-pad: 24px
  section: 120px
  margin: 40px

lines:
  line: 1px
  line-strong: 2px
  line-outline: 1.25px
  line-seam: 0.75px
  line-hair: 0.4px
  line-dim: 1px
  focus: 2px
  underline-offset: 3px
  stitch-dash: "3 2"

layout:
  max: 1360px
  columns: 12
  measure: 48ch
  header: 64px
  control: 44px
  control-sm: 32px
  icon: 20px
  icon-sm: 16px
  chip: 28px
  thumb: 72px
  swatch: 248px
  flat-max: 464px
  lead-min: 420px
  chart-min: 520px
  field-min: 200px
  drawer: 440px
  flat-viewbox: "0 0 400 500"
  breakpoint-three-columns: 1100px
  breakpoint-stacked: 900px
  breakpoint-two-columns: 760px
  breakpoint-two-row-header: 720px
  breakpoint-phone: 560px

motion:
  dur-cloth: 600ms
  dur-draw: 500ms
  dur-drawer: 300ms
  dur-fast: 150ms
  ease: "cubic-bezier(0.45, 0, 0.55, 1)"

components:
  flat:
    viewBox: "{layout.flat-viewbox}"
    fill: "the piece's cloth: {colors.cloth-*}"
    outline: "{lines.line-outline} in {colors.ink}"
    freeEdge: "{lines.line-outline} in the cloth's on- colour"
    seam: "{lines.line-seam} in the cloth's on- colour"
    stitching: "{lines.line-seam}, dashed {lines.stitch-dash}, in the cloth's on- colour"
    strokes: "non-scaling: the same weight at every size"
  dimension:
    line: "{lines.line-dim} in {colors.ink}, or the cloth's on- colour where it crosses the cloth"
    ticks: "10 units long, square to the line"
    labelTypography: "{typography.spec-label}"
    labelBackground: "the ground it sits on: {colors.tile}, or the cloth"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "{layout.control}"
    padding: "0 {spacing.space-5}"
    hover: "{colors.paper} ground, {colors.on-paper} text"
    active: "{colors.tile} ground"
  button-line:
    backgroundColor: transparent
    textColor: "{colors.on-paper}"
    borderColor: "{colors.ink}"
    hover: "{colors.ink} ground, {colors.on-ink} text"
  cloth-chip:
    size: "{layout.chip}"
    swatch: "20px square of cloth with a {lines.line} ink outline"
    selected: "a second {lines.line} ink frame at the edge of the chip"
    hover: "the swatch grows by 1px a side and the flat previews the cloth"
  size-button:
    size: "{layout.control-sm}"
    borderColor: "{colors.field-border}"
    typography: "{typography.spec-value}"
    selected: "{colors.ink} ground, {colors.on-ink} figure"
    needed: "{lines.line-strong} ink border on all five"
  spec-switch:
    track: "32 by 16px, {lines.line} ink border"
    knob: "10px ink square; hollow when off"
    typography: "{typography.spec-label}"
    role: switch
  product-tile:
    figureBackground: "{colors.tile}"
    figurePadding: "{spacing.tile-pad}"
    nameTypography: "{typography.product-name}"
    priceTypography: "{typography.spec-value}"
    fabricTypography: "{typography.spec-label}"
    fabricColor: "{colors.muted}"
    rounded: "{rounded.none}"
  title-block:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    borderTop: "{lines.line} {colors.ink}"
    cellDivider: "{lines.line} {colors.hairline}"
  cloth-card:
    swatchHeight: "{layout.swatch}"
    swatchEdge: "pinked: 8px teeth cut with a mask"
    stripDivider: "{lines.line} in the cloth's on- colour"
    rowDivider: "{lines.line} {colors.hairline}"
  size-chart:
    backgroundColor: "{colors.paper}"
    typography: "Chivo Mono 14px, tabular figures"
    headTypography: "{typography.spec-label}"
    drawnRow: "{colors.tile}"
    minWidth: "{layout.chart-min}"
  text-field:
    backgroundColor: "{colors.paper}"
    borderColor: "{colors.field-border}"
    height: "{layout.control}"
    hover: "{colors.ink} border"
    error: "{lines.line-strong} ink border and a message that starts with an exclamation mark"
  bag-drawer:
    width: "{layout.drawer}"
    backgroundColor: "{colors.paper}"
    borderLeft: "{lines.line} {colors.ink}"
    scrim: "{overlays.scrim}"
    thumb: "{layout.thumb} wide, 4:5"
    duration: "{motion.dur-drawer}"
  woven-label:
    backgroundColor: "{colors.paper}"
    border: "{lines.line} ink top and bottom, dashed ink stitch lines left and right"
    typography: "{typography.heading} over {typography.spec-label}"
  focus-ring:
    width: "{lines.focus}"
    offset: "{lines.focus}"
    color: "{colors.ink}"
---

# design.md: Calque

Calque is a small clothing label in Antwerp. This file describes the storefront for its third drop of
autumn and winter 2026: one page, `index.html`, with every value below held as a CSS custom property of
the same name on `:root`.

## Overview

The idea in one line: the tech pack is the lookbook. A pattern room does not photograph a coat, it draws
it flat from the front, writes the measurements on the drawing and pins a swatch beside it. Calque shows
its six pieces exactly that way, and nothing else on the page competes with those drawings.

Three decisions follow from that and should survive any change:

1. **The flat is the product image.** There are no photographs, no models, no hangers and no grey
   placeholders. Every garment is an inline SVG drawn to one set of rules, so six pieces read as the work
   of one hand.
2. **The only colour is cloth.** The page is stone grey, paper and ink. Kelp, rust, slate, ink navy and
   oat appear only as the fill of a garment or a swatch. There is no brand colour, and buttons are ink.
   A visitor's eye therefore goes to the cloth, which is the thing being sold.
3. **Measurement is content.** Dimension lines, fabric codes and gram weights are set in a mono face and
   shown by default. A single switch in the header takes them away for a visitor who wants the cloth
   alone. It is a preference, not a mode: nothing else changes.

The voice is a workroom's: short, factual, a little dry. Copy states weights, counts and centimetres and
never says "luxury", "timeless" or "essential".

## Colour

| Token | Value | Used for | Measured |
|---|---|---|---|
| `studio` | `#EDEBE6` | page ground | ink on it 15.3:1 |
| `tile` | `#E2DFD8` | the ground behind every flat, the "as drawn" row of the size chart | ink on it 13.7:1 |
| `paper` | `#F8F7F3` | drawer, title block, size chart, inputs, the woven label | ink on it 17.0:1 |
| `ink` | `#151515` | text, lines, buttons, focus rings | paper on it 17.0:1 |
| `muted` | `#5C5953` | secondary text on studio and paper | 5.9:1 on studio, 6.5:1 on paper |
| `muted-on-tile` | `#57544E` | secondary text on tile | 5.7:1 on tile |
| `hairline` | `#BDB9AF` | row and cell dividers | decorative, 1.6:1 |
| `field-border` | `#7A766F` | borders of inputs, size buttons and the stepper | 4.2:1 on paper, 3.8:1 on studio, 3.4:1 on tile |
| `cloth-kelp` | `#4E5B3C` | cloth fill | paper on it 6.8:1 |
| `cloth-rust` | `#A4532B` | cloth fill | paper on it 5.1:1 |
| `cloth-slate` | `#56606C` | cloth fill | paper on it 6.0:1 |
| `cloth-ink-navy` | `#1E2433` | cloth fill | paper on it 14.5:1 |
| `cloth-oat` | `#CDBE9F` | cloth fill | ink on it 10.0:1 |

**Why stone and not white.** Cool grey is what a cutting room looks like, and it lets a pale cloth such
as oat sit on the page without disappearing. Warm white belongs to another theme in this collection.

**Chalk and ink.** Each cloth has an `on-` partner, and it means something specific here: it is the
colour of the lines and labels drawn on that cloth. On the four dark cloths the partner is paper, which
reads as tailor's chalk. On oat it is ink. The silhouette is always ink, because its job is to separate
the garment from the tile, and oat is only 1.4:1 against the tile without it. When a visitor changes a
colourway from kelp to oat, the seams, stitching and on-cloth labels change from chalk to ink in the same
crossfade.

**Cloth is never text.** No cloth colour is used for a word, a link, a border of a control or a state.
Errors, selection and focus are all expressed in ink, by weight or by a frame. This is what keeps the
"only colour is cloth" rule true: there is no red on the page, so there cannot be a red that is not rust.

The three overlay values (`scrim`, `shade`, `weave-chalk`, `weave-ink`) are ink or paper at low alpha:
the veil behind the bag drawer, the shadow inside a collar, and the weave patterns on the swatches.

## Typography

Two families, loaded with one Google Fonts link and `display=swap`.

- **Archivo** (variable, width 62 to 125, weight 300 to 800) carries everything except figures in spec
  position. Its width axis is the voice of the theme. The wordmark, the season title and section headings
  are capitals at width 125, weight 500 and 0.10em tracking: wide, even letters that sit like a woven
  label. Product names and buttons use width 110 with 0.06em tracking, so they are related to the
  headings without shouting. Body copy is width 100, weight 400, sentence case, no tracking.
- **Chivo Mono** sets codes, measurements, prices and small captions: capitals, 0.04em tracking, 11px for
  labels and 12px for values. The size chart uses it at 14px with tabular figures, because its digits
  stack in columns. Prices elsewhere are short and stand alone.

| Token | Size / line | Notes |
|---|---|---|
| `season-title` | clamp(32px, 4.4vw, 64px) / 1.05 | four short lines, one idea per line |
| `heading` | 22px / 1.2 | section headings and the wordmark |
| `product-name` | 14px / 1.3 | width 110 |
| `label` | 12px / 1.5 | navigation, buttons, line-sheet names |
| `body` | 16px / 1.5 | never wider than `measure` (48ch, about 66 characters) |
| `small` | 14px / 1.5 | supporting paragraphs and list rows |
| `spec-value` | 12px / 1.5 | prices, sizes, fabric codes in the title block |
| `spec-label` | 11px / 1.45 | sheet captions, dimension labels, fabric lines |

Captions stay on one line and one weight. There is no bold line stacked over a light one, and no second
typeface is brought in for elegance: the hierarchy comes from width and case alone. With the web fonts
blocked the page falls back to Helvetica Neue or Arial and a system mono, and still reads correctly,
because the capitals and tracking are set in CSS and not baked into the face.

Weights between number and unit are joined with a non-breaking space ("420 g"), so a fabric line never
leaves a lone "g" on its own row.

## Layout and grid

Twelve columns, 1360px maximum, 16px gutters, 40px page margins. Sections are separated by a 1px ink rule
with the heading directly under it and 120px of air above the next rule.

In order:

1. **Service line.** One mono sentence about returns, one about shipping.
2. **Header.** Sticky, on studio, closed by an ink rule. Shop, Drops, Atelier on the left, the wordmark
   in the centre, then the spec switch, search, account and bag.
3. **Hero, drawn as a sheet.** Five columns of title, one sentence, the primary action and a line sheet
   that indexes the six pieces. Seven columns hold the drawing sheet: a tile-grey field with the Atelier
   coat, five dimensions, and a paper title block along its foot (style, fabric, cloth chips, price).
   The title block is the same object a technical drawing carries in its corner. It is the reason the
   hero cannot be mistaken for a product photo with a caption.
4. **The drop.** Six tiles on four columns. The coat tile spans two by two. The third row holds the
   poplin shirt and a wide panel, "How to read a flat": the coat's collar enlarged, with outline, seam,
   stitching and dimension each named. It teaches the drawing convention once, in place.
5. **Fabric library.** Five cards, one per cloth. Each swatch is split into a strip for every fabric that
   cloth is dyed into this drop, with a CSS weave pattern (felted dots, moleskin ribs, ripstop grid, knit
   rib, twill diagonal, poplin crosshatch). Under it: code, weight, composition and the piece it becomes.
6. **How it is cut.** One paragraph beside the size chart of the coat. Size 3 is marked "as drawn" and its
   numbers match the dimensions on the hero flat.
7. **A note from the atelier.** Two paragraphs, a woven label as a signature, and the drop notes form.
8. **Footer.** Ruled lists, and the delivery terms the checkout link points to.

## Elevation and borders

There is no elevation. Nothing casts a shadow and nothing is blurred. Layers are told apart by ground
(studio, tile, paper) and by line. The bag drawer is the one surface that sits over the page: it is paper
with a 1px ink edge, over a 28 percent ink scrim.

Lines have fixed jobs:

- 1px ink: section rules, the header rule, the foot of the drawing sheet, button and chip outlines.
- 1px hairline: dividers inside a block (table rows, list rows, title block cells).
- 1px field border: the edge of something you can type in or press that is not a primary button.
- 2px ink: focus, the hover weight of an underline, and the error and "pick a size" state.

## Shape

Every radius is 0. Cloth is cut with shears, paper with a knife, and a rounded card would read as an app.
The only non-rectangular edges are the garments themselves, the pinked foot of each swatch and the
dashed stitch lines at the sides of the woven label.

### How a flat is drawn

All six follow the same rules, and a seventh should too:

- A `400 x 500` viewBox, front view, laid flat. No body, no face, no hanger, no drop shadow.
- Draw the left half and mirror it with `<use>`. Draw on top only what is not symmetrical: the front edge
  and its buttons, a chest pocket, a fly.
- Three line weights. Silhouette 1.25 in ink. Free edges of a piece that lies over another (lapel, pocket
  flap, front edge) 1.25 in the cloth's on- colour. Seams 0.75 solid. Stitching 0.75 dashed `3 2`.
- Fill `var(--cloth)`. One flat tone of shade is allowed where the garment opens (inside a collar).
- Five to eight construction details: collar, placket, pockets, cuffs, darts, vent, bar tacks.
- Strokes do not scale. A seam is 0.75px in the hero and 0.75px in a 150px phone tile, which is what keeps
  the small drawings from clogging and the large one from looking thin.
- Dimension lines are single 1px lines with square ticks. Their labels are HTML, positioned by percentage
  over the drawing, so they stay at 11px whatever the drawing's size. A label that crosses cloth takes
  the cloth as its background and the cloth's on- colour as its text.

## Motion

Slow and even, like cloth being turned over. One easing for everything: `cubic-bezier(0.45, 0, 0.55, 1)`.

| What | Duration | How |
|---|---|---|
| Cloth changes on a flat | 600ms | `--cloth` and its on- colour are registered colour properties and transition on the piece, so fill, seams and labels cross together |
| Dimension lines appear | 500ms | each line draws from one end when spec view is switched on |
| Bag drawer | 300ms | slides in from the right, scrim fades with it |
| Small state changes | 150ms | button ground, switch knob, spec view fading out |

The page loads finished: the hero flat already has its dimensions, and nothing animates on scroll. The
draw only replays when the visitor turns spec view back on.

With `prefers-reduced-motion: reduce` all four durations are 0: the cloth changes at once, lines are
simply present, and the drawer is open or closed. Nothing loops in either mode.

## Components

**Buttons.** Primary: ink ground, paper label, 44px high, width-110 capitals. Hover inverts to paper with
an ink border, active drops to tile. The line button is the reverse. Small buttons on tiles are 32px.
There is one primary action per view: "Shop the drop" in the hero, "Add to bag" on a tile, "Checkout" in
the drawer.

**Cloth chip.** A 28px target holding a 20px square of cloth with an ink outline. Hover or keyboard focus
previews that cloth on the flat; leaving restores the kept one; a click keeps it. The kept chip gets a
second ink frame and `aria-pressed="true"`. The chip's accessible name is the cloth name, and the name is
also printed beside the row, so colour is never the only signal. The fabric line under the name follows:
`WO-214-K` becomes `WO-214-S`, the dye letter of the new cloth.

**Size buttons.** Five 32px squares, mono figures. Selected is solid ink. If "Add to bag" is pressed with
no size, all five take a 2px ink border and a mono line says "Pick a size first". The bag does not open.

**Spec switch.** A real `role="switch"` button with a ruler icon, the words "Spec view" and its state.
On shows dimension lines, their labels and stitching on every flat; off hides all three everywhere. The
default is on.

**Product tile.** Tile-grey figure with the style code in its corner, then name and price, fabric line,
chips, sizes and the button. Controls sit on a common line across a row even when a name wraps. The lead
tile is the same component at two by two. All views of one piece (hero sheet, tile, detail panel) share
its colourway.

**Title block.** Four paper cells under the hero flat: style, fabric, cloth, price. Labels are muted
mono, values are product-name capitals. It carries the same chips as the coat's tile and stays in sync.

**Search.** The search icon opens a field under the header. Typing filters the six tiles by name, code,
fabric, weight and cloth, and a mono line reports "3 of 6 pieces". No match shows one sentence in the
grid that says what to try. Escape clears the filter and closes the field.

**Bag drawer.** Paper, 440px, full height. Each line has a small flat in its cloth, name, code, cloth and
size, a stepper and "Remove". The subtotal is in EUR with a note on delivery. Empty state: two plain
sentences, with "Continue shopping" still at the foot. Focus is trapped while it is open, Escape closes
it, and focus returns to the control that opened it.

**Size chart.** A paper table with mono figures and a tile-grey row for the size that was drawn. On a
phone it scrolls sideways inside its own box, which is focusable and labelled.

**Drop notes field.** Label above, 44px paper input with a field border, ink button beside it. Error: a
2px ink border and a message that begins with "!". Success replaces the message with a confirmation.

**Woven label.** The signature under the atelier note: paper, ink rules top and bottom, dashed stitch
lines at the sides, the wordmark over two mono lines.

## Responsive behaviour

- **1100px and below:** the drop becomes three columns and the "How to read a flat" panel takes a full
  row. The title block folds to two by two. The word "Spec view" is dropped from the switch; the icon
  and state stay.
- **900px and below:** the hero stacks: title, sheet, line sheet. Sections become one column. Prices move
  under product names. The fabric library is three columns.
- **760px and below:** the drop is two columns. The coat tile spans both. The sixth tile lies on its side
  across both columns, flat on the left and details on the right, so the grid never ends on an orphan.
- **720px and below:** the header becomes two rows: switch, wordmark, search and bag above; the links,
  with Account added, below.
- **560px and below:** margins are 16px. The hero flat keeps three dimensions (back length, sleeve, chest)
  and drops shoulder and hem. Tile labels shorten to the figure ("61 cm"). The fabric library is two
  columns with the fifth card laid across both. The size chart scrolls in its box.

The signature holds at every width: at 360px the coat flat is still the first thing after the title, with
its dimensions and its title block.

Anchors clear the sticky header by its real, measured height, because it is taller on a phone and taller
again when search is open.

## Accessibility

- Every text pair meets WCAG AA. The lowest text contrast on the page is paper on rust at 5.1:1. Control
  borders are at least 3.4:1 against their ground.
- Focus is a 2px ink ring with a 2px offset on every interactive element, 13.7:1 or better on all three
  grounds. It is never removed, only limited to `:focus-visible`.
- Every control works from the keyboard: the switch with Space or Enter, chips and sizes as toggle
  buttons in labelled groups, the drawer with a focus trap and Escape.
- Each flat is one image with a text alternative ("Front flat of the Work jacket"). Its dimension lines
  and labels are hidden from assistive technology, because the same numbers are in the size chart and
  the fabric line as real text.
- Status messages ("Pick a size first", search counts, form results) are polite live regions.
- State is never colour alone: selection is a frame or a filled square plus `aria-pressed`, errors are a
  heavier border plus words.
- Targets are 44px for primary controls and at least 28px for chips, sizes and steppers.
- One `h1`, landmarks for header, main and footer, a skip link, `lang="en"`.

## Do and don't

Do:

- Draw a new garment to the flat rules above before doing anything else. If it does not look like the
  other six, the page stops working.
- Let cloth be the only colour. A new colourway is a new `cloth-` token with a measured `on-` partner.
- Keep measurements truthful. The hero's dimensions are row 3 of the size chart.
- Use the mono face only for things a pattern cutter would write: codes, weights, sizes, centimetres.
- Keep every edge square and every line 1px unless it is a state.

Don't:

- Don't add photographs, lifestyle imagery, fashion-figure sketches or grey image placeholders.
- Don't introduce an accent colour, a sale sticker, a countdown or a star rating.
- Don't use a cloth colour for text, a link or a button, even "just for hover".
- Don't pair the capitals with a didone or a script. Elegance here is spacing, not a second typeface.
- Don't round corners, add shadows or float cards.
- Don't hide the dimensions on small screens. Reduce their number, keep the idea.
