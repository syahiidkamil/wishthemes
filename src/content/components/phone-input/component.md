# Phone input

A country picker and a number field that behave as one. People type national digits or a full number with
its `+code`; the digits are grouped as the country writes them, the country follows a pasted international
number, the length is checked, and the value is read back as E.164 (`+447700900123`), the form servers and
SMS providers expect. Plain JavaScript, no dependencies, no network requests. It carries a small country
table to show the behaviour; for a real product, move to libphonenumber-js (see "Moving to a library").

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices select-only combobox for the country (a `<button
role="combobox">` over a listbox popup, focus stays on the button, the highlighted row is exposed with
`aria-activedescendant`), next to an ordinary `<input type="tel">` for the number. There is no APG pattern
for a phone number; the two controls are independent widgets that share one border and one value.

What must work:

- Typing groups the digits for the chosen country (`812 0000 0000`). Spaces, dashes, brackets and letters are
  ignored. The caret stays beside the digit just typed, also when a digit is typed in the middle.
- Backspace just after a space deletes the digit before it (otherwise formatting would put the space straight
  back and the key would appear to do nothing).
- A number typed or pasted with a `+code` switches the country (`+61 491 570 156` is Australia) and keeps the
  rest as the national number. The code is read longest first (`+971` is the Emirates, not `+9`). While a
  typed `+4` could still become `+44`, the text is left alone. `+1` while on the United States stays on the
  United States.
- The national prefix people dial at home (the 0 in `07700 900123`, or `+44 (0) 7700...`) is dropped.
- Typing stops three digits past the longest valid number, so "too long" can be said instead of the field
  quietly cutting digits.
- The length is checked when focus leaves the number field (not while typing, and not when focus only moves
  to the country button) and on `validate()`. The message names the country and the range ("Too short for
  Indonesia: use 9 to 12 digits after +62."). Typing clears it.
- The country list: Down and Up Arrow open it and move; Home, End, PageUp and PageDown jump; typing letters
  jumps to a name (`south k`), the same letter again steps through names that start with it; typing `+44` or
  `44` jumps by dial code. Enter or Space chooses; Escape closes without choosing; Tab chooses the
  highlighted country and moves to the number; Alt+Down and Alt+Up open and close.
- Mouse and touch: press the button to open and close it, press a country to choose it (the cursor then goes to
  the number), press anywhere else, the number field included, to close it without choosing. This does not
  rely on the button losing focus, which Safari and iOS do not give it on a press.
- Changing the country keeps the digits and regroups them; the change is announced.
- A hidden input carries the E.164 value (or an empty string) under `data-name`, for a form post. The number
  field itself has no name.
- Required (`data-required`) and disabled states; disabled also disables the country button.

## When to use it, and when not

Use it for a phone number a person will be called or texted on: sign-up, delivery, two-step verification
set-up, a contact record.

Do not use it when:

- Only one country is possible (a local business). Use a plain `type="tel"` field with a hint of the format.
- The number is only read, never entered. Show it as text with a `tel:` link.
- You need to confirm that the number is real. A length check proves nothing about the line; send a code
  (see the OTP input).
- The list has to cover every country. A 27-row list is browsed; 240 rows need a searchable select (the
  country select with flags).

## Anatomy

```
Label                                     .wt-tel__label   (<label for>, written by you)
Hint                                      .wt-tel__hint    (optional, in aria-describedby)
┌ Control ──────────────────────────────  .wt-tel__control
│ ID +62 ⌄ │ 812 0000 0000                 button (role=combobox) | input (type=tel)
└───────────────────────────────────────
┌ Popup ────────────────────────────────  .wt-tel__popup
│ AU  Australia                    +61      role=option: code in <abbr title="Australia">, name, dial code
│ ID  Indonesia                    +62      the current country: bold
└───────────────────────────────────────
Too short for Indonesia: use 9 to 12 digits after +62.      .wt-tel__error
(hidden E.164 input, status region, dial code for screen readers)
```

You write the label, an optional hint and the `<input class="wt-tel__input">`. On load the script wraps it
with the country button and the popup, creates the error line, the hidden value input, a status region and a
visually hidden line with the dial code, and derives every id from the input's `id`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder: an example number in this country's grouping | |
| Filled | Digits grouped; the hidden input holds E.164 | |
| Open | Popup under the control, or above it when there is clearly more room there | `aria-expanded="true"` |
| Active row | Grey row; with a 2px focus-colour ring when reached by keyboard | `aria-activedescendant`, `aria-selected="true"` |
| Current country | Name in bold | |
| Error | Danger border and message with an icon | `aria-invalid`, id first in `aria-describedby`, field refocused on submit |
| Disabled | Surface fill, muted text, not-allowed cursor | Native `disabled` on both controls |
| Focus | Number field: 2px ring round the whole control. Country button: 2px ring inside the button | `:focus-visible` |
| Narrow | 44px control and rows; the button keeps its code, the number takes the rest | |

## Tokens it reads

`--wt-bg` (control), `--wt-surface` (popup, hovered button, disabled), `--wt-surface-2` (active row),
`--wt-text`, `--wt-muted` (hint, dial codes, placeholder, chevron, row codes), `--wt-border` (divider,
popup), `--wt-border-strong` (control border), `--wt-danger` (error), `--wt-focus` (rings),
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. One floating shadow is mixed
from `--wt-text` with `color-mix()`, so there is no colour outside the tokens. The accent is not used.

Contrast was measured from the rendered token values in both themes (the test script prints every pair):
text on bg, surface and surface-2 at 11.8:1 or more; muted on the same three at 5.1:1 or more; danger on bg
at 6.5:1 or more; control border on bg at 3.75:1 (light) and 4.15:1 (dark); focus ring on bg, surface and
surface-2 at 5.1:1 or more.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Down Arrow / Up Arrow | Country button | Opens the list on the current country and moves the highlight |
| Home / End / PageUp / PageDown | Country button, list open | First, last, back eight, forward eight |
| Letters | Country button | Jump to a name; the same letter again steps to the next with it |
| `+` and digits | Country button | Jump by dial code (`+44`, `44`) |
| Enter / Space | Country button | Opens; with the list open, chooses the highlighted country |
| Escape | Country button or number field, list open | Closes without choosing. Stops propagation so a dialog around it stays open |
| Tab | Country button, list open | Chooses the highlighted country and moves to the number (as in the APG example) |
| Alt + Down / Alt + Up | Country button | Opens or closes without moving the highlight |
| Digits, `+` | Number field | Typed as digits; a `+code` switches the country |
| Tab | Number field | Leaves; the length is checked |

## Accessibility notes

- **Names.** The number field is named by its `<label for>`, and described by the hint and a visually hidden
  "Country code plus 62" line, so the dial code is read with the number. The button is named "Country:
  Indonesia (ID) +62" and says it is a combobox with a list.
- **Codes are abbreviations.** In the list, the two-letter code is `<abbr title="Indonesia">` and is hidden
  from the option's name, so a row reads "Indonesia, +62". Letters stand in for flags: flag emoji are not
  drawn on Windows (they show as two letters anyway), and the code is what people recognise on a form.
- **Live region.** One polite `role=status` region announces a country change ("Country set to Australia,
  plus 61."), including one caused by a pasted number.
- **Errors** are tied to the number field with `aria-describedby` and `aria-invalid`; submitting an empty
  required field puts focus there. The message says what is wrong and what is allowed.
- **Focus** never leaves the button while the list is open; the popup does not take focus. The button has its
  own ring so it can be told from the number field.
- **Touch.** Control, button and rows are 44px at 560px wide or less, or on a coarse pointer.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-tel` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the input
   a unique `id`; the script derives every other id from it.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-tel]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script. To change the country table, edit
   the `COUNTRIES` rows: code, name, dial code, national prefix, `[fewest, most]` national digits, grouping,
   example.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-country="GB"` | The country to start on (default US). Set it from what you know about the person; the component does not guess |
| `data-number="7700900123"` | Start with these national digits |
| `data-name="phone"` | Name of the hidden input that carries E.164 |
| `data-required="Message"` | `validate()` fails with this message when the field is empty |
| `data-placement="below"` | Never flip the list above the control |
| `data-open`, `data-error` | Start in that state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtTel` property for scripting: `e164` (`+447700900123` or an empty string), `iso`,
`setCountry("GB")`, `setValue("+44 7700 900123")` (also takes national digits), `setError(text)`,
`clearError()`, `validate()`, `open()`, `close()`. It dispatches a bubbling `wt-change` event with
`detail.value` (E.164 or an empty string) and `detail.country` (the two-letter code).

## Moving to a library

The country table, the lengths and the grouping are a teaching-size stand-in for what libphonenumber-js
(MIT, a port of Google's libphonenumber metadata) does properly. To move: keep the markup, the button, the
popup and the keyboard code; replace `groupDigits` and `clean` with `new AsYouType(iso).input(text)`;
replace `readInternational` with `parsePhoneNumberFromString(text, iso)` (its `.country` and
`.nationalNumber`); replace the length check in `validate()` with `.isValid()`; take `e164` from `.number`;
build the country rows from `getCountries()` and `getCountryCallingCode()`. Import from
`libphonenumber-js/min` for the smallest metadata build; the metadata is the cost of doing this properly,
and it is why this scaffold does not ship it.

## Known limits

- The sample numbers (the placeholders, and 812 0000 0000 and 151 0000 0000 in the specimen) are all-zero
  patterns, not reserved fictional ranges: none was verified for Indonesia or Germany.
- 27 countries. Lengths and grouping are the common mobile pattern for each, not the full numbering plan:
  fixed lines, short codes and some mobile ranges differ, and `000 000 0000` passes the length check for the
  United States. Prefix and area-code rules are not checked.
- `+1` is shared by Canada and the United States (and others). Pasting `+1 ...` from another country lands
  on Canada, the first in the table; the area code would decide in a real library.
- Country names are English. The list is sorted by English name and typed by English letters.
- Letters stand in for flags, by design; there is no flag artwork.
- Full-width digits and plus are converted (`０８１２`, `＋４４`); other digit scripts (Arabic-Indic, for
  example) are dropped.
- Autofill (`autocomplete="tel"`, so a full `+44 7700 900123` is read and switches the country; `tel-national`
  would drop profile-national digits under whatever country is picked) and screen-reader behaviour were not
  tested by hand: tested with keyboard and DOM-state assertions in Chromium only. The Space key-up guard exists for Firefox's
  click-on-keyup behaviour and is untested there.
- The popup is positioned inside the component, so an ancestor with `overflow: hidden` will clip it.
- The text of an unreadable or unknown `+code` is left in the field for the person to fix; it is not
  converted to a country.
