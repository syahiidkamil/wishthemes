# Server-side data table

A real `<table>` whose rows live on a server. Searching, filtering, sorting and paging are requests, not
array operations; the row count, the page numbers and "select all N matching" come from the server's
total; answers that arrive late are ignored; ticked rows survive paging; and bulk actions run on the
server, with a confirmation first when they would touch rows you have not looked at. Loading, failed and
empty states are all designed.

**Use it** when the data is too large or too private to send to the browser: orders, invoices, users, logs,
anything that is paged by an API.

**Do not use it** when:

- The whole list fits in the browser (a few thousand rows). The sortable data table in this collection does
  the same job without requests.
- People edit cells or move between them with the arrow keys. That is the ARIA grid pattern.
- You need infinite scroll. This component is paged on purpose, so a page and a total mean something.

## Behaviour

**Pattern.** The WAI-ARIA Authoring Practices Table pattern with the sortable table additions: a native
`<table>` with a `<caption>`, `th scope`, and `aria-sort` on one sorted header. Row selection is native
checkboxes. It is not a grid, so every control is an ordinary Tab stop.

What must work:

1. The first load shows skeleton rows with `aria-busy` and the filters disabled; the first answer shows the
   rows, the server's total ("137 invoices"), the range ("1 to 10 of 137"), pages with an ellipsis, and the
   sorted header's `aria-sort`.
2. Every change to the page, page size, sort or any filter is one request carrying the whole query
   (`{ page, pageSize, sort, filters }`). A new search or filter goes back to page 1.
3. Typing in the search box waits for a pause (300 ms): three letters make one request. Enter sends at once.
4. While a request is in flight the previous rows stay on screen, the table is `aria-busy`, a thin bar and
   the word "Updating" show, and controls stay usable. Nothing jumps.
5. Only the newest request may change the screen. An older request is aborted through its `signal`, and if
   its answer arrives anyway it is dropped, so a slow answer to "a" never replaces the answer to "al".
   Rapid Previous or Next presses add up and only the last page is shown.
6. A request that fails keeps the rows, says so in a `role="alert"` ("Error: ... The rows below are from
   your last request.") with Try again, and the pager keeps describing the rows on screen. With no rows yet
   the table itself shows the error and Try again.
7. Row checkboxes are named "Select INV-0642". The header box is tristate for the current page. Ticked rows
   persist across pages. A banner offers "Select all 57 matching invoices" when a whole page is ticked and
   there are more.
8. Select all matching switches the selection to a query: "57 selected, every match", and unticking a row
   makes it "every match except 1". Rows on any page follow it. A changed filter clears the selection and
   the announcement says so.
9. Bulk actions (Mark as paid, Export CSV) are unavailable with nothing selected. Running one shows the bar
   busy and what is happening; success clears the selection, shows the server's message, announces it and
   reloads the page. For every-match selections it first asks ("Mark all 57 invoices as paid?") with Confirm
   focused, Escape cancelling and returning focus to the action.
10. A failed bulk action says "Error:" in words, keeps the selection, and returns focus to the action.
11. If the server's total shrinks below the current page (rows deleted), the table moves to the last page.
12. No invoices at all and no matches are different messages; no match offers Clear filters.
13. Under 640px of width the header row is replaced by a Sort by menu built from the sortable columns, rows
    stack as labelled blocks, and every target is 44px.

## Anatomy

```
section.wt-sdt[data-wt-server-table]    root; container for the 640px query
├─ .wt-sdt__filters                     Search, Status, Issued, Sort by (narrow only), Clear filters
├─ .wt-sdt__bulk                        "3 selected" · Mark as paid · Export CSV · Clear selection · confirm group · flash
├─ .wt-sdt__banner                      "All 10 on this page are selected. Select all 57 matching"
├─ .wt-sdt__error[role=alert]           refresh failed; Try again
├─ .wt-sdt__scroll
│  ├─ .wt-sdt__progress                 thin bar while a request is in flight
│  └─ table                             caption (title, count, Updating) · thead (select-all, sort buttons) · tbody
├─ .wt-sdt__footer                      Rows per page · range · Previous · pages · Next
└─ [data-live]                          visually hidden role="status"
```

Columns are declared in the header, as in the sortable data table: `data-key`, `data-type` (`text`, `number`,
`date`; `number` right-aligns), `data-format` (`text`, `code`, `money`, `date`, `status`), `data-row-header`,
`data-empty`, `data-stack` (where the cell goes when stacked). A header without a `<button>` is not sortable.

**The source** is a function you give the table. It receives the query and an abort signal and returns
`{ rows, total }`:

```js
const table = document.querySelector("#invoices").wtServerTable;
table.setSource(async (query, { signal }) => {
  // query = { page: 2, pageSize: 10, sort: { key: "issued", dir: "descending" },
  //           filters: { q: "dun", status: "open", month: "" } }
  const params = new URLSearchParams({ page: query.page, size: query.pageSize, sort: `${query.sort.key}:${query.sort.dir}`, ...query.filters });
  const response = await fetch(`/api/invoices?${params}`, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { items, total } = await response.json();
  return { rows: items, total };               // rows are plain objects; `id` must be unique
});
table.setBulkHandler(async (action, selection) => {
  // selection = { mode: "ids", ids: [...], count } or
  //             { mode: "matching", query, excluded: [...], count }
  const result = await fetch("/api/invoices/bulk", { method: "POST", body: JSON.stringify({ action, selection }) }).then((r) => r.json());
  return { message: `${result.done} invoices marked as paid.` };   // refresh: false to skip the reload
});
```

Throw to signal failure; resolve to succeed. Add filters by adding `data-filter="key"` controls (an `input`
or a `select`); their values go into `query.filters`.

## States

| State | What shows | How to reach it |
|---|---|---|
| First load | Skeleton rows, busy, filters and page size disabled | Before the first answer |
| Ready | Rows, total, range, pager, sorted header | An answer |
| Updating | Old rows, busy, bar and "Updating" in the caption | Any later request |
| Refresh failed | Alert with Try again over the old rows | A later request throws |
| First load failed | Error state row with Try again, footer hidden | The first request throws |
| No match | "No invoices match" with Clear filters, footer hidden | Filters with a total of 0 |
| No data | "No invoices yet", footer hidden | A total of 0 with no filters |
| Row ticked, page ticked | Highlighted rows, tristate header, count in the bar | Checkboxes |
| Every match | "57 selected, every match", banner offers Clear selection | Select all matching |
| Confirming | The bar becomes a question with Confirm and Cancel | A bulk action on every match |
| Running | Bar busy, actions unavailable, "Marking as paid: 3 invoices." | A bulk action |
| Done, failed | The server's message, or "Error: ... Your selection is kept." | The handler resolves, or throws |
| Stacked | Labelled blocks, Sort by menu, 44px targets | Container under 640px |

## Tokens it reads

`--wt-bg` (table, controls, bulk bar), `--wt-surface` (header, disabled inputs), `--wt-surface-2` (hover and
selected rows, skeleton), `--wt-text` (progress bar), `--wt-muted`, `--wt-border`, `--wt-border-strong`
(controls), `--wt-accent` (ticked boxes, the selected-row bar, the active bulk bar's top edge, the current
page, Confirm and Mark as paid), `--wt-on-accent`, `--wt-danger` (Overdue, errors), `--wt-success` (the Paid
dot), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`, `--wt-space`,
`--wt-duration`. `--wt-warning` is not used.

## Keyboard

Every control is a normal Tab stop with its native keys; there is no custom keyboard model.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Filters, bulk bar, select all, each sort button, each row box, page size, pager |
| Enter | search | Sends the search now instead of waiting for the pause |
| Escape | search | Clears it (native); the next pause sends the cleared search |
| Enter or Space | sort button | Sorts ascending; again reverses; page 1 |
| Space | row or header box | Toggles the row, or every row on the page |
| Enter or Space | Select all N matching | Selects every match; focus stays on the banner button |
| Enter or Space | Mark as paid, Export CSV | Runs, or asks first for every-match selections |
| Escape | confirmation | Cancels and returns focus to the action |
| Enter or Space | Previous, page number, Next | Requests that page |

## Accessibility notes

- **Table semantics** as in the sortable data table: native table with a caption, `th scope`, explicit
  roles for the stacked layout, `aria-sort` on one header.
- **Busy.** `aria-busy` on the table while a request is in flight and on the bulk region while an action
  runs. Skeleton rows are `aria-hidden`.
- **Live region.** One polite `role="status"`. After a user-driven request it says "Showing 11 to 20 of 137
  invoices." (and "Selection cleared because the filter changed." when that happened), after a sort
  "Sorted by Amount, descending.", and it reports Select all matching, bulk results and failures. It stays
  quiet on first load.
- **Alerts.** The refresh-failed bar is `role="alert"`, so it is spoken when it appears.
- **Disabled actions use `aria-disabled`**, not `disabled`, so a button that goes quiet while it holds
  focus does not drop it. They ignore activation.
- **Focus.** After Select all matching focus stays on the banner button (now Clear selection); after Clear
  filters it goes to the search box; after a cancelled confirmation it returns to the action; after a failed
  action it is on the action.
- **Colour is never alone.** Status is a dot and a word, overdue is also bold, selection is a bar and a
  ground, errors begin with "Error:".
- **Contrast.** Text pairs pass 4.5:1 on `--wt-bg`, `--wt-surface` and `--wt-surface-2` in both themes;
  success text is avoided on `--wt-surface-2` (the Paid word stays in the text colour, the dot carries the
  hue); unticked boxes on the header or a hovered row take a `--wt-muted` border.
- **Targets.** Controls are 36px; at narrow widths they are 44px.
- **Reduced motion.** The progress bar becomes a still bar, the skeleton stops pulsing, `--wt-duration` is 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Edit the header cells
   to your columns and the filter controls to your filters, and the page size options. Each `select` sits in a
   `span.wt-sdt__sel` with its `svg.wt-sdt__chev` after it, because a select cannot draw its own chevron in a
   token colour. List only the months, statuses and so on that the data really contains.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-server-table]`. Remove the specimen scripts (the clone script and
   the pretend server) and call `setSource` and `setBulkHandler` yourself.
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Status labels, money and date formats, the search delay (`SEARCH_DELAY_MS`) and the skeleton row count
   are constants at the top of the script.

Other API: `reload()`, `getSelection()`, `clearSelection()`, `getQuery()`. One bubbling event:
`wt-servertable:bulkdone` (`detail: { action, selection, result }`).

## Known limits

- Selection is by id across pages, or by query ("every match"). A changed filter clears it; a changed sort
  or page does not. There is no way to keep ticks across a filter change.
- "Select all matching" sends the query the selection was made with. If the data changes meanwhile, the server
  decides what that query now matches; the confirmation says how many the person saw.
- One sort key at a time, no column resizing or reordering, no inline editing.
- The table does not write the query to the URL or restore it; do that from `getQuery()` and `setSource`.
- Export CSV here only raises the message the handler returns; producing the file is the server's job.
- Tested with up to 50 rows per page and a pretend server of 137 rows, not with a real network.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110) and `structuredClone`.
