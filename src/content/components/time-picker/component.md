# Time picker

A text field for a time of day with a list of slots beside it. People type the time the way they would
write it (`9`, `930`, `9:30 pm`, `21:15`, `noon`) or pick a slot. Slots sit on a step (every 30 minutes),
inside opening hours, with an optional closed gap. Two pickers can be linked as a start and an end: the end
list starts after the start and shows how long each slot makes the booking. Plain JavaScript, no
dependencies, no network requests.

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices editable combobox with a listbox popup and no list
filtering (`aria-autocomplete="none"`). It is the "type or pick from slots" shape used by calendar
products. The other common pattern, segmented spinbuttons for hours, minutes and AM or PM, is better when
any minute is allowed and the list would be long; it is not what this component does.

What must work:

- Typing is read in the usual forms: `9`, `930`, `0930`, `9:30`, `9.30`, `9:30 pm`, `9:30pm`, `8.30 a.m.`,
  `21:15`, `13:30`, `noon`, `midnight`. 12-hour or 24-hour display with `data-format`; either form is
  accepted in either.
- An hour from 1 to 12 with no am or pm is read as the reading that is allowed: with hours of 7:00 AM to
  9:00 PM, `1` is 1:00 PM and `9` is 9:00 AM; `12` is noon before it is midnight.
- A wrong entry is explained: unreadable text, outside opening hours (with the first and last slot), between
  slots (with the two nearest slots as examples), inside a closed gap, not after the linked start, or past
  the latest end the closed hour allows.
- Down and Up Arrow open the list and move through the slots, starting on the chosen time and skipping
  closed slots; Enter chooses the highlighted slot (a closed slot is never chosen: the typed text is judged
  instead and the closed message shows); Alt+Down and Alt+Up open and close; Escape closes, then puts the chosen time
  back; Tab reads what was typed.
- While typing, the list opens and the matching slot is highlighted without being chosen.
- Mouse: click the field or the chevron to open, click a slot to choose it; closed slots do nothing.
- A linked end (`data-after`) lists only slots after the start, with a duration beside each ("1 hr 30 min").
  The end rules, which differ from the start's:
  - An end must be after the start, and a range may not span the closed hour. With a start before the
    closed hour the last end is the closed hour's first minute (12:00 PM, so a booking can end as the studio
    closes); 1:00 PM and later are refused with the latest end named, and the list says why it stops.
    With a start after the closed hour the end has the rest of the day.
  - When no end is possible (a start at the last time of the day), the list and a typed end say why.
  - When the start moves, an end that has a length follows it by the same length and says so on screen
    ("Moved to 11:30 AM to keep the same length (30 min)."). An end that was set before the start stays where
    it is if it still fits. An end that no longer fits is cleared with the reason, on screen and aloud. Nothing
    is moved to a time the rules refuse, and nothing moves without a visible line.
- Required and disabled states; a hidden input carries `HH:MM` (24-hour) for a form post.

## When to use it, and when not

Use it when a time is picked from slots that make sense: appointments, bookings, reminders, shift starts.

Do not use it when:

- Any minute is valid (an exact timestamp, a stopwatch). Use a spinbutton field, or three small inputs.
- The time depends on a date (a flight, a deadline). Put it next to the date picker; the two share nothing
  and the page decides whether a time is in the past.
- There are only a few choices ("Morning", "Afternoon"). Use radios or a segmented control.
- A duration is wanted, not a time of day. Use a number field with a unit.

## Anatomy

```
Label                                    .wt-time__label   (<label for>, written by you)
Hint                                     .wt-time__hint    (optional, in aria-describedby)
┌ Control ─────────────────────────────  .wt-time__control
│ 11:00 AM                          ⌄      input (role=combobox) and a pointer-only chevron
└──────────────────────────────────────
┌ Popup ───────────────────────────────  .wt-time__popup
│ 10:00 AM                    (30 min)     role=option
│ 11:00 AM          (1 hr 30 min)  ✓       the chosen slot: bold and a check
│ 12:00 PM                      closed     aria-disabled (a plain list only)
│ Later times are not offered: ...         .wt-time__limit (a linked end that stops at the closed hour)
└──────────────────────────────────────
The studio is closed from 12:00 to 1:00 PM.        .wt-time__error
Moved to 11:30 AM to keep the same length.           .wt-time__note (what the script changed on its own)
(visually hidden status region)                      .wt-time__sr role=status
```

You write the label, an optional hint and the `<input class="wt-time__input">`. On load the script wraps
the input with the chevron and the popup, creates the error line, the hidden value input and the status
region, and wires the ids and `aria-*` attributes from the input's `id`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder with a working example | |
| Chosen | Time in the field; bold with a check in the list | Hidden input holds `HH:MM` |
| Open | Popup under the field (wider than a narrow field if it must be), or above it when there is more room there | `aria-expanded="true"` |
| Active slot | Grey row; with a 2px focus-colour ring when reached by keyboard | `aria-activedescendant`, `aria-selected="true"` |
| Closed slot | Muted, marked "closed" | `aria-disabled="true"` |
| Linked end | Durations beside each slot; stops at the closed hour with a line saying why | |
| End moved | A muted line under the field | Also announced |
| Error | Danger border and message | `aria-invalid`, id first in `aria-describedby`, announced |
| Disabled | Surface fill, muted text | Native `disabled` |
| Narrow | 44px field and slots, the list toggle drawn 40px with a 44px hit area; the list stays on screen | |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (popup, disabled field), `--wt-surface-2` (active and hovered slot,
hovered chevron), `--wt-text`, `--wt-muted` (hint, placeholder, durations, closed slots, chevron),
`--wt-border` (popup), `--wt-border-strong` (field border), `--wt-danger` (error), `--wt-focus` (focus
rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. One floating shadow
is mixed from `--wt-text` with `color-mix()`, so there is no colour outside the tokens. The accent is not
used: the chosen slot is shown by weight and a check, not by colour.

Contrast was checked for every pair used, in both themes: text on bg, surface and surface-2 (11.8:1 or
more); muted on the same three (5.1:1 or more); danger on bg (5.4:1 or more); field border on bg (3.75:1
light, 4.15:1 dark); focus ring on bg, surface and surface-2 (5.1:1 or more).

## Keyboard

Focus stays in the text field while the list is open; the highlighted slot is conveyed with
`aria-activedescendant`.

| Key | Where | What happens |
|---|---|---|
| Down Arrow / Up Arrow | Field | Opens the list on the chosen time (or the first or last slot) and moves the highlight; closed slots are skipped |
| Alt + Down Arrow / Alt + Up Arrow | Field | Opens or closes the list without moving the highlight |
| Typing | Field | Opens the list and highlights the slot that matches, if any |
| Enter | Field, slot highlighted | Chooses it and closes |
| Enter | Field, text typed | Reads it; a wrong time shows its message and does not submit the form |
| Escape | Field, list open | Closes the list. Stops propagation so a surrounding dialog stays open |
| Escape | Field, list closed | Puts back the chosen time |
| Tab | Field | Closes the list; the typed text is read when focus leaves |

The chevron has `tabindex="-1"`, as the toggle does in the APG examples: it is for pointers.

## Accessibility notes

- **Roles.** `input[role=combobox]` with `aria-autocomplete="none"`, `aria-expanded`, `aria-controls` and
  `aria-activedescendant`; `ul[role=listbox]` named after the label; `li[role=option]` with `aria-selected`
  true on the highlighted slot and false on the rest; closed slots `aria-disabled="true"`.
- **Names.** The field is named by its `<label for>`. A duration is part of the option's text, so it is read
  with the time ("11:00 AM, 1 hr 30 min").
- **Live region.** One polite `role=status` region per instance announces a choice ("Selected 11:00 AM, 1
  hr 30 min."), a refusal with its reason, and an end that moved or was cleared because its start moved.
- **Focus is never lost.** Choosing keeps focus in the field; the popup never takes focus.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-time` block (or the pair) between `<!-- component: start -->` and
   `<!-- component: end -->`. Give each input a unique `id`; the script derives every other id from it. For
   a linked pair, give the start's root element an `id` and put `data-after="#that-id"` on the end.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-time]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-format="24"` | Show 24-hour times (default 12-hour) |
| `data-step="30"` | Minutes between slots, from midnight (default 30) |
| `data-min`, `data-max` | First and last slot, `HH:MM` (default all day) |
| `data-closed="12:00-13:00"`, `data-closed-message` | A gap with no slots, and what the field says about it |
| `data-after="#id"` | Link to a start; this picker's slots begin one step after it |
| `data-value="09:30"` | Start with this time chosen |
| `data-name="start"` | Name of the hidden input that carries `HH:MM` |
| `data-required="Message"` | `validate()` fails with this message when the field is empty |
| `data-placement="below"` | Never flip the list above the field |
| `data-open`, `data-query`, `data-error` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtTime` property for scripting: `value` (minutes since midnight, or null), `time`
(`HH:MM` or an empty string), `setValue("09:30")`, `clear()`, `show(minutes)`, `setError(text)`,
`clearError()`, `validate()`, `open()`, `close()`. It dispatches a bubbling `wt-change` event with
`detail.value` (`HH:MM` or an empty string).

## Known limits

- One closed gap. Several gaps or per-weekday hours need the `inClosed`, `capByClosed` and `grid` methods extended.
- Times are of a day, with no time zone and no date, so a time before 4:00 AM cannot be "after midnight"
  of the next day: a booking that crosses midnight needs two dates.
- English only (`AM`, `PM`, `noon`, `midnight`, `a.m.`).
- The list holds every slot in the range; with a 1-minute step that is up to 1,440 options. Use a larger
  step or the spinbutton pattern.
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
- Tested with keyboard and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver, NVDA or
  JAWS.
