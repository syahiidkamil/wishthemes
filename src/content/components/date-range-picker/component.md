# Date range picker

Two text fields (start and end) and a button that opens a calendar dialog showing two months side by
side, with presets, a live preview of the range as you point or arrow, and min and max dates. Dates can
also be typed; typed text is parsed, checked and tidied into one format. It follows the WAI-ARIA
Authoring Practices date picker dialog pattern, extended to a range. Weeks start on Monday. Plain
JavaScript, no dependencies, no network requests.

## When to use it, and when not

Use it for a period a person sets on purpose: a report window, a campaign, a billing period, a filter
on "shipped between". Two months at once make the common case (a range that crosses a month end) a
two-click job, and the presets make the most common ranges one click.

Do not use it when:

- Only one date is needed. Use a single date field (or `<input type="date">` where its look is
  acceptable).
- The date is well known to the person and far away, such as a date of birth. Three plain fields
  (day, month, year) are faster than paging through years.
- The range needs times as well as dates. This picker works in whole days.
- People need a week, month or quarter as a unit. A select of periods is clearer than a calendar.

## Anatomy

```
Report period                                    .wt-drp__label  (names the role=group)
Type a date like 3 Dec 2026 or 2026-12-03.       .wt-drp__hint   (group description)
[ 4 Nov 2026 ]  to  [ 3 Dec 2026 ]  [▦]          two inputs, "to", the calendar button
⚠ The end date is before the start date.         .wt-drp__error

Dialog (role=dialog, aria-modal=true)            .wt-drp__dialog
  Choose report period          4 Nov to 3 Dec 2026 · 30 days     title, summary
  Last 7 days   │ ‹  November 2026        December 2026  ›         presets, month buttons
  Last 30 days  │ Mo Tu We Th Fr Sa Su    Mo Tu We Th Fr Sa Su     role=grid per month
  This month    │  ...                     ...
  ───────────────────────────────────────────────────────────
  Choose the end date, or Apply for a single day.  [Cancel] [Apply]
(visually hidden status region)                  .wt-drp__sr role=status
```

- **The field** is a `role=group` labelled by the visible label and described by the hint. Each input
  has its own (visually hidden) `<label>`: "Start date", "End date". Two `<input type=hidden>` carry the
  ISO values (`from=2026-11-04`, `to=2026-12-03`) for a plain form post.
- **The calendar button** has `aria-haspopup="dialog"`, `aria-expanded`, and a label that includes the
  current value ("Choose report period, currently 4 Nov to 3 Dec 2026").
- **Each month** is a `<table role="grid">` labelled by its heading. Day cells are `<td>` with a roving
  `tabindex`, so the whole calendar is one Tab stop. Empty leading and trailing cells are blank, not
  days from the neighbouring month.
- **Presets** are toggle buttons (`aria-pressed`) and show which preset, if any, matches the range.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholders "Start date" and "End date" | Button label "Choose report period" |
| Filled | Both fields in the "4 Nov 2026" format | Hidden ISO inputs; button label includes the range |
| Dialog open | Popover under the field; above it when only that side has room; a bottom sheet on phones | `aria-expanded="true"`, `aria-modal="true"`, focus inside and trapped |
| Range chosen | Start and end in the accent colour, a grey band between them | `aria-selected="true"` on every day of the range; labels say "start of range", "end of range" |
| Choosing the end | Start in accent, a dashed band to the pointed or focused day, that day outlined dashed | Only the start is `aria-selected`; "Start date …, now choose the end date" announced |
| Today | Bold with a dot under the number | `aria-current="date"`, label ends in "today" |
| Outside min or max | Muted and struck through; month buttons stop at the bounds | `aria-disabled="true"`, label ends in "unavailable"; moving past a bound is announced |
| Typed date not understood | Danger border on that field and a message under the field | `aria-invalid="true"` on that field; the error id is put first in its `aria-describedby` |
| Typed date impossible | "There is no 30 February 2026. Check the day and month." | As above |
| Outside min or max (typed) | "The start date can't be before 1 Jan 2024." | As above |
| End before start | Error on the end field | As above |
| Disabled | Muted fields and button | Native `disabled` on both inputs and the button |
| Narrow container | Fields wrap onto two lines; the dialog is nudged left to stay on screen | |
| Phone (600px and under) | Bottom sheet with a backdrop, months stacked, 44px days, Cancel and Apply pinned to the bottom | |

## Typed dates

Accepted, ignoring case and extra spaces: `2026-12-03`, `3 Dec 2026`, `3 December 2026`, `3rd Dec 2026`,
`Dec 3 2026`, `Dec 3, 2026`, and the same without a year (the current year is assumed). After a valid
entry the field is rewritten as `3 Dec 2026`.

All-number forms such as `03/12/2026` are refused on purpose: they mean 3 December in most of the world
and 12 March in the United States, and a picker that guesses will sometimes guess wrong without anyone
noticing. If your audience is in one locale, add that pattern to `parseTyped()`.

Fields are checked when they lose focus and on Enter, never while typing. A field left empty while the
other is filled is only an error on Enter or when the host calls `validate()` before submitting.

## Tokens it reads

`--wt-bg` (fields, buttons), `--wt-surface` (dialog, disabled fields), `--wt-surface-2` (range band,
hover, pressed preset), `--wt-text`, `--wt-muted` (hint, weekday names, unavailable days, separator),
`--wt-border` (dialog, dividers, presets on narrow screens), `--wt-border-strong` (field borders, the
dashed preview band), `--wt-accent` and `--wt-on-accent` (the chosen start and end, Apply, the pressed
preset's bar), `--wt-danger` (errors), `--wt-focus` (focus rings), `--wt-radius`, `--wt-radius-sm`,
`--wt-font`, `--wt-space`, `--wt-duration`. The dialog shadow, the phone backdrop and the lighter
preview fill are mixed from `--wt-text` and `--wt-surface-2` with `color-mix()`, so there is no colour
outside the tokens.

Contrast was checked in both themes for every pair used: text on bg, surface and surface-2 (11.8:1 or
more); muted on the same (5.1:1 or more); on-accent on accent (6.1:1 light, 7.9:1 dark); danger on bg
(6.5:1 or more); field borders on bg (3.75:1 or more); the focus ring on every background (5.1:1 or more).

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Alt + Down Arrow | Either field | Reads what was typed, then opens the calendar on it |
| Enter | Either field | Checks both fields; the form only submits when they are valid |
| Enter / Space | Calendar button | Opens the dialog with focus on the start date (or today) |
| Left / Right Arrow | Day | Previous or next day, crossing months and the two grids |
| Up / Down Arrow | Day | Same day of the previous or next week |
| Home / End | Day | Monday or Sunday of that week |
| Page Up / Page Down | Day | Same day of the previous or next month (clamped to the month's length) |
| Shift + Page Up / Page Down | Day | Same day of the previous or next year |
| Enter / Space | Day | First press sets the start; second sets the end (picking an earlier day swaps them) |
| Tab / Shift + Tab | Dialog | Presets, month buttons, the focused day, Cancel, Apply; wraps inside the dialog |
| Escape | Dialog | Closes without changing anything; focus returns to the calendar button |

Moving past min or max keeps focus on the last allowed day and announces it. The view follows focus:
when focus leaves the two months on screen, the view moves by just enough to show it.

## Accessibility notes

- **Dialog.** `role=dialog`, `aria-modal=true`, labelled by its title. Focus moves in on open, is
  trapped while open, and returns to the calendar button on Apply, Cancel and Escape. A click outside
  closes it without changing the value.
- **Grid.** Each day's accessible name is the full date ("Wednesday 4 November 2026"), plus "today",
  "start of range", "end of range" or "unavailable" where they apply, so a screen reader user never has
  to work out the month from the table. Column headers carry full weekday names in visually hidden text.
- **Live region.** One polite `role=status` region announces the start being set, the finished range
  with its length, a preset being chosen, the months shown after a month button, and a bound being hit.
- **Errors.** Messages are specific ("There is no 31 November 2026. Check the day and month."), sit under the field, and are
  referenced by the field at fault.
- **Pointer.** Hover previews the range exactly as arrowing does. Out-of-range days ignore clicks.
- **Motion.** Only colour transitions, set by `--wt-duration`, which is 0ms under
  `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens: delete the three token rules if your page defines `--wt-*` already, or map
   them to your own (`--wt-accent: var(--brand-600)`). Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-drp` block between `<!-- component: start -->` and `<!-- component: end -->`. Give
   every id a unique prefix (label, hint, inputs, dialog, dialog title, error), and rename the hidden
   inputs (`name="from"`, `name="to"`) to what your form expects.
3. Copy the behaviour `<script>` between the component fences. It sets up every `[data-wt-daterange]`
   on load and defines no globals.

Configuration on the root element:

| Attribute | Meaning |
|---|---|
| `data-min="2024-01-01"` / `data-max="2026-12-03"` | First and last day that can be chosen (ISO). Omit for no bound |
| `data-start` / `data-end` | Initial range (ISO) |
| `data-today` | Fix "today" (this page uses 2026-12-03 so the specimen never changes); defaults to the browser's date |
| `data-open`, `data-anchor`, `data-preview`, `data-typed-start`, `data-typed-end` | Start in that state (used by the specimen) |
| `disabled` on both inputs and the button | Disabled state |

The root gets a `wtDateRange` property: `range` (`{ start, end }` as ISO strings, or `null`),
`setRange(startIso, endIso)`, `validate()`, `open()`, `close()`. It dispatches a bubbling `wt-change`
event with `detail.range` after every committed change.

Presets are built in `buildPresets()` (last 7 days, last 30 days, this month), relative to today and
clipped to min and max. Edit that list to change them.

## Known limits

- Labels and month names are English, and weeks start on Monday. To localise, swap the `MONTHS` and
  `WEEKDAYS` arrays (or build them with `Intl.DateTimeFormat`) and change the first day of the week in
  `parts()`.
- No maximum range length (for example "at most 90 days"); add it in `choose()` and `readInputs()` if
  you need it.
- The popover is positioned inside the component, so an ancestor with `overflow: hidden` clips it on
  wide screens. The phone sheet is `position: fixed` and is not affected.
- Page scroll is not locked behind the phone sheet.
- Tested with keyboard and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver,
  NVDA or JAWS.
