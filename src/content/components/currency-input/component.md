# Currency input

## Behaviour

**Pattern:** WAI-ARIA APG Spinbutton, in its editable form: a text input with `role="spinbutton"`, so
Up and Down change the amount by a step. It is a text input, not `type="number"`, because a number
input cannot show a thousands separator, a locale's decimal mark or a trailing symbol.

**Must work:**

- Formatting for a locale and currency through `Intl.NumberFormat`: grouping (including lakh grouping),
  the decimal mark, where the symbol goes, and how many decimals the currency has (0 for yen, 2 for
  dollars, 3 for dinars).
- The symbol sits outside the text, before or after the field as the locale writes it, so the box holds
  only digits, one decimal mark and an optional leading minus.
- Typing is filtered as it happens: letters are refused, a second decimal mark and any digit beyond the
  currency's precision are refused, a point or comma typed on a numpad becomes the locale's decimal mark,
  and the caret keeps its place when a character is dropped. At most twelve integer digits.
- While you edit the text is plain digits; when you leave it is grouped and padded to the currency's
  decimals. The value is kept as an integer count of minor units (cents), never a float, and posts as a
  canonical decimal string with a dot.
- Paste is read in the writer's notation: "$1,234.50", "1.234,50 EUR", "CHF 1'234.50", "12,34,567.8" and
  "(45.00)" all land correctly, and extra decimals round half up instead of being cut.
- A minimum, a maximum and a required message, checked when you leave the field, on Enter and on
  `validate()`. An out-of-range value is kept so it can be corrected. The message names the limit in
  the field's own format and clears as soon as typing makes the value valid.
- Up and Down add or take away one step, Shift or Page Up and Page Down ten steps, stopping at the limits.
- Read only (focusable, selectable), disabled, negative amounts, a very long value, narrow containers.

## What it is

A text field for an amount of money. It knows how its locale writes numbers and how many decimals its
currency has, keeps the value exact, and tells the host page about it in whole minor units. Plain
JavaScript, no dependencies, no network requests.

## When to use it, and when not

Use it for prices, gifts, budgets, invoice lines and any other amount a person types in one currency.

Do not use it when:

- The amount comes from a short fixed list (preset gift buttons, plan prices). Use a segmented control
  or radios, and keep the field only for "other".
- The person is choosing between currencies as well. This component has one currency per field; add a
  separate select beside it and set `data-currency` when it changes.
- The value is a quantity, a percentage or a plain number. Use a number field.
- You need to calculate on the browser side with many decimals (exchange rates, unit prices of
  fractions of a cent). Minor units here are whole units of the currency's smallest denomination.

## Anatomy

```
Label                                    .wt-cur__label      (<label for>)
Hint                                     .wt-cur__hint       (optional, in aria-describedby)
┌────────────────────────────────────┐
│ $  1,250.50                        │   .wt-cur__control: .wt-cur__prefix, .wt-cur__input, .wt-cur__suffix
└────────────────────────────────────┘
⚠ Enter $5.00 or more.                   .wt-cur__error
(Currency: US Dollar.)                   .wt-cur__sr   (visually hidden, in aria-describedby)
(status region)                          role=status
```

- The prefix and suffix are written by script from the locale and are `aria-hidden`; the currency is
  spoken from the hidden description instead ("Currency: US Dollar.").
- A hidden `<input type="hidden" name=...>` is added when `data-name` is set, and carries the canonical
  decimal string ("1250.50"), or an empty string.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Placeholder shows the locale's zero ("0.00", "0,00", "0") | No `aria-valuenow` |
| Editing | Plain digits, locale decimal mark, no grouping | `aria-valuenow` follows each key |
| Filled | Grouped and padded: "1,250.50" | `aria-valuenow`, `aria-valuetext="$1,250.50"` |
| Out of range | Danger border and a message that names the limit | `aria-invalid="true"`, error id first in `aria-describedby`, polite status |
| Required, empty | Danger border and the required message | Same |
| Negative | Minus sign inside the field | Only when `data-allow-negative` is set |
| Read only | Surface background, still focusable | `readonly` |
| Disabled | Surface background, muted text | `disabled` |
| Long value | The text scrolls inside the field | |
| Narrow | 44px field and 16px text | 16px stops iOS zooming on focus |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (read only and disabled), `--wt-text`, `--wt-muted` (symbol, hint,
placeholder, disabled text), `--wt-border-strong` (field border), `--wt-border` (read only and disabled
border), `--wt-danger` (error), `--wt-focus`, `--wt-radius`, `--wt-font`, `--wt-space`,
`--wt-duration`.

Contrast was checked for every pair used, in both themes: text on bg (15.3:1 or more), muted on bg
(6.0:1 or more) and on surface (5.6:1 or more), danger on bg (6.5:1 or more), the field border on bg
(3.75:1 light, 4.15:1 dark), focus ring on bg (6.1:1 or more).

## Keyboard

| Key | What happens |
|---|---|
| Up Arrow, Down Arrow | Add or take away one step (`data-step`, default one whole unit) |
| Shift + Up or Down, Page Up, Page Down | Ten steps |
| Typing | Digits, one decimal mark, a leading minus where allowed; other keys are refused |
| Enter | Checks and formats the value, then the form may submit |
| Tab | Leaves the field: formats and checks the value |

An Up press on an empty field goes to the minimum (or zero). Steps stop at the minimum and maximum, and
at zero unless negatives are allowed. Home and End keep their text-editing meaning (move the caret).

## Accessibility notes

- **Role.** `role="spinbutton"` with `aria-valuenow` (a plain number), `aria-valuetext` (the formatted
  amount) and `aria-valuemin` and `aria-valuemax` when limits are set. `aria-valuenow` is removed while
  the field is empty.
- **Name and description.** The `<label for>` names the field. The hint and a visually hidden
  "Currency: US Dollar." are its description; on error the error id is put first and removed when it clears.
- **Live region.** One polite status region announces validation messages, since the field is usually
  left with Tab and the message appears after focus has moved on.
- **Keypad.** `inputmode="decimal"` shows a number pad with a decimal key on phones; currencies with no
  decimals use `inputmode="numeric"`.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own), delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your page's
   typeface.
2. Copy one `.wt-cur` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input, hint, error and unit ids that no other field uses (they are referenced by `for`,
   `aria-describedby` and the error code).
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-currency]` on
   load and defines no globals.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-locale="de-DE"`, `data-currency="EUR"` | How it is written and how many decimals it has; defaults en-US and USD |
| `data-min="5"`, `data-max="5000"` | Limits, written as plain decimals with a dot |
| `data-step="5"` | Size of one arrow step, default one whole unit |
| `data-value="1250.5"` | Initial value, a decimal with a dot; extra decimals round |
| `data-required="Message"` | The message when the field is left empty |
| `data-allow-negative` | Accept a leading minus |
| `data-name="amount"` | Add a hidden input that posts the canonical decimal |
| `data-check-on-load` | Validate at start (used by the specimen to show errors) |
| `readonly`, `disabled` on the input | Those states |

The root gets a `wtCurrency` property: `minor` (integer or null), `decimal` (string or null),
`setMinor(n)`, `setCurrency(code, locale)`, `validate()`, `setError(text)`, `clearError()`. It dispatches bubbling `wt-input` events
as you type and `wt-change` when a value is settled (leaving, Enter, a step), with
`detail: { minor, decimal, formatted }`.

To switch currency at runtime call `setCurrency("EUR", "de-DE")`: the symbol, grouping, precision and
limits are re-read and the amount typed so far is kept, rounded to the new number of decimals.

## Known limits

- Only ASCII digits are typed and parsed. Digits from other scripts (Arabic-Indic, for one) are refused,
  and are not translated when pasted.
- A minus sign is part of the text, so a negative reads "$ -45.00" rather than the conventional "-$45.00".
- Pasted text is read by shape, not by locale knowledge alone: "1.234" in an en-US field is one and a
  quarter thousandths, not 1,234. Where a pasted point or comma is ambiguous, the field's own locale
  decides.
- Rounding is half up on the decimal digits, not banker's rounding.
- At most twelve integer digits, so the minor units of any supported currency stay below
  `Number.MAX_SAFE_INTEGER`.
- Tested with keyboard, paste events and DOM-state assertions in Chromium; not tested by hand with
  VoiceOver, NVDA or JAWS. Grouping shapes come from the browser's own ICU data and may differ slightly
  between browsers.
