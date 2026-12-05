# Calendar month view

A month grid for seeing what is on, day by day: events as chips, a "+N more" count when a day is too
full, a today marker, weekends tinted, multi-day events carried across their days, and a panel under the
grid that lists the selected day in full. Weeks start on Monday. Under 560px of width the chips fold into
small marks and the panel does the work.

**Use it** for team, project and resource calendars where the question is "what is happening this
month, and when is it busy".

**Do not use it** when:

- People pick a date or a range. That is the date range picker in this collection, a dialog with its own
  keyboard model.
- The hour matters. A month cell cannot show time of day; use the week scheduler.
- You need to create or drag events here. This component displays and selects; editing is the host's.

## Behaviour

**Pattern.** The WAI-ARIA Authoring Practices grid pattern as used by the date picker dialog's month
grid: `role="grid"`, one tab stop with a roving `tabindex`, arrow keys that move by day and week, Page
Up and Page Down by month, Shift with those by year. Selection is separate from focus, and the details of
a day sit in a panel after the grid rather than in a popup.

What must work:

1. A grid named by its month title, seven column headers (Mon to Sun, each with its full name), and rows
   of `gridcell`s for only the weeks the month touches (five or six). Days of the neighbouring months
   fill the first and last row, are muted, and are named "outside this month".
2. Today has a marker (an inverted circle) and "today" in the cell's name; weekends are tinted.
3. One tab stop: the focus date. Left and Right move a day, Up and Down a week, Home and End go to Monday
   and Sunday of the week, Page Up and Page Down a month (the day is kept, or clamped: 31 January then 28
   February), Shift with those a year. Moving onto a day of another month changes the month and keeps
   focus, and says so.
4. Enter, Space or a click selects a day (`aria-selected`), updates the panel and announces it. Focus
   stays in the grid. Clicking an outside day moves to its month. Clicking a chip selects its day.
5. A cell is named by its date and event count ("Thursday 3 December 2026, 4 events") and described by
   every event: time, title, kind in words, and "until Friday 11 December" for a multi-day event.
6. Chips are decoration for assistive technology (`aria-hidden`). Timed events show their time; all-day
   events are filled; deadline, release, holiday and leave have an icon as well as a coloured edge.
7. Overflow: with three chip slots a day with more than three shows two and "+N more"; with two slots it
   shows one; under 560px it shows up to three marks. The panel always lists everything.
8. A multi-day event repeats on each of its days; its title appears on the first day and on each Monday,
   and it is a bare bar in between.
9. The panel lists the day's events with time ("11:00 to 11:45", "All day", "Several days"), title, kind
   and dates; each is a button that raises `wt-calendar:open`. An empty day says so.
10. Loading shows skeleton bars and a busy grid; error shows an alert in words with Try again, and the
    dates stay correct; an empty month says "No events this month".
11. Previous, Next and Today buttons; the title is the month; month changes are announced with an event
    count.

## Anatomy

```
section.wt-cal[data-wt-calendar]          root; container for the 560px and 760px queries
├─ .wt-cal__bar                           h2 month title · Previous · Next · Today · [data-note]
├─ .wt-cal__banner[role=alert]            error, hidden otherwise
├─ div.wt-cal__grid[role=grid]
│  ├─ div.wt-cal__row[role=row]           column headers
│  └─ div.wt-cal__row × 5 or 6
│     └─ div.wt-cal__cell[role=gridcell]  number (aria-hidden) · sr name · sr description · chips · dots
├─ section.wt-cal__panel                  heading + list of the selected day's events
└─ [data-live]                            visually hidden role="status"
```

Events are objects in a JSON script (or `setEvents`):

```json
{ "id": "c12", "date": "2026-12-07", "end": "2026-12-11", "title": "Mateus on leave", "type": "leave" }
{ "id": "c02", "date": "2026-12-01", "start": "09:30", "finish": "10:30", "title": "Sprint planning", "type": "meeting" }
```

| Field | Meaning |
|---|---|
| `id`, `title` | Required |
| `date`, `end` | ISO dates; `end` is the last day of a multi-day event, inclusive |
| `start`, `finish` | 24 hour times; without `start` the event is all day |
| `type` | `meeting` (default), `deadline`, `release`, `leave`, `holiday` |
| `allDay` | Marks a multi-day timed event as all day |

Root attributes: `data-events` (selector of the JSON script), `data-today` (`YYYY-MM-DD`; default is the
real date), `data-focus` (the month or date to open on, `2027-03` or `2027-03-10`), `data-selected` (a
date selected at the start), `data-state` (`loading` or `error`).

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Chips, today marker, weekends tinted, count | Load with events |
| Selected day | Darker ground, accent bar on top, panel below | Enter, Space, click |
| Focused day | Inset 2px ring | Tab, arrow keys |
| Overflow | Chips then "+N more" | More events than slots |
| Multi-day | Bars across days, title on first day and Mondays | `end` after `date` |
| Outside days | Muted number, "outside this month" | First and last row |
| Empty month | Note "No events this month", no panel | No events |
| Loading | Skeleton bars, `aria-busy`, cells say "loading events" | `setState("loading")` |
| Error | Alert with Try again; dates still correct | `setState("error")` |
| Narrow | Marks instead of chips, 56px cells, 44px targets | Container under 560px |

## Tokens it reads

`--wt-bg` (cells, today digit), `--wt-surface` (weekends, column headers), `--wt-surface-2` (hover,
selected day, all-day chips, skeleton), `--wt-text` (today circle, chips), `--wt-muted` (outside days,
times, leave), `--wt-border` (cell rules), `--wt-border-strong` (meeting edge, buttons), `--wt-accent`
(the selected day's top bar only), `--wt-danger`, `--wt-success`, `--wt-warning` (edges, icons, marks),
`--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono` (times), `--wt-space`,
`--wt-duration`. `--wt-on-accent` is not used: the today marker is the inverse of the text colour.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | page | The focus date's cell; then out of the grid to the panel |
| Left, Right | cell | Previous or next day, across month ends |
| Up, Down | cell | Previous or next week |
| Home, End | cell | Monday or Sunday of that week |
| Page Up, Page Down | cell | Previous or next month, same day or the last day of a shorter month |
| Shift+Page Up, Shift+Page Down | cell | Previous or next year |
| Enter or Space | cell | Selects the day and updates the panel; focus stays |
| Enter or Space | panel item, Today, Previous, Next | The button's action |

## Accessibility notes

- **Names and descriptions.** The cell's name is the date, "today" and the count, and its description is
  the event list, so a screen reader hears the day first and the detail on request. The visual chips are
  `aria-hidden` to avoid reading each event twice.
- **Roving tabindex.** One cell is `tabindex="0"`; moving focus swaps it, so Tab never walks 35 cells.
- **Selection is not focus.** `aria-selected` marks the day shown in the panel. The panel is after the
  grid in the Tab order, so keyboard users reach it by leaving the grid, and nothing steals focus.
- **Live region.** One polite `role="status"` announces a new month with its event count and a selection
  ("Thursday 3 December selected, 4 events. The day's events are listed below the calendar."). Moving
  focus between days is not announced beyond the cell's own name.
- **Errors** use `role="alert"` and begin with the word "Error".
- **Busy.** `aria-busy` on the grid; skeleton bars are `aria-hidden`.
- **Colour is never alone.** Event kind is an icon and a word in the description; selection is a ground
  and a top bar; today is a shape; outside days say so; the "+N more" is text.
- **Contrast.** Text pairs pass 4.5:1 on every ground the grid uses (`--wt-bg`, `--wt-surface`,
  `--wt-surface-2`) in both themes. Chip edges and icons are graphics at 3:1 or better. Muted times on the
  all-day chip ground pass 4.5:1 (5.09 in light).
- **Targets.** 112px cells on desktop; in the narrow layout 56px cells and 44px buttons and panel items.
- **Reduced motion.** `--wt-duration` is 0 and the skeleton stops pulsing.
- **Forced colours.** The selected day gets a `Highlight` outline and the today circle a border.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: the `section`, and
   the JSON script. Change the `aria-label`; set `data-today` only for demos.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-calendar]`. Remove the specimen scripts.
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Month and weekday names are arrays at the top of the script; weeks start on Monday (`weekdayOf`).

Load events as the month changes:

```js
const cal = document.querySelector("#team-calendar");
cal.addEventListener("wt-calendar:monthchange", async (event) => {
  cal.wtCalendar.setState("loading");
  try { cal.wtCalendar.setEvents(await fetch(`/api/events?month=${event.detail.month}`).then((r) => r.json())); }
  catch (error) { cal.wtCalendar.setState("error"); }
});
cal.addEventListener("wt-calendar:retry", () => { /* load again */ });
cal.addEventListener("wt-calendar:select", (event) => console.log(event.detail.date));
cal.addEventListener("wt-calendar:open", (event) => openEvent(event.detail.id));
```

## Known limits

- No spanning bars across cells: a multi-day event is a chip on each day, joined visually. A bar that
  breaks at the week boundary and keeps its row across days needs row packing the component does not do.
- Chip slots are a fixed 3, 2 or marks, set by container width; cell height does not grow to fit.
- Times are shown as given: there are no time zones, no all-day versus timed conversion and no recurrence
  rules. Expand recurring events before passing them in.
- Week start is Monday only. Week numbers, holidays by region and a second time zone are not included.
- Clicking a cell selects; there is no drag to create or move events, and no keyboard shortcut for
  "jump to date".
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
