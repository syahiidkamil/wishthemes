# Async search combobox

An editable combobox whose options come from a source that answers later: a server, a search index, a
database. People type, the component waits for a pause, asks, shows the answer, and lets them pick one
result. Every moment between the first key and the chosen item has a state: too short, searching,
refreshing, results, capped results, no matches, failed with a retry. Plain JavaScript, no dependencies.
The specimen's server is a fake that lives in the page; the component itself makes no network request and
asks your function instead.

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices combobox, editable with list autocomplete (no inline
completion), with a listbox popup, picking a single value.

What must work:

- Typing asks the source after a 250ms pause and only from 2 characters; one character shows "Type at
  least 2 characters to search" and sends nothing.
- Only the newest request counts. Typing again aborts the request in flight (through its `AbortSignal`),
  and an answer from an older query that still arrives, even from a source that ignores the signal, is
  dropped.
- While asking, the field shows a spinner and the list is `aria-busy`. Results from the previous query stay
  on screen at full contrast, with a line under them ("Searching "mar". Showing the earlier results until it
  answers.") and nothing moving, until the new answer replaces them; with none yet, the list says "Searching".
  They can still be chosen: each one was a real match for the earlier text.
- Results show a name with the matched text marked, a second line, and an initials badge. When the source
  reports more matches than it returned, the list says "Showing 8 of 23. Keep typing to narrow the list."
- An empty answer says "No people match ..." with the query; a failure says so and offers **Try again**
  as an option the keyboard can reach.
- Down and Up Arrow open the list and move the highlight (wrapping); Enter chooses; Alt+Down and Alt+Up
  open and close; Escape closes, and pressed again puts the chosen name back; Tab closes and moves on
  without choosing.
- Choosing puts the name in the field with a badge and a clear button, and writes the value to a hidden
  input for a form post.
- Leaving the field with edited text puts the chosen name back; a field emptied by hand clears the choice.
- Required and error states with the message tied to the field; a disabled state.
- Every result of a search is announced in a polite live region.

## When to use it, and when not

Use it when people pick one item from a collection too large or too fresh to ship to the browser: users in
a directory, products in a catalogue, records in a database, addresses from a lookup service.

Do not use it when:

- The whole list fits in the page (a few hundred short items). Filter it locally with the country select
  or a native `<select>`; there is nothing to wait for.
- People pick several items. Use the [multi-select combobox](/components/multi-select-combobox) for a fixed
  list; this one picks a single value.
- The text typed is the product, not a way to find something: a site search box that goes to a results page.
  Use the search input with suggestions, where suggestions never become a stored value.
- People create values that are not in any list. Use the tag input.

## Anatomy

```
Label                                    .wt-asc__label   (<label for>, written by you)
Hint                                     .wt-asc__hint    (optional, in aria-describedby)
┌ Control ──────────────────────────────────────────────  .wt-asc__control
│ (MV) Maren Vollan                                ◌  ×    badge, input, spinner, clear
└────────────────────────────────────────────────────────
┌ Popup ────────────────────────────────────────────────  .wt-asc__popup
│ Searching people  /  Type at least 2 characters ...      .wt-asc__message
│ (MV) Maren Vollan                                        role=option, aria-selected
│      QA engineer, Mobile
│ Showing 8 of 23. Keep typing to narrow the list.         .wt-asc__more
└────────────────────────────────────────────────────────
⚠ Choose a reviewer.                                       .wt-asc__error
(visually hidden status region)                            .wt-asc__sr role=status
```

You write the label, an optional hint and the `<input class="wt-asc__input">`. On load the script wraps
the input in the control, creates the popup, the error line, the hidden value input and the status
region, and wires every id and `aria-*` attribute from the input's `id`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder, no popup | |
| Too short | Popup with "Type at least 2 characters to search." | Announced once |
| Searching | Spinner in the field, "Searching people" in the popup | `aria-busy="true"` on the listbox; "Searching" announced if it takes over 600ms |
| Refreshing | Previous results unchanged, a line under them says the new search is running, spinner in the field | `aria-busy="true"` |
| Results | Options with name, second line and badge | `role=option`; count announced |
| Capped | Note under the options: "Showing 8 of 23" | Announced with the count |
| Active option | Grey row; with a 2px focus-colour inset ring when reached by keyboard | `aria-activedescendant`, `aria-selected="true"` |
| No matches | "No people match “zzq”." | Announced |
| Error | Danger message and a Try again option | Announced; Enter on the option retries |
| Chosen | Name and badge in the field, clear button | Hidden input holds the value |
| Required | Danger border and message | `aria-invalid`, id first in `aria-describedby` |
| Disabled | Surface background, muted text, no clear button | Native `disabled` |
| Long content | Name cut with an ellipsis in the field and in options | The input still holds the full text |
| Narrow | 44px control, 52px options under 560px or on touch screens | |

## Tokens it reads

`--wt-bg` (field, badge on the active row), `--wt-surface` (popup, disabled field), `--wt-surface-2`
(badges, active and hovered rows), `--wt-text`, `--wt-muted` (hint, placeholder, second line, notes, clear
button), `--wt-border` (popup, spinner track), `--wt-border-strong` (field border), `--wt-danger` (error
and failure message), `--wt-focus` (focus rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`,
`--wt-space`, `--wt-duration`. One floating shadow is mixed from `--wt-text` with `color-mix()`, so there is
no colour outside the tokens. `--wt-asc-list-max` (default 288px) caps the list height. The accent is not
used: the chosen item is shown by its name in the field.

Contrast was checked for every pair used, in both themes: text on bg, surface and surface-2 (11.8:1 or
more); muted on the same three (5.1:1 or more); danger on bg and surface (5.4:1 or more); field border on
bg (3.75:1 light, 4.15:1 dark); focus ring on bg, surface and surface-2 (5.1:1 or more).

## Keyboard

Focus stays in the text field while the list is open; the highlighted option is conveyed with
`aria-activedescendant`.

| Key | Where | What happens |
|---|---|---|
| Down Arrow / Up Arrow | Field | Opens the list and moves the highlight (wraps) |
| Alt + Down Arrow / Alt + Up Arrow | Field | Opens or closes the list without moving the highlight |
| Enter | Field, option highlighted | Chooses it; on Try again, asks again |
| Enter | Field, list open, nothing highlighted | Skips the rest of the pause and asks now; the form is not submitted |
| Escape | Field, list open | Closes the list, keeps the text. Stops propagation so a surrounding dialog stays open |
| Escape | Field, list closed | Puts the chosen name back (or empties the field if nothing was chosen) |
| Tab | Field | Closes the list and moves on; edited text is replaced by the chosen name |
| Typing | Field | Searches after the pause, from the minimum length |

The clear button has `tabindex="-1"`, as the toggle does in the APG examples: with the keyboard, empty the
field and leave it, which clears the choice. Home and End keep their text-editing meaning.

## Accessibility notes

- **Roles.** `input[role=combobox]` with `aria-autocomplete="list"`, `aria-expanded`, `aria-controls` and
  `aria-activedescendant`; `ul[role=listbox]` with `aria-busy`; `li[role=option]` with `aria-selected`
  true on the highlighted option and false on the rest. The initials badge is `aria-hidden`: the name is
  the option's text.
- **Names.** The field is named by its `<label for>`. The listbox is labelled "Matching people"; the clear
  button is "Clear person".
- **Live region.** One polite `role=status` region per instance announces the count or the cap, "No people
  match ...", "Search failed. Press Enter to try again.", "Searching" after 600ms, the one-character hint
  and the choice ("Selected Maren Vollan."). The region is emptied and refilled after 60ms so an identical
  message is read again.
- **Focus is never lost.** Choosing, clearing and retrying keep focus in the field; the popup never takes
  focus.
- **Motion.** `--wt-duration` drops to 0ms and the spinner stops under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-asc` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-asc]` on load and
   defines no globals.
4. Give each instance a source. The specimen's directory and fake server are not part of the component;
   leave them behind and write:

```js
const api = document.querySelector("#reviewer").closest("[data-wt-asc]").wtAsc;
api.setSource(async (query, { signal }) => {
  const res = await fetch(`/api/people?q=${encodeURIComponent(query)}`, { signal });
  if (!res.ok) throw new Error("Search failed");
  const { people, total } = await res.json();
  return { total, items: people.map((p) => ({ value: p.id, label: p.name, description: p.title })) };
});
```

The source receives the trimmed query and an `AbortSignal`, and returns an array of items or
`{ items, total }`. Each item is `{ value, label, description?, initials? }`. Pass the signal to `fetch`
so the browser cancels the request; a source that ignores it still works because late answers are dropped.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-min-chars="2"` | Fewest characters that trigger a search |
| `data-debounce="250"` | Pause in ms after the last keystroke (0 asks on every keystroke) |
| `data-name="reviewer"` | Name of the hidden input that carries the chosen value |
| `data-value`, `data-label`, `data-description` | Start with this item chosen |
| `data-required="Message"` | `validate()` fails with this message when nothing is chosen |
| `data-noun` / `data-noun-plural` | Words used in messages and announcements |
| `data-placement="below"` | Never flip the list above the field |
| `data-error`, `data-query` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtAsc` property for scripting: `value`, `item`, `setValue(item)`, `clear()`,
`search(query, { immediate })`, `setSource(fn)`, `setError(text)`, `clearError()`, `validate()`, `open()`,
`close()`. It dispatches a bubbling `wt-change` event with `detail.value` and `detail.item` when the
choice changes.

## Known limits

- One value only. There is no multiple selection and no way to create a value that the source did not
  return.
- No result caching and no paging: ask for a page size on the server and return `total`, and the list
  tells people to narrow the query. "Load more" is not built in.
- Results are not grouped. Rows are two lines (name and description); a one-line variant needs a CSS change.
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
- Highlighting marks the first occurrence of the query in the name only.
- Tested with keyboard and DOM-state assertions in Chromium against a fake source; not yet tested by hand
  with VoiceOver, NVDA or JAWS, or against a real network.
