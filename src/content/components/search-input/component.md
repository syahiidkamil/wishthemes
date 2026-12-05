# Search input with suggestions

A search box with a list under it. Empty, the list offers the last searches (or popular ones); while the
person types, it offers ways to finish the query and the best matching pages; and its last row, "Search
for ...", always works, so pressing Enter never depends on what the source returned. Plain JavaScript, no
dependencies, no network requests: the page supplies a `source` function and listens for two events.

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices editable combobox with a listbox popup and list autocomplete
(`aria-autocomplete="list"`): focus stays in the input, the highlighted row is exposed with
`aria-activedescendant`. Rows sit in labelled groups (`role="group"` with a heading). The wrapper is
`role="search"`. It is not the async-search combobox: that one picks a value from a list and keeps it;
this one only ever searches, and a chosen row is an action, not a value.

What must work:

- Click the field, press Down, or press the shortcut key (default `/`): with an empty field the list
  shows recent searches, or popular ones when there is no history. Nothing opens on plain Tab focus.
- Typing asks the source, then shows up to five query completions ("Suggestions"), up to five pages
  ("Top matches", each with where it lives) and the Search row with the number of results. The matched
  part of each row is marked. An answer for an older query never replaces a newer one, and the older
  request is aborted.
- Down and Up walk the rows. Past either end the highlight returns to the typed text (no row is highlighted),
  so Enter then searches for what is in the field. Highlighting a row never rewrites the field.
- Enter: on a completion or a recent or popular search, fills the field and searches (`wt-search`); on a
  page, opens it (`wt-select`, the field is left alone and the page is not added to the history); with
  nothing highlighted, searches for the typed text. Blank text searches for nothing. Enter during IME
  composition does nothing.
- Escape closes the list and keeps the text; Escape again clears the text. Alt+Down and Alt+Up open and
  close. Tab leaves and closes.
- Recent searches: a search goes to the front, case-insensitive duplicates are folded, five are kept. On a
  highlighted recent search, Delete removes it and Shift+Delete removes them all; with a pointer, the x on
  the row and "Clear all" in the heading do the same. The page hears every change (`wt-recents`) so it can
  keep the history in `localStorage` or on the server.
- No suggestions and a failing source are said in the list ("No suggestions for ...", "Suggestions are not
  available right now. You can still search."), and the Search row stays.
- The clear button empties the field, keeps focus and shows the empty-field list again.
- The shortcut key focuses the field from anywhere that is not a text field, and does nothing with Ctrl,
  Cmd or Alt held. Remove `data-shortcut` to switch it off.

## When to use it, and when not

Use it for a site, help-centre, documentation or app-wide search where the answer is a results page, with a
few direct hits as a shortcut.

Do not use it when:

- The person is choosing a record to attach to a form field (a customer, a country). Use the async-search
  combobox or the country select: a chosen value has to be kept and validated.
- The list is a fixed set of a few options. Use a select.
- Results matter more than suggestions (a shop with filters). Use a plain search field and a results page.

## Anatomy

```
Label                                   .wt-search__label   (<label for>; add .wt-search__label--hidden to hide it visually)
┌ Control ──────────────────────────    .wt-search__control
│ ⌕  inv                       ✕  /      icon, input (role=combobox), clear button, shortcut key
└────────────────────────────────────
┌ Popup ───────────────────────────     .wt-search__popup
│ Suggestions                            group heading
│ ⌕ invoice number format                option (suggestion): matched part in <mark>
│ Top matches
│ ▤ Invite people to a work...  Getting started   option (result)
│ ⌕ Search for "inv"           4 results         option (all): always last
└────────────────────────────────────
(visually hidden status region)         .wt-search__sr  role=status
```

You write the label and the `<input class="wt-search__input">`. On load the script wraps the input with the
icon, the clear button and the shortcut key, builds the popup, sets `role="search"` on the block if it has
no role, and derives the ids from the input's `id`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder, the shortcut key at the right | |
| Recent or popular searches | Heading, rows with a clock or a trend icon; recent rows have an x | `aria-expanded="true"`, option text starts "Recent search: " for a screen reader |
| Typing | Completions, pages, the Search row; matched text bold | `aria-busy` on the list while waiting |
| Highlighted row | Grey row; with a 2px focus-colour ring when reached by keyboard | `aria-activedescendant`, `aria-selected="true"` |
| No suggestions | Message in the popup, Search row stays | announced: "No suggestions." |
| Source failed | Message in the popup, Search row stays | announced: "Suggestions are not available." |
| Text, list closed | Clear button shows, the shortcut key hides | |
| Label hidden | Label is read by screen readers only; icon and placeholder say what it is | |
| Disabled | Surface fill, muted text, no clear button | Native `disabled` |
| Narrow | 44px field and rows, 16px text (no zoom on iOS); long rows are cut with an ellipsis | |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (popup, shortcut key, disabled field), `--wt-surface-2` (highlighted row,
hovered clear button), `--wt-text`, `--wt-muted` (placeholder, icons, headings, page location, result
counts, messages), `--wt-border` (popup, shortcut key), `--wt-border-strong` (field border),
`--wt-focus` (rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`, `--wt-space`,
`--wt-duration`. One floating shadow is mixed from `--wt-text` with `color-mix()`. The accent is not used.

Contrast was measured from the rendered token values in both themes (the test script prints every pair):
text on bg, surface and surface-2 at 11.8:1 or more; muted on the same three at 5.1:1 or more; field border
on bg at 3.75:1 (light) and 4.15:1 (dark); focus ring on bg, surface and surface-2 at 5.1:1 or more.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Down Arrow / Up Arrow | Field | Opens the list on the first (or last) row; then moves; past an end, back on the typed text |
| Alt + Down / Alt + Up | Field | Opens or closes without highlighting |
| Enter | Field | Uses the highlighted row, or searches for the typed text |
| Escape | List open | Closes it, keeps the text. Stops propagation so a dialog around it stays open |
| Escape | List closed, text in the field | Clears the text |
| Delete / Shift + Delete | A recent search highlighted | Removes it / removes them all |
| Tab | Field | Leaves; the list closes |
| the shortcut key (`/`) | Anywhere that is not a text field | Focuses the field, selects its text, opens the list |

## Accessibility notes

- **Roles.** `input[role=combobox]` with `aria-autocomplete="list"`, `aria-expanded`, `aria-controls` and
  `aria-activedescendant`; `ul[role=listbox]` named "Suggestions"; `li[role=group]` named by its heading
  (the Search row's group is named "Search"); `div[role=option]`. The input is `type="search"` with
  `enterkeyhint="search"`, and declares its shortcut with `aria-keyshortcuts`.
- **Names.** The input is named by its `<label for>`, even when the label is visually hidden. A recent or
  popular row starts with a visually hidden "Recent search: " or "Popular search: ". The x and "Clear all"
  are `aria-hidden` and not focusable: they duplicate Delete and Shift+Delete for pointer users.
- **Live region.** One polite `role=status` region announces how many suggestions there are, after typing
  pauses for 400 ms and only when the sentence changes ("6 suggestions.", "3 recent searches.", "No
  suggestions."), and also "Removed ... from recent searches.", "Recent searches cleared." and "Search
  cleared.".
- **Character-key shortcut.** A single-character shortcut is a WCAG 2.1.4 concern. It is off unless the
  page sets `data-shortcut`, it does nothing while any text field has focus, and the page can choose
  another key.
- **Focus** never leaves the field; the popup is not focusable. Ring: 2px, round the whole control.
- **Touch.** At 560px or narrower or on a coarse pointer the field and rows are 44px tall, and the clear
  button, the remove mark on a recent row and "Clear all" each have a 44px hit area (the two small buttons
  are drawn 36px with an invisible 44px area around them; the heading grows to 44px for "Clear all").
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-search` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-search]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script.
4. Give it a source and listen for the events:

   ```js
   const search = document.querySelector("#site-search").wtSearch;
   search.setSource(async (query, { signal }) => {
     const res = await fetch(`/api/suggest?q=${encodeURIComponent(query)}`, { signal });
     return res.json(); // { suggestions: ["..."], results: [{ id, title, meta }], total: 12 }
   });
   root.addEventListener("wt-search", (e) => location.assign(`/search?q=${encodeURIComponent(e.detail.query)}`));
   root.addEventListener("wt-select", (e) => location.assign(`/articles/${e.detail.item.id}`));
   root.addEventListener("wt-recents", (e) => localStorage.setItem("recent", JSON.stringify(e.detail.items)));
   ```

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-recent="a\|b\|c"` | Starting recent searches, separated by `\|` (at most 5); keep them in `localStorage` or on the server and set them on load |
| `data-popular="a\|b"` | Searches to offer when there is no history |
| `data-shortcut="/"` | The key that focuses the field; also shown inside it. Leave out to have no shortcut |
| `data-results-label="Top matches"` | Heading above the page rows |
| `data-debounce="200"` | Milliseconds to wait for typing to pause before asking the source (default 0) |
| `data-query="inv"` | Start with this text |
| `data-placement="below"` | Never flip the list above the field |
| `data-open` | Start with the list open (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtSearch` property for scripting: `setSource(fn)`, `value`, `setValue(text)`,
`clear()`, `setRecents(list)`, `addRecent(text)`, `removeRecent(text)`, `clearRecents()`, `open()`,
`close()`, `highlight(index)`. It dispatches bubbling events: `wt-search` with `detail.query` and
`detail.via` (`typed`, `suggestion`, `recent`, `popular` or `all`), `wt-select` with `detail.item` (the
object the source returned), and `wt-recents` with `detail.items`.

## Known limits

- Suggestions are the source's job: the specimen's source is a pretend index of 28 invented articles and
  25 terms, filtered in the page. It is not a search engine, and no ranking is done by the component.
- There is no loading indicator. A slow source simply updates the list later; for a long wait and a
  retry, use the async-search combobox.
- Recent searches live in memory until the page stores them (`wt-recents`).
- The two kinds of "remove" are pointer-only marks on a row that is itself a single option; a keyboard user
  has Delete. Touch has the x but no long-press.
- The matched part is the first occurrence of the whole query in the row; a query of several words is not
  highlighted word by word.
- Up to five completions and five pages are shown; further rows from the source are dropped.
- English strings ("Recent searches", "Search for", "Top matches", the messages).
- Tested with keyboard, mouse and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver,
  NVDA or JAWS, or on a phone.
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
