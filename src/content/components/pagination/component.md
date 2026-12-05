# Pagination

Page controls for a long list: Previous and Next, a numbered row that always has the same length, a summary
("Showing 31 to 40 of 118 results"), an optional Go to page field for very long lists, and a plain "Page 4 of
12" when the container is narrow. It works with buttons (single-page apps) or real links (server-rendered
lists).

**Use it** when a list is too long for one page and people need to jump to a known position: search results,
a table, an archive, an admin list.

**Do not use it** when:

- People scroll a feed and never need page 7 again. Use infinite scroll with a "Load more" button, and keep
  the keyboard path simple.
- The list is a data table with its own footer. The sortable data table in this collection already has one.
- There are only two or three pages. A Previous and Next pair, without numbers, reads better; set `data-count`
  to 2 or 3 and the row is just the numbers.

## Behaviour

No APG pattern; the closest is a `nav` landmark holding a list of links or buttons, with `aria-current="page"`
on the current one.

What must work:

- A `nav` with an accessible name, a list of Previous, page numbers, Next. Each page control is named "Page 5";
  the current one has `aria-current="page"`. The ellipsis is decoration and is not read.
- The row has the same number of slots on every page (seven with one neighbour, nine with two), and an
  ellipsis only ever stands in for two pages or more. Every page button and every gap is as wide as the longest
  page number needs (36px up to 99 pages, wider for 100 and more, set from the digits in the last page), with
  tabular figures, so the row has one width and the controls do not move while someone clicks through. A bold
  current page does not widen it.
- Previous is disabled on the first page and Next on the last. When the control you used becomes disabled,
  focus moves to the current page, or to Previous if the numbers are hidden. Focus is never dropped.
- A summary with the range and the total, with thousands separators.
- A Go to page field that accepts a whole number from 1 to the last page, and refuses anything else with a
  message (`role="alert"`, `aria-invalid`, `aria-describedby`).
- Link mode (`data-href="/archive/page/{page}/"`): every control is an anchor with a real `href`.
- Pressing the current page (click, Enter or Space), or typing it into Go to page, asks for nothing: no
  `wt-pagination:change`, and in link mode the link is not followed. Go to page says "You are already on page
  4."
- A busy state while the host fetches. The controls look unavailable and ignore presses, but they are
  `aria-disabled`, not `disabled`, so they stay in the Tab order and the control that was pressed keeps focus
  for the whole wait, on a phone as well.
- A container under 480px shows Previous, "Page 4 of 12" and Next, at 44px. The text is centred in a box as wide
  as its longest form for this many pages (set from `--wt-pg-digits`, in `ch`), so Next does not move when the
  digits change.
- A single page hides the row and keeps the summary.

## Anatomy

```
nav.wt-pg[data-wt-pagination]             landmark and container for the 480px query
│   data-page="4"                         current page (1-based)
│   data-total="118" data-size="10"       items and page size; the page count is worked out and the summary shown
│   data-count="12"                       or the page count itself, with no summary of items
│   data-siblings="1" data-boundary="1"   pages beside the current one, and at each end
│   data-noun="result"                    word for the summary ("results"; add data-noun-plural for irregular nouns)
│   data-href="/page/{page}/"             link mode
│   data-goto                             adds the Go to page field
├─ p.wt-pg__summary
├─ ul.wt-pg__list
│  ├─ li > button.wt-pg__btn[data-role=prev]
│  ├─ li > button.wt-pg__btn[data-role=page][aria-current=page]    one per page in the row
│  ├─ li > span.wt-pg__ellipsis[aria-hidden]                       where pages are skipped
│  ├─ li.wt-pg__status                                              "Page 4 of 12", shown when narrow
│  └─ li > button.wt-pg__btn[data-role=next]
├─ form.wt-pg__goto                       optional
└─ div.wt-pg__sr[role=status]             visually hidden live region
```

The script builds the inside of the `nav` from its attributes, so the markup you write is one line.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Numbered row, current page filled with the accent | Any page in the middle |
| First / last page | Previous or Next disabled in a lighter border | `data-page` at either end |
| Few pages | Every number, no ellipsis | Seven pages or fewer (nine with two neighbours) |
| Many pages | First and last page, a window around the current one, ellipses | More than that |
| Single page | The row is hidden, "Showing all 8 invoices" stays | One page |
| Go to page error | Red message under the field, field outlined in `--wt-danger` | Submit an empty, non-numeric or out-of-range value |
| Busy | Controls `aria-disabled` and dimmed, still focusable; row dimmed, `aria-busy="true"` on the nav | `setBusy(true)` |
| Link mode | Anchors with hrefs; a disabled Previous or Next is a span | `data-href` |
| Narrow | Previous, "Page 4 of 12", Next; 44px targets | Container under 480px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (disabled input), `--wt-surface-2` (hover, a disabled current page), `--wt-text`,
`--wt-muted` (summary, ellipsis, disabled controls), `--wt-border` (disabled borders),
`--wt-border-strong` (control borders), `--wt-accent` and `--wt-on-accent` (the current page),
`--wt-danger` (the Go to page error), `--wt-focus`, `--wt-radius`, `--wt-font`, `--wt-space`,
`--wt-duration`.

It reads nothing else. `--wt-success` and `--wt-warning` are not used.

## Keyboard

Every control is a normal Tab stop and keeps its native keys; there is no roving focus, because this is a list
of separate controls and not a widget.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Previous, each page number, Next, then the Go to page field and button |
| Enter or Space | button | Goes to that page. A link follows its `href` on Enter |
| Enter | Go to page field | Goes to the page typed, or shows what is wrong. Focus stays in the field |

## Accessibility notes

- **Landmark.** `nav` with a name. Give each pager on a page its own name ("Pagination, results", "Pagination,
  comments").
- **Names.** Page buttons say "Page 5", not "5"; Previous and Next have visible text, so no extra label is
  needed. The chevron icons are `aria-hidden`.
- **Current page.** `aria-current="page"`, on a button or a link. Pressing it again does nothing.
- **Live region.** One polite `role="status"` per pager says "Page 5 of 12." after a change, "Loading page."
  when the host marks it busy, and the page again when the load ends. It stays quiet on page load.
- **Focus.** A re-render destroys the focused button, so focus is restored by role: the same control if it
  still works (a control that is only waiting during a load still counts), otherwise the current page,
  otherwise Previous or Next. Focus is never dropped to the page, including at 360px, where the numbers are
  hidden and Next is the control that was pressed.
- **Narrow.** The numbers are removed from the layout (`display: none`), so they are out of the reading and
  Tab order too, not just invisible. The visible "Page 4 of 12" is a real text node.
- **Go to page.** A native text input with a label, `inputmode="numeric"`. The error is announced when it
  appears and is cleared as soon as the person types.
- **Contrast.** The current page (`--wt-on-accent` on `--wt-accent`) is 6.1:1 in light and 7.9:1 in dark; the
  summary and the disabled controls (`--wt-muted` on `--wt-bg`) 6.0:1 and 7.5:1; the error (`--wt-danger`
  on `--wt-bg`) 6.5:1 and 7.2:1; control borders 3.75:1 and 4.15:1.
- **Targets.** 36px high and at least 36px wide (wider for a pager of 100 pages or more), 44px high in a
  container under 480px.
- **Forced colours.** The current page gets a `Highlight` outline.
- **Reduced motion.** `--wt-duration` drops to 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the one-line `nav` between `<!-- component: start -->` and `<!-- component: end -->` and set its
   attributes. Drop the icon comment if you remove the chevrons.
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-pagination]` and keeps the instance on the nav as `nav.wtPagination`.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. The specimen's own script (the list of results, the cancelled link, the fake load) is not part of the
   component.

```js
const pager = document.querySelector("#results-pager");

// The host hears the request first. Do nothing and the component turns the page.
pager.addEventListener("wt-pagination:change", async (event) => {
  event.preventDefault();                  // I will do it myself
  pager.wtPagination.setBusy(true);
  const rows = await fetch(`/api/results?page=${event.detail.page}`).then((r) => r.json());
  render(rows);
  pager.wtPagination.setPage(event.detail.page);
  pager.wtPagination.setBusy(false);
});

pager.wtPagination.setTotal(305, 1);      // a new search: 305 items, back to page 1 (the summary and the page count follow)
pager.wtPagination.setPageCount(31);      // for a pager with no item totals
```

`wt-pagination:change` bubbles, is cancelable, and carries `detail.page` and `detail.previous`. It is sent
only for the person's actions, never for `setPage`, so a handler cannot loop. In link mode an uncancelled
event lets the browser follow the link; cancel it to handle the change in script. When link mode meets the
Go to page field, an uncancelled change sets `window.location`.

## Known limits

- The component renders from attributes in the browser. For a server-rendered list that must work without
  script, write the same structure on the server (the class names and `aria-current` are the contract); the
  script will replace it on load.
- Page numbers wider than three digits push the row wider. That takes more than 999 pages.
- No page-size selector and no "items per page" memory. The sortable data table has a page-size control; copy
  it if you need one here.
- The count is read from attributes at start. After that, use `setPageCount`; changing the attributes does
  nothing.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
