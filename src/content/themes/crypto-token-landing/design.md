---
version: alpha
name: Crypto Token Landing / Tidewater
description: A token page that reads like a prospectus, not a promise. Petrol blue ground, tall condensed bone capitals, dot-matrix figures, and the whole fixed supply drawn as 100 dots that fill like tide gauges as tokens unlock. It shows no price and has a section called What can go wrong.

colors:
  petrol: "#0F2C36"
  on-petrol: "#EDE6D6"
  panel: "#16404D"
  on-panel: "#EDE6D6"
  bone: "#EDE6D6"
  on-bone: "#0F2C36"
  muted: "#9DB4B8"
  hairline: "#2F5865"
  brass: "#D9A441"
  on-brass: "#0F2C36"
  dot-community: "#EDE6D6"
  dot-treasury: "#7FB7B2"
  dot-team: "#C98B6B"
  dot-investors: "#8FA3C8"
  dot-liquidity: "#D9A441"

typography:
  headline:
    fontFamily: "'Sofia Sans Extra Condensed', 'Arial Narrow', 'Roboto Condensed', sans-serif"
    fontSize: 100px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: 0.005em
  heading:
    fontFamily: "'Sofia Sans Extra Condensed', 'Arial Narrow', 'Roboto Condensed', sans-serif"
    fontSize: 72px
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: 0.01em
  figure-large:
    fontFamily: "Doto, 'Courier New', ui-monospace, monospace"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.02em
  figure:
    fontFamily: "Doto, 'Courier New', ui-monospace, monospace"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.02em
  lead:
    fontFamily: "'Sofia Sans', 'Segoe UI', 'Helvetica Neue', sans-serif"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  body:
    fontFamily: "'Sofia Sans', 'Segoe UI', 'Helvetica Neue', sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  label:
    fontFamily: "'Sofia Sans', 'Segoe UI', 'Helvetica Neue', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  small:
    fontFamily: "'Sofia Sans', 'Segoe UI', 'Helvetica Neue', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0

rounded:
  none: 0px
  dot: 999px

spacing:
  base: 8px
  dot-gap: 6px
  dot-gap-small: 4px
  gutter: 24px
  margin: 80px
  section: 128px

layout:
  page-max: 1280px
  columns: 12
  margin-column: 2
  measure: 64ch
  header-height: 76px
  hero-exhibit: 460px
  rule: 1px
  ring: 2px
  control-height: 52px
  control-height-small: 40px
  locked-tint: 14%
  dim: 0.16
  breakpoint-hero: 1100px
  breakpoint-stack: 900px
  breakpoint-mobile: 640px

motion:
  quick: 150ms
  fill: 260ms
  open: 200ms
  stagger: 3ms
  ease: "cubic-bezier(.2, .7, .2, 1)"

components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.on-brass}"
    borderColor: "{colors.brass}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "{layout.control-height}"
    paddingInline: 24px
  button-primary-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.on-bone}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.on-petrol}"
    borderColor: "{colors.muted}"
    borderWidth: "{layout.ring}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "{layout.control-height}"
  button-secondary-hover:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.bone}"
  button-small:
    typography: "{typography.small}"
    height: "{layout.control-height-small}"
    paddingInline: 16px
  supply-dot:
    rounded: "{rounded.dot}"
    ringWidth: 1.5px
    lockedFill: "holder colour at {layout.locked-tint}"
    unlockedFill: "holder colour, rising from the bottom to the unlocked share of that million"
    gap: "{spacing.dot-gap}"
  supply-grid:
    columns: 10
    rows: 10
    dotValue: "1,000,000 TDW"
    order: "community, treasury, team, investors, liquidity, row by row"
  legend-row:
    backgroundColor: transparent
    hoverBackground: "{colors.panel}"
    textColor: "{colors.on-petrol}"
    subColor: "{colors.muted}"
    valueTypography: "{typography.figure}"
    selectedMarker: "4px inset bar in {colors.brass}"
    dimOthers: "{layout.dim}"
  exhibit:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-panel}"
    padding: 32px
    rounded: "{rounded.none}"
  unlock-slider:
    trackHeight: 2px
    trackColor: "{colors.muted}"
    thumbSize: 20px
    thumbColor: "{colors.brass}"
    rounded: "{rounded.none}"
  risk-row:
    titleTypography: "{typography.heading}"
    numberTypography: "{typography.figure-large}"
    openBackground: "{colors.panel}"
    borderColor: "{colors.hairline}"
  focus-ring:
    color: "{colors.brass}"
    width: "{layout.ring}"
    offset: 2px
---

# design.md: Crypto Token Landing / Tidewater

## Overview

Tidewater is a protocol that pays people who run tide gauges and river-level sensors. Its token, TDW, is what data buyers spend and what operators earn, and the supply is fixed at 100,000,000. The page exists to say what the token does and what can go wrong with it, in that order of honesty. It is built as a prospectus: numbered sections in a margin column, exhibits with figure captions, a contents list for the paper, and a footer whose largest sentence is "This page is not investment advice."

The genre's habits are what this page refuses: no price ticker, no countdown, no glowing orb, no neon on near-black, no "to the moon". The single idea that carries the design is **the supply as 100 dots**. One dot is one million tokens. Each dot is a tiny tide gauge: it fills from the bottom to the share of that million that has unlocked, and a dot that is still locked is an empty ring. The hero shows the state on Thursday 3 December 2026, and the unlock exhibit lets you move the date and watch the same dots fill.

### What must survive a rebuild

1. **One schedule function.** `unlockedAt(month)` returns whole tokens per holder for 0 to 48 months after launch (1 March 2026 to 1 March 2030). The hero dots, the chart, the five figures, the total and the slider's announced value all read it. Never compute a figure anywhere else. The total is the sum of the rounded parts, so the five figures always add up.
2. **Dots fill like water.** A dot's fill is `clamp(unlocked / 1,000,000 - index, 0, 1)`, drawn as a solid colour rising from the bottom (a `scaleY` from the bottom edge). Partial dots show partial levels: treasury at 5.25M has five full dots and a sixth a quarter full.
3. **No price.** Not hidden, absent. The copy says so.
4. **Risk before reward.** "What can go wrong" is section 3 of 6, before audits and governance, and its intro asks to be read first.
5. **Only brass speaks.** One accent colour, used for the primary action, links, focus, the slider and the selected holder. If something else wants brass, it does not get it.

### The schedule, as rules

| Holder | Allocation | Rule | Unlocked on 1 Dec 2026 |
|---|---|---|---|
| Community rewards | 42,000,000 | Released as sensors report, capped at 10,500,000 a year; the chart assumes 875,000 every month from 1 April 2026 | 7,875,000 |
| Treasury | 21,000,000 | Four tranches of 5,250,000, each 1 March from 2026 to 2029 | 5,250,000 |
| Team | 18,000,000 | Nothing for a year, then 1/36 a month from 1 April 2027 (500,000) | 0 |
| Investors | 14,000,000 | Same as team (about 388,889 a month) | 0 |
| Liquidity | 5,000,000 | All at launch | 5,000,000 |
| Total | 100,000,000 | | 18,125,000 (18.1%) |

Checks the page passes: at launch 10,250,000; at 1 April 2027 27,763,889; at 1 March 2030 exactly 100,000,000. Today is Thursday 3 December 2026, so the slider's "today" is month 9 (1 Dec 2026), the last step on or before it.

### Page order

Header (wordmark, six section links) / Hero: H1, lead, Read the paper, Copy contract address, three-figure term strip; Fig. 1, the 100 dots and the legend / 01 What the token does: three paragraphs and a payment traced in three steps (250 TDW paid, 245 to operators, 5 burned) / 02 Unlock schedule: the exhibit (date readout, stepped chart, slider, the 100 dots again, five figures and total) and three notes / 03 What can go wrong: five disclosures / 04 Audits: two rows / 05 Governance: four lines / 06 The paper: contents with page numbers and facts / Footer: the contract address in full, the not-advice line.

## Colors

The ground is `petrol` `#0F2C36`, a real blue with green in it, the colour of deep water under an overcast sky. It is deliberately not near-black: the genre's default is black with neon, and this page is a document. `panel` `#16404D` is one step lighter and marks exhibits and open risk rows; it is a surface for content, not decoration.

Text is `bone` `#EDE6D6` (11.78:1 on petrol, 9.01:1 on panel). `muted` `#9DB4B8` is for secondary text and is also the control border colour (6.73:1 on petrol, 5.15:1 on panel, so it passes 4.5:1 as text and 3:1 as a border). `hairline` `#2F5865` (1.89:1) draws section rules, row rules and chart gridlines only; it is never a control border, because it fails 3:1 on purpose.

`brass` `#D9A441` is the one accent: 6.51:1 on petrol, 4.98:1 on panel. Text on brass is `on-brass`, the petrol itself.

The five holder colours are muted, earthy and distinguishable without being a rainbow: community is bone, treasury a sea-glass teal `#7FB7B2`, team a terracotta `#C98B6B`, investors a slate blue `#8FA3C8`, liquidity brass. Each passes 3:1 as a graphic on petrol (5.15:1 to 6.51:1) and on panel (3.94:1 to 9.01:1). Liquidity sharing brass is intentional: liquidity is the only holder fully in the market, and the colour of "what you can act on" fits it. No holder colour ever carries text.

Two derived values are tokens too: `locked-tint` (14%, the share of a holder colour that shows inside a locked ring) and `dim` (0.16, the opacity of holders that are not in focus).

Measured pairs (WCAG 2.x):

| Pair | Ratio | Use |
|---|---|---|
| bone on petrol | 11.78:1 | all text |
| bone on panel | 9.01:1 | exhibit text |
| muted on petrol | 6.73:1 | secondary text, control borders |
| muted on panel | 5.15:1 | secondary text inside exhibits |
| brass on petrol | 6.51:1 | links, focus ring, selected value |
| brass on panel | 4.98:1 | date readout, open risk number |
| petrol on brass | 6.51:1 | primary button label |
| petrol on bone | 11.78:1 | primary button label on hover |
| dot colours on petrol | 5.15:1 to 11.78:1 | dots, swatches, chart bands |
| team dot on panel | 3.94:1 | the lowest graphic pair |

## Typography

Three families, one Google Fonts link with `display=swap`.

- **Sofia Sans Extra Condensed 800, uppercase**, for the headline, section headings, risk titles and the not-advice line. Condensed capitals fit a long, plain sentence into a short measure and read like a notice posted on a harbour wall. The headline is three fixed lines ("TDW pays for / water-level data. / That is all it does."), each a block, so it never orphans a word; the third line is in `muted`, the quiet second half of the sentence.
- **Sofia Sans** 400, 600 and 700 for everything that is read: lead, body, labels, small print. It is the same family's normal width, so the page has one voice in two widths.
- **Doto 700** for figures only: supply, unlocked amounts, percentages, dates, section numbers, audit counts, page numbers. It is a dot-matrix face, so the figures are made of the same dots as the supply grid. It is never used for a sentence, and never below 18px, where its dots stop reading.

Sizes: `headline` is `clamp(46px, 28px + 5vw, 100px)` (6.2vw between 901 and 1100px so the three lines fit the narrower column); `heading` `clamp(40px, 5vw, 72px)`; `figure-large` `clamp(28px, 3vw, 40px)`; `figure` 28px; `lead` `clamp(19px, 1.6vw, 22px)`; `body` 18px; `label` 16px; `small` 14px. The front matter gives the upper bounds. The term strip's figures shrink with the viewport (`clamp(20px, 1.95vw, 28px)`) so the three stay on one line.

Tabular figures only where digits stack: the contract address. Doto is monospaced already.

## Layout and grid

Twelve columns inside a 1280px page with a fluid side margin (`clamp(16px, 5.6vw, 80px)`). Every section uses the same prospectus frame: a hairline across the full width, then a two-column margin holding the section number in Doto, and the heading and body in the remaining ten. Running text stops at 64ch.

The hero is two columns: a flexible text column and a 460px exhibit column (400px between 901 and 1100px). The exhibit holds the 10 by 10 grid at full column width, the legend directly under it, and a one-line figure caption. At 1440 by 900 the brand, the H1, both actions and the whole exhibit fit in the first viewport.

The unlock exhibit is a `panel` block: date readout and status line, the chart at full width, the slider aligned to the plot area (JS sets its width and left margin so the thumb's centre sits on the month it names), then the small grid beside the five figures and the total.

Section spacing is `section` 128px (96px at 900px and below).

## Elevation and borders

None. No shadows anywhere. Depth comes from two flat surfaces (petrol and panel) and from rules: 1px `hairline` for structure, 2px `muted` for controls, 2px `brass` for focus. A pinned legend row shows a 4px brass bar on its left edge, drawn as an inset shadow so it takes no space.

## Shapes

Two radii and nothing between them: `none` 0px for every rectangle (buttons, panels, the slider thumb, rows) and `dot` 999px for circles (supply dots, legend swatches, flow nodes, the wordmark). The tension between square document furniture and round data is the look. The wordmark is three small gauges at rising water levels, the last one brass.

## Motion

- Load: the hero dots fill once, bottom to top, staggered 3ms per dot over 260ms each, finished in under 600ms. Then the stagger is removed so later changes respond at once.
- Slider: the small grid's dots rise or fall over 260ms; the chart cursor and figures update instantly.
- Focus a holder: others fade to 0.16 over 150ms.
- Risk rows open by animating `grid-template-rows` from 0fr to 1fr over 200ms; the plus turns into a minus.
- `prefers-reduced-motion: reduce`: no fill animation, no stagger, no row animation, smooth scrolling off. Only the 150ms opacity fade remains. Nothing loops anywhere.

## Components

### Buttons
Square, 52px tall (40px small). Primary: brass fill, petrol text, a drawn arrow (a 2px line and a rotated corner); hover turns it bone. Secondary: transparent with a 2px `muted` border; hover fills `panel` and brightens the border to bone. The Copy contract address button carries the short address (`0x4f2A…2f17`) in muted tabular figures after its label. Disabled is not used on this page; if needed, `muted` text on a `hairline` border with no hover.

### Copy confirmation
Text, not a toast: a status line (`role="status"`) under the buttons that reads "Copied 0x4f2A…2f17. Compare it with the full address at the foot of this page." with a small brass dot, cleared after eight seconds. If the clipboard fails it says so and points to the full address.

### Supply grid (signature)
Anatomy: 100 `span.dot` in a 10-column CSS grid with `aspect-ratio: 1` and a 6px gap (4px in the small grid). Each dot has `data-h` (holder) and `data-k` (its index within the holder). Locked area: a 1.5px inset ring in the holder colour over a 14% tint of it. Unlocked area: a `::after` in the full holder colour, `transform: scaleY(var(--fill))` from the bottom. States: default; dimmed (opacity 0.16) when another holder is in focus; in focus (ring 2.5px, tint 30%) so an entirely locked holder still reads clearly. The grid is `role="img"` with a label that spells out the allocation.

### Legend
A list of buttons, one per holder: swatch, name, a small line ("7.88M of 42M unlocked", or "none unlocked yet", or "all unlocked"), and the share in Doto. Hover or focus previews that holder (others dim in the grid and in the chart); click or Enter pins it (`aria-pressed`, brass bar, brass value); Escape unpins. One tab stop: arrow keys, Home and End move between rows (roving `tabindex`). Pointing at a dot or a chart band previews its holder too. In the hero the row is one line on wide screens; below 1100px the small line moves under the name.

### Unlock chart
Inline SVG drawn by script at the container's real pixel size (redrawn on resize, so labels stay 13px on a phone). Five stacked step bands in the holder colours, never curves: the value holds flat for a month, then steps. A bone total line on top; a dotted "Today" line; everything after today sits under a 40% `panel` veil, because it is a schedule, not a fact. A hairline marks the cliff on 1 March 2027. A dotted line at 100M is labelled "Supply 100,000,000". The brass cursor and a brass square on the total follow the slider. Year labels thin out to 2026, 2028, 2030 below 520px.

### Unlock slider
A native `input type="range"`, 0 to 48 months, labelled "Date". Arrow keys step a month; Page Up and Page Down step a year (handled in script for a predictable twelve); Home and End go to launch and to 1 March 2030. It announces `aria-valuetext` such as "1 April 2027: 27,763,889 TDW unlocked, 27.8% of supply". Square brass thumb, 2px muted track. "Back to today" resets it to month 9.

### Payment flow
An ordered list drawn as a vertical line with three nodes: two bone dots (buyer, operators) and an empty muted ring for the burn, because burned tokens are gone. Each step has a label, an amount in Doto and a note. The amounts add up: 250 = 245 + 5, and 5 is 2% of 250.

### Risk rows
Disclosures: an `h3` wrapping a full-width button (`aria-expanded`, `aria-controls`) with the number in Doto, the title in condensed capitals and a drawn plus. Open: the row turns `panel`, the number turns brass, and two columns appear: "What could happen" and "What is in place". An "Open all five" text button toggles all and relabels itself.

### Audit table
A real table with a hidden caption. Findings are four Doto counts with their severity in small type beneath; zero counts are muted. Below 640px each row becomes a stack with the column name before each value.

### Governance lines, contents list
Rows separated by hairlines with a Doto number in a narrow first column. The contents list draws dotted leaders to the page number, like the paper it lists.

### Footer
The contract address in full, split into groups of four characters so a reader can check it group by group (the copied value has no spaces). The not-advice sentence in condensed capitals. `.example` addresses only.

### Contents menu (small screens)
Below 900px the section links fold behind a "Contents" button (`aria-expanded`); the list drops down on `panel`. Escape closes it and returns focus to the button; choosing a link or clicking elsewhere closes it.

## Responsive behaviour

- 1100px and up: two-column hero, legend rows on one line.
- 901 to 1100px: hero exhibit column 400px, headline at 6.2vw, legend rows on two lines.
- 900px and below: one column. Section number sits above the heading. The hero exhibit becomes grid beside legend, then (640px and below) grid above legend. Contents menu replaces the nav.
- 640px and below: chart 240px tall, small grid at most 200px, the five figures move under their names, audits stack, the term strip becomes a 2 by 2 grid.
- The 100 dots are never hidden or simplified at any width; at 360px each dot is about 27px.

## Accessibility

- One `h1`; sections are `section` elements labelled by their `h2`; skip link to `main`.
- Focus ring: 2px brass, offset 2px (inset on full-width rows), 6.51:1 on petrol.
- Tab order: skip link, wordmark, section links, Read the paper, Copy contract address, legend (one stop), slider, Back to today, small legend, risk rows, Open all five, footer.
- The dot grids are images with text alternatives; the figures beside them carry the same information as text.
- The slider announces date, total and share. The copy confirmation is a live status line. Risk rows use `aria-expanded` and hide their closed content from assistive technology with `visibility: hidden`.
- Every text pair passes AA; see the table under Colors.
- With fonts blocked, the fallbacks (Arial Narrow, Segoe UI or Helvetica Neue, Courier New) keep the structure: condensed capitals, a sans for text, a monospace for figures.

## Icons

None. The marks are drawn in CSS and inline SVG for this page: the wordmark's three gauges, the arrow on the primary button, the plus and minus of the risk rows, and the dots themselves.

## Do and don't

- Do keep every figure derived from the one schedule. If a number appears twice it must be the same number.
- Do let a locked dot look empty. The emptiness is the honest part.
- Do keep "What can go wrong" before audits and governance.
- Do keep brass for one job at a time: action, link, focus, selection.
- Don't show a price, a chart of a price, a market cap or a countdown.
- Don't add glow, gradients, blur, neon accents or a near-black ground.
- Don't use Doto for sentences or below 18px.
- Don't draw the chart with curves or smoothing; unlocks happen in steps.
- Don't round the rectangles. Circles are for data, squares for furniture.
- Don't add a tracked uppercase label above section headings; the Doto margin number does that job.
