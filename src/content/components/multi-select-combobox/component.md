# Multi-select combobox

An editable text field with a listbox popup that allows several selections. Typing filters the list;
each chosen option becomes a chip in the field with its own remove button. It follows the WAI-ARIA
Authoring Practices combobox pattern (listbox popup, list autocomplete) with a multi-selectable
listbox. Plain JavaScript, no dependencies, no network requests.

## When to use it, and when not

Use it when people pick several items from a list too long to scan as checkboxes (roughly 15 or more),
and they usually know what they are looking for by name: languages, labels, team members, regions.

Do not use it when:

- There are fewer than about 10 options. A group of checkboxes shows everything at once and needs no
  typing.
- Only one value is allowed. Use a single-select combobox or a native `<select>`.
- People need to create new values that are not in the list (free tagging). This component only picks
  from known options; typed text that matches nothing is never added.
- The list lives on a server and has thousands of entries. The filtering here runs in the browser over
  the whole array; swap `filter()` for a debounced request and use `setLoading()` around it.

## Anatomy

```
Label                                   .wt-combo__label   (<label for>)
Hint                                    .wt-combo__hint    (optional, in aria-describedby)
┌ Control ─────────────────────────────────────────── .wt-combo__control
│ [Spanish (Latin America) ×] [Portuguese (Brazil) ×]   ×  ⌄   chips, clear-all, toggle
│ Add another language                                         .wt-combo__input (role=combobox)
└──────────────────────────────────────────────────────
┌ Popup ─────────────────────────────────────────────  .wt-combo__popup
│ ☐ Arabic                                   العربية    role=option, aria-selected
│ ☑ Portuguese (Brazil)            Português (Brasil)
│ No languages match "klingon".                         .wt-combo__message (empty / loading)
│ ⚠ Limit of 5 reached. Remove a language to add another.   .wt-combo__note
└──────────────────────────────────────────────────────
⚠ Choose at least one subtitle language.     2 of 5 selected   .wt-combo__error, .wt-combo__count
(visually hidden status region)                         .wt-combo__sr role=status
```

- **Chips** are an `<ul aria-label="Selected …">` placed before the input, so the reading order matches
  the visual order. Each chip is the option's label plus a `<button aria-label="Remove German">`.
- **Clear all** is a normal button, shown only while something is selected.
- **Toggle** (the chevron) has `tabindex="-1"`, as in the APG examples: keyboard users open the list
  with the arrow keys, so the button is for pointers only.
- **Options** show a check box drawn in CSS, the English name, and the native name in muted text with
  its own `lang` and `dir="auto"`, so screen readers pronounce it in the right voice and right-to-left
  scripts render correctly.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder "Add a language", count "0 of 5 selected" | Count is in `aria-describedby` |
| Filled | Chips, placeholder becomes "Add another language" | Chips list with remove buttons |
| Open | Popup below the field, or above it when there is more room there | `aria-expanded="true"` on input and toggle |
| Active option | Grey row; with a 2px focus-colour inset ring when reached by keyboard | `aria-activedescendant` on the input |
| Selected option | Check box filled with the accent | `aria-selected="true"` |
| Filtered | Matching text bold and underlined, best matches first | Result count announced 450ms after typing stops |
| No matches | "No languages match "…"." in the popup | Announced in the status region |
| Loading | Spinner and "Loading languages" | `aria-busy="true"` on the listbox |
| Limit reached | Remaining options muted with dashed boxes, a note in the popup, count in warning colour | `aria-disabled="true"` on unselected options; trying to add one announces the limit |
| Error | Danger border and a message with an icon under the field | `aria-invalid="true"`; the error id is put first in `aria-describedby` |
| Disabled | Surface background, muted text, no remove, clear or toggle buttons | Native `disabled` on the input |
| Long content | Chips wrap; a chip longer than the field is cut with an ellipsis | Full name kept in the button label and `title` |
| Narrow | 44px control, options and hit areas under 560px or on touch screens | |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (popup, chips, disabled field), `--wt-surface-2` (active and hovered
rows), `--wt-text`, `--wt-muted` (hint, placeholder, native names, icons), `--wt-border` (chips, popup,
disabled), `--wt-border-strong` (field border, check boxes), `--wt-accent` and `--wt-on-accent`
(selected check box only), `--wt-danger` (error), `--wt-warning` (limit note and full count),
`--wt-focus` (focus rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`,
`--wt-duration`. One floating shadow is mixed from `--wt-text` with `color-mix()`, so there is no colour
outside the tokens. `--wt-combo-list-max` (default 264px) caps the listbox height.

Contrast was checked for every pair used, in both themes: text on bg, surface and surface-2 (11.8:1 or
more); muted on the same three (5.1:1 or more); danger and warning on bg and surface (5.4:1 or more);
on-accent on accent (6.1:1); field border on bg (3.75:1 light, 4.15:1 dark); focus ring on every
background (5.1:1 or more). `--wt-border-strong` now clears 3:1 on every ground (3.47:1 on
`--wt-surface` in light), and the check box border still sits on its own `--wt-bg` fill, which is the
specimen's choice.

## Keyboard

Focus stays in the text field while the list is open; the highlighted option is conveyed with
`aria-activedescendant`.

| Key | Where | What happens |
|---|---|---|
| Down Arrow | Field | Opens the list and highlights the first option, or the next one (wraps) |
| Up Arrow | Field | Opens the list and highlights the last option, or the previous one (wraps) |
| Alt + Down Arrow | Field | Opens the list without moving the highlight |
| Alt + Up Arrow | Field | Closes the list |
| Page Down / Page Up | Field, list open | Moves the highlight 10 options |
| Enter | Field, list open | Adds or removes the highlighted option; the list stays open. If text was typed it is cleared so the next search starts fresh |
| Enter | Field, list closed, text typed | Opens the list instead of submitting the form |
| Typing | Field | Filters by English or native name, ignoring case and accents, and highlights the first match |
| Escape | Field | Closes the list; pressed again, clears the typed text. Stops propagation so a surrounding dialog stays open |
| Backspace | Empty field, caret at start | Removes the last chip (held-down repeats are ignored) |
| Left Arrow | Field, caret at start | Moves focus to the last chip's remove button |
| Left / Right Arrow | Chip button | Moves between chips; Right from the last chip returns to the field |
| Backspace / Delete | Chip button | Removes that chip; focus goes to the previous / next chip, or the field |
| Enter / Space | Chip button | Removes that chip; focus goes to the next chip, or the field |
| Escape | Chip button | Returns focus to the field |
| Tab | Field | Closes the list and moves on; nothing is selected by Tab |

Home and End keep their text-editing meaning in the field.

## Accessibility notes

- **Roles.** `input[role=combobox]` with `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`
  and `aria-activedescendant`; `ul[role=listbox][aria-multiselectable=true]`; `li[role=option]` with
  `aria-selected` always set to `true` or `false` so screen readers say "not selected" as well.
- **Names.** The field is named by its `<label for>`. The listbox has `aria-label`. Chips list, remove
  buttons, clear-all and toggle have explicit labels that include the option or field name ("Remove
  German", "Clear all subtitle languages", "Show / Hide subtitle languages").
- **Descriptions.** Hint, count and (when present) error are referenced from `aria-describedby`.
- **Live region.** One polite `role=status` region per instance announces additions and removals with
  the new count ("Added German. 3 of 5 selected."), the limit, and the result count after typing pauses.
  The region is emptied and refilled after 60ms so an identical message is read again.
- **Focus is never lost.** Removing a chip moves focus to a neighbouring chip or back to the field;
  clear-all returns focus to the field; clicks on options and the toggle keep focus in the field.
- **Pointer.** Options, chips and the field padding all work with a mouse; hovering moves the highlight
  without the keyboard ring.
- **Motion.** `--wt-duration` drops to 0ms and the spinner stops under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own, for example `--wt-accent: var(--brand-600)`), delete the three token rules and keep the rest.
   Set `--wt-font: inherit` to take your page's typeface.
2. Copy one `.wt-combo` block between `<!-- component: start -->` and `<!-- component: end -->`. Give
   it unique ids (the input, listbox, hint, error and count ids are referenced by `for`,
   `aria-controls` and `aria-describedby`), and change the label, hint and `aria-label` texts.
3. Copy the options `<script type="application/json">` and replace the array. Each item is
   `{ "value", "label", "native"?, "lang"? }`; `native` is the optional secondary text.
4. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-combobox]` on
   load and defines no globals.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-options="#id"` | Selector of the JSON options script |
| `data-max="5"` | Maximum selections (omit for no limit) |
| `data-name="subtitles"` | Writes one `<input type=hidden name=…>` per selection into `.wt-combo__values-out`, so a plain form post works |
| `data-selected="es-419,pt-BR"` | Initial values |
| `data-required="Message"` | `validate()` fails with this message when nothing is selected |
| `data-noun` / `data-noun-plural` | Words used in messages and announcements |
| `data-error`, `data-query`, `data-open`, `data-loading` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtCombobox` property for scripting: `values`, `setValues(array)`,
`setOptions(array)`, `setLoading(bool)`, `setError(text)`, `clearError()`, `validate()`, `open()`,
`close()`. It dispatches a bubbling `wt-change` event with `detail.values` after every change.

## Known limits

- Options are a flat list; there are no option groups.
- Filtering is client-side over the whole array. For remote data, call `setLoading(true)`, fetch, then
  `setOptions(list)` and `setLoading(false)`.
- Chip order is the order of selection, not the list order.
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
  Give the container room or move the popup to a top layer in your framework.
- Home and End move the text caret rather than the highlight, matching the APG editable combobox.
- Tested with keyboard and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver,
  NVDA or JAWS.
