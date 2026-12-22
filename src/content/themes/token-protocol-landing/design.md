---
version: alpha
name: "Token Protocol Landing / Moraine"
description: "A light landing page for Moraine, an invented Ethereum rollup and its voting token MRN. Dated network facts, one bar of the whole supply, a month-by-month unlock scrubber, a shared-scale vote table and a dated upgrade log. Sora alone, ink on a warm ground, and lime that only ever means already out."

colors:
  ground: "#F3F1EA"
  on-ground: "#101010"
  surface: "#FBFAF6"
  on-surface: "#101010"
  ink: "#101010"
  on-ink: "#F3F1EA"
  ink-soft: "#2E2D29"
  on-ink-soft: "#F3F1EA"
  lime: "#B9F03A"
  on-lime: "#101010"
  muted: "#5C5A52"
  line: "#DAD6C9"
  rule-on-lime: "#6F8E28"
  grey: "#8A8577"
  locked: "#E6E2D5"
  hatch: "#B4AF9F"
  seg-contributors: "#101010"
  seg-investors: "#3F3E38"
  seg-builders: "#6F6B5F"
  seg-foundation: "#918C77"

fonts:
  font-sans: '"Sora", "Segoe UI", system-ui, sans-serif'

typography:
  h1:
    fontFamily: "{fonts.font-sans}"
    fontSize: "clamp(38px, 5.85vw, 84px)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: -0.045em
  figure:
    fontFamily: "{fonts.font-sans}"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.045em
  h2:
    fontFamily: "{fonts.font-sans}"
    fontSize: "clamp(28px, 3.1vw, 42px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.03em
  h3:
    fontFamily: "{fonts.font-sans}"
    fontSize: "16px to 22px"
    fontWeight: 600
    lineHeight: 1.45
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "{fonts.font-sans}"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "12px to 14px"
    fontWeight: 400
    lineHeight: 1.55

rounded:
  radius: 14px
  radius-control: 10px
  radius-chip: 999px
  radius-mark: 4px

spacing:
  gutter: 24px
  gutter-phone: 16px
  section: 112px
  section-narrow: 80px

layout:
  wrap: 1216px
  header-height: 72px
  header-height-narrow: 64px
  control-height: 44px
  border-width: 1px
  focus-width: 2px
  focus-offset: 3px
  stack-breakpoint: 900px
  compact-breakpoint: 700px
  phone-breakpoint: 520px

components:
  header:
    backgroundColor: "{colors.ground}"
    borderBottom: "1px solid {colors.line}"
    height: "{layout.header-height}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-soft}"
    rounded: "{rounded.radius-control}"
    height: "{layout.control-height}"
  button-outline:
    backgroundColor: transparent
    borderColor: "{colors.ink}"
    hoverBackground: "{colors.surface}"
    rounded: "{rounded.radius-control}"
  facts-block:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
    borderColor: "{colors.ink}"
    dividerColor: "{colors.rule-on-lime}"
    rounded: "{rounded.radius}"
  allocation-bar:
    height: 64px
    borderColor: "{colors.ink}"
    released: "{colors.lime}"
    scheduled: "{colors.seg-contributors} to {colors.seg-foundation}"
    treasury: "diagonal {colors.hatch} on {colors.surface}"
  unlock-scrubber:
    panel: "{colors.surface}"
    outByMonth: "{colors.lime} with a 1px {colors.ink} edge"
    outLater: "{colors.grey}"
    locked: "{colors.locked}"
    treasury: "diagonal {colors.hatch}"
    selected: "1px {colors.ink} frame around the column"
  vote-bar:
    for: "{colors.ink}"
    abstain: "{colors.grey}"
    against: "diagonal {colors.ink} with a 1px edge"
    quorum: "2px {colors.lime} rule edged in {colors.ink}"
  chip:
    executed: "{colors.lime} fill"
    waiting: "lime dot"
    defeated: "{colors.ink} fill"
    none: "dashed {colors.grey}"
    rounded: "{rounded.radius-chip}"
---

# Token Protocol Landing / Moraine

## Intent

Moraine (`moraine.example`, Moraine Foundation, Zug) is an invented rollup on Ethereum with a voting
token, MRN. The reader is a holder, a delegate or a journalist checking facts on 5 December 2026:
who holds what, how much unlocks next month, and what governance has shipped.

It is deliberately not a token sale page. There is no price, no market value, no countdown, no buy
button, no exchange logo and no promise of returns. A buyer adapting the theme should keep it that
way: the page's credibility comes from what it leaves out.

The one distinctive decision: **lime means already out.** Released tokens, executed votes, shipped
upgrades and measured figures are lime. Anything not yet released is ink, grey, pale fill or
hatching. Buttons are ink, so lime never says "press me". The single exception is the scrubber thumb,
which marks how far into the schedule the page is showing.

Rejected: a dark neon layout (the default of the genre), a docs layout with a side rail (reads as a
manual), a stacked area chart by holder (six colours, and the treasury looks scheduled).

## Colour

| Pair | Hex | Measured contrast |
|---|---|---|
| Ink on ground | `#101010` on `#F3F1EA` | 16.84:1 |
| Ink on surface | `#101010` on `#FBFAF6` | 18.22:1 |
| Muted on ground | `#5C5A52` on `#F3F1EA` | 6.11:1 |
| Muted on surface | `#5C5A52` on `#FBFAF6` | 6.62:1 |
| Ink on lime | `#101010` on `#B9F03A` | 14.12:1 |
| On-ink on ink | `#F3F1EA` on `#101010` | 16.84:1 |
| On-ink on hover | `#F3F1EA` on `#2E2D29` | 12.20:1 |
| Grey marks on surface | `#8A8577` on `#FBFAF6` | 3.53:1 |

Lime against the ground is only about 1.1:1, so a lime shape always carries a 1px ink edge or sits on
ink, and lime is never a text colour. `locked`, `hatch` and `line` are quiet fills and rules; every
quantity they stand for is also written in figures. Disabled buttons are faded to 35 to 40% opacity,
below 3:1 by intent.

## Type

One family, Sora, from one Google Fonts link (400, 500, 600, 800). The statement and the three figures
use 800; headings 600. Digits are tabular as served (checked with the catalog's tabular-figures
script), and the body sets `tabular-nums lining-nums`. Sora is wide: keep headlines short and test the
allocation labels after any rename.

## Layout

A 1216px column with 24px gutters. Order:

1. Header: mark, wordmark, five anchor links, Docs, Open the bridge. Sticky.
2. Statement, lede and two buttons, then the three dated facts in one lime block.
3. The token: one bar of 100%, its labels and key, then the holder table.
4. Unlock schedule: readout with month steps, chart, range input, legend and three jumps, a meter for
   each scheduled holder, the treasury set apart in a dashed box.
5. Governance: four steps, then recent votes.
6. Upgrades shipped: dated log, with Next beside it.
7. Where MRN is used: contract address, bridge, four venues.
8. Risks and disclosures, then the footer.

At 1440 by 900 the first view holds the statement, the facts and the whole allocation bar.

## Elevation and shape

No shadows. Surfaces step from ground to surface with 1px rules. Cards 14px, controls 10px, chips and
jumps fully round, chart marks 2px to 4px. The incident marker in the log is square where shipped
items are round, so the two differ without colour.

## Motion

The lime part of the allocation bar grows once on load (500ms). Meters ease when the month changes
(200ms). Nothing else moves; both stop under `prefers-reduced-motion`.

## Imagery

No photographs and no faces, by design. The visuals are drawn from the page's data: a sparkline of
monthly transactions, a tick rule of batches in an hour, fourteen day cells (seven to withdraw, seven spare), the allocation bar, the
month columns, meters and vote bars. The mark is three stacked strata of growing width, the lowest in
lime. If you add photography, keep it out of the first view and never use a coin, a globe or a render.

## Data

Everything is computed from one block at the top of the script: `SUPPLY`, `QUORUM`, `BUCKETS`, `VOTES`
and `NETWORK`. Month 0 is April 2026, the launch; releases run on the 1st of each month.

| Holder | Share | MRN | Rule |
|---|---|---|---|
| DAO treasury | 33.64% | 336,400,000 | Only by passed treasury votes (9,000,000 so far) |
| Core contributors | 22.56% | 225,600,000 | 12 month cliff, linear to month 48 |
| Investors | 17.10% | 171,000,000 | 12 month cliff, linear to month 36 |
| Users | 12.65% | 126,500,000 | All at launch |
| Builders fund | 8.55% | 85,500,000 | Linear over 48 months |
| Moraine Foundation | 5.50% | 55,000,000 | 11,000,000 at launch, then 1,000,000 for 44 months |

Out on 5 December 2026: 168,750,000. At the April 2027 cliff: 293,275,000. In December 2030:
672,600,000 out and 327,400,000 still in the treasury.

`checkModel()` runs on load and logs an error if the buckets do not sum to the supply, a bucket
unlocks more than it holds, a schedule is unfinished in December 2030, out plus treasury is not the
supply, or a vote's stated result disagrees with its totals.

The exit figure is the timelock (14 days) less the withdrawal time (7 days). Keep the timelock longer
than the withdrawal, or the page promises a way out that does not exist.

Typed, not computed: the upgrade log, the Next list, the governance step durations, vote close and run
dates, and "5 December 2026". Change them when you change the data.

## Components

`components.html` shows each on one sheet: header, buttons, chips, facts, allocation bar and holder
table, unlock scrubber, meters in their three states, steps, vote table, upgrade log, address card,
venues, disclosure and footer.

## Responsive behaviour

- **1100px:** nav tightens, the Docs link leaves the header, hero buttons drop under the lede, bar
  labels shrink.
- **900px:** header becomes a Menu drawer (with Docs and the bridge button), facts stack, the holder
  table and vote table become stacked rows, two column layouts collapse, steps go two across.
- **700px:** bar slims, chart shortens to 208px with 1px column gaps, meters stack.
- **520px:** gutters 16px, hero buttons full width, steps one across, address wraps above its button.

Checked at 320, 360, 390, 768, 900, 901, 1024 and 1100px with no page-level horizontal overflow.

## Accessibility

One `h1`, landmarks, a skip link and visible focus. The scrubber is a native range input with
`aria-valuetext` naming the month and the share out; arrow keys, Home and End work, and there are
buttons for one month either way. A status line announces the month and the amount out, and a click
on a column picks that month. The chart is hidden from assistive technology because the readout,
the holder meters and the table carry the same numbers. Results are words in chips, and vote totals
are written under each bar, so nothing depends on colour. The copy button falls back to selecting the
address. Escape closes the menu and returns focus to its button.

## Do and don't

- Do keep lime for what has happened.
- Do keep the treasury visibly apart from anything with a date.
- Do keep incidents in the same log as upgrades.
- Do date every network figure.
- Don't add a price, a chart of a price, a countdown, a buy or swap widget, or an amount in money.
- Don't turn Next into quarters.
- Don't use real exchange, fund or auditor names or logos.
- Don't go dark, add glow or a 3D coin, or colour the bar like a rainbow.
