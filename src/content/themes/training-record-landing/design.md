---
version: alpha
name: "Apprentice training record landing / Signed Week"
description: "Landing page for Signed Week, invented software that sets an apprentice's training record against the firm's training plan. Pale cool ground, near-black ink, one deep teal, Science Gothic at three widths. The page is one grid of 24 skills by 42 months, then writing a week, the trainer's signature, price and request."

colors:
  ground: "#F4F8F7"
  on-ground: "#111817"
  panel: "#FFFFFF"
  on-panel: "#111817"
  ink: "#111817"
  muted: "#4F5D5B"
  accent: "#0B6B66"
  on-accent: "#FFFFFF"
  accent-hover: "#085450"
  line: "#D5E1DF"
  edge: "#6F817E"
  tint: "#E2EEEC"
  cell: "#E8F0EF"
  band: "#CDE2DF"
  plan: "#3D7B76"
  hatch: "#A8CECA"

typography:
  h1:
    fontFamily: "Science Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: 52px
    fontWeight: 480
    fontStretch: 108%
    lineHeight: 1.1
    letterSpacing: -0.012em
  h2:
    fontFamily: "Science Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: 32px
    fontWeight: 500
    fontStretch: 106%
    lineHeight: 1.2
    letterSpacing: -0.008em
  h3:
    fontFamily: "Science Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 600
    fontStretch: 92%
    lineHeight: 1.35
  body:
    fontFamily: "Science Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 360
    fontStretch: 88%
    lineHeight: 1.6
    fontVariantNumeric: "tabular-nums lining-nums"
  grid-label:
    fontFamily: "Science Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 380
    fontStretch: 80%
    lineHeight: 20px
  price:
    fontFamily: "Science Gothic, Helvetica Neue, Arial, sans-serif"
    fontSize: 52px
    fontWeight: 450
    fontStretch: 100%
    lineHeight: 1.1

rounded:
  cell: 3px
  control: 8px
  panel: 12px

spacing:
  cell-gap: 2px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  split: 56px
  section: 88px
  section-mobile: 56px

layout:
  maxWidth: 1312px
  gutter: 32px
  gutterMobile: 16px
  gridNameColumn: 232px
  gridGapColumn: 46px

components:
  button-primary:
    backgroundColor: "#0B6B66"
    textColor: "#FFFFFF"
    height: 44px
    rounded: 8px
  button-line:
    backgroundColor: "#FFFFFF"
    textColor: "#111817"
    borderColor: "#6F817E"
    height: 44px
    rounded: 8px
  card:
    backgroundColor: "#FFFFFF"
    borderColor: "#D5E1DF"
    rounded: 12px
  month-signed:
    backgroundColor: "#0B6B66"
  month-written:
    pattern: "135 degree stripes, #0B6B66 and #A8CECA"
  month-gap:
    backgroundColor: "#FFFFFF"
    borderColor: "#111817"
    borderWidth: 1.5px
  month-planned:
    backgroundColor: "#E8F0EF"
    barColor: "#3D7B76"
---

# Signed Week

## Intent

The person who opens this page trains apprentices and already keeps a training record, on paper or
in an app. The page says one thing a trainer knows and often learns late: without the record handed
in, there is no final examination. Everything under that line is the record itself, set against the
training plan, so the buyer sees a gap before reading a feature.

The departure from record apps is that **the gaps are the product**. Writing and exporting a record
is the usual offer; here the first object after the headline is the whole apprenticeship, 24 skills
by 42 months, with every planned month that has nothing written drawn as an outline.

## Colour

One accent, deep teal `#0B6B66`, on a pale cool ground `#F4F8F7`. Teal means done: a signed month,
a primary button. There is no warning colour. A gap is an ink outline on white, the strongest
contrast on the page, and it needs no hue to read as missing.

| Pair | Ratio |
|---|---|
| ink `#111817` on ground `#F4F8F7` | 16.8 |
| muted `#4F5D5B` on ground | 6.4 |
| muted on tint `#E2EEEC` | 5.8 |
| accent `#0B6B66` as link text on ground | 5.9 |
| white on accent | 6.4 |
| edge `#6F817E` on panel (control edges, 3:1) | 4.1 |
| plan `#3D7B76` on cell `#E8F0EF` (graphic, 3:1) | 4.2 |
| plan on the current month band `#CDE2DF` (graphic, 3:1) | 3.6 |

## Type

Science Gothic only, used at three widths of its `wdth` axis: 106 to 108 for headings, 88 for text,
80 for the grid's skill names. At width 100 running text reads wide and technical, so text is set
narrower. Weights stay between 360 and 650; nothing is black and nothing is condensed at display
size. Figures are tabular as served. Bold digits are slightly wider than regular ones, so columns of
figures are set in one weight.

## Layout

A 1312px column with 32px gutters. Hero: headline, one sentence and one button on the left, the
photograph beside it. Then, in this order: the grid, writing a week, sign-off with the law in four
short lines, price with a head count, request. Sections are separated by a hairline and 88px of
space. There is no FAQ, logo row or testimonial.

## Elevation and shape

Flat. Cards are white with a 1px line and 12px corners; controls have 8px corners; month cells 3px
with a 2px gap between them. The only shadow is under the open menu on a phone.

## Motion

None on load. "Show these cells on the grid" pulses three cells twice. Under
`prefers-reduced-motion` the pulse is replaced by a static outline and scrolling is instant.

## Imagery

Two images, both about the work and never about a person: two gloved hands tightening a terminal on
a practice board lying on the bench, beside the headline, and a tidy practice board in a workshop
beside the request form. Both were generated with OpenAI's image tool through Codex on 23 December 2026 and
show no real person or product.

A trade reader checks the picture before the copy. To replace either one, keep gloves on any hand
that works on a board, no maker's marks or lettering, no faces, a tool that could really do the job
(a screwdriver points into its screw), and wiring that survives a close look: no green-and-yellow on
a breaker, no wire that joins another between terminals. Sources are in
`PHOTOS.md`.

## Components

- **Month cell.** Five states: signed (solid teal), written and not signed (striped), gap (ink
  outline), planned (a short bar, so consecutive months read as a plan line), not planned (faint).
- **Grid.** A real table: skill as row header, months as column headers, group rows with their open
  gaps. A "Gaps" column tallies each row. "Open gaps first" or "Plan order".
- **Gap panel.** The pressed skill, the months it was missed, and the next three weeks in the
  station rota that could cover it. Chips list every skill with a gap.
- **Week card.** Five days, each entry a plan skill, hours and a sentence. The day total sits at the
  right; the week sends only when it reaches 40 hours.
- **Signature card.** The same week as the trainer reads it, with Sign and Return with a note.
- **Head count.** A stepper that multiplies the price; the request form follows it.

## Data

Everything is computed from one block in the page script: the plan (month spans and missed months
per skill), a Thuringian holiday calendar, the firm's leave, two hand-written weeks and the station
rota. Past company days are generated as two four-hour entries drawn from that month's planned
skills. A gap is a planned month, now over, with no hours.

## The legal statements

Read on gesetze-im-internet.de in December 2026: BBiG § 13 Satz 2 Nr. 7, § 14 (2), § 43 (1) Nr. 2
and § 44 (2); HwO § 36 (1) Nr. 2; IndElAusbV §§ 2, 4, 6 and 13 (1). The signature and the PDF are
the product's own flow and the page does not present them as legal duties. A buyer adapting the
theme to another trade or country must check these lines first.

## Responsive behaviour

- Above 1180px the grid has a 232px name column; below it narrows to 188px and the labels tighten.
- At 960px and below the table is replaced by one strip of 42 months per skill, so all three and a
  half years stay visible without sideways scrolling. A strip with gaps is a button.
- At 860px and below the navigation becomes a menu button.
- At 640px and below day and signature rows stack.

## Accessibility

Skip link, one `h1`, a captioned table with row and column headers, and a spoken state in every
month cell. Each gap is a button named with its skill and month. State is never colour alone:
signed, striped, outlined and barred differ in shape. The menu closes on Escape. Form errors are
written under the field and focus moves to the first.

## Do and don't

- Do keep the outline for a missing month. A red fill would compete with the teal and read as an
  error in the software.
- Do derive the gap counts from the cells; never type them.
- Do label the skills as your own plan. They are not the official framework plan.
- Do not add percentages, progress rings or badges. A trainer acts on a named skill and a week.
- Do not put a face or a classroom in the photographs.
