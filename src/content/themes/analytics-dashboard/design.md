---
version: alpha
name: Standfirst Analytics Dashboard
description: "A product analytics dashboard edited like a front page: the screen title states what happened this period, every chart carries a headline with its finding, and rules in three weights do the work that cards do elsewhere."

colors:
  page: "#FFFFFF"
  on-page: "#111111"
  band: "#F3F3EF"
  on-band: "#111111"
  ink: "#111111"
  on-ink: "#FFFFFF"
  muted: "#5F5F5A"
  hairline: "#D6D6D0"
  context: "#8A8A83"
  previous: "#77776F"
  lead: "#BE1E6E"
  on-lead: "#FFFFFF"
  ramp-1: "#FBE6EF"
  on-ramp-1: "#111111"
  ramp-2: "#F2B8D2"
  on-ramp-2: "#111111"
  ramp-3: "#E284B0"
  on-ramp-3: "#111111"
  ramp-4: "#D04C8E"
  on-ramp-4: "#111111"
  ramp-5: "#BE1E6E"
  on-ramp-5: "#FFFFFF"
  good: "#17734A"
  bad: "#B3261E"

typography:
  headline:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 60px
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: -0.02em
  deck:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  chart-headline:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  figure:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.02em
  kicker:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.06em
  body:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  axis:
    fontFamily: "\"Schibsted Grotesk\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em

rounded:
  none: 0px
  control: 2px

spacing:
  row: 32px
  gutter: 24px
  section: 48px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px

layout:
  page-max: 1320px
  page-pad: 24px
  page-pad-mobile: 16px
  columns: 12
  masthead-height: 56px
  nav-height: 36px
  row-height: 32px
  control-height: 28px
  button-height: 32px
  measure: 70ch
  rule-masthead: 3px
  rule-section: 2px
  rule-hair: 1px
  breakpoint-stack: 1079px
  breakpoint-mobile: 719px
  duration-draw: 600ms

components:
  button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    typography: "{typography.body}"
    fontWeight: 700
    rounded: "{rounded.control}"
    height: 32px
    paddingInline: 12px
  button-hover:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
  button-active:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
  segmented-option:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    borderColor: "{colors.context}"
    rounded: "{rounded.control}"
    height: 28px
    minWidth: 36px
  segmented-option-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  checkbox:
    size: 16px
    borderColor: "{colors.context}"
    checkedBackground: "{colors.ink}"
    rounded: "{rounded.control}"
  kicker:
    typography: "{typography.kicker}"
    textColor: "{colors.ink}"
  story:
    ruleTop: "2px solid {colors.ink}"
    paddingTop: 12px
    rounded: "{rounded.none}"
  figure-strip:
    ruleTop: "2px solid {colors.ink}"
    dividerColor: "{colors.hairline}"
    valueTypography: "{typography.figure}"
    sparkline: "80x24"
  data-table:
    backgroundColor: "{colors.page}"
    headerBackground: "{colors.band}"
    headerRule: "1px solid {colors.ink}"
    dividerColor: "{colors.hairline}"
    rowHeight: 32px
    leadRowMarker: "3px inset {colors.lead}"
  bar:
    trackColor: "{colors.band}"
    fillColor: "{colors.context}"
    leadFillColor: "{colors.lead}"
    height: 8px
  retention-cell:
    minWidth: 62px
    height: 32px
    gap: 2px
    emptyBorder: "1px inset {colors.hairline}"
  annotation-flag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.kicker}"
    height: 19px
  focus-ring:
    color: "{colors.lead}"
    width: 2px
    offset: 2px
---

# design.md: Standfirst

> Tokens above are normative and equal the custom properties on `:root` in `index.html` (`page` is `--page`, `lead` is `--lead`). The prose explains why those values exist, so a rebuild in any stack keeps the idea and not only the numbers.

## Overview

Standfirst is a product analytics dashboard for a small software company. The workspace on screen is **Ferngrid**, scheduling and invoicing for physiotherapy clinics, over the last 30 days (4 November to 3 December 2026) against the 30 days before.

The idea is **findings before figures**. Most dashboards hand the reader a wall of numbers and leave the conclusion to them. Standfirst is edited like the front page of a newspaper: the screen title says what happened ("Launch week doubled trials. The new cohort is leaving faster."), a deck under it gives the two numbers that prove it, and every chart below carries a headline that states its own finding. The charts are the evidence, not the story.

The hero is the top of the screen read as a front page: masthead, the page headline at display size, its deck, a ruled strip of six figures, then the lead chart with a flag planted on launch day. There are no cards anywhere. Structure comes from rules in three weights: 3px under the masthead, 2px ink above each section, 1px hairline between rows.

**Personality:** plain-spoken, exact, confident, quiet. It reads like an editor who has checked the sums.

**What it must never become:** a grid of KPI cards with tinted icons, a donut chart, a gradient-filled spline, a dark "mission control", or the dress of a real newspaper (no serif masthead, no salmon paper).

## Colors

One hue on black, white and greys. In every chart the series the headline is about is magenta (`lead`) and everything else is grey (`context`). A second hue never appears, so the eye goes straight to what the headline names.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `page` / `on-page` | `#FFFFFF` / `#111111` | Ground of the whole screen; text on it | 18.9:1 |
| `band` / `on-band` | `#F3F3EF` / `#111111` | Table header, highlighted row, chart track, holiday band | 17.0:1 |
| `ink` / `on-ink` | `#111111` / `#FFFFFF` | Text, axes, rules, primary button, selected segment, flag | 18.9:1 |
| `muted` | `#5F5F5A` | Secondary text, axis labels, previous values | 6.4:1 on page, 5.8:1 on band |
| `hairline` | `#D6D6D0` | 1px rules between rows and figures. Decorative only, never text | 1.5:1 |
| `context` | `#8A8A83` | Control borders, grey series and bars | 3.5:1 on page, 3.1:1 on band |
| `previous` | `#77776F` | The dashed previous-period line and its label | 4.5:1 on page |
| `lead` / `on-lead` | `#BE1E6E` / `#FFFFFF` | The series the headline is about, link underlines, focus ring | 5.8:1 both ways |
| `ramp-1` to `ramp-5` | `#FBE6EF` `#F2B8D2` `#E284B0` `#D04C8E` `#BE1E6E` | Retention grid, one hue in five steps | ink on 1 to 4 (15.9, 11.3, 7.3, 4.6:1), white on 5 (5.8:1) |
| `good` | `#17734A` | Delta text that is better | 5.9:1 on page, 5.3:1 on band |
| `bad` | `#B3261E` | Delta text that is worse | 6.5:1 on page, 5.9:1 on band |

Rules for colour:

- `good` and `bad` colour only the delta text, and always come with a sign and a triangle glyph, so colour is never the only signal. They mean better and worse, not up and down: a falling bounce rate is green.
- `lead` is spent once per chart. If two things are magenta, neither is the lead.
- `hairline` never carries meaning. Anything a reader must see (a control border, a focus ring) is `context`, `ink` or `lead`.
- The retention ramp is one hue so it reads as "more" and "less", never as categories.

## Typography

One family: **Schibsted Grotesk** (400, 500, 700, 800), a news grotesk with real tabular figures, loaded with a single Google Fonts link (`wght@400..900`, `display=swap`). Fallback: `"Helvetica Neue", Arial, sans-serif`. The page still reads correctly with the web font blocked.

| Token | Size / line | Weight | Use |
|---|---|---|---|
| `headline` | `clamp(32px, 4.2vw, 60px)` / 1.02, -0.02em | 800 | The page title, one finding in two short sentences. Balanced wrapping; each sentence on its own line from 1080px |
| `deck` | `clamp(17px, 2.2vw, 20px)` / 1.4 | 400 | The paragraph under the headline that proves it |
| `chart-headline` | 20px / 1.2, -0.01em | 700 | The finding above each chart, balanced, at most 36ch |
| `figure` | 32px / 1, -0.02em | 800 | KPI values in the figure strip. Proportional figures: they stand alone |
| `kicker` | 11px / 1.3, +0.06em, capitals | 700 | The section name above a chart headline ("TRAFFIC", "RETENTION") |
| `body` | 13px / 1.4 | 400 | Everything else, including tables |
| `axis` | 12px | 400 | Axis labels, deltas, sub-labels |

Tabular figures (`tabular-nums`) are used only where digits stack in a column: table number cells, the share and count columns of the bar and stacked-bar lists, the funnel counts, the retention cells and the revenue ledger. Everywhere else (readouts, deltas, previous values, running text) figures stay proportional. This is not only taste: in Schibsted Grotesk the tabular comma, full stop and colon are as wide as a digit, so "61,940" set tabular in running text reads as "61 , 940". Chart axis labels sit left-aligned on their gridlines, so they stay proportional too.

The kicker is the theme's one licensed label. It sits above chart headlines only, never above every heading on the page, and it is always ink, never coloured.

## Layout

- No sidebar. A 56px masthead holds the wordmark, the workspace name, the period as plain text, "37 online" and the one primary action, **Export CSV**. Under it a sticky 36px section nav links to Traffic, Sources, Funnel, Retention and Pages and marks the section in view with `aria-current`.
- 12 columns, 1320px max, 24px gutters (16px under 720px), 32px table rows.
- Order: masthead; headline, with the deck in 7 columns beside three further findings in 5; the figure strip (six figures divided by hairlines: label, value, delta, previous value, an 80x24 sparkline); the lead chart in 8 columns beside Sources in 4; Funnel (5) beside Retention (7); Top pages (8) beside Countries and Devices (4); Events (8) beside Revenue (4); footer with the counting method.
- Running text never runs wider than 70ch. Where a rule should span the column but the text should not (the aside under Sources and Funnel), the rule stays full width and padding holds the text to the measure.

## Elevation and borders

There is no elevation. No shadows, no cards, no raised surfaces. Hierarchy is drawn with rules, the way a printed page does it:

- 3px ink: under the masthead and above the footer. The frame of the page.
- 2px ink: above the figure strip and above every story. A new section starts here.
- 1px hairline: between rows, between figures, under list items. Grouping inside a section.
- 1px ink: under table headers and above totals. Where a table's meaning changes.

The only fills are `band` (table header, highlighted rows, tracks) and the data marks themselves.

## Shapes

Square by default (`none`, 0px). Only controls get `control` (2px): the button, the segmented zoom control and the checkbox, enough to read as pressable and no more. Bars, cells, flags and tags are square. Series lines use round joins and caps so the 2px line does not spike at sharp turns.

## Motion

Print, then stillness. The lead chart's lines draw once, left to right, in 600ms (`--duration-draw`) on load and after a zoom, by widening a clip rectangle; nothing else on the page moves, loops or fades in on scroll. The page looks finished 600ms after load.

The wipe takes its start time from the first animation frame's own timestamp, not from `performance.now()`, because a frame timestamp marks the start of the frame and can be earlier than a mid-frame clock read; mixing the two produces negative widths for the first frames. Any redraw without the print (resize, compare toggle) stops a wipe in flight and lands drawn.

With `prefers-reduced-motion: reduce`, charts appear drawn, zoom changes are instant and in-page jumps do not smooth-scroll.

## Components

### Masthead and section nav
Wordmark (three bars in the three rule weights, then "Standfirst" at 19px/800), a hairline, the workspace in bold, the period with a calendar icon, the online count with a square mark, and the Export CSV button pushed right. Under 1080px it wraps to two lines: brand and button on the first, period and online count on the second. Under 720px the button's visible label shortens to "CSV" beside its download icon ("Export" stays for screen readers), so brand, workspace and button still share the first line at 360px. The section nav is sticky; the current section is ink, bold, with a 2px ink underline.

### Button
One button style: ink fill, white bold text, 2px radius, 32px high, 12px padding, a 15px Radix icon before the label. Hover inverts to page fill with ink text; active is band. Focus is the 2px magenta ring, offset 2px. Disabled (in `components.html`) drops to `context` border and `muted` text on page.

### Headline, deck and further findings
The H1 is the screen title and states the period's finding. The deck proves it with two numbers. Beside the deck, "further findings" is a list of three links, each a kicker and a chart headline, jumping to the section that proves it. Links are ink with a 1px magenta underline that thickens to 2px on hover.

### Figure strip
Six figures in one ruled strip, never cards. Each: label (muted, 500), value (`figure`), delta (sign, triangle, bold, `good` or `bad`, with "better" or "worse" for screen readers), the previous value (muted), and an 80x24 sparkline with a hairline at the previous period's level: its average day, or for MRR its closing value. A sparkline is the same measure per day, so it reconciles with its figure: Visits days sum to 61,940; bounce rate and visit duration days, weighted by visits, average 41.8% and 2m 47s; Visitors per day count each browser once a day, so they sum to more than the 30-day count (51,980 against 48,210), which the counting method says in so many words. The figure the page headline is about (trial signups) has a magenta sparkline; the rest are grey. At 1079px the strip becomes 3 by 2, at 719px 2 by 3 with the sparkline on its own line.

### Story
Every section is a story: a 2px ink rule, a kicker, a chart headline that states the finding, then the chart, then a note (info icon, muted) or an aside (hairline above, muted, the bold word "Also:"). No boxes.

### Lead chart (signature)
Inline SVG drawn by the page's script from data arrays. Horizontal hairline gridlines only, value labels sitting on them inside the plot ("6,000 visits a day" on the top line), a date every seventh day (every day at 7 days, every other at 14), straight segments, no fill. The series is labelled at its right end instead of a legend; the partial last day is dotted and ends in an open circle. A black flag on a pole marks "Launch, Tue 17 Nov"; a band marks "Holiday, 26 to 27 Nov".

Controls that belong to the chart sit in one bar above it:
- **Readout line:** fixed above the plot, never a floating tooltip. At rest it shows the range total; with a day selected it shows the weekday and date, the value, the matching day of the previous period when comparing, and a note (Launch, Holiday, Partial day).
- **Zoom:** a segmented radio group, Last 7, 14, 30 days. Selected is ink with white text.
- **Compare with previous period:** a checkbox with a dashed key; on, it adds the previous period as a dashed `previous` line labelled "Previous" at its end and adds the change to the readout.
- **Crosshair:** follows the pointer (a tap holds it on touch screens). The plot is a focusable slider: arrow keys move a day, Page Up and Page Down a week, Home and End to the ends, Escape clears. `aria-valuetext` speaks the same line as the readout.
- **Daily figures:** a disclosure under the chart with the same data as a table (both periods, notes). Escape inside it closes it and returns focus to the summary.

### Horizontal bars (Sources)
One row per channel: name, count, share, then an 8px bar on a band track. The lead channel's bar is magenta and its name bold; the rest are grey. Bars are a share of the total so they compare across rows.

### Stepped funnel
Five steps, each a row with an index, name, rate of the previous step and count, then an 18px bar. The grey step is what remains; the band to its right is what was lost. The loss the headline is about ("36,790 never see pricing, 76.3%") is filled magenta with white text inside it.

### Retention grid
A real table (`role="grid"`) of weekly cohorts by week since signup, cells filled with the five-step ramp and separated by 2px. Weeks not reached yet are empty with a hairline inset. Pointing at or focusing a cell marks its row (ink rules) and column (3px ink underline on the header) and writes the readout: "16 Nov cohort, week 1: 48% of 498", plus the change against the cohort one week older. Keyboard: one tab stop (roving tabindex), arrows move, Home and End go to week 0 and week 5. The grid starts on the cell the headline is about. The legend states what the ramp does: under 40%, 40 to 49%, 50 to 59%, 60 to 99%, "100%, week 0", and "Not reached yet". Focus is a 2px ink inset with a white gap and a 2px ink outer ring, so it shows on every ramp step.

### Data table
32px rows, hairline dividers, a band header with a 1px ink rule under it, numbers right-aligned in tabular figures. A highlighted row has a band fill and a 3px magenta inset marker on its first cell. Totals sit in the footer under a 1px ink rule. Sortable headers are buttons inside `th` with `aria-sort`; the active column shows a single caret, the others a neutral double caret. Clicking the active column flips the direction. In Top pages a bar column draws the sorted column, scaled to its largest value, so bar lengths always step with the rows.

### Stacked bar with leaders (Countries, Devices)
A single 14px stacked bar, magenta for the lead item, grey for the rest, hairline for "Other". Elbow leader lines run from each segment's middle to its label row through a 56px leader column, so the bar needs no legend and the leaders of small segments have room to bend apart.

### Revenue ledger
A ledger table: opening MRR, new and lost flows each with a sub-line and an 8px bar, a net line under a 1px ink rule, the closing figure under a 2px ink rule. Under it, a two-column definition list of facts.

### Footer
A 3px ink rule, the wordmark, a line about the product, the copyright and a `.example` address, and "How these figures are counted": six definitions that make the numbers trustworthy (visitor, visit, bounce rate, what green and red mean, cohort, period).

## Responsive behaviour

- **1080px and up:** the full 12-column front page; headline sentences on separate lines.
- **720 to 1079px:** masthead wraps to two lines; deck and further findings stack; figures 3 by 2; every story full width; Countries and Devices side by side.
- **Under 720px:** 16px page padding; the dateline hides; figures 2 by 3 with hairlines; the chart shortens to 246px and its end label drops the sub-line; the holiday label goes to two lines; the retention grid and every table scroll inside their own box with a sticky first column; the bar column of Top pages hides. Scroll boxes become focusable regions, named after their table, only when they really scroll. A box that is wider than the screen fades out over its last 32px on the right (an alpha mask) until it is scrolled to its end; the fade drops while the box has keyboard focus, so its ring is never clipped.
- The signature (headline, deck, ruled figures, lead chart with its flag) is present at every width, never hidden.

## Accessibility

- One H1 (the finding), H2 for each chart headline. Landmarks: banner, two navigations (sections, further findings), main, contentinfo.
- Every chart has a text twin: the readout and `aria-valuetext` for the lead chart, the Daily figures table, labelled lists for bars and stacked bars, a real table for the retention grid.
- Deltas carry a sign, a glyph and a hidden "(better)" or "(worse)".
- Focus: 2px `lead` ring, offset 2px, 5.8:1 on page. Custom controls draw the ring on their visible box. Grid cells use the ink ring described above.
- Export CSV announces "Top pages exported as CSV, 11 lines." in a status region.
- Every text pair in the colour table meets WCAG AA; `hairline` never carries text.

## Do and don't

**Do**
- Write the finding first. If a chart has no headline that states what it shows, it does not belong on the screen.
- Spend magenta on exactly the thing the headline names, and grey on everything else.
- Separate with rules in three weights. Let white space and alignment carry the rest.
- Label series at their ends, put values on gridlines, keep a readout line fixed above the plot.
- Keep the arithmetic true: channels and countries sum to their totals, percentages are of the stated base.

**Don't**
- Don't put anything in a card, add a shadow or round a chart.
- Don't add a second hue, a categorical palette, a donut, a pie, a gradient fill or a smoothed line.
- Don't float tooltips over the chart; the readout line is the tooltip.
- Don't animate anything but the one print of the lead line.
- Don't dress it as a newspaper: no serif masthead, no salmon or cream ground, no columns of body text.

## Iconography

Radix Icons (MIT, copyright WorkOS), drawn on a 15px grid so they stay crisp at 13px text: calendar, chevron down, download, caret sort, caret up, caret down, info, and two small triangles for deltas. Inline SVG symbols, `currentColor`, always `aria-hidden` next to a text label.
