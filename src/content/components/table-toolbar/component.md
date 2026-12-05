# Table toolbar

The row of tools above a table: a search field, a Filters panel with counted options, a Columns picker that
shows and hides columns, a three-way row-density switch, and an Export menu that downloads what the table is
showing as CSV or JSON. It works on the table it sits with, so a plain HTML table needs only a few `data-`
attributes to take it.

**Use it** over a table of up to a few thousand rows held in the browser, when people need to narrow it, choose
which columns they see, change how tightly it is packed, and take the visible rows and columns away.

**Do not use it** when:

- The data lives on a server and filtering needs a request. Keep the markup and the events and do the
  filtering yourself (see "How to lift it into a page").
- You need column sorting, selection or paging. Those belong to the table; the sortable data table in this
  collection has them, and its filter field can be swapped for this toolbar.
- There is one tool. A lone search field does not need a toolbar.

## Behaviour

Pattern: WAI-ARIA Authoring Practices, Toolbar. Inside it, the Export button follows the Menu Button pattern,
and the Filters and Columns buttons follow the Disclosure pattern (`aria-expanded` and `aria-controls`; no
`aria-haspopup`, because the panels are not dialogs or menus).

What must work:

- `role="toolbar"` with a name and `aria-controls` pointing at the table. One Tab stop for the whole toolbar:
  Left and Right move between the tools and wrap, Home and End jump to the ends. The stop follows focus and
  skips disabled tools.
- The search field sits beside the toolbar, not in it, because arrow keys inside a text field belong to the
  caret.
- Search matches any shown column, ignoring case and accents; a column that is hidden is not searched, so a row
  never matches on words nobody can see. Changing the columns runs the search again. Filters are checkbox groups: values in a group are
  alternatives (Active or Past due), groups narrow each other (and Business). Each option shows how many rows
  carry it. Applied filters appear as chips that take themselves off.
- Columns: a button that opens a panel with one checkbox per column, read from the table's header cells, so
  the list cannot drift from the table. Unticking a column hides its header cell and every cell under it, and
  the cells leave the reading order as well. The first column is the row header and is locked on: its box is
  disabled and says "Always shown", so the table can never be left with no way to tell the rows apart. The
  button shows how many columns are hidden (a badge, and in its name: "Columns, 2 hidden"). "Show all" puts
  them back. The no-results row spans only the columns that are showing.
- Only one panel is open at a time: opening Columns closes Filters, and the other way round. A panel closes on
  Escape, on a click outside it, and when focus moves to anything but the panel and its own button.
- Density: Compact, Default and Comfortable as toggle buttons (`aria-pressed`), one pressed at a time, which
  set `data-density` on the table. Row height visibly changes.
- Export: a menu button that opens a menu of "Export as CSV" and "Export as JSON". It exports what is showing:
  the rows that are showing, in the columns that are showing, not the whole table. It is disabled when nothing
  is showing.
- A count that reads "14 customers" or "4 of 14 customers", and a polite announcement after each change.
- A no-results row in the table with a way back, and an empty-table state where search, Filters and Export
  are disabled.

## Anatomy

```
section.wt-tt[data-wt-toolbar]           container for the 560px query
│   data-noun="customer"                  the word for the count and the announcements
│   data-export-name="customers"          file name stem: customers-2026-12-05.csv
│   data-density="default"                starting density
│   data-now="2026-12-05"                 the date in the file name (today if left off)
├─ div.wt-tt__row
│  ├─ div.wt-tt__search > label + input[type=search][data-search]
│  └─ div.wt-tt__toolbar[role=toolbar]
│     ├─ button[data-item][data-tool=filters]       aria-expanded, a count badge
│     ├─ button[data-item][data-tool=columns]       aria-expanded, a badge with the number hidden
│     ├─ div.wt-tt__group[role=group] > button[data-item][data-density][aria-pressed] x 3
│     └─ div.wt-tt__pop > button[data-item][data-tool=export] + ul.wt-tt__menu[role=menu]
├─ div.wt-tt__panel[data-panel][role=group]      fieldset[data-filter="status"] > checkboxes
├─ div.wt-tt__panel.wt-tt__panel--columns[data-columns-panel]
│  ├─ fieldset[data-columns] > legend + div.wt-tt__col x one per header cell (the script builds them)
│  └─ button[data-show-columns] + button[data-close-columns]
├─ ul.wt-tt__chips[data-chips]
├─ p.wt-tt__count[role=status][data-count]
├─ div.wt-tt__scroll > table.wt-tt__table        the table it acts on
└─ div.wt-tt__sr[role=status][data-live]
```

Filters are declared in the panel: a `fieldset[data-filter="status"]` holds checkboxes whose `value` is the
text to match, and every `tr` in the table carries the same key as an attribute (`data-status="Active"`). Add
a fieldset and a `data-` attribute for each new filter. A cell can carry `data-value="449"` to be exported as a
number.

The column list is not written by hand: leave the `fieldset[data-columns]` with its legend and the script adds
a checkbox for each cell of the table's first header row, labelled with the cell's text. The row header has to
be the first column.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Search, Filters, density, Export, the count, the table | Any table with rows |
| Filters open | A small panel under the Filters button with two groups, counts and Done | Click, Enter or Space on Filters |
| Filtered | A badge with the number of applied options, chips, "4 of 14 customers" | Tick options or type in search |
| Columns open | A narrow panel under the Columns button: one box per column, the first locked on and marked "Always shown", Show all, Done | Click, Enter or Space on Columns |
| Columns hidden | The columns are gone from header and rows; the Columns button carries a badge with the number hidden | Untick a column |
| Export menu open | Two items under the Export button | Click, Enter, Space, Down or Up on Export |
| No results | "No customers match." in the table and a Clear button; Export disabled | A search or filter that matches nothing |
| Empty table | Search, Filters and Export disabled; no count | No rows |
| Density | Compact, Default, Comfortable: 28, 40 and 52px rows | The density buttons |
| Narrow | Search on its own row, 44px tools, the panels span the width, the table scrolls sideways | Container under 560px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (header row, the panel, the menu, chips), `--wt-surface-2` (hover, pressed, open),
`--wt-text`, `--wt-muted` (counts, hints, placeholder), `--wt-border` (rules, disabled borders),
`--wt-border-strong` (control borders), `--wt-accent` and `--wt-on-accent` (the filter and column badges, the
pressed density underline, Done), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`,
`--wt-duration`. The panels and the menu carry one small shadow, `--wt-text` mixed to 12% with
`color-mix()` (Chrome and Edge 111, Safari 16.2, Firefox 113; without it the popups keep their border and no
shadow).

It reads nothing else. `--wt-danger`, `--wt-success` and `--wt-warning` are not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | The search field, one stop in the toolbar (the tool you last used), then the table |
| Left / Right | toolbar | Previous / next tool, wrapping |
| Home / End | toolbar | First / last tool |
| Enter or Space | Filters | Opens the panel and focuses its first option |
| Space | an option | Ticks it; the table updates at once |
| Escape | filter panel | Closes it and returns focus to Filters |
| Enter or Space | Columns | Opens the picker and focuses the first column you can change (the locked one is skipped) |
| Space | a column box | Shows or hides that column at once |
| Escape | column panel | Closes it and returns focus to Columns |
| Escape | Filters or Columns, with its panel open | Closes the panel and leaves focus on the button |
| Enter or Space | density button | Sets that density |
| Enter, Space or Down | Export | Opens the menu on the first item |
| Up | Export | Opens the menu on the last item |
| Down / Up | menu | Next / previous item, wrapping |
| Home / End | menu | First / last item |
| A letter | menu | Jumps to the item that starts with it |
| Enter or Space | menu item | Downloads, closes the menu, returns focus to Export |
| Escape | menu | Closes it and returns focus to Export |
| Tab | menu | Closes it and moves on |

## Accessibility notes

- **Toolbar.** `role="toolbar"` with `aria-label` and `aria-controls`. The roving stop returns to the tool you
  used last, and moves to an enabled tool when the focused one is disabled.
- **Filters button.** `aria-expanded` and `aria-controls` give the disclosure; its accessible name grows to
  "Filters, 2 applied" so the badge is not just a number. The panel is a named `group` and is not modal:
  Escape closes it, a click or Tab out closes it. It has no `aria-haspopup`: that would announce a dialog,
  and the panel is not one.
- **Columns button.** The same disclosure; its name grows to "Columns, 2 hidden". The panel's boxes are in a
  `fieldset` named "Show columns". The locked first box is a native `disabled` checkbox, so it is read as
  unavailable and skipped by Tab, and `aria-describedby` points at the visible "Always shown" so the reason is
  spoken too. Each change is announced with what is left ("Plan column hidden. 4 of 5 columns shown."), and
  "Show all" says "All columns shown." A hidden column is `display: none`, so it is out of the table's
  reading order, not just invisible.
- **Density.** A named `group` of toggle buttons with `aria-pressed`. The pressed one is tinted, has a heavier
  icon and an accent underline, so colour is not the only cue. Each button is named ("Compact") and has a
  tooltip.
- **Export menu.** `aria-haspopup="menu"`, `aria-expanded`, a `role="menu"` of `menuitem`s, with focus moved
  into it and back out.
- **Live region.** A polite `role="status"` says "1 customer shown.", "No customers match.", "Compact rows."
  and "Exported 2 customers as CSV." The visible count is plain text, so each change is spoken once. Search results are announced
  after a 150ms pause, not on every key.
- **Chips.** Buttons named "Remove filter Status: Active". The removed chip is gone, so focus goes to the
  chip that took its place (the next one); when the last chip was removed, to the one before it; when none is
  left, to the Filters button. Focus is never dropped to the page.
- **Table rules.** Each body row has its rule on top, on every cell of the row (the row header `th` too), and
  the header row's rule merges with the first one. The last row showing therefore never doubles the box's own
  border, whichever rows a filter hides. Row hover tints the row header with the cells.
- **Contrast.** Control borders (`--wt-border-strong` on `--wt-bg`) 3.75:1 in light and 4.15:1 in dark; the
  count and hints (`--wt-muted` on `--wt-bg`) 6.0:1 and 7.5:1, on the panel (`--wt-surface`) 5.6:1 and 6.7:1,
  on hover (`--wt-surface-2`) 5.1:1 and 5.8:1; the badges and Done (`--wt-on-accent` on `--wt-accent`) 6.1:1
  and 7.9:1. The locked column's box is a disabled control, which is exempt from contrast; its name
  (`--wt-text`) and "Always shown" (`--wt-muted` on `--wt-surface`, 5.6:1 and 6.7:1) carry the meaning.
- **Targets.** 36px; 44px in a container under 560px. Filter chips are 28px with a mouse, 36px in a container
  under 560px, and 44px on a touch screen (`pointer: coarse`) at any width.
- **Forced colours.** The pressed density button gets a `Highlight` outline.
- **Reduced motion.** `--wt-duration` drops to 0, so the density change snaps.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block. The
   `.wt-tt__table` rules are the companion table; if you already style your table, keep only the density
   rules and set `data-density` on yours.
2. Copy the section between `<!-- component: start -->` and `<!-- component: end -->`. Put your own rows in
   the `tbody`, a `data-` attribute on each row for every filter, and `data-value` on numeric cells.
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-toolbar]` and keeps the instance on the section as `el.wtToolbar`.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. Delete the specimen scripts that clone the example into the state slots.

Events, bubbling from the section: `wt-toolbar:change` (`detail.query`, `detail.filters`, `detail.density`,
`detail.hiddenColumns` as the header texts, `detail.visible`, `detail.total`) after any search, filter,
column or density change, and `wt-toolbar:export` (`detail.format`, `detail.rows`, `detail.filename`) after a
download.

For server-side data, listen to `wt-toolbar:change`, fetch the filtered rows and rebuild the table body. The
component reads its rows once at start and hides them in the browser, so with server filtering keep the
markup and the events and leave the matching to your server.

## Known limits

- Rows are read once at start. Adding or removing rows afterwards means building a new toolbar.
- Search is a plain case- and accent-insensitive substring match across the text of the row's shown cells; there
  is no per-column search, no regular expressions and no ranking.
- Export writes the visible cell text (or `data-value`) of the rows and columns that are showing, not the
  underlying data, and does not follow a column order the host has changed with CSS. CSV cells that start with
  `=`, `+`, `-` or `@` get a leading apostrophe so a spreadsheet does not run them as formulas.
- Density and the column choice are not remembered between visits. Keep them in `localStorage` from a
  `wt-toolbar:change` handler (`detail.density`, `detail.hiddenColumns`); on load, tick the boxes again or set
  `data-preset="hide=Plan,Customer since"` on the section, which is what the specimen's states use.
- The column picker hides and shows; it does not reorder or resize columns, and it locks only the first
  column. A table with a header of more than one row or with spanning header cells is not supported by it.
- There are no saved views.
- The download uses a Blob and a temporary link, so it works on a page opened from a file or from a server
  with no request of its own. A browser that blocks downloads will block it.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
