# Chart card set

Three chart cards in plain SVG: a line chart, a bar chart (grouped, with negative values) and a donut. Each
card has a title, a legend that doubles as a series toggle, a tooltip you can reach with the keyboard, and a
Chart / Table switch that shows the same numbers as a real table. Loading, error and empty are states of
the card, not afterthoughts. No library: about 550 lines of script draw straight polylines, rectangles and arcs.

**Use it** for a handful of series over a handful of categories: orders per week, revenue by month, share by
channel. The data is a small JSON object, so a server can render the card or a script can feed it.

**Do not use it** when:

- You have thousands of points, zooming, brushing or streaming data. Use a charting library; this card draws
  every mark as its own SVG element and is meant for tens of points.
- You need more than four series. Each series is told apart by line pattern, marker shape or fill pattern as
  well as colour, and there are four such styles.
- The reader needs exact values at a glance. A table or a figure beside the chart does that better; the
  chart shows shape and the table is one switch away.
- You are building a dashboard of KPI tiles. The kpi-stat-cards and sparkline components are lighter.

## Behaviour

**Pattern.** No APG pattern covers charts; closest is the Table pattern for the data alternative, with the
Radio Group pattern for the Chart / Table switch and toggle buttons (`aria-pressed`) for the legend. The plot
is one focusable `role="group"` with `aria-roledescription="chart"` and a generated sentence as its name, and
arrow keys read one point at a time. It is deliberately not a grid or a set of focusable marks: forty tab
stops per chart would be worse than one.

What must work:

1. Every card is named by its title (`aria-labelledby`, or the `aria-label` you give it) and has one polite
   `role="status"` region. The drawing is `aria-hidden`; the plot's accessible name says what the chart is,
   its span, and each series' start, end, low and high (line), totals (bar) or every slice with its share (donut).
2. Series are never told apart by colour alone: line charts vary the dash pattern and the marker shape
   (circle, square, triangle, diamond); bars and slices vary the fill (solid, hatch, stripes, dots). The
   legend swatch repeats the same style.
3. Focus the plot and press Right or Down for the first point (Left or Up for the last), then move with the
   arrows; Home and End jump; Escape clears. Each step shows the tooltip and announces the same sentence
   ("Week of 7 Sep: This year 118 orders, Same week last year 102 orders.").
4. The pointer does the same: over a point or band for line and bar, over a slice for the donut. A tap reads
   the point under the finger and the reading stays after it lifts, until a tap elsewhere, Escape or blur.
5. The donut puts no tooltip over the ring. The hole becomes the readout (the slice's value, its name and
   share) and its legend row is highlighted; leaving restores the total.
6. The legend switches series on and off. The axis rescales to what is left, the plot's name describes only
   what is shown, and the change is announced ("Same week last year hidden."). The last visible series cannot
   be switched off (`aria-disabled`). Donut shares are recomputed over the visible slices.
7. Chart / Table is a two-option radio group. The table lists every series, including ones switched off in
   the chart, with a caption, `th scope`, row headers and the same formatting. A table taller than its box is
   a named, focusable scroll region; a short one is not a tab stop.
8. Line charts break at missing values (`null`): a gap is a gap, never a line to zero, and a lone point is a dot.
   The tooltip and the table say "No data".
9. Bars hang below a zero line when values are negative; line charts may start above zero, bar charts always
   include it. Axis ticks are 1, 2 or 5 times a power of ten. With many categories labels thin out from the
   latest point backwards, so the newest is always named and none collide.
10. Loading shows a skeleton in the plot's size with `aria-busy`; the switch and legend wait. Error shows a
    `role="alert"` message that says what failed and a Try again button that raises `wt-chart:retry`. Empty
    says there is nothing yet and turns the switch off.
11. The chart redraws to the card's width (a `ResizeObserver`). At 480px of card width or less the donut
    stacks on its legend, the plot is 200px tall and every target is 44px.

## Anatomy

```
article.wt-chart[data-wt-chart]        card; container for the 480px query
├─ svg.wt-chart__defs                  hidden; the hatch, stripe and dot patterns (ids unique per card)
├─ header.wt-chart__head
│  ├─ h3 [data-title], p [data-sub]
│  └─ fieldset.wt-chart__view          Chart / Table radio group
├─ .wt-chart__body
│  ├─ [data-plot]                      role=group, one tab stop; holds svg.wt-chart__svg and the tooltip
│  ├─ [data-table]                     the table alternative (hidden until chosen)
│  ├─ [data-message]                   error or empty message
│  └─ ul.wt-chart__legend              toggle buttons: swatch, name, latest value or total or share
└─ [data-live]                         visually hidden role="status"
```

**The data** is JSON in a `<script type="application/json">` that the card points at with `data-chart="#id"`,
or an object you pass to `setData`:

```json
{ "type": "line",
  "title": "Orders per week", "subtitle": "Harbour Street, last 12 full weeks",
  "unit": "orders", "categoryName": "Week",
  "categories": ["7 Sep", "14 Sep"],
  "categoryLabels": ["Week of 7 Sep", "Week of 14 Sep"],
  "series": [ { "id": "y26", "name": "This year", "values": [118, 121] } ] }
```

`type` is `line`, `bar` or `donut`. The donut takes `slices: [{ id, name, value }]` and `totalLabel` instead of
series. Use `currency: "USD"` (a code) instead of `unit` for money; `decimals` sets the decimals shown.
`categories` are the short axis labels, `categoryLabels` the long ones for the tooltip, announcements and
table (they default to the short ones). `null` is a missing value.

## States

| State | What shows | How to reach it |
|---|---|---|
| Ready | Chart, legend, switch | `setData`, or the page's JSON |
| Loading | Skeleton, `aria-busy`, switch and legend off | `data-state="loading"` or `setState("loading")` |
| Error | Alert with Try again | `setState("error")`; Try again raises `wt-chart:retry` |
| Empty | "No returns yet" message, switch off | No series or no categories (or no slices) |
| Series off | Line or bars gone, axis rescaled, legend struck through | A legend button |
| Last series | Its button is `aria-disabled` | Only one series left on |
| Table | Table with caption and row headers; plot and legend hidden | The Table radio, or `setView("table")` |
| Reading | Tooltip and cursor (line, bar); readout in the hole (donut) | Pointer or arrow keys |
| Missing value | A break in the line; "No data" in tooltip and table | `null` in `values` |
| Narrow | Donut stacked, 200px plot, 44px targets | Card 480px wide or less |

## Tokens it reads

`--wt-bg` (card, tooltip, hatch ground, ring gaps), `--wt-surface` (table header), `--wt-surface-2` (selected
view, legend hover and active row, bar band, skeleton), `--wt-text` (title, first and second series, hatch lines,
readout), `--wt-muted` (axis labels, subtitle, third and fourth series, stripes, dots, legend values),
`--wt-border` (card, gridlines, table rules), `--wt-border-strong` (view switch, Try again, cursor line, zero
line), `--wt-accent` (the outline of the slice being read: selection), `--wt-danger` (error title), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. `--wt-success`, `--wt-warning`,
`--wt-on-accent` and `--wt-font-mono` are not used: series colours carry no good, bad or caution meaning.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | View switch (one stop), plot, each legend button, table region when it scrolls |
| Right, Down | plot | Next point or slice; the first press lands on the first |
| Left, Up | plot | Previous point or slice; the first press lands on the last |
| Home, End | plot | First, last |
| Escape | plot | Clears the tooltip, cursor and readout |
| Left, Right | view switch | Moves between Chart and Table and applies it (native radio keys) |
| Enter or Space | legend button | Switches the series on or off; focus stays on the button |
| Enter or Space | Try again | Raises `wt-chart:retry` |

## Accessibility notes

- **One tab stop for the plot.** The plot is a group with a long accessible name. Arrow keys then read one
  point at a time through the live region; the tooltip is `aria-hidden` because the live region says the same.
- **The table is the real alternative.** It is reachable from the card's own switch, not a hidden duplicate,
  so a person who cannot read the shapes gets every number, and a person who prefers numbers can stay there.
- **Live region.** Polite. Reading a point, switching a series, switching the view all announce one short sentence.
  Loading and empty are announced by their message appearing; errors are `role="alert"`.
- **Colour is never alone.** Four distinct line patterns with four marker shapes; four fills (solid, hatch,
  stripes, dots); the donut's direct labels (name, count and share) sit in the legend beside it.
- **Contrast.** Checked in both themes: text, muted and danger on `--wt-bg` at 4.5:1 or more; muted on
  `--wt-surface-2` at 4.5:1; text on `--wt-surface` and `--wt-surface-2`; text and muted marks and the accent
  outline on `--wt-bg` at 3:1 or more; `--wt-border-strong` on `--wt-bg` at 3:1 for the switch and button.
  Gridlines use `--wt-border` on purpose: they are not needed to read a value, the ticks, tooltip and table are.
- **Targets.** Legend buttons are 32px high (36px in the donut's list) and 44px at narrow width; the view
  switch is 28px and 44px at narrow width.
- **Forced colours.** Marks fall back to the system text colour and the patterns to `CanvasText` and `Canvas`.
  Dash, marker shape and fill pattern still tell the series apart. Checked only in Chromium's emulation.
- **Reduced motion.** The skeleton stops pulsing and `--wt-duration` is 0. Nothing else animates.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy one `<article class="wt-chart" data-wt-chart data-chart="#your-data">` block per card, with its JSON
   `<script type="application/json" id="your-data">`. Give each card's radio inputs a unique `name`.
   The script adds the `wt-chart--donut` class itself, from `type`.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-chart]`. Remove the specimen scripts (the clone script and the
   theme switch).
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Set the plot height with `--wt-chart-h` on a card (default 240px). A card stretched by a taller neighbour
   in a grid grows its plot to fill.

API on the element: `card.wtChart.setData(data)`, `.setState("loading" | "error" | "ready")`,
`.setView("chart" | "table")`. One bubbling event: `wt-chart:retry`, raised by Try again; answer it by loading
again and calling `setData`.

## Known limits

- **Donut versus the dashboard guideline.** Donut charts are on the catalog's own list of things to avoid in
  dashboards (angle is hard to compare). This one is here because it was asked for. It is built the safer way:
  direct labels (name, count and share in the legend row beside it), four or fewer slices, no gradient, a
  readout in the hole, and a table behind the switch. If you only need to compare shares, the bar chart does it better.
- Up to four series or slices. A fifth reuses the first style, which defeats the point.
- Series are drawn in the text and muted colours and told apart by pattern, so the card stays quiet on any
  host. To use brand colours, set `--c` on the `.s0` to `.s3` rules; the patterns and shapes still carry the
  meaning.
- Line segments are straight; there is no smoothing, area fill, stacked or horizontal bars, secondary axis,
  reference lines or annotations.
- A line chart's axis does not start at zero unless the data nears it, so slopes can look steeper than they
  are; the tick labels say where it starts. A bar chart always includes zero.
- Number formatting is `Intl.NumberFormat` in `en-US`; the locale and the week names are yours to change.
- Tested with up to 30 categories and 2 series in Chromium; not tested with hundreds of points, in Safari or
  Firefox, at 200% browser zoom, or with a screen reader (the announcements are checked as text only).
- The tooltip sits at the top of the plot beside the cursor, so it can cover other series near the top.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110), `ResizeObserver` and `color-mix`
  (for the tooltip shadow only).
