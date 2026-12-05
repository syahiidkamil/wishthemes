# Tag input

A text field where people create their own tags. Typing and pressing Enter or comma turns the text into a
removable chip; pasting a list adds every item at once. Duplicates, over-long text and characters outside
an allowed set are refused with a message that names the text and the rule. Known tags can be offered as
suggestions, but a tag that is not in the list is still accepted. Plain JavaScript, no dependencies, no
network requests.

## Behaviour

**Pattern.** No APG pattern covers free tagging. The suggestion list follows the WAI-ARIA Authoring
Practices combobox with a listbox popup and list autocomplete (the field is a combobox only while there
are suggestions to pick from), and the chips follow the roving-focus remove-button idea used in the
[multi-select combobox](/components/multi-select-combobox).

What must work:

- Type and press Enter, or type a comma, to add the text as a tag. Text after the comma stays in the field.
- Paste text with commas, semicolons, tabs or line breaks and every item is added; a paste with none of
  those pastes into the field as usual.
- Tab, or leaving the field, adds what is typed, so nothing typed is lost; a field with text in it still
  counts when the form is submitted.
- A tag already present (any letter case) is not added again; the message names it and the existing chip is
  marked for a moment.
- A tag longer than the limit, or with characters outside the allowed set, is refused; the text stays in
  the field so it can be fixed, and the message says which rule it broke.
- A maximum number of tags; adding past it is refused with a message and the count turns to the warning
  colour. A paste that runs past it keeps the tags up to the limit and shows one message with how many were
  left out and which (the first three). Several duplicates or invalid items in one paste are also one message.
- `validate()` judges what would be sent: pending text is added first, and text that cannot be a tag blocks;
  an old "already added" or limit message does not. Removing a tag clears the message about adding.
- Backspace in an empty field removes the last tag (a held key removes only one); Left Arrow at the start
  moves to the chips; Left, Right, Home and End move between chips; Backspace or Delete on a chip removes it.
- Remove buttons on every chip, and a clear all button.
- Optional suggestions: Down Arrow opens them, Up and Down move (wrapping), Enter adds the highlighted one,
  Enter with nothing highlighted adds the typed text as written, Alt+Down and Alt+Up open and close,
  Escape closes and then clears the text.
- Every change is announced in a polite live region ("Added Ruby. 3 of 8 topics.").
- A required rule, an error state with the message tied to the field, and a disabled state.
- One hidden input per tag when `data-name` is set, so a plain form post works.

## When to use it, and when not

Use it when people name things themselves and the vocabulary is open: topics on an article, labels on an
issue, keywords on a file, skills on a profile, recipients by short handle.

Do not use it when:

- The values must come from a fixed list. Use the [multi-select combobox](/components/multi-select-combobox),
  which never creates values.
- There is exactly one value. Use a text field, or a single-select combobox such as the country select.
- The choices are few (under about 10). A group of checkboxes shows everything and needs no typing.
- Each item needs structure (a name and an email, a role and a permission). Use a repeating row of fields.
- The text people type is a search, not a value to keep. Use the search input with suggestions.

## Anatomy

```
Label                                      .wt-tags__label    (<label for>, written by you)
Hint                                       .wt-tags__hint     (optional, in aria-describedby)
┌ Control ───────────────────────────────────  .wt-tags__control
│ [accessibility ×] [forms ×] [design tokens ×] ac        ×   chips, input, clear all
└──────────────────────────────────────────────
┌ Popup ─────────────────────────────────────  .wt-tags__popup (only with suggestions)
│ access control                    19 articles   role=option
│ accordions                        14 articles
└──────────────────────────────────────────────
“forms” is already added.            3 of 8 topics    .wt-tags__error, .wt-tags__count
(visually hidden status region)                         .wt-tags__sr role=status
```

You write the label, an optional hint and the `<input class="wt-tags__input">`. On load the script wraps
the input in the control, creates the chip list, the popup, the count, the error line, the hidden inputs
and the status region, and wires every id and `aria-*` attribute from the input's `id`
(`<id>-list`, `<id>-count`, `<id>-error`, `<id>-hint`). Without the script the input is still a working
text field.

- **Chips** are an `<ul role="list" aria-label="Added topics">` placed before the input, so the reading
  order matches the visual order. Each chip is the text plus `<button aria-label="Remove forms">`.
- **Options** show the tag and an optional count of how often it is used, with the matching text bold and
  underlined.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder "Add a topic", count "0 of 8 topics" | Count is in `aria-describedby` |
| Filled | Chips, placeholder becomes "Add another topic" | Chips list with remove buttons |
| Suggestions open | Popup under the field, or above it when there is more room there | `aria-expanded="true"` on the input |
| Active suggestion | Grey row; with a 2px focus-colour inset ring when reached by keyboard | `aria-activedescendant`, `aria-selected="true"` |
| Duplicate | Danger border and message; the existing chip is outlined for 1.4s | `aria-invalid`, message first in `aria-describedby`, announced |
| Not allowed | Same, and the text stays in the field | Same |
| Limit reached | Count in warning colour, message when adding is refused | Announced |
| Required | Danger border and message under the field | `aria-invalid`, focus moves to the field on submit |
| Disabled | Surface background, muted text, no remove or clear buttons | Native `disabled` on the input |
| Long content | Chips wrap; a chip longer than the field is cut with an ellipsis | Full text in the button label and `title` |
| Narrow | 44px control, 30px remove buttons with a 44px hit area under 560px or on touch screens | |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (chips, popup, disabled field), `--wt-surface-2` (active and hovered
rows, hovered buttons), `--wt-text`, `--wt-muted` (hint, placeholder, count, option meta, button icons),
`--wt-border` (chips, popup), `--wt-border-strong` (field border), `--wt-danger` (error), `--wt-warning`
(full count), `--wt-focus` (focus rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`,
`--wt-duration`. One floating shadow is mixed from `--wt-text` with `color-mix()`, so there is no colour
outside the tokens. `--wt-tags-list-max` (default 240px) caps the popup height. The accent is not used: a
tag is not a selection.

Contrast was checked for every pair used, in both themes: text on bg, surface and surface-2 (11.8:1 or
more); muted on the same three (5.1:1 or more); danger and warning on bg (5.4:1 or more); field border
(`--wt-border-strong`) at 3:1 or more on bg, surface and surface-2 (light 3.75 on bg, 3.47 on surface, 3.17 on surface-2; dark 4.15, 3.74, 3.20); focus ring on bg, surface
and surface-2 (5.1:1 or more).

## Keyboard

Focus stays in the text field while suggestions are open; the highlighted option is conveyed with
`aria-activedescendant`.

| Key | Where | What happens |
|---|---|---|
| Enter | Field, text typed | Adds the text as a tag; the form is not submitted |
| Enter | Field, suggestion highlighted | Adds that suggestion |
| Enter | Field, empty | Nothing; a surrounding form may submit |
| Comma, semicolon | Field | Adds the text before it; the text after stays in the field |
| Tab | Field, text typed | Adds the text, then moves focus on |
| Down Arrow / Up Arrow | Field | Opens suggestions and moves the highlight (wraps) |
| Alt + Down Arrow / Alt + Up Arrow | Field | Opens or closes suggestions without moving the highlight |
| Escape | Field | Closes suggestions; pressed again, clears the typed text and the message. Stops propagation so a surrounding dialog stays open |
| Backspace | Empty field, caret at start | Removes the last tag (a held key removes only one) |
| Left Arrow | Field, caret at start | Moves focus to the last chip's remove button |
| Left / Right Arrow | Chip button | Moves between chips; Right from the last chip returns to the field |
| Home / End | Chip button | First / last chip |
| Backspace / Delete | Chip button | Removes that chip; focus goes to the previous / next chip, or the field |
| Enter / Space | Chip button | Removes that chip; focus goes to the next chip, or the field |
| Escape | Chip button | Returns focus to the field |

Home and End keep their text-editing meaning in the field.

## Accessibility notes

- **Roles.** With suggestions: `input[role=combobox]` with `aria-autocomplete="list"`, `aria-expanded`,
  `aria-controls` and `aria-activedescendant`; `ul[role=listbox]`; `li[role=option]` with `aria-selected`
  true on the highlighted option and false on the rest. Without suggestions the input is a plain text field
  and none of those attributes are set.
- **Names.** The field is named by its `<label for>`. The chip list, the listbox, each remove button and
  the clear-all button have explicit labels that include the tag or field name.
- **Descriptions.** Hint and count are referenced from `aria-describedby`; while a message shows, its id is
  put first.
- **Live region.** One polite `role=status` region per instance announces what was added or removed with
  the new count, what was skipped and why, and how many suggestions match 450ms after typing stops.
- **Focus is never lost.** Removing a chip moves focus to a neighbouring chip or back to the field;
  clear-all returns focus to the field; clicks on options keep focus in the field.
- **Input methods.** While an IME is composing, nothing is split or added until the composition ends. A
  full-width comma or semicolon and the ideographic comma split like their ASCII forms.
- **Pointer.** Options, chips and the field padding all work with a mouse; hovering moves the highlight
  without the keyboard ring.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`. The duplicate marker is a
  border change, not an animation.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own, for
   example `--wt-accent: var(--brand-600)`), delete the three token rules and keep the rest. Set
   `--wt-font: inherit` to take your page's typeface.
2. Copy one `.wt-tags` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it. Change the label, hint and placeholder.
3. Optional: copy the suggestions `<script type="application/json">` and replace the array. Each item is
   `{ "label", "count"? }`, or a plain string.
4. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-tags]` on load and
   defines no globals.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-suggestions="#id"` | Selector of the JSON suggestions script |
| `data-max="8"` | Maximum tags (omit for no limit) |
| `data-max-length="24"` | Longest tag in characters (default 24) |
| `data-pattern="regex"`, `data-pattern-message="..."` | What a tag may contain, as a Unicode-aware regular expression, and the message when it fails (default: letters, numbers, spaces and `. + # _ / -`, starting with a letter or number) |
| `data-name="topics"` | Writes one `<input type=hidden name=...>` per tag, so a plain form post works |
| `data-selected="a,b"` | Initial tags |
| `data-required="Message"` | `validate()` fails with this message when there are no tags |
| `data-add-on-blur="false"` | Leaving the field no longer adds the typed text |
| `data-noun` / `data-noun-plural` | Words used in messages and announcements |
| `data-placement="below"` | Never flip the suggestions above the field |
| `data-error`, `data-query`, `data-open` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtTags` property for scripting: `values`, `setValues(array)`, `add(text)`,
`remove(text)`, `setSuggestions(array)`, `setError(text)`, `clearError()`, `validate()`, `open()`,
`close()`. It dispatches a bubbling `wt-change` event with `detail.values` after every change.

## Known limits

- A tag cannot be edited in place: remove it and type it again.
- Backspace in an empty field removes the last tag at once, with no undo. The announcement says what was
  removed.
- Tags are kept as typed (only trimmed, with inner spaces collapsed). Duplicates are found ignoring case
  and accents, but nothing is lower-cased or turned into a slug; do that on the server if you need it.
- The suggestion list is flat and filtered in the browser. For remote data call `setSuggestions()` with the
  latest answer, or use the async-search combobox when a pick must come from a server.
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
- Tested with keyboard and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver, NVDA
  or JAWS, or with a real IME.
