# KPI stat row

Four headline figures in one ruled row: a label, the value, the change on the previous period in sign and
words, and a twelve month sparkline with a text alternative. Each stat declares which direction is good, so
a fall in churn or reply time reads as better, not as a red down arrow. There are no cards, no tinted icons
and no arrow pills: rules separate the stats and the figures do the work.

**Use it** at the top of a report or dashboard to answer "how did last period go" in one glance.

**Do not use it** when:

- The reader needs exact values over time. Use a chart with axes or a table; a sparkline shows shape only.
- There are more than about six figures. Past that, nothing stands out; use a table.
- The figures update live every few seconds. This row has no update animation or throttling and would
  announce nothing useful; build a live ticker for that.

## Anatomy

```
section.wt-kpi[aria-labelledby]          container for the layout queries
├─ .wt-kpi__head
│  ├─ h2.wt-kpi__title                   the period ("November 2026"); names the section
│  └─ p.wt-kpi__meta                     what it is compared with, when it was updated
├─ dl.wt-kpi__list                       the ruled row
│  └─ div.wt-kpi__stat                   one per figure, four subgrid rows
│     ├─ dt.wt-kpi__label                "Customer churn"
│     ├─ dd.wt-kpi__value                "2.9%"
│     ├─ dd.wt-kpi__change               ▲ +0.4 pts  worse than last month   (+ a spoken sentence)
│     └─ dd.wt-kpi__trend                sparkline (svg role="img") + "Dec 2025 … Nov 2026"
├─ .wt-kpi__message[data-error]          replaces the row on error, with Try again
├─ p[data-loading-text]                  visually hidden "Loading figures."
└─ [data-live]                           visually hidden role="status"
```

The row is rendered from data:

```json
{
  "end": "2026-11",
  "compareLabel": "last month",
  "stats": [
    { "label": "Customer churn", "format": "percent", "delta": "absolute", "better": "down",
      "value": 2.9, "previous": 2.5, "series": [3.4, 3.1, 3.3, 2.9, 2.8, 3.0, 2.7, 2.6, 2.4, 2.6, 2.5, 2.9] }
  ]
}
```

| Field | Values | Meaning |
|---|---|---|
| `end` | `YYYY-MM` | Month of the last point in every series; used for the axis and the text alternative |
| `compareLabel` | text | Ends the change phrase: "better than **last month**" |
| `label` | text | The stat's name |
| `format` | `currency`, `number`, `percent`, `duration` (minutes) | How the value and change are written |
| `delta` | `absolute` (default) or `relative` | The change as a difference (a difference of percentages is written in points), or as a percentage of the previous value |
| `better` | `up` (default) or `down` | Which direction counts as good |
| `value`, `previous` | number or `null` | `null` value shows the no-data state; `null` previous says there is nothing to compare |
| `series` | numbers, oldest first | Two or more draw a sparkline; fewer show a note |
| `note` | text | Shown in place of the change when `value` is `null` |

## States

| State | What shows |
|---|---|
| Default | Value, change and sparkline for each stat |
| Better | Arrow and signed change in `--wt-success`, then "better than last month" |
| Worse | Arrow and signed change in `--wt-danger`, then "worse than last month" |
| No change | A level line, "No change", "same as last month", all in muted text |
| No previous figure | "No figure for last month to compare." |
| Too little history | "Not enough history for a trend yet." in place of the sparkline |
| No data | "No data" as the value, the stat's own note, a dashed baseline |
| Loading | A skeleton the same height as the real row; the list is `aria-busy` and hidden from assistive tech, which hears "Loading figures." instead |
| Error | The row is replaced by the reason and Try again |
| Long content | Labels wrap; values stay level across the row; large values shrink with the column, then break |
| Narrow | Two by two below 720px of container width, one column below 400px |

There is no disabled state: the row has no controls except Try again.

## Tokens it reads

`--wt-bg` (the ring around the last point), `--wt-text` (values, the sparkline), `--wt-muted` (labels, phrases,
axis, no-data text), `--wt-border` (the rules, the sparkline baseline), `--wt-border-strong` (the dashed
no-data baseline), `--wt-surface-2` (skeleton), `--wt-success`, `--wt-danger`, `--wt-accent` and
`--wt-on-accent` (Try again), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`.
`--wt-duration` is defined but nothing here transitions. `--wt-warning`, `--wt-surface` and `--wt-font-mono`
are not used.

## Keyboard

The row is read, not operated, so it adds no tab stops of its own.

| Key | Where | Result |
|---|---|---|
| Tab | error state | Reaches Try again, the only control |
| Enter or Space | Try again | Fires `wt-kpi:retry`. When the button disappears into the loading state, focus moves to the row's heading instead of being dropped to the page |

## Accessibility notes

- **Structure.** A `<section>` named by its heading, holding a `<dl>`: each stat is a `<div>` with one `<dt>`
  (label) and three `<dd>` (value, change, trend), so screen readers pair the name with its figures.
- **Change, spoken.** The visible change ("▲ +0.4 pts worse than last month") is `aria-hidden`, and a visually
  hidden sentence says it plainly: "Up 0.4 percentage points on last month, worse." Units are spelled out
  (minutes, percentage points) and the minus sign is a real minus (U+2212).
- **Good and bad without colour.** Direction is carried by the arrow shape and the sign, the judgement by the
  words better, worse or same. Colour is the third signal, not the only one.
- **Sparkline.** The `<svg>` is `role="img"` with an `aria-label` that stands in for the line: span, start,
  end, low and high ("Customer churn, December 2025 to November 2026: fell from 3.4% to 2.9%. Low 2.4% in
  August 2026, high 3.4% in December 2025."). The axis months and the end dot are `aria-hidden`. The
  no-data baseline is decorative and hidden.
- **Loading.** The skeleton is `aria-hidden` and the list is `aria-busy`; a hidden line says "Loading figures."
- **Live region.** One polite `role="status"`. It announces loading, the error and "Figures updated." when data
  replaces a loading or error state. It is silent on page load.
- **Contrast.** Text pairs used (text, muted, success, danger on `--wt-bg`; on-accent on accent) pass 4.5:1 in
  both themes; the sparkline (`--wt-text`) and focus ring pass 3:1.
- **Reduced motion.** The skeleton stops pulsing.
- **Targets.** Try again is 36px, 44px in the one-column layout.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Change the heading level
   to fit your page, the title, the meta line and the error text. Give the section and heading your own ids.
   Replace the JSON block with your figures, or drop it and call `setStats`.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the markup.
   It initialises every `[data-wt-kpi]` on the page. Remove the specimen scripts.
4. Define the Plain Stock tokens, or map them to yours, and set `--wt-font: inherit`.
5. Currency, locale and month formats are at the top of the script (`money`, `count`, `monthShort`,
   `monthLong`).

Root attributes: `data-stats` (a selector for the JSON script) and `data-state` (`loading` or `error` at start).
The API sits on the element, nothing goes on `window`:

```js
const kpi = document.querySelector("#overview").wtKpi;
kpi.setState("loading");
fetch("/api/kpis").then((r) => r.json()).then(kpi.setStats, () => kpi.setState("error"));
document.querySelector("#overview").addEventListener("wt-kpi:retry", load);
```

## Known limits

- The sparkline has no hover or focus readout of single points; the text alternative gives the shape and
  the extremes. If people need month values, link to the full chart or table.
- Each sparkline is scaled to its own low and high, so slopes are not comparable between stats. That is the
  usual sparkline trade; say so near the row if readers may compare.
- Series are monthly and end at `end`. Weekly or daily series need the axis and the alt text months changed
  in `monthsEnding` and `altText`.
- `duration` is in minutes and written as hours and minutes; days are not handled.
- Layout uses container queries, the `cqi` unit and subgrid (Chrome 117, Safari 16, Firefox 71). Without
  subgrid, stats fall back to a flex column and values may not line up when labels wrap.
- Very large values first shrink to 20px, then break between digits. Abbreviate (1.2B) upstream if that matters.
