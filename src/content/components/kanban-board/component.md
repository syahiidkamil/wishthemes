# Kanban board

Columns of cards with work-in-progress limits, optional swimlanes that fold away, and three ways to move a
card: drag it, lift it with the keyboard, or choose a destination from its Move menu. Every route says where
the card went in words, a save that fails puts the card back, and loading, error and empty are states of the
board. Plain DOM and pointer events, no library.

**Use it** for work that moves through stages: sprint boards, support queues, hiring pipelines, order
fulfilment. The data is one JSON object and the board tells the host about each move through one event.

**Do not use it** when:

- The list has one dimension (a to-do list, a playlist). A sortable list is simpler and has fewer controls.
- You have hundreds of cards per column. Every card is a real element; there is no virtual scrolling.
- Cards need inline editing, checklists or comments on the board itself. Open the card in a panel
  (`wt-kanban:open`) and keep the board for moving.

## Behaviour

**Pattern.** No APG pattern covers drag and drop; closest is the Listbox pattern with reordering, plus the
keyboard model of the well-known lift-and-move libraries (Space lifts, arrows move, Space drops, Escape
cancels). The cards are one tab stop with a roving tabindex, the arrow keys browse them, and a held card is
moved through the same drop targets a pointer would reach. Drag is never the only way: a Move menu on each
card covers every move without dragging (WCAG 2.2, 2.5.7).

What must work:

1. Tab reaches one card (the others are skipped); its Move button is the next stop. Arrow Up and Down walk
   the cards of a column across lanes; Left and Right go to the nearest card of the next column, in the same
   lane when it has one; Home and End jump to the ends of the column. Enter opens the card.
2. Space lifts the focused card and says where it is: "Picked up HS-142, Fix coupon rounding on mixed carts.
   Checkout, In progress, position 1 of 2. Arrow keys move it, Space drops it, Escape cancels." The card
   stays put, marked held, and a dashed slot shows the target.
3. While lifted, Left and Right change column, Up and Down change place; going past the top or bottom of a
   cell enters the next open lane. Each step announces the new place ("Checkout, In review, position 1 of 2.")
   and what the column limit would do ("In review would be over its limit: 3 of 2."). At an edge it says so.
4. Space or Enter drops: "Dropped HS-142 in Checkout, Done, position 1 of 2." Focus stays on the card, counts
   and limits update, and the host hears one `wt-kanban:move`. Dropping where it started says so and fires
   nothing. Escape cancels and says where the card is. Leaving the card with Tab or a click cancels too.
5. A mouse or pen drags from anywhere on a card that is not a button. After 4px of movement a ghost follows the
   pointer at the point that was grabbed, the origin is marked held, and a slot shows the landing place. The
   slot does not chase the pointer: crossing a card swaps once, at the same line going up and coming back.
   Escape, releasing outside the board, or a lost pointer cancels. Under 4px it is a click and opens the card.
6. Touch drags from the grip (the six dots) only, so the rest of the card still scrolls the page and the board.
7. Dragging near the left or right edge of the board scrolls it, and near the top or bottom of the window
   scrolls the page, faster the closer the pointer is.
8. The Move menu offers Move up, Move down, every other column (same lane) and every other open lane (same
   column). It is a menu: arrows wrap, Home and End jump, Escape or Tab closes it, and focus returns to the
   Move button; choosing an item moves the card and focuses it.
9. Limits are counts in the column head in words: "4 of 5", "2 of 2, at limit", "3 of 2, over limit" with an
   alert icon. A soft limit lets the card in and says so. With `data-wip="hard"` a full column refuses a card
   from another column: the target shows "Full", Space and a drop say why in an alert, the card stays held
   (keyboard) or goes back (pointer), and the menu lists the column as disabled.
10. Lane headers are disclosure buttons (`aria-expanded`). A folded lane keeps its count, is skipped as a
    target, and its cards still count toward limits.
11. `wt-kanban:move` carries `{ id, from, to, save }`. Pass the save's promise to `save(...)`: the card shows a
    saving bar and `aria-busy`; if the promise rejects the card goes back to where it was, its border turns
    to the danger colour, focus returns to it, and an alert says "Error: HS-133 could not be saved, so it is
    back in Fulfilment, Backlog." If the card has moved again since, only the message appears.
12. Loading shows the column names and skeleton cards with `aria-busy`. Error is an alert with Try again
    (`wt-kanban:retry`). Empty keeps the columns and says why the board is blank.
13. If the columns do not fit, the board scrolls inside a named, focusable region ("Support queue columns,
    scrolls sideways"); the page itself never scrolls sideways. Under 640px the targets are 44px.

## Anatomy

```
section.wt-kb[data-wt-kanban]           root; data-board points at the JSON, data-today fixes "today"
├─ header.wt-kb__head                   title, subtitle, a visible line about the keys
├─ [data-flash]                         alerts (role=alert, with Dismiss) and the empty-board note
├─ .wt-kb__scroll[data-scroll]          the sideways scroll region (role=region only while it scrolls)
│  └─ .wt-kb__grid
│     ├─ .wt-kb__heads                  h3.wt-kb__colhead: name, count or "n of limit" words
│     └─ section.wt-kb__lane*           (one implicit lane when the data has none)
│        ├─ h3.wt-kb__lanehead > button lane name, count, aria-expanded
│        └─ .wt-kb__cells > .wt-kb__cell[data-lane][data-col] > ul.wt-kb__list > li.wt-kb__card
├─ [data-live]                          visually hidden role="status"
├─ .wt-kb__ghost                        the card that follows the pointer (aria-hidden)
└─ ul.wt-kb__menu[role=menu]            the Move menu (one at a time)
```

**The data** is JSON in a `<script type="application/json">` named by `data-board`, or an object for `setData`:

```json
{ "title": "Sprint 24", "subtitle": "Harbour Street shop",
  "columns": [ { "id": "progress", "name": "In progress", "limit": 5 } ],
  "lanes":   [ { "id": "checkout", "name": "Checkout" } ],
  "cards":   [ { "id": "HS-142", "title": "Fix coupon rounding", "lane": "checkout", "col": "progress",
                 "assignee": "Mara Okafor", "priority": "high", "due": "2026-12-08", "label": "Bug" } ] }
```

Cards appear in the order of the array within each lane and column. Leave `lanes` empty for no swimlanes.
`priority` is `high`, `normal` or `low` (only high is shown, as a chip). `due` is an ISO date; the board
compares it with `data-today` and says "Overdue, was Fri 4 Dec", "Due today" or "Due Tue 8 Dec". `limit`
is optional per column.

**The event** `wt-kanban:move` (bubbles): `detail = { id, from, to, save }` where `from` and `to` are
`{ lane, col, index }` and `index` is the place among the cards in that cell after the move.
`wt-kanban:open` (`detail.id`, `detail.card`) is raised by Enter and by a click; `wt-kanban:retry` by Try again.

## States

| State | What shows | How to reach it |
|---|---|---|
| Ready | Columns, lanes, cards, limits in words | `setData`, or the page's JSON |
| Loading | Column names, skeleton cards, `aria-busy`, nothing focusable | `data-state="loading"` or `setState("loading")` |
| Error | Alert with Try again, in place of the grid | `setState("error")` |
| Empty | Columns kept, a line saying the board is empty | No cards |
| Limit reached | "2 of 2, at limit" in the warning colour | Count equals limit |
| Over limit | "3 of 2, over limit" in the danger colour, with an icon | Count above limit (soft) |
| Held (keyboard) | Card marked held, dashed slot, announcement | Space on a card |
| Dragging | Ghost, held origin, slot, `data-dragging` on the board | Pointer or grip |
| Refused (hard) | Cell outlined with "Full", no slot, alert on drop | Target at its limit, `data-wip="hard"` |
| Saving | Bar along the card's foot, `aria-busy` | `save(promise)` pending |
| Save failed | Card back in place, danger border, alert | The promise rejects |
| Folded lane | Lane head only; skipped by keys | Lane button |
| Narrow | Sideways scroll region, 44px targets | Board under 640px wide |

## Tokens it reads

`--wt-bg` (cards, slot, menu, alerts), `--wt-surface` (board), `--wt-surface-2` (lane heads, the drop target
cell, chips, avatars, the held card while dragging), `--wt-text`, `--wt-muted` (ids, meta, slot outline),
`--wt-border`, `--wt-border-strong` (empty cells, menu, hover), `--wt-accent` (the held card only: selection),
`--wt-danger` (overdue, over limit, refused, failed, alerts), `--wt-warning` (at limit), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono` (card ids), `--wt-space`, `--wt-duration`.
`--wt-success` and `--wt-on-accent` are not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | board | The scroll region (when it scrolls), lane buttons, one card, its Move button |
| Up, Down | card | Previous or next card in the column, across lanes |
| Left, Right | card | The nearest card in the previous or next column |
| Home, End | card | First or last card of the column |
| Enter | card | Raises `wt-kanban:open` |
| Space | card | Lifts the card |
| Arrow keys | held card | Moves the target by one column or one place; edges enter the next open lane |
| Space or Enter | held card | Drops (refused if the column is full and the limit is hard) |
| Escape | held card, or a dragging pointer | Cancels and says where the card is |
| Enter or Space | Move button | Opens the menu; focus goes to its first item |
| Arrows, Home, End | menu | Move between items (wrapping) |
| Escape, Tab | menu | Close; Escape returns to the Move button |
| Enter or Space | lane button | Folds or unfolds the lane |
| Arrow keys | scroll region | Scroll it sideways (native) |

## Accessibility notes

- **Names.** Each card's accessible name is a sentence with its id, title, column, lane, place ("1 of 2"),
  priority, owner and due date, recomputed after every move. Lists are named by lane and column with the count.
- **Live region.** One polite `role="status"` for lifts, steps, drops, cancels and folds; alerts
  (`role="alert"`) for refusals and failed saves, so the two never speak twice. Announcements are delayed 60ms
  and replace one another, so quick arrow presses read the latest place.
- **Dragging is never required** (WCAG 2.5.7): the Move menu is a single-pointer route to every outcome.
- **Colour is never alone.** Limits and overdue are words; over limit has an icon; priority is a chip; the
  held card has a border and a slot; failed saves say "Error:".
- **Contrast.** Checked in both themes: text, muted and danger on `--wt-bg` and `--wt-surface` at 4.5:1;
  warning on `--wt-surface` at 4.5:1; text and muted on `--wt-surface-2` at 4.5:1; danger on `--wt-surface-2`
  at 4.5:1; accent on `--wt-bg` and `--wt-surface-2`, and the slot's muted outline, at 3:1 or more; focus
  on `--wt-bg` and `--wt-surface` at 3:1.
- **Targets.** Move and grip are 28px and 44px under 640px of board width or on coarse pointers; lane buttons 36px
  and 44px; menu items 36px and 44px.
- **Forced colours.** The held card gets a `Highlight` outline and the slot `CanvasText`. Checked only by
  reading the CSS, not in an emulated session.
- **Reduced motion.** The skeleton and the saving bar stop animating; `--wt-duration` is 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the `<section class="wt-kb" data-wt-kanban data-board="#your-data">` block and its JSON `<script>`.
   Edit the hint line to suit your audience.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-kanban]`. Remove the specimen scripts (the clone script, the
   pretend server and the theme switch).
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Listen for `wt-kanban:move`, save, and give the promise to `event.detail.save(promise)`. Keep `data-today`
   out of production markup (it defaults to the browser's date); it is there so the specimen never ages.
6. The ghost and the Move menu are `position: fixed` children of the board, so do not put `transform`,
   `filter` or `contain: layout` on the board's ancestors.

API on the element: `board.wtKanban.setData(data)`, `.setState("loading" | "error" | "ready")`,
`.moveCard(id, { lane, col, index })` (no event, for host-driven changes), `.getData()` (the board as it is now,
in order), `.focusCard(id)`.

## Known limits

- No add, edit or delete of cards, and no new columns or lanes; the host owns the data and calls `setData`.
- A card moves into a lane or column only as the last place of a menu choice; dragging can place it anywhere.
- Soft limits are advisory and hard limits only guard moves into a full column from another column; reordering
  inside a full column is allowed.
- One card is held at a time; there is no multi-select.
- A folded lane hides its cards from keys and from the Move menu, so a card cannot be moved into it.
- The ghost is a clone of the card and shows no live changes made while it is held.
- Tested in Chromium (mouse, keyboard and emulated touch through the protocol) with 15 cards in 3 lanes; not
  tested in Safari, Firefox, on a real phone, with hundreds of cards, or with a screen reader (the
  announcements are checked as text). Touch drag on the grip depends on `touch-action: none`.
- Uses `ResizeObserver`, `CSS.escape`, `elementsFromPoint` and `color-mix` (for two shadows only).
