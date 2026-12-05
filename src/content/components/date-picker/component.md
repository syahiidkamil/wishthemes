# Date picker

A text field for one date with a calendar dialog beside it. People can type the date, or open the calendar
and choose a day. Typed text is read in several forms and checked against a first date, a last date and
closed days, with a message that names the rule. Weeks start on Monday. Plain JavaScript, no dependencies,
no network requests. For a start and an end together, use the date range picker.

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices date picker dialog: a text field and a button that opens a modal
dialog holding a month grid.

What must work:

- The field accepts `2026-12-07`, `7 Dec 2026`, `7 December 2026`, `Dec 7 2026`, `7th Dec`, any of these
  with a leading weekday, and `today` or `tomorrow`. A missing year means the current year. All-number forms
  such as `07/12/2026` are refused with advice, because they read differently in different countries.
- A wrong entry is explained: not a real date, before the first date, after the last date, or a closed day
  (with a message you supply). The field is marked invalid and the message is tied to it.
- The calendar button opens a dialog (`role="dialog"`, `aria-modal="true"`); focus moves to the chosen day,
  or to today when nothing is chosen. Tab and Shift+Tab stay inside it; Escape closes it and returns focus
  to the button.
- The grid follows the APG keys: Left and Right move a day, Up and Down a week, Home and End to Monday and
  Sunday of that week, Page Up and Page Down a month, Shift with those a year, Enter or Space chooses.
  Focus is held between the first and last date.
- Previous and Next month buttons, disabled past the first and last month. Today chooses today; Clear
  empties the field.
- Days before the first date, after the last date, on closed weekdays and on listed dates are `aria-disabled`,
  say "unavailable" in their name, can still be reached with the arrow keys, and say why when pressed.
- Weeks start on Monday and "today" comes from `data-today`, so the page does not change with the date.
- Required and disabled states; a hidden input carries `YYYY-MM-DD` for a form post.

## When to use it, and when not

Use it when one date is wanted and the choice is bounded: a delivery slot, a due date, a booking, a birth
date (type it).

Do not use it when:

- A start and an end belong together. Use the date range picker.
- The date is far from today (a birth date decades ago) and people would have to click back through months.
  Offer the field alone, which they can type into, or three separate fields for day, month and year.
- Only a month or only a year is needed. A pair of selects is quicker.
- A time is needed too. Add the time picker next to it; the two are separate controls.
- The choices are a handful of named options ("tomorrow", "next week"). Use a radio group.

## Anatomy

```
Label                                    .wt-date__label   (<label for>, written by you)
Hint                                     .wt-date__hint    (optional, in aria-describedby)
┌ Control ─────────────────────────────────────  .wt-date__control
│ 9 Dec 2026                                 [▦]    input and calendar button
└──────────────────────────────────────────────
┌ Dialog ──────────────────────────────────────  .wt-date__dialog  role=dialog
│ ‹        December 2026        ›                   prev, title (aria-live), next
│ Mo Tu We Th Fr Sa Su                              .wt-date__grid  role=grid
│     1  2  3  4  5• 6̶
│  7  8 [9] 10 11 12 13̶
│ Today   Clear                      Close          .wt-date__foot
└──────────────────────────────────────────────
⚠ We do not deliver on Sundays.                     .wt-date__error
(visually hidden status region)                     .wt-date__sr role=status
```

You write the label, an optional hint and the `<input class="wt-date__input">`. On load the script wraps
the input with the button and the dialog, creates the error line, the hidden value input and the status
region, and wires the ids and `aria-*` attributes from the input's `id`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder with a working example | |
| Chosen | Date in the field; button name includes it | Hidden input holds ISO |
| Open | Dialog under the field, or above it when there is more room there | `aria-expanded="true"`, `aria-modal` |
| Selected day | Accent fill | `aria-selected="true"` on the cell, ", selected" in the name |
| Today | Bold with a dot | `, today` in the name |
| Closed or out of range | Muted; closed days struck through | `aria-disabled="true"`, ", unavailable" in the name |
| Error | Danger border and message | `aria-invalid`, id first in `aria-describedby`, announced |
| Disabled | Surface fill, muted text, the button disabled | Native `disabled` |
| Narrow | 44px field, 44px day cells, calendar width fits a 360px screen | |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (dialog), `--wt-surface-2` (hovered day and buttons), `--wt-text`,
`--wt-muted` (hint, weekday names, unavailable days, icon), `--wt-border` (dialog), `--wt-border-strong`
(field border), `--wt-accent` and `--wt-on-accent` (the chosen day only), `--wt-danger` (error), `--wt-focus`
(focus rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. One floating
shadow is mixed from `--wt-text` with `color-mix()`, so there is no colour outside the tokens.

Contrast was checked for every pair used, in both themes: text on bg, surface and surface-2 (11.8:1 or
more); muted on the same three (5.1:1 or more); danger on bg (5.4:1 or more); on-accent on accent (6.1:1);
field border on bg (3.75:1 light, 4.15:1 dark); focus ring on bg, surface and surface-2 (5.1:1 or more).

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Alt + Down Arrow | Field | Opens the calendar |
| Enter | Field, text typed | Reads the text; a wrong date shows its message and does not submit the form |
| Escape | Field, calendar open | Closes the calendar |
| Enter / Space | Calendar button | Opens the calendar on the chosen day, or on today |
| Left / Right Arrow | Day | Previous or next day |
| Up / Down Arrow | Day | Previous or next week |
| Home / End | Day | Monday or Sunday of that week |
| Page Up / Page Down | Day | Previous or next month (same day, or the last day of a shorter month) |
| Shift + Page Up / Page Down | Day | Previous or next year |
| Enter / Space | Day | Chooses it and closes; on an unavailable day, says why and stays open |
| Tab / Shift + Tab | Dialog | Moves through Previous, Next, the day grid, Today, Clear and Close, and wraps |
| Escape | Dialog | Closes it and returns focus to the calendar button |

## Accessibility notes

- **Roles.** `div[role=dialog][aria-modal=true]` named "Choose delivery date" from the label;
  `table[role=grid]` named by the month heading; `td[role=gridcell]` with `aria-selected`; one day button is
  in the tab order at a time (roving tabindex).
- **Names.** Each day reads "Wednesday 9 December 2026, selected". The calendar button reads "Choose date,
  Wednesday 9 December 2026" once a date is chosen. Weekday headers carry their full names in `abbr`.
- **Live regions.** The month heading is `aria-live="polite"`, so paging announces the new month. A
  `role=status` region announces choices ("Selected Wednesday 9 December 2026."), clearing, and the reason
  an unavailable day cannot be chosen.
- **Focus.** Opening focuses the chosen day; closing returns to the button; clicking outside closes without
  moving focus. The dialog does not make the rest of the page inert, so the Tab loop is what keeps focus in.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-date` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-date]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-today="2026-12-05"` | What "today" is; omit to use the visitor's date |
| `data-min`, `data-max` | First and last date that can be chosen (`YYYY-MM-DD`) |
| `data-disabled-weekdays="Sun"` | Weekdays that are closed, comma separated (`Mon` to `Sun`) |
| `data-unavailable="2026-12-25,2027-01-01"` | Single closed dates |
| `data-closed-message="..."` | What the field says when a closed day is typed or pressed |
| `data-value="2026-12-09"` | Start with this date chosen |
| `data-name="delivery"` | Name of the hidden input that carries the ISO date |
| `data-required="Message"` | `validate()` fails with this message when the field is empty |
| `data-placement="below"` | Never flip the calendar above the field |
| `data-open`, `data-query`, `data-error` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtDate` property for scripting: `iso` (the value, or an empty string),
`setValue("2026-12-09")`, `clear()`, `setError(text)`, `clearError()`, `validate()`, `open()`, `close()`.
It dispatches a bubbling `wt-change` event with `detail.value` (ISO or an empty string).

## Known limits

- One calendar month at a time, with no month or year drop-downs: use Page Up and Page Down, Shift for
  years, or type the date.
- English month and weekday names only, and the field's display form is `7 Dec 2026`. Other languages
  need the name arrays changed.
- Dates are whole days with no time zone: the browser's calendar day, not an instant.
- Days outside the shown month are left blank rather than shown dimmed.
- The calendar is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
- Tested with keyboard and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver, NVDA or
  JAWS.
