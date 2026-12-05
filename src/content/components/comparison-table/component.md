# Comparison table

An "us against them" table, built to be believed: your product in the first column, the usual alternatives
beside it, and every cell a mark with its word (Yes, No, Partly) or a plain value, with a note where the
answer needs a caveat. It is honest on purpose: a row can say "a spreadsheet does more on a phone", and a
filter shows only the rows where someone else does better, because a comparison that never concedes a
point reads as marketing. The row names and the header stay in view while the table scrolls.

**Use it** to compare one product with two to four alternatives across five to fifteen rows, on a product,
pricing or "why us" page.

**Do not use it** when:

- You are comparing your own plans with each other. That is a pricing table (see the Pricing table
  component), with prices, a billing switch and a call to action per plan.
- There are more than about six columns or twenty rows. Use a data table with sorting and filters.
- The honest answer is "we win every row". Say what you are best at in a sentence instead.

## Behaviour

Pattern: no APG pattern. It is a native `table` (not a grid): no cell is a widget, so there is no arrow
key navigation, and every control sits outside the table. Closest is the APG **Table** pattern for the
semantics, plus a **Switch** for the filter.

What must work:

- Header cells are `scope="col"`, row names are `scope="row"`, group titles are `scope="rowgroup"`, and the
  caption names the table.
- Marks are an icon plus the word; the icon alone is never the message. Three shapes: tick, dash, half
  circle.
- Note markers are links named "Note N" that move to the note; each note has "Back to the table".
- "Compare with": checkboxes for the alternatives (at 640px of container width and up). Unchecking hides
  that whole column; the last checked one cannot be unchecked, and the refusal is announced.
- Under 640px: the checkboxes are replaced by a select, and the table shows your product plus the one
  alternative chosen.
- The switch "Only rows where another option does better" hides every row without an `edge`, and every
  group left empty, and announces "Showing 3 of 11 rows." When nothing is left, a state row says so and
  offers a button back.
- The header and the row names are sticky inside a scroll box that is a named region and a tab stop only
  while it scrolls.
- Print: every column, no controls, no sticky positioning.

## Anatomy

```
.wt-ct[data-wt-ct][data-source][data-compare][data-edges-only]     root, container for the 640px query
├─ .wt-ct__controls
│  ├─ fieldset.wt-ct__compare > legend + label > input[type=checkbox] per alternative   (wide)
│  ├─ label.wt-ct__pick > select.wt-ct__select                                          (narrow)
│  └─ label.wt-ct__switch > input[type=checkbox][role=switch]
├─ .wt-ct__scroll > table.wt-ct__table
│  ├─ caption, thead > tr > th.wt-ct__corner + th[data-col][data-us?]
│  ├─ tbody > tr (rowgroup title) + tr.wt-ct__row > th[scope=row] (+ help, edge, note) + td[data-col]...
│  └─ tbody (empty state row, hidden until the filter finds nothing)
├─ ol.wt-ct__notes > li#<id>-note-N (text + Back to the table)
└─ [role=status]                               visually hidden
```

The table is built from a JSON block (`data-source` is the selector of a `<script type="application/json">`).
Shape:

```json
{
  "caption": "...",
  "columns": [ { "id": "us", "name": "Ledgerline", "us": true }, { "id": "sheet", "name": "A spreadsheet" } ],
  "groups": [ { "name": "Day to day", "rows": [
    { "name": "Bank feeds", "help": "optional", "noteOnName": 4, "edge": "optional sentence",
      "cells": { "us": { "v": "yes", "t": "Daily, from 12 banks", "note": 1 } } } ] } ],
  "notes": [ { "id": 1, "text": "..." } ]
}
```

A cell takes `v` (`yes`, `no`, `partly`, or leave it out for a plain value), `t` (text), and `note` (a note
id). `edge` on a row is the sentence that says who does better; a row without it is hidden by the filter.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | All alternatives, all rows, our column tinted with an accent rule on its header | Load |
| Fewer alternatives | Columns hidden; group rows resize | Uncheck, or `data-compare="sheet,human"` |
| Filtered | Rows where someone else does better, with the sentence | Switch, or `data-edges-only` |
| Nothing left | State row and a "Show every row" button | Filter on data with no edges |
| Row hover | `--wt-surface-2` across the row, sticky cells too | Pointer |
| Scrolling | Sticky header and row names; region and tab stop | A box taller or wider than its content |
| Long content | Names and strings wrap, no overflow | Long values |
| Narrow | A select, two columns, 6.5rem row names | Container under 640px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (header, group rows, our column), `--wt-surface-2` (row hover), `--wt-text`,
`--wt-muted` (help, notes, "No"), `--wt-border`, `--wt-border-strong` (controls), `--wt-accent` (the rule on
our header, links, checked controls), `--wt-on-accent`, `--wt-success` (tick), `--wt-warning` (half circle),
`--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | Anywhere | Checkboxes (or the select), the switch, the scroll box (only while it scrolls), each note marker, each Back link |
| Space | A checkbox, the switch | Toggles it |
| Arrow keys | The select | Choose an alternative (native) |
| Enter | A note marker | Moves to the note; Enter on Back to the table returns to the marker |
| Arrow keys | The scroll box (focused) | Scroll it |

## Accessibility notes

- **Table.** A native table: caption as its name, `scope` on every header, `rowgroup` titles. Hidden columns
  are `hidden` on every cell of the column, so they are removed from the accessibility tree too.
- **Marks.** The word is in the text; the icon is `aria-hidden`. "Not applicable" is plain text with no mark.
- **Notes.** The marker's name is "Note 3", not "3". Footnote targets get a highlight bar (`:target`) so you
  see where you landed.
- **Controls.** The checkboxes sit in a `fieldset` with a legend. The switch is a native checkbox with
  `role="switch"`. The refusal to uncheck the last alternative is announced.
- **Live region.** One polite `role="status"`, speaking the new comparison and the filtered row count.
- **Contrast.** Text pairs pass 4.5:1 in both themes on `--wt-bg`, `--wt-surface` and `--wt-surface-2`,
  including `--wt-muted` and `--wt-accent`. The tick, dash and half circle pass 3:1 on all three grounds;
  `--wt-success` as text on `--wt-surface-2` would not, so only the icon takes it, never the word.
- **Targets.** Controls are 36px high; under 640px the select, the switch and the state button are 44px.
- **Reduced motion.** `--wt-duration` is 0: the switch does not slide.
- **Forced colours.** Our column's header rule takes `Highlight`.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one root `div` and
   one JSON script. Replace the data. Keep your own product first and set `"us": true` on it.
3. Copy the script between its `component: start` and `component: end`. It starts every `[data-wt-ct]`.
   Remove the specimen-only scripts and the extra instances.
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. Change `NARROW_PX` in the script and the `640px` in the container query together if you want another
   breakpoint.

Several tables on one page are fine: ids are prefixed per instance. The root gets `root.wtComparisonTable`.

## Known limits

- The table is rendered by script, so it is empty without JavaScript. If the comparison matters for search,
  render the same table on the server and keep this script for the controls only; the markup it builds is
  documented in "Anatomy".
- No sorting and no row search. Rows are in the order you wrote them, grouped.
- The first column of data is always "us"; there is no way to pin another column.
- Hidden columns are still in the DOM, so a script that reads the table sees them.
- Footnote markers are links to ids in the same page; they change the hash, so back and forward step
  through them.
- Wide mode shows every checked alternative at once, and at about six alternatives it scrolls sideways.
- Not verified on a screen reader; verified in Chromium only.
