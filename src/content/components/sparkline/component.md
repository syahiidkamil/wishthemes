# Sparkline

A small trend chart for a table cell, a stat tile or a sentence. It draws a line, a filled line, bars or
win and loss marks from a list of numbers, says in words which way they moved and whether that is good,
and can be explored point by point with a pointer or the arrow keys. It is inline SVG built from a
`data-values` attribute: no chart library.

**Use it** when the shape of a trend matters more than any single number: a "last 12 weeks" column, the
tail of a KPI tile, a figure inside a paragraph.

**Do not use it** when:

- People need to read exact values, compare series or see axes and a legend. That is a chart; the chart
  card set in this collection covers it.
- There are fewer than about five points. Two values are drawn, but a plain "from 118 to 164" says more.
- The series is the main content of the page. A sparkline has no scale you can read; keep the number next
  to it.

## Behaviour

**Pattern.** No WAI-ARIA Authoring Practices pattern covers a sparkline. A static one follows the
guidance for a complex image: `role="img"` with a text alternative that carries the data. The explorable
one (`data-interactive`) borrows the APG Slider pattern with `aria-readonly="true"`, because a slider is
how assistive technology already announces "point N of M, value text".

What must work:

1. A static sparkline is one image with a full text alternative: the label, the number of periods, the
   first and last value, the direction and percentage, and the low and high with their labels. It is not a
   tab stop.
2. Direction and judgement are separate. Direction comes from the first and last value; a change under 1%
   is flat. Good or bad comes from the direction and `data-good` (`up` by default, `down` for metrics like
   refund rate). `data-tone` forces `good`, `bad` or `neutral`.
3. Judgement is never colour alone: a signed percentage ("+39%", "−20%", "Flat") with an arrow, and the
   same words in the text alternative. The line turns green or red; flat and neutral stay in the text colour.
4. Types: a line of straight segments (no smoothing), the same with a flat fill, bars that start at zero
   (negative values hang below it), and win and loss marks where only the sign counts.
5. Missing values (an empty entry in `data-values`) break the line instead of being drawn as zero; a value
   with gaps on both sides is a dot; bars show a small gap mark; the text alternative counts what is missing.
6. Short and empty series are honest: none or all missing says "No data" in words with a dashed baseline;
   one value is a dot; two values are a line; a flat series sits in the middle; zero bars are still drawn.
7. Markers: the latest value (default), the low and high as hollow dots, or none. A dashed reference line
   can mark the mean, a number, or zero.
8. Scale: each sparkline fills its own height, but never less than 30% of its mid value (so noise does not
   look like a storm). `data-scale-group` shares one scale across a column; `data-min` and `data-max` pin it.
9. Explorable mode: a read-only slider with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and
   `aria-valuetext` ("Week of 16 Nov: 158 orders"). Left and Right (and Down and Up) step one point, Home
   and End jump to the ends and stop there, Escape clears the cursor and keeps focus. A pointer shows the
   same cursor and a tooltip with the label and value; leaving hides it, and so does Escape, wherever focus
   is, until the pointer leaves and comes back. A missing point reads "no data".
10. The tooltip is fixed to the viewport so no overflow box clips it, stays inside the window, and follows
    the chart when the page scrolls.
11. Sizes: inline (16px, for sentences), default (120 by 32), large (240 by 64) and fluid (100% wide, 56px
    tall, redrawn when the container changes). An explorable chart has a 44px tall pointer target.
12. Loading shows a pulsing bar with `aria-busy`; `setValues` and `setState` update a live sparkline.

## Anatomy

```
span.wt-spark[data-wt-spark]            root, inline-flex; data attributes carry the series
├─ span.wt-spark__chart                 role="img", or role="slider" when explorable; the focus target
│  └─ svg.wt-spark__svg                 aria-hidden; line, fill, bars, dots, baseline, cursor
├─ span.wt-spark__change                "arrow + 39%", "Flat" or "No data"; aria-hidden (the label has the words)
├─ span.wt-spark__sr                    the full sentence; aria-hidden, since it is the image's name or the slider's description
└─ div.wt-spark__tip                    tooltip, aria-hidden, position: fixed
```

The script rebuilds the inside of the root, so anything you put there (a plain "118 to 164 orders over 12
weeks" for when scripts fail) is only a fallback and is replaced.

| Attribute | Values | Effect |
|---|---|---|
| `data-values` | `"118,121,,130"` | The series; an empty entry is a missing value |
| `data-labels` | `"#id"` or `"A\|B\|C"` | A JSON script with an array, or a pipe separated list; one label per value |
| `data-label` | text | Names the metric ("Orders per week"); the accessible name |
| `data-period` | `weeks`, `days`... | The plural used in the sentence ("12 weeks") |
| `data-unit` | `orders`, `%` | Appended to values; `%` is attached without a space |
| `data-currency` | `USD` | Formats values as currency (change the locale in the script) |
| `data-decimals` | `0`, `1`, `2` | Fraction digits for values |
| `data-type` | `line` (default), `bars`, `winloss` | Drawing style |
| `data-fill` | present | Flat fill under a line |
| `data-markers` | `end` (default), `end min max`, `none` | Dots |
| `data-baseline` | `mean`, `zero`, a number | Reference line |
| `data-good` | `up` (default), `down` | Which direction is good |
| `data-tone` | `good`, `bad`, `neutral` | Forces the colour and ignores direction |
| `data-show-change` | present | Shows the signed percentage with an arrow |
| `data-interactive` | present | Pointer and keyboard exploration |
| `data-size` | `inline`, `lg`, `fluid` | Default is 120 by 32 |
| `data-scale-group` | name | Sparklines with the same name share a vertical scale |
| `data-min`, `data-max` | numbers | Pin the scale |
| `data-min-span` | number, `0` to turn off | Smallest span as a fraction of the mid value (default 0.3) |
| `data-state` | `loading` | Starts as a skeleton |

## States

| State | What shows | How to reach it |
|---|---|---|
| Up and good, down and bad | Green or red line, arrow, signed percentage | Values |
| Flat, neutral | Text-colour line, "Flat" | Change under 1%, or `data-tone="neutral"` |
| Down and good | Green line with a down arrow | `data-good="down"` |
| Filled, bars, win and loss | Flat fill, zero-based bars, sign marks | `data-fill`, `data-type` |
| Gaps | Broken line, dots for isolated points, gap marks on bars | Empty entries |
| One value, two values, flat, zeros | A dot, a line, a centred line, 1px bars | Short series |
| No data | Dashed baseline and "No data" | No series or all missing |
| Exploring | Cursor line, dot or highlighted bar, tooltip, focus ring | Pointer, or focus and arrow keys |
| Loading | Pulsing bar, `aria-busy="true"` | `data-state="loading"` or `setState("loading")` |
| Inline, large, fluid | Sizes | `data-size` |

## Tokens it reads

`--wt-text` (neutral line, cursor), `--wt-success` (good line, arrows, positive win marks),
`--wt-danger` (bad line, negative win marks), `--wt-muted` (flat arrow, "No data", gap marks, tooltip label),
`--wt-border` (the fill), `--wt-border-strong` (reference and zero lines), `--wt-bg` (dot rings, tooltip),
`--wt-surface-2` (the skeleton), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`,
`--wt-duration`. Size is set with `--wt-spark-w`, `--wt-spark-h` and `--wt-spark-stroke` on the root.

It reads nothing else. `--wt-accent` is not used: a sparkline is not a selection or an action.

## Keyboard

Only an explorable sparkline (`data-interactive`, two or more values) takes part in the keyboard.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | page | Each explorable sparkline is one tab stop; focus shows the latest point |
| Left, Down | focused | Previous point; stops at the first |
| Right, Up | focused | Next point; stops at the last |
| Home / End | focused | First or last point |
| Escape | focused | Clears the cursor and tooltip; focus stays, the value returns to the latest |
| Escape | anywhere, while a tooltip shows | Closes the tooltip a pointer opened; it stays closed until the pointer leaves and returns |

## Accessibility notes

- **Text alternative.** The sentence is generated from the data, so it cannot drift from the picture:
  "Harbour Street orders per week, 12 weeks: from 118 orders to 164 orders, up 39%. Low 96 orders (Week of 5
  Oct), high 171 orders (Week of 9 Nov)."
- **Static or slider.** `role="img"` with that sentence as its name, or `role="slider"` named by the metric,
  described by the sentence, `aria-readonly="true"`, with value text per point.
- **Not colour alone.** Up and down are an arrow shape, a sign and a word; a hollow dot marks extremes;
  bars sit above or below a line; Flat is the word Flat.
- **One name, once.** The visible change text and the sentence span are both `aria-hidden`: the image's name
  (or the slider's name and description) already says it, so a screen reader reads "up 39%" once, not twice.
- **Dismissible tooltip.** The pointer's tooltip closes with Escape without moving the pointer or focus
  (WCAG 1.4.13).
- **Colour pairs.** The line and arrows are graphics, so they need 3:1: success and danger both pass on
  `--wt-bg` and on the hovered-row ground `--wt-surface-2` in both themes. Text pairs (the change text, "No
  data", the tooltip) pass 4.5:1. The change text itself stays `--wt-text` because success text on
  `--wt-surface-2` is 4.49:1 in light.
- **Pointer target.** The explorable chart gets a transparent `::after` that makes its hit area 44px tall.
- **Reduced motion.** The skeleton stops pulsing and `--wt-duration` is 0; nothing else moves.
- **Forced colours.** Lines and bars use `CanvasText`.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy one `<span class="wt-spark" data-wt-spark ...>` where you need it. Put shared labels in a JSON
   script (`<script type="application/json" id="weeks">["Week of 7 Sep", ...]</script>`) and point
   `data-labels="#weeks"` at it.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-spark]`. Remove the specimen scripts.
4. Define the Plain Stock tokens on `:root`, or map them (`--wt-success: var(--green-700)`).
5. The number format is `en-US`; the percentage rule, the 1% flat threshold and the 5px padding are
   constants at the top of the script.

Each root gets a small API (nothing on `window`):

```js
const spark = document.querySelector("#orders").wtSparkline;
spark.setState("loading");
spark.setValues([118, 121, null, 130], ["Mon", "Tue", "Wed", "Thu"]);   // null is a missing value
spark.summary;                                                         // the sentence
```

## Known limits

- The change is first value against last value, not last against the one before. For week on week figures
  compute the percentage yourself and show it as text beside the sparkline.
- No time axis: points are evenly spaced, so unevenly sampled data is misrepresented. Resample it first.
- Lines are straight segments only. There are no smoothed curves, gradients or animated draw-in.
- Min and max markers mark the first occurrence when a value repeats.
- The tooltip is not announced; the slider's value text is. A touch user can drag across the chart, but
  `touch-action: pan-y` means a mostly vertical swipe still scrolls the page.
- The change arrows are Tabler Icons (outline, MIT, Copyright (c) 2020-2024 Paweł Kuna): arrow-up, arrow-down and
  minus. The paths were written into the page by hand and not diffed against the package.
- Draws up to a few hundred points comfortably; beyond that, downsample before passing the data in.
- Uses container-independent SVG and `ResizeObserver` (all current browsers). `min()` in `inset` needs
  Chrome 79, Safari 11.1 or Firefox 75.
