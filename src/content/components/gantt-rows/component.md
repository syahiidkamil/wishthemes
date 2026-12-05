# Gantt rows

A project schedule as a table. Each task is a row that says who owns it, when it runs, how many working days
that is, where it stands and what it waits on, with a bar on a shared week ruler beside it. Tasks sit in
groups that fold, milestones are diamonds, and a dashed line marks today.

**Use it** for a release plan, a launch checklist or a build schedule that a team reads at a glance: tens of
rows, dates down to the day, a few groups.

**Do not use it** when:

- People drag bars to move or stretch tasks. This is a reader. It has no editing, no drag handles and no
  automatic rescheduling.
- The plan has hundreds of rows, resource levelling or critical-path analysis. Use a scheduling tool and
  export a view of it here.
- You only need a short list of dated events. That is the timeline component.
- You need to show who is free across a week. That is a scheduler.

## Behaviour

Pattern: no WAI-ARIA Authoring Practices pattern. The nearest is a data table, so the information is a real
`table` with a row header per task, and the groups are disclosure buttons. The bars are decoration on top of
that table.

What must work:

- A `table` named by the title and described by the summary, with two columns for assistive technology, Task
  and Status. The bar column and its ruler are `aria-hidden`, because the text already carries everything the
  bars show: dates and working days in the task cell, state and progress in the status cell.
- Weeks start on Monday (`data-week-start="0"` for Sunday). The ruler is whole weeks from the week of the
  earliest start to the week of the latest end, with the month names above and the date of each Monday below.
  Dates are whole days counted in UTC, so a clock change never moves a bar.
- A bar starts at the start of its first day and ends at the end of its last day, as a share of the ruler. The
  filled part is the share done. A milestone is a diamond in the middle of its day. A group row draws a
  bracket from its earliest start to its latest end.
- Status is written, never only drawn: Done, In progress with the percentage, At risk, Blocked, Not started,
  and for a milestone Reached or Upcoming. The bar adds a second cue that does not rely on colour: a filled
  part for progress, a warning ring for At risk, a dashed outline and hatching for Blocked, an empty outline
  for Not started.
- A reason (`note`) sits under the dates of the task it explains. A task that is not done and ended before
  today says "Overdue by N days".
- Today is one dashed line through every row, at the middle of its day, with a dot in the ruler. When today
  falls outside the plan there is no line, and the summary says whether the plan is ahead or behind it.
- Dependencies (`after`) are numbers on buttons in the task cell. A number moves focus to that task's row
  header, marks the row for two seconds and announces it; if the task is in a folded group the group opens
  first. A task that starts before a predecessor finishes keeps the dependency and says "Starts before task 4
  finishes". Nothing is rescheduled.
- A group button folds and opens its rows (`aria-expanded`, `aria-controls` naming the rows). Collapse all and
  Expand all fold every group at once. The group row stays, with its bracket and "2 of 5 done".
- Rows that cannot be read (a missing name, an impossible date, an end before a start, a repeated id) are left
  out and counted in the summary. A plan with no tasks says so; data that is not a plan gives an alert.
- Under 880px of the chart's own width every row becomes two lines, name and status on top and the bar across
  the full width below, still on one ruler. Nothing scrolls sideways.

## Anatomy

```
section.wt-gr[data-wt-gantt]             container for the 880px query; role=group, named by the title
│   data-source="#id"                    a <script type="application/json"> holding the plan
│   data-today="2026-12-05"              the clock (the browser's own date if left off)
│   data-collapsed="all"                 start with every group folded
│   data-week-start="0"                  weeks start on Sunday (Monday if left off)
│   data-heading-level="2"               level of the title heading (3 if left off)
│   data-title="Release plan"            used when the JSON has no title
│   data-locale="en-GB"                  language of the dates
├─ div.wt-gr__head > (h2 + p.wt-gr__summary) + button     title, summary, Collapse all
├─ ul.wt-gr__key                         what the bar styles mean, in words
├─ div.wt-gr__chart > table.wt-gr__table[aria-labelledby, aria-describedby]
│  ├─ thead > tr > th Task, th Status, th.wt-gr__h-lane[aria-hidden] (the ruler)
│  └─ tbody.wt-gr__group, one per group
│     ├─ tr.wt-gr__row--group > th (button + "5 items"), td "0 of 5 done", td.wt-gr__lane (bracket)
│     └─ tr.wt-gr__row[data-status][data-id] > th.wt-gr__task, td.wt-gr__status, td.wt-gr__lane[aria-hidden]
│        th: number and name, owner and dates and length, note, After + number buttons, overlap warning
│        td status: icon and word, progress or overdue lines
│        lane: today line, then .wt-gr__bar > .wt-gr__fill, or .wt-gr__ms
└─ div.wt-gr__sr[role=status]
```

The plan is plain JSON. Dates are `YYYY-MM-DD`; a milestone has only `start`.

```json
{ "title": "Orchard Ledger 3.0 release",
  "groups": [
    { "name": "Build", "collapsed": false, "tasks": [
      { "id": 5, "name": "Quote engine", "owner": "Priya Raman", "start": "2026-11-30", "end": "2026-12-18",
        "status": "risk", "progress": 25, "after": [3], "note": "Tax rules for three regions are still open" },
      { "id": 8, "name": "Beta cut", "owner": "Hana Sato", "start": "2026-12-18", "milestone": true,
        "status": "todo", "after": [5, 7] }
    ] }
  ] }
```

`id` is a unique whole number shown to people as the task number. `status` is `done`, `progress`, `risk`,
`blocked` or `todo`; `done` forces 100%.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Every group open, today's line, bars on the ruler | A plan |
| Done | Full bar, check icon, "Done" | `status: "done"` |
| In progress | Part-filled bar, "In progress", "60% done" | `status: "progress"` |
| At risk | Warning ring round the bar, warning icon, "At risk" | `status: "risk"` |
| Blocked | Dashed outline, hatched bar, "Blocked", the reason | `status: "blocked"`, `note` |
| Not started | Empty outline, dashed circle | `status: "todo"` |
| Milestone | A diamond: filled when reached, an outline when upcoming | `milestone: true` |
| Folded group | The group row only, with bracket and count | `data-collapsed`, `collapsed`, the buttons |
| Jumped to | The row's task cell is tinted with a bar on the left for two seconds | A dependency number, `goTo(id)` |
| Overlap | "Starts before task 1 finishes" with a warning icon | `after` pointing at a task that ends later |
| Overdue | "Overdue by 12 days" in the danger colour | Not done, and today is after the end |
| Today outside | No line; the summary says before or after the plan | `data-today`, `setToday()` |
| Empty | "Nothing is scheduled yet." | No tasks |
| Unreadable | "This plan could not be read." as an alert | Not JSON, or not a plan |
| Narrow | Two lines per row, 44px buttons | Container under 880px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (header row, group rows), `--wt-surface-2` (the unfilled part of a bar, hover, the
jumped-to row), `--wt-text`, `--wt-muted`, `--wt-border` (row and week lines), `--wt-border-strong` (bar
outlines, buttons), `--wt-accent` (the filled part, the jumped-to bar), `--wt-success` (done icon),
`--wt-warning` (at-risk ring and icon), `--wt-danger` (blocked outline, blocked icon, overdue text),
`--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

It reads nothing else and adds no colours or tints. `--wt-on-accent` and `--wt-font-mono` are not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Collapse all, then each group button followed by the dependency numbers in its rows |
| Enter or Space | a group button | Fold or open the group; focus stays on the button |
| Enter or Space | Collapse all, Expand all | Fold or open every group |
| Enter or Space | a dependency number | Focus that task's row header (opening its group if needed) |

Rows are not Tab stops: a screen reader reads the table with its own table keys. A row header takes focus only
when a dependency number sends it there.

## Accessibility notes

- **Table.** Two columns, Task and Status, each row with a `th scope="row"`. Because a bar column cannot be
  read in words, its cells, its header and the ruler are `aria-hidden`; the dates and the state it draws are
  already text. Native table elements also carry explicit `role` attributes so the table survives the
  stacked layout, where the CSS changes their display.
- **Words, not only colour.** Every state is a word; every bar style differs in shape or pattern as well as
  colour. The key under the title says what each one means.
- **Numbers that mean something.** Dependency buttons show "5" and are named "Go to task 5, Quote engine", so
  the name contains the visible label.
- **Live region.** One polite `role="status"`: "Build closed, 5 items.", "All groups closed.", "Task 5, Quote
  engine." It is quiet on load. The unreadable-data message is an alert.
- **Focus.** A jump sets `tabindex="-1"` on the target row header and focuses it; the tint that marks it
  clears after two seconds and does not depend on it for meaning. After a mouse click on a number the browser
  does not draw its own focus ring on a programmatic focus (`:focus-visible` does not match), so the jump
  also sets `data-ring` on the row header: a 2px `--wt-focus` ring that stays while the header has focus and
  goes when focus leaves. After a fold, focus stays on the button.
- **Contrast.** Measured on the rendered page in both themes. Text 4.5:1 or better throughout: names 17.2:1
  light and 15.3:1 dark, muted dates and counts on the page 6.0:1 and 7.5:1, on group rows 5.6:1 and 6.7:1,
  overdue text 6.5:1 and 7.2:1, muted text on the jumped-to row 5.1:1 and 5.8:1. Graphics 3:1 or better: bar
  and button outlines 3.75:1 and 4.15:1, the filled part against its track 5.1:1 and 6.2:1, status icons 5.3:1
  or better, the warning ring 5.9:1 and 9.3:1, the today line 17:1 and 15:1.
- **Targets.** Collapse all is 36px, group buttons 32px and dependency numbers 28px (WCAG 2.2 asks for 24px);
  in a container under 880px all of them are 44px.
- **Reduced motion.** `--wt-duration` drops to 0, so the chevron turns and hovers change instantly, and a
  jump scrolls without animation.
- **Forced colours.** Bars and diamonds take system outline colours, the filled part takes Highlight and the
  jumped-to row gets an outline.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the one `section` between `<!-- component: start -->` and `<!-- component: end -->`, set its
   attributes, and put the plan in a JSON script:

```html
<section class="wt-gr" data-wt-gantt data-source="#plan" data-today="2026-12-05" data-heading-level="2"></section>
<script type="application/json" id="plan">{ "title": "Release plan", "groups": [ ... ] }</script>
```

3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-gantt]` and keeps the instance on the element as `el.wtGantt`. Leave `data-today` off in
   production so the line follows the reader's own date.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. To load a plan yourself:

```js
const chart = document.querySelector("#release-plan").wtGantt;
chart.setData(await fetch("/api/plans/orchard-ledger").then((r) => r.json()));
chart.root.addEventListener("wt-gantt:toggle", (e) => save(e.detail.group, e.detail.open));
```

Methods: `setData(object)`, `setSource(jsonText)`, `setToday("YYYY-MM-DD")`, `setAllOpen(boolean)`,
`setGroupOpen(index, open, announce)`, `goTo(id)`. Events, bubbling from the root: `wt-gantt:toggle`
(`detail.group`, `detail.open`) and `wt-gantt:goto` (`detail.id`).

## Known limits

- Read only. No dragging, no editing, no drawing of dependency arrows between bars: a dependency is a number
  you can follow, and an overlap is a sentence.
- One scale: whole days on a ruler of whole weeks, fitted to the plan. No zoom, no month or quarter scale, no
  scrolling through a long range. A plan of more than about six months gets thin bars, so split it.
- Working days are Monday to Friday and ignore public holidays and part-time calendars. The count in the task
  cell is the weekday count between the two dates.
- Status and progress come from your data; the component does not compare progress with the calendar to
  decide a task is late, except to write "Overdue" when the end date has passed.
- The year in the ruler follows the month name, not the locale's own order. Dates use `Intl` in the
  `data-locale` language; the words (Done, After, Overdue) are English and are strings in the script.
- The first month's year is hidden in the narrow layout, where it does not fit; the summary line still has
  both years.
- Every row is rendered at once. A few hundred rows is fine; thousands needs paging on your side.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
