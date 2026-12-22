---
version: alpha
name: "Quergang quarterly review"
description: "A quarterly business review deck for a group of four climbing halls: white slides, ink type, one plum accent, tables that add up, and a hatch that marks the one-off cause wherever it is counted."
colors:
  ground: "#FFFFFF"
  on-ground: "#16181C"
  ink: "#16181C"
  ink-2: "#43474F"
  ink-3: "#5C616B"
  line: "#E3E4E7"
  line-strong: "#8E939D"
  plum: "#6B2D5C"
  on-plum: "#FFFFFF"
  plum-soft: "#F3EAF0"
  tint: "#F6F4F6"
  prior: "#8E939D"
  ahead: "#1C6B45"
  behind: "#A3261B"
  stage: "#E7E7EA"
  night: "#17181B"
  on-night: "#ECEDEF"
  night-2: "#222327"
  night-line: "#3A3B42"
  on-night-2: "#A6AAB2"
  focus-night: "#E3A9D4"
typography:
  h1:
    fontFamily: "Work Sans"
    fontSize: "46px"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.024em"
  h2:
    fontFamily: "Work Sans"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.018em"
  eyebrow:
    fontFamily: "Work Sans"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.09em"
    textTransform: "uppercase"
  body:
    fontFamily: "Work Sans"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  table-head:
    fontFamily: "Work Sans"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  source:
    fontFamily: "Work Sans"
    fontSize: "12px"
    fontWeight: 400
rounded:
  control: "4px"
  card: "6px"
  chart: "0px"
spacing:
  slide-x: "56px"
  slide-top: "38px"
  slide-bottom: "22px"
  head-gap: "24px"
  column-gap: "40px"
  row-height: "36px to 43px"
layout:
  slide: "1280px x 720px, scaled as one unit"
  columns: "1168px content width"
  phone: "below 768px, one slide at a time, stacked"
components:
  slide-head: "eyebrow naming the slide, then a claim in h2"
  slide-foot: "source line at left, folio at right, over a 1px rule"
  scorecard: "measure, previous, plan, actual, difference, percent, status, what moved it"
  variance-table: "line, plan, actual, difference, percent, extra columns, total"
  status: "8px square and a word: Ahead, On plan, Behind"
  closure-hatch: "45 degree plum stripes, 6px pitch, on the part of a bar that the one-off cause explains"
  deck-bar: "52px white bar with progress line, counter, slide name and five controls"
---

# Quergang quarterly review

## The business, the audience and the data

Quergang Kletterhallen is an invented group of four climbing halls in Halle, Leipzig, Erfurt and Jena. On Tuesday 13 October 2026 the operations chief reviews the third quarter with the leadership team: the site leads, the head setter, finance. The room wants to know whether the quarter went to plan, why it did not, what could hurt next, whether to open a fifth hall, and what to decide today.

The one awkward fact drives the deck. July's anchor inspection, 27 to 31 July, found corrosion on the north rope wall in Halle, and the wall was shut for six weeks from Monday 3 August. Revenue finished 1.7% under plan; the other three halls together finished over theirs.

The data is one object, `DATA`, at the top of the page script: monthly records for April to September for each hall (revenue by five streams, costs before depreciation by five lines, visits, joins, cancellations, course places, boulders and routes set) with the Q3 plan, and smaller tables for setting age, funnel counts, people, cash, risks, decisions and the fifth site. `computeModel()` derives every figure; `runChecks()` holds the rules that must always be true (sites sum to the group, months to the quarter, the bridge closes, the funnel ends on the monthly joins, cash stays above the bank floor, dates fall on the stated weekdays).

## Intent and the one quiet decision

A review deck is read for differences, so the slides are tables and three kinds of chart, with no cards, badges or delta chips. The one distinctive decision: **the one-off cause is hatched wherever it is counted**. The share of a change that the closed wall explains is drawn in plum stripes in the revenue bridge, in Halle's variance bar and in Halle's August and September columns. The room can see at a glance how much of the gap is the wall and how much is the business. In another deck it is the strike, the flood or the lost contract.

The wall's share is an estimate and is labelled as one: Halle's takings less its plan scaled by how the other three halls did against theirs, stream by stream.

Runners-up, and why they lost:

- A scorecard of four KPI tiles with delta chips: it shows four of eleven measures and hides the plan. The table shows all of them with plan, actual and the signed difference.
- A traffic light column: colour alone cannot carry the status, and amber invites argument. A square and a word, with the rule printed in the source line, lost nothing.
- A dark cover with a full-bleed gradient over the photograph: a solid white plate keeps the title at full contrast on any photograph.

## Colour

White ground, near-black ink, two greys for secondary text, one accent.

- **Plum `#6B2D5C`** marks this quarter (Q3) in every chart, the eyebrow, the risk score, the decision numbers and the progress line. White on plum is 9.7:1, plum on white 9.7:1.
- **Grey `#8E939D`** is the previous quarter. It is 3.1:1 on white, used for bars and rules only, never text.
- **Green `#1C6B45` and red `#A3261B`** are status and signed differences only, always with a sign or a word. They are not chart colours.
- **Ink** draws plan marks and totals.
- **Tint `#F6F4F6`** sits behind this quarter's actual column and nothing else, so planned years stay white.
- No second chart hue. The photograph on the cover carries colour of its own.

Runner-up: a climbing-hall orange, lost because it reads as a warning next to the red of "Behind", and the catalog already has many orange accents.

## Type

**Work Sans** at 400, 500 and 600, one family. Its digits are tabular as Google Fonts serves it and keep the same width in bold, so a bold total lines up with the rows above it. Figures carry `tabular-nums lining-nums`. A minus sign is U+2212.

Headlines are sentences that state the finding, filled from the model, so they change when the data does. Runner-up: a serif for headlines, lost because a second family adds nothing to a table-led deck.

## Layout

Slides are authored at 1280 x 720 and scaled as one unit on a neutral stage. 56px side margins, an eyebrow and claim at the top, a source line with the folio at the bottom. Tables run the full width or sit left of a chart or a note. The cover is a full-bleed photograph with a white plate at bottom left. The mark is a plum square with a Q whose tail runs sideways, for the traverse the name means; it is drawn inline, on the cover and in the tab.

## Elevation and shape

Flat. One soft shadow under the slide on the stage, none inside it. Rules are 1px; the only heavy rule is the 1px ink line under a table head and above a total. Corners are 4px on controls and square on charts.

## Motion

A 200ms fade between slides. No step reveals, no entrance animation, no transforms. `prefers-reduced-motion` removes the fade.

## Imagery

Two photographs, both real (see `PHOTOS.md`), neither with people. The cover is a climbing wall seen square on, morning shadows across grey panels, coloured holds and the bolt grid, cropped to 16:9. Route setting carries a portrait detail of a bouldering wall beside its table. To replace them, shoot your own wall square on in low side light, keep the lower left third of the cover calm for the plate, and avoid faces, maker's marks and lettering. Every other picture in the deck is a chart drawn in SVG from `DATA`.

## Components

**Scorecard** (reusable). `renderScorecard(table, spec)` takes `{prefix, columns: {prior, plan, actual}, rows}` where each row is `{id, label, format, better, prior, plan, actual, note}`. `format` is `eur`, `count`, `pct`, `days` or `per10k`; `better` is `higher` or `lower`. It works out the difference (points for rates), the percent and the status. On plan means within 1% of plan, within 0.2 points for a rate, or exactly on the number for days.

**Variance table** (reusable). `renderVarianceTable(table, spec)` takes `{prefix, head, extraHead, rows: [{id, label, plan, actual, extra}], total}` and computes difference and percent for each line and the total. A board deck can feed both with its own measures; `prefix` keeps the recorded figures apart.

**Other parts.** Revenue bridge (waterfall with a cut axis, stated in the source line), diverging variance bars with a net mark, funnel bars with a step-rate table, four site columns sharing one scale, age bars against a rule, team table with initials avatars, risk table with five-segment meters, decision rows with cost, date and owner, and monthly appendix tables.

## Presenting

Right, Down, Page down or Space for next; Left, Up, Page up or Shift and Space for back; Home and End; a number then Enter; `O` for all slides; `S` for the presenter view in a second window (notes, next slide, elapsed time, clock), with an overlay when the popup is blocked and on phones; `F` full screen; `B` or `.` for a black screen; `?` for the keys; Esc closes. Each slide has an id (`#revenue-bridge`), and `#3` works too. Print gives one slide per page as vector text; "Print with notes", in the key list and the presenter view, puts each slide beside its notes. `window.__DECK_VERIFY__()` returns `{reconciles, checks, figures}`.

## Responsive behaviour

Below 768px the slide reflows: one slide at a time, stacked, with swipe and a sticky bar. The scorecard, site variance and risk tables turn into labelled blocks so no column is off screen; the other tables scroll inside their own box. The variance and funnel charts are redrawn narrower, never scaled down, so labels keep their size. Printing redraws them at full width.

## Accessibility

Skip link, one `h1` on the cover and an `h2` on each other slide, slides announced as "5 of 12", a live region for slide changes, dialogs that take focus and give it back, chart marks that take focus and read their value. Status is a word, not a colour. All text pairs pass 4.5:1.

## Do and don't

- Do change `DATA` and let the headlines, tables, charts and notes follow. Run `__DECK_VERIFY__()` after.
- Do keep one scorecard slide. The other slides argue one point each.
- Do mark the one-off cause with the hatch everywhere it is counted, and say how you estimated it.
- Don't add a second accent, delta chips, KPI tiles or a traffic light column.
- Don't type a figure into a headline; bind it, so it cannot drift from the table below it.
- Don't put a logo on every slide: the folio says whose deck it is.
