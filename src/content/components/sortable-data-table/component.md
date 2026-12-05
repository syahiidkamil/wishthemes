# Sortable data table

A real HTML `<table>` for records people scan, compare and act on in bulk: sortable text, number and date
columns, row selection with a tristate select-all, a quick filter, a sticky header and pagination with a
page-size control. Below 560px of container width each row stacks into a labelled block and the header
becomes a bar of sort buttons.

**Use it** for up to a few thousand rows held in the browser, where the user needs to sort, pick rows and
page through them.

**Do not use it** when:

- People need to edit cells or move between them with the arrow keys. That is the ARIA grid pattern, a
  different component with a different keyboard model.
- The data lives on a server and is larger than you want to send at once. Keep the markup and states, and
  move sorting, filtering and paging to the server (see "Known limits").
- There are only a handful of rows and nothing to compare. A description list or plain list reads better.

## Anatomy

```
.wt-dt                                  root, container for the 560px query
├─ .wt-dt__toolbar
│  ├─ label.wt-dt__filter > input[type=search][data-filter]
│  └─ .wt-dt__selection[data-selection]   "9 selected" · Select all 23 · Clear selection
├─ .wt-dt__scroll                         scroll box; becomes a named region only while it scrolls
│  └─ table.wt-dt__table
│     ├─ caption                          title + row count
│     ├─ thead > tr
│     │  ├─ th.wt-dt__check > label.wt-check > input[data-select-page]
│     │  └─ th[data-key] > button.wt-dt__sort   one per sortable column (aria-sort on the th)
│     └─ tbody                            rows, skeleton rows, or one state row
├─ .wt-dt__footer
│  ├─ label.wt-dt__size > select[data-page-size]   10 / 25 / 50
│  ├─ [data-range]                        "11–20 of 24"
│  └─ nav.wt-dt__pager                    Previous · 1 2 3 · Next
├─ [data-live]                            visually hidden role="status"
└─ template[data-tpl=empty|filtered|error|check]
```

Columns are declared in the header. Each `th[data-key]` takes:

| Attribute | Values | Effect |
|---|---|---|
| `data-key` | field name | Which property of a row object fills the column |
| `data-type` | `text` (default), `number`, `date` | How the column sorts; `number` also right-aligns |
| `data-format` | `text`, `code`, `money`, `date`, `status` | How a value is displayed |
| `data-row-header` | present | Cells in this column are `<th scope="row">` and name the row's checkbox |
| `data-filterable` | present | The filter searches this column |
| `data-empty` | text | What to show when the value is null ("Not sent") |
| `data-stack` | `title`, `subtitle`, `aside`, `meta` (default) | Where the cell goes in the stacked layout |

A `th[data-key]` without a `<button>` inside is a plain, non-sortable header (Status in the example).

Rows are plain objects: `{ "id": "INV-0418", "customer": "...", "amount": 1284.5, "issued": "2026-08-04" }`.
`id` must be unique. `"selectable": false` disables that row's checkbox (the void invoice); select-all skips it.
Dates are ISO strings.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Rows for the current page, sorted by `data-sort` on the root (`issued:descending`) | Load with rows |
| Sorted | `aria-sort` on one header, a single arrow in its button | Activate a header button; again to reverse |
| Hover / selected row | `--wt-surface-2` ground; selected rows add a 2px accent bar on the leading edge | Pointer / tick the checkbox |
| Partly selected page | Header checkbox indeterminate (dash) | Select some, not all, rows on the page |
| Whole page selected | Header ticked, "Select all 23 invoices" offered | Tick the header checkbox |
| Filtered | Count reads "2 of 24" | Type in the filter |
| No results | State row "No invoices match "zzz"" with Clear filter; footer hidden | Filter with no matches |
| Empty | State row "No invoices yet"; filter and sort disabled, footer hidden | Rows `[]` |
| Loading | Five skeleton rows, `aria-busy="true"`, every control disabled | `setState("loading")` or `data-state="loading"` |
| Error | State row with the reason and Try again; footer hidden | `setState("error")` or `data-state="error"` |
| Disabled row | Checkbox disabled, amount struck through for void | Row with `"selectable": false` |
| Long content | Long names wrap, unbroken strings break; figures never wrap | Long values |
| Stacked | Below 560px of container width: rows as labelled blocks, 44px targets | Narrow container |

## Tokens it reads

`--wt-bg` (table ground, inputs), `--wt-surface` (header row, disabled inputs), `--wt-surface-2` (hover and
selected rows, skeleton bars), `--wt-text`, `--wt-muted` (labels, counts, range, draft and void, unchecked box
border on the header and hovered-row grounds), `--wt-border` (row rules, the box), `--wt-border-strong`
(control borders), `--wt-accent` (ticked boxes, the selected-row bar, the current page, Try again),
`--wt-on-accent`, `--wt-danger` (Overdue, the error title), `--wt-success` (the Paid dot), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm` (checkboxes, sort buttons), `--wt-font`, `--wt-font-mono` (invoice numbers),
`--wt-space`, `--wt-duration`.

It reads nothing else. `--wt-warning` is not used.

## Keyboard

The component is a table, not a grid: every control is a normal Tab stop and keeps its native keys.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Filter, select-all, each sort button, the scroll box (only while it scrolls), each row checkbox, page size, Previous, page numbers, Next |
| Enter or Space | sort button | Sorts ascending; again reverses. Focus stays on the button |
| Space | header checkbox | Selects every selectable row on the page; from indeterminate, selects the rest |
| Space | row checkbox | Toggles that row |
| Enter or Space | Select all N | Selects every selectable row that matches; focus moves to Clear selection |
| Enter or Space | Clear selection | Clears; focus moves to the header checkbox |
| Escape | filter | Clears the search field (native `type="search"`) |
| Arrow keys | page size select | Native select behaviour; the page is kept on the row you were looking at |
| Enter or Space | Previous / Next / page number | Changes page. If Next becomes disabled on the last page, focus moves to the current page number instead of being lost |
| Arrow keys | scroll box (focused) | Scrolls the table when it is taller or wider than its box |

## Accessibility notes

- **Table semantics.** A native `<table>` with `<caption>` (its accessible name), `th scope="col"` headers and
  a `th scope="row"` row header. Explicit `role="table"`, `rowgroup`, `row`, `columnheader`, `rowheader` and
  `cell` are also set, because the stacked layout changes `display` on table parts and Safari drops table
  semantics when that happens.
- **Sorting.** The APG sortable table pattern: each sortable header holds a `<button>`; `aria-sort` is set
  on the one sorted header only and removed from the rest. The arrow icon is `aria-hidden`. A change is also
  announced ("Sorted by Amount, ascending.").
- **Selection.** Native checkboxes, so state and indeterminate (`mixed`) come from the platform. Row boxes are
  named "Select INV-0418" from the row header; the header box is named "Select all invoices on this page".
  Bulk changes are announced; single toggles are not, since the checkbox already says so.
- **Live region.** One visually hidden `role="status"` per table, polite. It reports sorting, page changes,
  page size, filter results (after a 500ms pause in typing), bulk selection, loading and errors. It stays
  quiet on page load.
- **Busy.** While loading, the table has `aria-busy="true"` and the skeleton rows are `aria-hidden`.
- **Scroll box.** It gets `role="region"`, the caption as its name and `tabindex="0"` only while it actually
  scrolls, so keyboard users can scroll it, and nobody meets an empty tab stop when it does not.
- **Focus.** 2px `--wt-focus` ring, 2px offset. When a re-render removes the focused control (Try again,
  Clear filter, a disabled Next), focus moves somewhere meaningful: the table, the filter, the current page.
- **Colour is never alone.** Status is a word plus a dot; void rows are also struck through.
- **Contrast.** Every text pair used passes 4.5:1 in both themes. One text pair from the token table does
  not, so the component avoids it: `--wt-success` text on `--wt-surface-2` is 4.49:1 in light, so Paid keeps
  the word in `--wt-text` and puts the colour on the dot. `--wt-border-strong` now clears 3:1 on
  `--wt-surface` and `--wt-surface-2` (3.47:1 and 3.17:1 in light), and an unchecked box on the header or a
  hovered row still takes a `--wt-muted` border, which is the specimen's choice.
- **Targets.** Controls are 36px; in the stacked layout they grow to 44px.
- **Forced colours.** Checkboxes fall back to the native control.
- **Reduced motion.** `--wt-duration` drops to 0 and the skeleton stops pulsing.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Change the caption,
   the header cells and the three state templates to your data. Replace the JSON block, or drop it and call
   `setRows` yourself.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the markup.
   It initialises every `[data-wt-table]` on the page. Remove the specimen-only scripts and `id="invoices"`.
4. Define the Plain Stock tokens on `:root`, or map them to your own (`--wt-accent: var(--brand-600)`), and set
   `--wt-font: inherit` to take your typeface.
5. Status labels and the money and date formats are at the top of the script (`STATUS_LABELS`,
   `formatMoney`, `formatDate`). Change them there for your locale and currency.

Root attributes: `data-rows` (a selector for a JSON script), `data-sort` (`key:ascending|descending`),
`data-noun` and `data-noun-plural` (used in announcements), `data-state` (`loading` or `error` at start).

The scroll box is capped at `max-height: 32rem` so the header has something to stick to; change it on
`.wt-dt__scroll`.

The script attaches a small API to the root element (nothing goes on `window`):

```js
const table = document.querySelector("#orders").wtDataTable;
table.setState("loading");
const rows = await fetch("/api/orders").then((r) => r.json()).catch(() => null);
rows ? table.setRows(rows) : table.setState("error");

table.getSelected();      // ["INV-0418", ...]
table.clearSelection();
```

Events, both bubbling from the root: `wt-datatable:selectionchange` (`detail.ids`) and `wt-datatable:retry`
(Try again was pressed; load again and call `setRows` or `setState`).

## Known limits

- Sorting, filtering and paging happen in the browser. For server-side data, listen to the same controls and
  call `setRows` with each page; the count and range text would then need the server total.
- One sort key at a time; no multi-column sort. Two states per column (ascending, descending), no return to
  unsorted.
- No range selection with Shift+click, no column resizing, reordering or hiding.
- Rows are rebuilt from data on `setRows`; on a sort or page change the existing row elements are reused.
  Tested with the 24 example rows, not with tens of thousands; beyond a few thousand use server paging or
  virtualisation.
- A disabled row checkbox does not say why it is disabled. If the reason matters, show it in the row.
- The filter is a plain substring match, case and accent insensitive, on the columns marked
  `data-filterable`.
- The stacked layout uses CSS container queries and `:has()` (Chrome and Edge 105, Safari 16, Firefox 121).
