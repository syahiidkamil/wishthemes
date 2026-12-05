# Segmented control

## Behaviour

**Pattern:** WAI-ARIA APG Radio Group. The control is a `<fieldset role="radiogroup">` with a
`<legend>`, holding native `<input type="radio">` elements; the browser supplies the arrow-key
behaviour. If your options switch panels of content, use the Tabs pattern instead.

**Must work:**

- One tab stop for the group, at the selected option (or the first, with nothing selected). Right and
  Down select the next option, Left and Up the previous, both wrapping. Space selects the focused one.
  Selection follows focus, so there is no separate "focused but not chosen" state to explain.
- Equal column widths by default, content widths on request, a full-width variant, small and regular
  heights, and 44px high under 560px or on touch screens.
- A selected segment that slides to its new place (reduced motion: it jumps), with a fallback that
  paints the selected face itself when script has not run.
- Text, icon and text, icon only (names in hidden text), and a count after the label.
- One option disabled (skipped by the arrow keys), the whole group disabled, and a required group with
  an error message and `aria-invalid`.
- Long labels are cut with an ellipsis and keep their full text in a `title`.
- The value posts with the form, and a bubbling `wt-change` event carries it to script.

## What it is

A short row of mutually exclusive options that look like one control: a recessed track with one raised
selected segment. It changes a setting or a view in place and takes effect at once. Plain JavaScript,
no dependencies, no network requests; without the script it still works as a radio group.

## When to use it, and when not

Use it for two to five short options that are all worth showing at once: a time range, a layout, a
unit, a billing period.

Do not use it when:

- There are more than five options or the labels are long. Use a select, or radio buttons stacked in a
  column.
- The options switch panels of different content. That is a tablist: use tabs, with `role=tab`,
  `aria-selected` and `aria-controls`.
- The choice is on or off. Use a switch.
- More than one option may be chosen. Use a group of toggle buttons or checkboxes.
- The change needs confirmation or has a cost (it deletes or charges). Use radios with a button.

## Anatomy

```
Legend                                      .wt-seg__legend        (the group's name)
Hint                                        .wt-seg__hint          (optional, in aria-describedby)
┌──────────────────────────────────┐        .wt-seg__track
│ [ 7 days ] [ 30 days ] [ 90 days ]│        .wt-seg__item > .wt-seg__input + .wt-seg__face
└──────────────────────────────────┘        .wt-seg__thumb  (aria-hidden, the sliding selection)
⚠ Choose how often to send the report.     .wt-seg__error
```

- Each option is `<label class="wt-seg__item"><input type="radio" class="wt-seg__input"><span class="wt-seg__face">...</span></label>`.
  The input is transparent and covers the label, so a click, a tap and the keyboard all hit the real
  radio.
- `.wt-seg__face` holds an optional `.wt-seg__icon`, the `.wt-seg__text` and an optional
  `.wt-seg__count`. An icon-only option puts the name in `.wt-seg__sr` (visually hidden) instead of
  `.wt-seg__text`.
- The thumb is added by script and positioned in pixels from the selected item, so it also works for
  content-width columns.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Rest | Recessed track, the selected option raised in the accent | `:checked` radio |
| Hover | Unselected options get a `--wt-surface-2` background | |
| Focus | 2px focus ring around the whole track; an unselected focused option also gets an inset ring | `:focus-visible` |
| Selected | Accent fill with `--wt-on-accent` text, sliding between options | `checked` |
| Option disabled | Muted text, `not-allowed` cursor, skipped by arrow keys | `disabled` on the input |
| Group disabled | Quiet track, muted text, selection kept as a grey block | `disabled` on the fieldset |
| Error | Danger border and a message with an icon | `aria-invalid="true"`, error id first in `aria-describedby` |
| Small | 28px high | |
| Full width | Fills its container, columns stay equal | |
| Narrow | 44px high, labels truncated | `title` carries the full text |

## Tokens it reads

`--wt-surface` (track), `--wt-surface-2` (hover), `--wt-text`, `--wt-muted` (counts, disabled options,
hint), `--wt-border-strong` (track border), `--wt-border` (disabled track), `--wt-accent` and
`--wt-on-accent` (selected segment), `--wt-danger` (error), `--wt-focus`, `--wt-radius`,
`--wt-font`, `--wt-space`, `--wt-duration`. The thumb's radius is
`--wt-radius` minus the 2px track padding.

Contrast was checked for every pair used, in both themes: text on surface (13.7:1 or more), on-accent
on accent (6.1:1 or more), muted on surface and surface-2 (5.1:1 or more), the track border on bg
(3.75:1 light, 4.15:1 dark), accent on surface (5.6:1 or more), danger on bg (6.5:1 or more), focus ring
on bg (6.1:1 or more).

## Keyboard

| Key | What happens |
|---|---|
| Tab | Moves into the group at the selected option, or the first if none is selected; moves out of it |
| Right Arrow, Down Arrow | Selects the next option, wrapping from the last to the first |
| Left Arrow, Up Arrow | Selects the previous option, wrapping from the first to the last |
| Space | Selects the focused option if it is not already selected |

Disabled options are skipped. Home and End do nothing: native radios do not define them.

## Accessibility notes

- **Roles.** The `fieldset` carries `role="radiogroup"` (a fieldset may take it), named by its
  `<legend>`; `aria-invalid` and `aria-required` are valid on that role. Each option is a native radio
  named by its label text, so a count is read with it ("Open 12").
- **Names.** An icon-only option must have a name: hidden text inside the label. The `title` on the
  label is a courtesy for pointer users and is not relied on.
- **Unique `name`.** Every group needs its own `name`, or the browser treats two groups as one: arrow
  keys would jump between them and only one could hold a selection.
- **Required.** `data-required` sets `aria-required="true"` on the group when the script starts, so
  "required" is announced before any error, not only after one.
- **Errors.** `setError()` and `validate()` write the message, set `aria-invalid` and put the error id
  first in `aria-describedby`; choosing an option clears them.
- **Forced colours.** Under `forced-colors: active` the accent and shadows are dropped, so the selected
  option is painted with `Highlight` and `HighlightText` on its own face (the sliding thumb is hidden),
  unselected options are `CanvasText`, disabled ones `GrayText` with an outline on the selected one. The
  face opts out of automatic recolouring (`forced-color-adjust: none`) because the browser otherwise draws
  a plate behind the label that hides it. Checked in Chromium's emulation, not on Windows hardware.
- **Live region.** None in the component. If a choice changes content elsewhere, give that content a
  polite `role=status` (the specimen does for the chart period) so the change is announced.
- **Touch.** The radio covers its whole option, so the target is the full column at 44px high.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`; the thumb jumps.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own), delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your page's
   typeface.
2. Copy the `<svg class="wt-seg__sprite">` once per page if you use icons, then one `.wt-seg` fieldset
   between `<!-- component: start -->` and `<!-- component: end -->`. Give the radios a `name` that no
   other group on the page uses, and change the legend and the labels. Add `wt-seg--sm` for 28px,
   `wt-seg--block` for full width, `data-fit="content"` for content-width columns.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-segmented]` on
   load and defines no globals. Without it the control still works; only the sliding thumb is missing.

Configuration is on the fieldset:

| Attribute | Meaning |
|---|---|
| `data-fit="content"` | Columns fit their labels instead of being equal |
| `data-required="Message"` | `validate()` fails with this message when nothing is selected |
| `data-error` | Start with the required message showing (used by the specimen) |
| `disabled` | Disables the group. `disabled` on one input disables one option |

The fieldset gets a `wtSegmented` property: `value` (read or set), `validate()`, `setError(text)`,
`clearError()`. It dispatches a bubbling `wt-change` event with `detail.value` after every change. The
native `change` event also bubbles from the radios.

## Known limits

- Horizontal only; there is no vertical variant.
- Two to five options is a design limit, not a technical one: past that, equal columns get too narrow
  and labels truncate.
- The thumb is positioned in pixels and re-measured when the track resizes. A web font that loads late
  is caught by that resize; a change to a label's text from script is not, so call `place()` yourself
  after it (it is a method on `wtSegmented`).
- Home and End are not supported, matching native radios.
- Some browsers on macOS only move focus between radios with Option and Tab unless "Full Keyboard
  Access" is on. The component does not change that.
- Tested with keyboard, pointer and DOM-state assertions in Chromium; not tested by hand with
  VoiceOver, NVDA or JAWS.
