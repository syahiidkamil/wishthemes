# OTP input

A one-time code field: a row of slots, one per character, for the code a person gets by text message, email
or an authenticator app (or a short PIN). Underneath the slots is one real `<input>`, so typing, paste,
Backspace and selection behave as they do in any text field (autofill was simulated, and screen readers were
not tried: see Known limits). A full code is announced
to the form once, and the field has states for checking, a wrong code and an accepted code. Plain
JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern.** No APG pattern; the closest is a plain text input. The slots are decoration drawn from the
input's value and selection (the approach of the React `input-otp` library). The other common build, one
`<input>` per character that hands focus on, is not used: autofill and SMS suggestions put the whole code in
the first box, paste has to be split by hand, Backspace has to walk back across boxes, and a screen reader
meets six unnamed fields.

What must work:

- Typing fills the next slot. Anything the code does not allow is ignored: with `numeric` (the default)
  only 0-9, with `alphanumeric` letters and digits, upper-cased as typed. Full-width digits (`４８２`) are
  read as digits.
- The caret is always on one slot. On a filled slot its character is selected, so typing replaces it and
  moves to the next slot; on the first empty slot (the end of the code) typing appends. Arrow Left and
  Right choose the slot before or after, Home the first, End the end.
- Backspace and Delete remove the chosen character, or the last one at the end. The digits after a removed
  one close up (the value is a string, there are no holes).
- Paste takes the code out of what was copied: `482 913` and `482-913` become `482913`; in a longer message
  ("Your code is 482913. It expires in 10 minutes.") the run of exactly the right length is used; a piece
  of a code goes in at the caret; a whole code replaces what is there.
- Autofill (`autocomplete="one-time-code"`, which iOS and Android use to offer the code from a message) and
  any other multi-character insert go through the same rules.
- A key the code does not allow (a letter in a digit code, "-", a space) changes nothing: it does not delete
  the chosen digit. A caret that sits between digits, which Cmd+Left, Option+Left and Ctrl+A can leave behind,
  types over the digit after it, as a slot does; it never inserts and pushes the last digit off.
- A code that reaches full length fires `wt-complete` once. Changing a full code to another full code fires
  it again; typing more digits into a full code does nothing.
- Clicking a slot chooses it; clicking an empty slot goes to the first empty one; dragging from one slot
  to another chooses the characters between them.
- `validate()` checks the length and explains what is missing ("The code has 6 digits. You entered 3.").
- States for a page to drive: `setBusy` (read only while the server checks), `setError` (danger border and
  message; the whole code is selected so the next key starts over), `setSuccess` (success border, read
  only), `setDisabled`. Typing clears an error.

## When to use it, and when not

Use it for a short code that is read from another place and typed once: two-step sign-in, confirming a phone
number or email, a PIN, a gift or backup code of up to 12 characters.

Do not use it when:

- The code is long or free-form (a licence key, a recovery phrase). Use a single plain field with the
  right `autocomplete`.
- The person is more likely to follow a link than type a code. Offer the link and keep the field.
- You can use a passkey or an authenticator prompt instead of a typed code.

## Anatomy

```
Label                                  .wt-otp__label   (<label for>, written by you)
Hint                                   .wt-otp__hint    (optional, in aria-describedby)
┌───┐┌───┐┌───┐ ─ ┌───┐┌───┐┌───┐     .wt-otp__slots (aria-hidden): .wt-otp__slot, .wt-otp__sep
│ 4 ││ 8 ││ 2 │   │   ││   ││   │     the ring is on the slot that takes the next key
└───┘└───┘└───┘   └───┘└───┘└───┘
(the real input covers all of this, transparent)        .wt-otp__input
That code is not right. 2 tries left.                 .wt-otp__msg  (error, success or checking)
(visually hidden status region)                          .wt-otp__sr  role=status
```

You write the label, an optional hint and the `<input class="wt-otp__input">`. On load the script draws the
slots, moves the input over them, creates the message line and the status region, and derives every id from
the input's `id`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Empty slots; with focus, a ring and a bar on the first | |
| Partly typed | Characters in the first slots; the ring and bar on the next | |
| Chosen slot | Grey slot with a ring: its character will be replaced | selection range of one character |
| Complete | All slots full; the ring stays on the last | `wt-complete` |
| Checking | Muted characters, "Checking the code" under | `aria-busy`, read only, announced |
| Wrong code | Danger border, message with an icon; the whole code selected on focus | `aria-invalid`, message id first in `aria-describedby`, announced |
| Accepted | Success border, message with a check | read only, announced |
| Disabled | Surface fill, muted characters | Native `disabled` |
| Masked | Dots instead of characters | `type="password"` |
| Narrow | Slots give up width together (44px wanted); height stays 48px | |

## Tokens it reads

`--wt-bg` (slot), `--wt-surface` (disabled slot), `--wt-surface-2` (chosen slot), `--wt-text`, `--wt-muted`
(hint, checking text, disabled characters, separator), `--wt-border-strong` (slot border and separator),
`--wt-border` (disabled border), `--wt-danger`, `--wt-success`, `--wt-focus` (ring), `--wt-radius`,
`--wt-font`, `--wt-space`, `--wt-duration`. The accent is not used. The caret bar is a still 1px line (no
blinking), so there is nothing to switch off for reduced motion.

Contrast was measured from the rendered token values in both themes (the test script prints every pair):
text on bg 15.3:1 and on the chosen-slot grey 11.8:1 at the lowest; muted on bg 6.0:1 and on surface 5.6:1;
danger on bg 6.5:1; success on bg 5.3:1; slot border on bg 3.75:1 (light) and 4.15:1 (dark); focus ring on bg
6.1:1 and on the chosen-slot grey 5.1:1.

## Keyboard

| Key | What happens |
|---|---|
| Characters the code allows | Fill the chosen slot, or the next one at the end |
| Backspace / Delete | Remove the chosen character, or the last one at the end |
| Arrow Left / Arrow Right | Choose the slot before or after |
| Home / End | Choose the first slot / go to the end of the code |
| Shift + arrows, Ctrl or Cmd + A | The browser's own selection; the slots follow it |
| Ctrl or Cmd + V | Paste (see Behaviour) |
| Enter | Submits the form around it |
| Tab | Leaves the field |

## Accessibility notes

- **One field.** The control is a single `<input>`, named by its `<label for>` and described by the hint.
  The slots are `aria-hidden`; the screen reader reads the field's value and echoes each character as it is
  typed, as in any text field.
- **No hidden tricks.** The input is transparent (`color: transparent`), not `display: none` or
  `opacity: 0`, so it keeps focus, selection and touch targets. It is 16px so iOS does not zoom on focus.
- **Messages.** The message is the input's description (`aria-describedby`, first when there is one) and
  is also announced once through a polite status region, because focus does not move when it appears.
  Typing clears an error.
- **Focus ring.** 2px in `--wt-focus`, 2px away from the slot, on the slot that takes the next key (or on
  every chosen slot). No ring while the field does not have focus.
- **Autofill.** `autocomplete="one-time-code"`, `inputmode="numeric"` (or `text`), no `maxlength` (it would
  cut a pasted message before the code could be found). A masked field (`type="password"`) uses
  `autocomplete="off"` instead, so no code is offered into it. Autofill was simulated with a multi-character
  input event; no real SMS autofill was tried.
- **Touch.** Slots are 48px tall and 44px wide where there is room. Under 36px wide, use fewer slots or
  a wider container.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-otp` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-otp]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script.
4. Listen for `wt-complete` on the block (or a form around it) and send the code. Call `setBusy`, then
   `setError` or `setSuccess` with the answer.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-length="6"` | Number of slots, 3 to 12 (default 6) |
| `data-group="3"` | A separator after every 3 slots (default none) |
| `data-type="alphanumeric"` | Letters and digits, upper-cased (default `numeric`) |
| `data-masked` | A password field; slots show dots (for a PIN) |
| `data-name="code"` | Name of the input, for a form post |
| `data-required="Message"` | `validate()` says this when the field is empty (default "Enter the 6-digit code.") |
| `data-value="482"` | Start with this code |
| `data-error`, `data-success`, `data-busy` | Start in that state with that message (a server-rendered page, or the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtOtp` property for scripting: `value`, `complete`, `setValue(text)`, `focus()`,
`selectAll()`, `setDisabled(flag)`, `setError(text, { announce, replace })`, `setSuccess(text)`,
`setBusy(text)`, `clearError()`, `reset()`, `validate()`. It dispatches bubbling events: `wt-change` with
`detail.value` and `detail.complete`, and `wt-complete` with `detail.value`.

## Known limits

- Tested with keyboard, synthetic paste and DOM-state assertions in Chromium only. Autofill from a real
  SMS (iOS, Android), the Android WebOTP API and screen readers (VoiceOver, TalkBack, NVDA) were not tried.
  Browser autofill is covered by a multi-character input event, not by a real autofill.
- Touch long-press selection handles belong to the transparent text, which does not line up with the slots;
  taps are mapped to slots, drags and handles are not.
- A masked field is a `type="password"` input: password managers may still offer to fill it. A reveal
  toggle is not included.
- Alphanumeric paste takes the first run of exactly the right length that is set apart from other
  letters and digits, so a six-letter word before a six-character code ("VERIFY k7m4qx") would be taken
  as the code. Digits-only codes do not have this problem.
- Backspace on a chosen slot closes the code up; there is no way to leave a gap.
- Right-to-left layouts were not tested.
- The check of the code is the page's job; the specimen's pretend server (it accepts 482913) is not part of
  the component.
