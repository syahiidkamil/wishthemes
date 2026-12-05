# Address autocomplete field

## Behaviour

**Pattern:** WAI-ARIA APG Combobox, the editable one with list autocomplete (no inline completion). Focus
stays in the text box the whole time; the highlighted suggestion is exposed with `aria-activedescendant`,
so a screen reader announces each suggestion as you move through the list. The manual form is plain
labelled text fields, and the confirmed address is plain text in an `<address>`.

**Must work:**

- Suggestions appear after three characters and a 250ms pause, from a function the host supplies. Up to
  eight are shown, each as a street line and a town-and-postcode line, with the typed words underlined and
  bold where they start a word.
- Down and Up Arrow open the list and move through it, wrapping at both ends. Enter chooses the highlighted
  suggestion; with the list open and nothing highlighted it does nothing, so a half-typed search never
  submits the form. Escape closes whatever the popup shows (the list, "Searching", "No addresses found" or the failure
  message, and cancels a search still out); pressed again it clears what was typed. Tab closes the list and
  moves on. Mouse and touch choose by clicking a suggestion; the list never takes focus.
- Only the newest search may change the screen. A slower answer to an older query is dropped, whether or
  not the provider honours the abort signal, and a list never opens under someone who has already left the
  box.
- Slow, empty and failed searches say so inside the popup. A failure offers Retry (reachable with Tab,
  closed with Escape) and the manual form. The field never dead-ends.
- Choosing a suggestion replaces the search with a confirmed address (street, town, postcode, country) and
  two links: Search again, Edit details. Edit details opens the manual fields filled in.
- Manual entry has four fields with their own `autocomplete` tokens. Line 1, town and postcode are
  required; the postcode must look like a UK postcode. Each error is tied to its field, and focus goes to
  the first one.
- With nothing chosen, `validate()` shows the required message on the search box (`aria-invalid`, the
  message first in `aria-describedby`), and typing clears it. So does switching to hand entry and saving
  a valid hand-entered address: the message is about having no address, so it goes when one is held.
  Search again starts from an empty list; the suggestions of the earlier search are not offered.
- Choosing, and a manual address that validates, dispatch `wt-address`. Hidden inputs carry the five parts
  into a plain form post.
- Disabled, 44px targets and 16px text on narrow or touch screens, dark mode, reduced motion.

## What it is

A text box that suggests addresses as you type and turns the choice into a confirmed address, with a
manual form for every case the search cannot handle. It does not know where addresses come from: the host
page gives it one function. Plain JavaScript, no dependencies, and it makes no network request itself; the
demo uses a built-in list of 30 invented addresses behind a pretend service you can set to working, slow
or down.

## When to use it, and when not

Use it for a delivery or billing address in checkout, onboarding or an account page, where typing a
street and picking a line is faster and less error-prone than four fields.

Do not use it when:

- You collect addresses outside the UK. The postcode check, the country line and the field labels are
  British. The pattern carries over; the text and the rule do not.
- The address is optional or rarely needed. Four plain fields cost less than a provider contract.
- You need a point on a map. This returns lines of text; a geocoder and a map picker are a different
  component.
- The user is typing a place, not an address ("Leeds station"). That is a place search with its own
  results and a different result shape.

## Anatomy

```
Label                                     .wt-addr__label
Hint                                      .wt-addr__hint
[ search box                      ]       .wt-addr__control  .wt-addr__input (role=combobox)
  +-- popup -----------------------+      .wt-addr__popup
  | 14 Alder Row                   |      .wt-addr__listbox > .wt-addr__option  (role=option)
  | Leeds LS6 1QT                  |        .wt-addr__primary / .wt-addr__secondary
  | (or one message with Retry)    |      .wt-addr__message  (loading, empty, error)
  +--------------------------------+
Enter the address by hand                 .wt-addr__link [data-action=manual]

Chosen:   address text, Search again, Edit details      .wt-addr__summary
Manual:   four labelled fields, Search instead          .wt-addr__manual
(required message)                                      .wt-addr__error
(hidden form values)                                    .wt-addr__values
(status region)                                         role=status
```

One of three panels shows at a time: the search box, the confirmed summary or the manual fields. The
other two are `hidden`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Hint and an empty box | `aria-expanded="false"` |
| Suggestions | Popup with up to eight options | `aria-expanded="true"`, `aria-activedescendant` while moving |
| Searching | A spinner row in the popup | `aria-busy="true"` on the input |
| No matches | One line, with a pointer to the manual form | Announced as "No addresses found." |
| Service down | The message in the error colour, Retry, the manual link | Announced as "Address search is not available..." |
| Address chosen | The address as text, two links | Announced as "Address chosen: ..." |
| Manual | Four fields, a Search instead link | Native labels and autocomplete tokens |
| Manual, with errors | Red outline and a message per field | `aria-invalid`, message in `aria-describedby`, focus on the first |
| Required, nothing chosen | Red outline and a message under the box | `aria-invalid`, error first in `aria-describedby` |
| Disabled | Grey box, links greyed | Native `disabled`, no popup, no actions |
| Narrow container | The popup follows the width, lines wrap | Same markup |

A message in the popup is not a list, so `aria-expanded` stays `false` while it shows.

## Tokens it reads

`--wt-bg` (the boxes), `--wt-surface` (popup and summary), `--wt-surface-2` (the highlighted option),
`--wt-text`, `--wt-muted` (hint, town line, country, placeholder), `--wt-border`, `--wt-border-strong`
(the box outline), `--wt-accent` (links and Retry), `--wt-danger` (errors), `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The popup shadow is `--wt-text` at 14%
through `color-mix()`.

Contrast was checked for every pair used, in both themes (light, then dark). Text on bg, surface and
surface-2: 17.2, 15.9, 14.5 and 15.3, 13.8, 11.8. Muted on the same three: 6.0, 5.6, 5.1 and 7.5, 6.7, 5.8
(the lowest is the town line on the highlighted option, light). Error text on bg and surface: 6.5 and 6.0,
7.2 and 6.5. Links and Retry on bg and surface: 6.1 and 5.6, 8.0 and 7.2. Non-text: the box outline on bg
3.75:1 light and 4.15:1 dark; the focus ring on bg 6.1 and 8.0, and on the highlighted option 5.1 and 6.2.
The outline is at least 3.16:1 on `--wt-surface` and `--wt-surface-2` as well, so the box can sit on a panel.

## Keyboard

| Key | What happens |
|---|---|
| Typing | After three characters and a pause, suggestions load |
| Down Arrow, Up Arrow | Open the list if closed, then move through it, wrapping at the ends |
| Enter | Choose the highlighted option; with the list open and none highlighted, nothing; with the list closed, the form submits as usual |
| Escape | Close the popup, whether it holds the list or a message (a search still out is cancelled); if already closed, clear the typed text |
| Tab | Close the list and move on; with a failure message showing, go to Retry first |
| Shift+Tab | Close the list and move back |
| Enter, Space (on Retry) | Search again; focus returns to the box |
| Escape (on Retry) | Close the message and return to the box |

Home and End are not taken over: in the box they move the caret.

## Accessibility notes

- **Roles.** The input is `role="combobox"` with `aria-autocomplete="list"`, `aria-controls` the listbox
  and `aria-expanded`; options are `role="option"` with `aria-selected` on the highlighted one only.
- **Names.** A visible label on every field; the listbox is named "Address suggestions". The confirmed
  address is an `<address>` named by its heading.
- **Live region.** One polite status says how many suggestions arrived, that nothing was found, that the
  search is down, which address was chosen, and how many problems a manual form has. It is emptied and then
  refilled so an identical message is read again.
- **Error text.** Errors are text with an icon, never colour alone, and the message is first in
  `aria-describedby` so it is read before the hint.
- **Autofill.** The manual fields use `address-line1`, `address-line2`, `address-level2` and `postal-code`.
  The search box has `autocomplete="off"` so the browser's own list does not cover ours.
- **Focus.** Clicking a suggestion never moves focus out of the box (the list swallows mouse-down). The
  highlighted option shows a focus ring only after a key press, so hovering does not look like a keyboard
  position.
- **Touch.** 44px boxes and options on narrow or coarse screens, and 16px text so iOS does not zoom. Retry sits inside a sentence: its box is 44px by 44px and negative margins give the extra space back, so the sentence sets the same as before; the "Search again" and "Edit details" links stay 32px.
- **Motion.** The spinner stops under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens; if your page already defines the `--wt-*` properties, delete the three token rules and
   keep the rest.
2. Copy the sprite and the `div.wt-addr` between `<!-- component: start -->` and `<!-- component: end -->`.
   Give the input, label and listbox ids that no other copy on the page uses.
3. Copy the behaviour `<script>` between its component fences. It finds every `[data-wt-address]` on load
   and defines no globals.
4. Give it somewhere to search. The component makes no request; you give it a function:

```js
const wire = () => {
  const field = document.querySelector("[data-wt-address]").wtAddress;
  field.provider = async (query, { signal }) => {
    const res = await fetch(`/api/addresses?q=${encodeURIComponent(query)}`, { signal });
    if (!res.ok) throw new Error(`Address service answered ${res.status}`);
    const rows = await res.json();
    return rows.map((r) => ({ line1: r.line1, line2: r.line2 || "", town: r.town, postcode: r.postcode }));
  };
};
// The component starts on DOMContentLoaded when the page is still loading; wait for it.
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
else wire();
```

   Reject (or throw) for an outage; return `[]` for no matches. Pass `signal` to `fetch` so a superseded
   search is cancelled; if your function ignores it, late answers are still dropped.
5. Call `validate()` when the form submits. The component does not hook the form, so you decide when a
   missing address is an error:

```js
form.addEventListener("submit", (e) => {
  if (!form.querySelector("[data-wt-address]").wtAddress.validate()) e.preventDefault();
});
```

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-name="delivery"` | Prefix for the hidden inputs: `delivery_line1`, `_line2`, `_town`, `_postcode`, `_country` |
| `data-required="Message"` | The text `validate()` shows when no address is held |
| `disabled` on the input | Disabled state (also set `disabled` on the link buttons) |

The root gets a `wtAddress` property: `provider` (set it), `value` (a copy of the held address or null),
`search(text)` (type and search now; returns a promise), `choose(index)`, `validate({ focus })`,
`setMode("search" | "selected" | "manual")`, `open()`, `close()`, `setError(text)`, `clearError()`. It
dispatches a bubbling `wt-address` event after a choice or a valid manual address, with `detail`
`{ line1, line2, town, postcode, country, source }` where `source` is `"search"` or `"manual"`.

## Real providers

The demo list is invented and the component stays offline, so nothing here checks an address against the
Royal Mail file or any other source. If you connect a service, read its terms first: address datasets are
commonly licensed, some require an attribution line or a logo beside the results, some forbid caching or
storing what they return, and every keystroke you send is personal data that your privacy notice should
cover. Searching only after three characters and a pause keeps the request count down.

## Known limits

- UK only: the postcode pattern, the "Country: United Kingdom" line and the labels are fixed. There is no
  country selector.
- The provider returns lines of text. There is no place id and no second "details" request, so a provider
  that needs one has to resolve it inside your function.
- The hidden inputs follow what is typed in the manual form, complete or not. Call `validate()` before you
  trust them.
- The popup opens downward only; near the bottom of the window it can run off the screen instead of
  flipping up.
- The postcode check is a shape check (for example `LS6 1QT`), not proof that the postcode exists.
- At most eight suggestions are shown, and results are not ranked or cached by the component.
- Right-to-left layouts have not been checked.
- Tested with keyboard, mouse, emulated touch, timing-controlled slow and failing providers, and
  DOM-state assertions in Chromium (78 checks, `misc/screenshots/components/address-autocomplete/test.mjs`);
  not tested with VoiceOver, NVDA or JAWS, or in Safari or Firefox.
