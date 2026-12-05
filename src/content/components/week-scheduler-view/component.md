# Week scheduler view

A Monday to Sunday time grid for one week: events as blocks at their times, side by side when they overlap, a
fixed "now" line, all-day events above the grid, and three ways to change an event: drag it (and its foot),
lift it with the keyboard, or type a day and time into a small form. Every route says where the event ended
up, a failed save puts it back, and loading, error and an empty week are states of the view. Plain DOM and
pointer events, no library.

**Use it** for a team calendar, a rota, room or resource bookings, appointment books: anything where the
shape of the week matters and events move in quarter hours.

**Do not use it** when:

- You need a month or year view. The calendar month view in this collection does that.
- Events recur, span midnight, or live in several time zones. Times here are plain wall-clock `HH:MM` on a date.
- People create events by dragging on empty time. This view moves and resizes; creating is yours to add.
- You have dozens of overlapping events at once. Columns get too narrow to read; use an agenda list.

## Behaviour

**Pattern.** No APG pattern covers a time grid with movable events; closest is the Grid pattern read as a
list of days. Each day is a named region holding a list of events, one event is a tab stop with a roving
tabindex, and a held event is moved through the same quarter-hour slots a pointer would reach. Dragging is
never the only route: the time form changes day, start and end without it (WCAG 2.2, 2.5.7).

What must work:

1. The week runs Monday to Sunday, today's column carries a filled day number and the word "Today", and the
   weekend and the hours outside working time are shaded. The "now" line sits at the fixed time in
   `data-now` (10:42 in the specimen), in today's column only, with its time in the hour gutter; the grid first
   scrolls to an hour and a half before it (or to 08:00 in another week).
2. Events are blocks at their start time and length (48px an hour, 15 minutes is 12px). Events that overlap
   in time sit side by side and share the width; the rest use all of it. Under an hour a block is one row
   (title and start), an hour adds the time range, 90 minutes adds the place. Tentative events are dashed and
   say "tentative". All-day events are chips under the day heading.
3. An event's accessible name is a sentence: "Design review, Tuesday 1 December, 10:30 to 11:30. Studio.
   Tentative. Overlaps Stock take". Each day is a region named "Saturday 5 December, today".
4. Browse: Tab reaches one event; Up and Down go through the day's events by start time, Left and Right to
   the nearest start in the next day that has events, Home and End to the ends of the day. Enter opens the form.
5. Lift: Space lifts the focused event and says the keys. Left and Right change the day, Up and Down move it
   a quarter hour, Page Up and Page Down an hour, Shift with Up or Down changes the end by a quarter hour
   (down to a 15 minute minimum). Each press announces the new time, "Overlaps ..." when it clashes, and
   "Outside working hours, 09:00 to 17:30." or "That is a weekend day." when that applies. At an edge it says
   "No earlier time.", "No later day this week." and so on.
6. Space or Enter drops: "Dropped Design review on Monday 30 November, 10:00 to 11:00. Overlaps Sprint
   planning." Focus stays on the event and the host hears one `wt-schedule:change`. Dropping where it started
   says so and fires nothing. Escape cancels; so does Tab or a click elsewhere.
7. Pointer: a mouse or pen drags an event from anywhere on it after 4px; a preview with the new time follows,
   snapped to 15 minutes, keeping the length and the point that was grabbed. The foot of an event resizes it.
   Escape, or releasing outside the grid, cancels. Dragging near an edge scrolls the grid. A click that barely
   moves selects the event.
8. The time form (under the grid when an event is selected by click, tap or Enter): Day, Starts, Ends. A new
   start moves the event and keeps its length; a new end changes the length; a day moves it. Bad input is
   refused in words ("It must end at least 15 minutes after it starts.") with `aria-invalid`, and the form
   reports overlaps and hours. Escape closes it and returns to the event.
9. Touch does not drag (it would fight scrolling): a tap selects and the form does the move.
10. The week buttons change the week, announce it ("Showing Monday 7 December to Sunday 13 December.") and
    raise `wt-schedule:weekchange` so the host can load events. A week with nothing says "Nothing is booked
    this week." and keeps the grid.
11. `change` events carry a `save(promise)`. While it is pending the event shows a saving bar and
    `aria-busy`; if it rejects, the event goes back to where it was, its border turns to the danger colour,
    focus returns to it, and an alert says "Error: Weekend rota handover could not be saved, so it is back on
    Saturday 5 December, 09:00 to 09:30."
12. If the days do not fit, the grid scrolls sideways inside its own region (it already scrolls down through
    the hours); the page never does. Under 640px the buttons and form fields are 44px.

## Anatomy

```
section.wt-ws[data-wt-schedule]          root; data-schedule points at the JSON, data-now fixes "now"
├─ header.wt-ws__head                    title, subtitle, a visible line about the keys, week buttons
├─ [data-flash]                          alerts (role=alert, with Dismiss) and the empty-week note
├─ .wt-ws__scroll[data-scroll]           role=region, scrolls both ways, max height 520px
│  └─ .wt-ws__grid
│     ├─ .wt-ws__gutter                  hour labels and the "now" label (aria-hidden), sticky left
│     └─ section.wt-ws__day * 7          named by its heading
│        ├─ header.wt-ws__dayhead        day, date, all-day chips; sticky top
│        └─ .wt-ws__track
│           ├─ .wt-ws__off               shaded hours outside working time (aria-hidden)
│           ├─ ol.wt-ws__events > li.wt-ws__event   (title, time, place, resize foot)
│           ├─ .wt-ws__now               the "now" line (today only, aria-hidden)
│           └─ .wt-ws__preview           the landing place while moving (aria-hidden)
├─ [data-panel]                          the time form (fieldset: Day, Starts, Ends)
└─ [data-live]                           visually hidden role="status"
```

**The data** is JSON in a `<script type="application/json">` named by `data-schedule`, or an object for `setData`:

```json
{ "title": "Team calendar", "subtitle": "Harbour Street shop",
  "dayStart": "07:00", "dayEnd": "20:00", "work": ["09:00", "17:30"],
  "events": [
    { "id": "e05", "title": "Design review", "date": "2026-12-01", "start": "10:30", "end": "11:30",
      "place": "Studio", "kind": "tentative" },
    { "id": "a1", "title": "Mara on leave", "date": "2026-12-02", "endDate": "2026-12-03", "allDay": true } ] }
```

Events from every week can be in the data; the view shows the week that holds `weekStart` (or today).
`kind` is `busy` (default) or `tentative`. `dayStart` and `dayEnd` set the visible hours; `work` the shaded
working time (weekends are always shaded). `data-now` is an ISO date and time; leave it out and the browser's
clock is used.

**The event** `wt-schedule:change` (bubbles): `detail = { id, from, to, save }`, where `from` and `to` are
`{ date, start, end }`. `wt-schedule:select` (`detail.id`) and `wt-schedule:weekchange` (`detail.start`,
`detail.end`) tell the host what is shown; `wt-schedule:retry` comes from Try again.

## States

| State | What shows | How to reach it |
|---|---|---|
| Ready | Week, events, now line | `setData`, or the page's JSON |
| Loading | Day headings, hours, grey blocks, `aria-busy` | `data-state="loading"` or `setState("loading")` |
| Error | Alert with Try again, in place of the grid | `setState("error")` |
| Empty week | The grid and a line: "Nothing is booked this week." | No events in the shown week |
| Selected | Accent border on the event, the time form open | Click, tap, or Enter |
| Held (keyboard) | Event dashed in place, a preview at the target, announcement | Space on an event |
| Dragging | Preview with the time, original dashed, `data-dragging` | Pointer on an event or its foot |
| Overlap | Blocks side by side; "Overlaps ..." in the name and the form | Times that cross |
| Tentative | Dashed edge and the word "tentative" | `kind: "tentative"` |
| Saving | Bar along the event's foot, `aria-busy` | `save(promise)` pending |
| Save failed | Event back in place, danger border, alert | The promise rejects |
| Narrow | Sideways scroll, 44px buttons and fields | Under 640px wide |

## Tokens it reads

`--wt-bg` (grid, preview, tentative events), `--wt-surface` (weekend and off-hours shading, the form),
`--wt-surface-2` (events, chips), `--wt-text` (titles, today's date disc, the saving bar), `--wt-muted` (hours,
times, places, the held outline), `--wt-border` (hour lines, rules), `--wt-border-strong` (event edges, buttons,
fields), `--wt-accent` (selected event and the preview: selection only), `--wt-danger` (the "now" line and
label, failed saves, errors), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`
(key caps in the hint), `--wt-space`, `--wt-duration`. `--wt-success`, `--wt-warning` and `--wt-on-accent` are
not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | grid | Week buttons, the scroll region, one event, the form |
| Up, Down | event | Previous or next event of the day |
| Left, Right | event | Nearest start in the previous or next day with events |
| Home, End | event | First or last event of the day |
| Enter | event | Selects it and focuses the form's Day |
| Space | event | Lifts it |
| Left, Right | lifted | One day earlier or later (within the week) |
| Up, Down | lifted | A quarter hour earlier or later |
| Page Up, Page Down | lifted | An hour earlier or later |
| Shift + Up, Down | lifted | End a quarter hour earlier or later |
| Space or Enter | lifted | Drops |
| Escape | lifted, a dragging pointer, the form | Cancels, or closes the form and returns to the event |
| Arrow keys | scroll region | Scroll it (native) |

## Accessibility notes

- **Names.** Days are regions named by their heading ("Monday 30 November"); events are list items whose name
  is a full sentence, recomputed after every change. The hour gutter and the "now" line are `aria-hidden`; the
  fixed time is not announced as a landmark, but today's column says "today".
- **Live region.** One polite `role="status"` for lifts, steps, drops, cancels and week changes; alerts for
  failed saves, so the two never speak twice. Announcements are delayed 60ms and replace one another.
- **Dragging is never required** (WCAG 2.5.7): the time form reaches every outcome a drag can, and it is also
  what touch uses.
- **Colour is never alone.** Tentative is a dashed edge and a word; overlap is a position and a sentence; the
  "now" line has a time label; today has the word "Today"; failed saves say "Error:".
- **Contrast.** Checked in both themes: text, muted and danger on `--wt-bg` at 4.5:1; muted and text on
  `--wt-surface` and `--wt-surface-2` at 4.5:1; the label on the "now" chip (`--wt-bg` on `--wt-danger`) and
  the date disc (`--wt-bg` on `--wt-text`) at 4.5:1; accent, muted, border-strong and danger marks on
  `--wt-bg` at 3:1 or more; focus on `--wt-bg`, `--wt-surface` and `--wt-surface-2` at 3:1.
- **Targets.** Week buttons and form fields are 36px and 44px under 640px or on coarse pointers. The event
  blocks are as tall as their length (a 15 minute event is 20px); the form is the route for those.
- **Forced colours.** The selected event and the preview get a `Highlight` outline and the "now" line
  `CanvasText`; checked by reading the CSS only.
- **Reduced motion.** The grey blocks and the saving bar stop animating; `--wt-duration` is 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the `<section class="wt-ws" data-wt-schedule data-schedule="#your-data">` block and its JSON `<script>`.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the markup.
   It initialises every `[data-wt-schedule]`. Remove the specimen scripts (the clone script, the pretend
   server and the theme switch).
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Listen for `wt-schedule:change` and hand the promise of your save to `event.detail.save(promise)`. Listen
   for `wt-schedule:weekchange` to load the new week and call `setState("loading")`, then `setData`.
6. Set the hour height with `--wt-ws-hour` (48px), the day width with `--wt-ws-day` and the visible height with
   `--wt-ws-view` on the root. Leave `data-now` out in production so the line follows the clock.

API on the element: `schedule.wtSchedule.setData(data)`, `.setState("loading" | "error" | "ready")`,
`.setWeek("2026-12-07")` (any date in the week), `.getData()` (every event as it is now) and
`.focusEvent(id)`.

## Known limits

- No creating or deleting events, no recurrence, no events that cross midnight, no multi-week drags.
- All-day events are shown but cannot be moved or selected.
- Times are wall-clock strings on a date; nothing models time zones or the day a clock changes.
- Overlap is side by side and equal width. In a block narrower than about 110px (two or more events side by
  side at a 150px day) the time row is dropped so the title keeps the room: a one hour title wraps to two lines,
  and a half hour title is cut after a few letters ("Paym..."). The time, the word "tentative" and the full
  title stay in the accessible name and the `title` tooltip, and in the time form.
- The now line passes behind the text of an event (each text row has the event's own ground), so it never
  strikes through words; the hour label under the 10:42 chip is hidden while the chip covers it.
- Time inputs use the browser's own control, so their format follows the person's locale, and screen readers
  differ in how they speak them.
- Tested in Chromium (mouse, keyboard, and touch through the protocol) with 23 events; not tested in Safari,
  Firefox, on a real phone, with a screen reader (announcements are checked as text), or with hundreds of events.
- Uses `ResizeObserver`, `CSS.escape`, sticky positioning and `color-mix` (for one shadow only).
