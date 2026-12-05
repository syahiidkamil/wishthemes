# Country select with flags

A text field that picks one country from the whole ISO list. People type a name, a two-letter code or a
name they use at home (`uk`, `holland`); the best match is highlighted so Enter takes it. The form
receives the ISO code (`ID`), the field shows the name (`Indonesia`). Each country wears its two-letter code
in a small badge where a flag would go. Plain JavaScript, no dependencies, no network requests, no table of
names to maintain: the 249 names come from the browser (`Intl.DisplayNames`, English).

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices combobox with list autocomplete: an `<input role="combobox"
aria-autocomplete="list">` that keeps focus while a listbox popup is open, the highlighted row exposed with
`aria-activedescendant`. The popup groups its rows ("Suggested", "All countries", or "Matches" while
filtering), which the APG does not describe; the groups are `role="group"` with a named heading and the
arrow keys move through the rows as one flat list.

What must work:

- Opening without typing shows every country, A to Z, with the suggested ones first (`data-suggested`). The
  chosen country is marked with a check and bold text, and the list opens scrolled to it.
- Typing filters. Rows are ranked: a two-letter code or another exact name first (`id` is Indonesia, `uk` is
  the United Kingdom, above Ukraine), then names that start with the text, then a word inside a name
  (`man` finds Isle of Man before Germany), then the start of another name (`holl` finds the Netherlands),
  then text anywhere in a name (`esia`). Within one rank the order is A to Z.
- Accents, apostrophes and full stops are ignored: `aland` finds Åland Islands, `cote d'iv` finds Côte
  d'Ivoire. The matched letters are marked.
- The first match is highlighted as you type, so typing a name and pressing Enter is the whole job.
- Arrow Down and Up open the list when it is shut (on the chosen country, else the first or last row) and
  then move; Page Down and Page Up move eight rows; Enter chooses the highlighted row; Escape closes and puts
  the chosen country's name back; Alt+Down and Alt+Up open and close.
- Enter with the list shut submits the surrounding form as usual (the component does not swallow it). Enter
  on text that matches nothing does not submit: the message stays until the text changes or Escape puts the
  chosen name back.
- Leaving the field settles it. Text that names a country (its name, its code, or another name for it) is
  taken, and so is text that only one country fits: with the list showing a single row, `cote d'iv`, leaving
  takes Côte d'Ivoire, as Enter would, instead of quietly going back to the old choice. Empty text clears the
  choice. Anything else (no match, or several) goes back to the chosen country's name, so the field never
  holds text the form cannot understand. `validate()` does the same first, so a form
  submitted while text is still pending sends what the field then shows.
- Browser autofill usually starts from another field, so this one never has focus and no blur follows. Text
  that arrives that way is resolved at once, with no list opened: an exact name is taken, anything else goes
  back.
- Mouse: a click opens the list with the name selected, so typing replaces it; hover highlights a row (and
  hides the keyboard ring); a click on a row chooses it and keeps focus in the field; the clear button
  empties the field, keeps focus and reopens the list; the chevron toggles the list; a click elsewhere
  settles the field like Tab does.
- A hidden input carries the ISO code (or an empty string) under `data-name`, for a form post. The visible
  input has no name.
- `data-only="ID,MY,SG"` shortens the list to the countries a product serves. `data-required="Message"`
  makes `validate()` fail on an empty field. `disabled` on the input disables it.
- `wt-change` fires only when the choice really changes: not when the same country is chosen again, and not
  when text goes back to the chosen name.

## When to use it, and when not

Use it for the country on an address, a billing profile, a tax form, a residence or nationality question:
any list long enough that scrolling it is a chore.

Do not use it when:

- There are fewer than about ten choices. Use a plain `<select>` or radio buttons; a combobox is more to
  operate than the choice is worth.
- The country is only a dial code for a phone number. Use the phone input, which carries its own country
  picker and format rules.
- You must support several languages of country names or search by native names (Deutschland,
  日本). See "Known limits".
- The place is a city, a region or an address. Use an address autocomplete; a country list does not
  scale to that.

## Anatomy

```
Label                                    .wt-country__label   (<label for>, written by you)
Hint                                     .wt-country__hint    (optional, in aria-describedby)
┌ Control ─────────────────────────────  .wt-country__control
│ ID │ Indonesia                    ✕ ⌄    badge | input | clear button | chevron
└──────────────────────────────────────
┌ Popup ───────────────────────────────  .wt-country__popup   (scrolls; headings stay in view)
│ Suggested                                 .wt-country__heading (sticky)
│ ID  Indonesia                     ✓       role=option: code in <abbr title="Indonesia">, name, check
│ All countries
│ AF  Afghanistan
│ ...
└──────────────────────────────────────
Choose the country to ship to.         .wt-country__error
(hidden ISO value input, status region)
```

You write the label, an optional hint and the `<input class="wt-country__input">`. On load the script wraps
it with the badge, clear button and chevron, builds the popup, creates the error line, the hidden value
input and a status region, and derives every id from the input's `id`. The badge shows a globe while nothing
is chosen and the country's code once something is.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Globe in the badge, placeholder, no clear button | |
| Chosen | Code in the badge, name in the field, hidden input holds the code | |
| Open | Popup under the field (or above it when there is clearly more room there) | `aria-expanded="true"` |
| Filtering | Heading "Matches", letters marked, first row highlighted | `aria-activedescendant` |
| Active row | Grey row; with a 2px focus-colour ring when reached by keyboard | `aria-selected="true"` |
| Current country | Check and bold name | "selected" is read after the name |
| No match | A line in the popup: No country matches "zzq". | Announced as "No countries match." |
| Error | Danger border and a message with an icon | `aria-invalid`, id first in `aria-describedby`, field refocused on submit |
| Disabled | Surface fill, muted text, no clear button, nothing opens | Native `disabled` |
| Focus | 2px ring round the whole control | `:focus-visible` |
| Narrow | 44px control and rows, 16px text; long names cut with an ellipsis | |

## Tokens it reads

`--wt-bg` (control, code badges in the list), `--wt-surface` (popup, code badge in the control, disabled),
`--wt-surface-2` (active row, clear-button hover), `--wt-text`, `--wt-muted` (hint, placeholder, headings,
globe, chevron, disabled text), `--wt-border` (popup, badge outline), `--wt-border-strong` (control border),
`--wt-danger` (error), `--wt-focus` (rings), `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`
(codes), `--wt-space`, `--wt-duration`. One floating shadow is mixed from `--wt-text` with `color-mix()`,
so there is no colour outside the tokens. The accent is not used.

Contrast was measured from the rendered token values in both themes (the test script prints every pair):
text on bg, surface and surface-2 at 11.8:1 or more; muted on bg and surface at 5.5:1 or more; danger on bg
at 6.5:1 or more; control border on bg at 3.75:1 (light) and 4.15:1 (dark); focus ring on bg, surface and surface-2 at 5.1:1
or more.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Type | Field | Filters; the best match is highlighted |
| Down Arrow / Up Arrow | Field | Shut: opens on the chosen country (else first or last row). Open: moves one row |
| Page Down / Page Up | Field, list open | Moves eight rows |
| Enter | Field, list open | Chooses the highlighted row. With "No country matches" showing, does nothing (no submit) |
| Enter | Field, list shut | Submits the form (not handled by the component) |
| Escape | Field, list open | Closes and puts the chosen name back. Stops propagation so a dialog around it stays open |
| Alt + Down / Alt + Up | Field | Opens or closes without moving the highlight |
| Tab | Field | Leaves. Exact text, or text only one country fits, is taken; empty text clears; anything else goes back |

There is no Home or End: in a text field they move the caret, which is what people expect.

## Accessibility notes

- **Names.** The input is named by its `<label for>`, described by the hint, and the error when there is one.
  The list is a listbox named "Countries". Each row reads as the country's name, then "selected" for the
  chosen one.
- **Codes are abbreviations.** The badge is `<abbr title="Indonesia">ID</abbr>`, hidden from the row's
  name so a row reads "Indonesia", not "ID Indonesia". Letters stand in for flags: flag emoji are not drawn
  on Windows (they show as two letters anyway), and a code is what people recognise on a form.
- **Live region.** One polite `role=status` region says how many countries match once typing pauses ("3
  countries."), "No countries match.", "India selected." and "Country cleared.". It is a second channel;
  the highlighted row itself is announced through `aria-activedescendant`.
- **Autofill.** `autocomplete="country-name"` lets the browser fill the field. The filled text is resolved
  as soon as it arrives (see Behaviour). This was tested by dispatching an `input` event on an unfocused
  field, not with a real autofill.
- **Focus** never leaves the input while the list is open. The popup is a scroller, and Chromium makes
  scrollers Tab stops, so it carries `tabindex="-1"`: Tab moves on to the next field, not into the list.
- **Touch.** Control and rows are 44px at 560px wide or less, or on a coarse pointer; the clear button is drawn
  36px with a 44px hit area; the text is 16px so iOS does not zoom on focus.
- **Scrolling.** Keeping the highlighted row in view scrolls the list only, never the page.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-country` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-country]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script. To add a name people use for a
   country, add it to `ALIASES` (lower case; matched like the name itself).

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-value="ID"` | The country to start on. Set it from what you know about the person; the component does not guess |
| `data-name="country"` | Name of the hidden input that carries the ISO code |
| `data-suggested="ID,SG,AU"` | Countries to list first, in this order. Leave it off for a plain A to Z list |
| `data-only="ID,MY,SG"` | Only these countries exist in the list |
| `data-required="Message"` | `validate()` fails with this message when nothing is chosen |
| `data-placement="below"` | Never flip the list above the field |
| `data-open`, `data-query`, `data-error` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtCountry` property for scripting: `value` (the ISO code or an empty string),
`countryName`, `setValue("GB")` (an unknown code clears the field), `clear()`, `setError(text)`,
`clearError()`, `validate()`, `open()`, `close()`. It dispatches a bubbling `wt-change` event with
`detail.value` (the code, or an empty string when cleared) and `detail.name`.

## Known limits

- Names come from the browser's CLDR data, in English, so they differ a little between browsers and
  versions (`St.` or `Saint`, `Türkiye` or `Turkey`, `Czechia`). The code is what the form gets, and it does
  not change. A few common alternatives are matched through `ALIASES` (about 20 countries); it is not
  complete.
- Without `Intl.DisplayNames` (very old browsers) the names fall back to the codes. No current browser
  lacks it.
- English only: the list is sorted by English name and found by English letters. Native names
  (Deutschland) are not searched. For another language, pass a different locale to `Intl.DisplayNames` and
  change `localeCompare`; the aliases would need translating.
- The list is ISO 3166-1: 249 entries, including territories (Åland Islands, Antarctica, Hong Kong,
  Palestine). Whether to list them, and under which names, is a product and sometimes a legal choice. Use
  `data-only` to say it yourself.
- Letters stand in for flags, by design; there is no flag artwork and no flag emoji.
- Not tested by hand: real screen readers, browser autofill, a physical phone, and any browser except
  Chromium (tested with Playwright, keyboard and DOM-state assertions).
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
- Opening above the field when there is more room there (`is-above`) is built but not tested: every
  specimen uses `data-placement="below"`.
- Rendering the 249 rows is cheap enough to redo on every keystroke; a list of thousands would need
  virtualising.
