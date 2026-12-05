# Password field with strength meter

## Behaviour

**Pattern:** no APG pattern covers a password field. The nearest is the Toggle Button pattern for the
show and hide control (`aria-pressed`, one constant label), sitting next to a plain text input.
Strength is advice, not a value in a range, so the Meter pattern is not used; the word is plain text.

**Must work:**

- A masked input with a button that shows and hides the text. The button's name never changes
  ("Show password"); `aria-pressed` carries the state. Focus stays on the button, the selection or caret
  in the field survives the switch (checked after a mouse click and after Tab then Enter), and the field
  returns to masked when its form is submitted.
- A strength meter of four segments and a word (Too weak, Weak, Good, Strong), recomputed on every key.
  The word is announced in a polite status region only after 700ms of quiet and only when it changes.
- A checklist of rules (length, not common, not your name or email) that stays neutral while typing and
  turns red with a cross only after a failed submit, then clears live as the rules pass.
- One line of feedback that names the most useful fix, not a list.
- A Caps Lock warning while the key is on, announced once, cleared on blur.
- Paste is never blocked. `autocomplete="new-password"` for sign-up, `current-password` for sign-in.
- Error, disabled, long content, narrow container and a sign-in variant with no meter.

## What it is

A single password input with a reveal button, a four step strength meter and a live checklist of the
rules the password must meet. The rules gate the form; the meter only advises, so a long passphrase of
plain lowercase words can be accepted and still read "Weak". Plain JavaScript, no dependencies, no
network requests.

## When to use it, and when not

Use it on sign-up and change-password forms, where the person is choosing a new password and needs to
know what is expected before they submit.

Do not use it when:

- The person is entering an existing password. Use the sign-in variant (no meter, no rules, only the
  reveal button and `autocomplete="current-password"`).
- The password is only a stand-in for a stronger factor. Prefer passkeys or a magic link and do not
  collect a password at all.
- You need a verdict you can trust against real attackers. The bundled estimator is a short heuristic
  (see Known limits); it gives honest guidance, not a security guarantee.

## Anatomy

```
Label                                      .wt-pw__label   (<label for>)
Hint                                       .wt-pw__hint    (optional, in aria-describedby)
┌ Field ──────────────────────────────┐
│ ••••••••••••                    (eye)│    .wt-pw__input, .wt-pw__toggle (aria-pressed)
└─────────────────────────────────────┘
⇧ Caps Lock is on.                         .wt-pw__caps    (hidden until needed)
▬▬▬ ▬▬▬ ▬▬▬ ▬▬▬            Strength: Good   .wt-pw__bar (aria-hidden), .wt-pw__strength
One line of feedback.                      .wt-pw__feedback
✓ At least 12 characters                   .wt-pw__rules > .wt-pw__rule[data-rule][data-state]
○ Not a common password
✕ Does not contain your name or email
⚠ Use at least 12 characters.              .wt-pw__error   (after a failed submit)
(visually hidden status region)            role=status
```

- The eye icons are two inline SVGs from one hidden sprite; CSS shows the right one from `aria-pressed`.
- Each rule has a shape as well as a colour: a hollow circle (not checked yet), a tick (met), a cross
  (failed after submit). Visually hidden text says "met" or "not met".
- The meter bar is `aria-hidden`; the word beside it is the accessible form of the same information.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Grey bar, no word, rules as hollow circles | `data-level="0"` on the root; rules `data-state="pending"` |
| Typing | Bar fills to the level, word and one line of feedback appear | Status region says "Password strength: Weak." after a pause |
| Too weak, Weak | One segment in danger, two in warning | The word, not the colour, is the information |
| Good, Strong | Three or four segments in success | |
| Revealed | Text in the fixed-width face, eye struck through | `type="text"`, `aria-pressed="true"` |
| Caps Lock on | Warning under the field | Announced once; its id is in `aria-describedby` only while it shows |
| Error | Danger border, failing rules red with a cross, message under the list | `aria-invalid="true"`, error id first in `aria-describedby`; clears live |
| Disabled | Surface background, muted text, no reveal button | Native `disabled` |
| Long content | The text scrolls inside the field, clear of the button | |
| No meter (sign in) | Field and button only | |
| Narrow | 44px field and 36px button under 560px or on touch screens | |

## Tokens it reads

`--wt-bg` (field), `--wt-surface` (disabled field), `--wt-surface-2` (button hover), `--wt-text`,
`--wt-muted` (hint, placeholder, unmet rules, icon), `--wt-border` (unfilled segments),
`--wt-border-strong` (field border), `--wt-danger` (error border, error text, level 1), `--wt-warning`
(Caps Lock note, level 2), `--wt-success` (met rules, levels 3 and 4), `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-font-mono` (revealed text), `--wt-space`, `--wt-duration`.

Contrast was checked for every pair used, in both themes: text on bg (15.3:1 or more), muted on bg,
surface and surface-2 (5.1:1 or more), danger and warning on bg (5.9:1 or more), success on bg
(5.3:1), field border on bg (3.75:1 light, 4.15:1 dark), focus ring on bg (6.1:1 or more). The unfilled
segments use `--wt-border`, which is below 3:1 on purpose: the word carries the meaning, so the bar is
decoration.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab | Field | Moves to the show and hide button, then on |
| Enter or Space | Button | Shows or hides the password; focus stays on the button |
| Enter | Field | Submits the form (the field adds no handling of its own) |
| Any key | Field | Updates the meter and the checklist; Caps Lock is read from the key event |

Nothing is trapped and no custom shortcuts are added: a password manager's own shortcuts keep working.

## Accessibility notes

- **Names.** The input is named by its `<label for>`. The button is named "Show password" by visually
  hidden text and keeps that name in both states; `aria-pressed` says whether it is on. Changing the
  name and also setting `aria-pressed` makes screen readers say "Hide password, pressed", which is wrong.
- **Descriptions.** The hint is always in `aria-describedby`; the Caps Lock note is added only while it
  shows, so the description never ends with "Caps Lock is on." when it is off. On error the error id
  is put first and removed again when the error clears.
- **Selection.** Changing the input type clears its selection, and Chromium only takes a new one at once
  when the field has focus. On a mouse click on a fine-pointer device the field therefore takes focus for
  a moment and the button gets it back, which fires `focus`, `blur`, `focusin` and `focusout` on the
  field; validate-on-blur code in a host page sees them. From the keyboard, and on touch screens, no
  focus events fire and the range is put back a frame later (never over a field that was typed into).
- **Live region.** One polite `role=status` region per field. It announces the strength word after 700ms
  without typing, only when the word changed, and "Caps Lock is on." once. The region is emptied and
  refilled after 60ms so an identical message is read again when it should be.
- **Rules.** The list has an `aria-label`. Each item ends with hidden text, ": met" or ": not met", so
  the state is not carried by an icon alone.
- **Colour.** Every colour has a second cue: the word for strength, the icon shape for rules.
- **Autofill.** Nothing blocks paste, drop or browser suggestions. `autocapitalize`, `autocorrect` and
  `spellcheck` are off so the keyboard does not change what was typed.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own, for example `--wt-accent: var(--brand-600)`), delete the three token rules and keep the rest.
   Set `--wt-font: inherit` to take your page's typeface.
2. Copy the `<svg class="wt-pw__sprite">` block once per page (it holds the icons), then one `.wt-pw`
   block between `<!-- component: start -->` and `<!-- component: end -->` for each field. Give each one
   unique ids: the input id is used by `for`, `aria-controls` and `aria-describedby`; the caps and error
   ids are referenced from `aria-describedby`. To drop a rule, delete its `<li>`; to drop the meter and
   rules entirely, delete the meter, feedback and list (the sign-in variant in the specimen is the
   template).
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-password]` on
   load and defines no globals.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-min="12"` | Minimum length; the length rule's text is written from it |
| `data-context="maren,holt"` | Extra words the password must not contain (3 or more characters) |
| `data-context-from="#email"` | Selector of an input whose local part is also treated as context, live |
| `data-revealed`, `data-demo-caps`, `data-demo-error` | Start in that state (used by the specimen) |

The root gets a `wtPassword` property: `value`, `strength` (`{ level, word }`), `reveal(bool)`,
`validate()` (returns true when every rule is met and shows the error if not), `setError(text)`,
`clearError()`. It dispatches a bubbling `wt-change` event with `detail: { level, word, valid }` on
every input.

## Moving to a real estimator

`estimate(password, contextTokens)` in the script is a stand-in: length bands, a variety point, a
penalty for repeats, keyboard runs, "season plus year" and thin character sets (only below 20
characters, so a long passphrase never scores lower as it grows), and a short list of
common passwords with the usual substitutions undone. To use a proper library, replace the body so it
returns `{ level: 0 to 4, feedback, common, context }`:

- zxcvbn-ts maps directly: `score` (0 to 4) becomes `level` (add 1 for non-empty input), its
  `feedback.warning` becomes `feedback`, and `context` goes in as `userInputs`.
- For breached passwords, add an asynchronous rule that sends the first five characters of the SHA-1
  to a range endpoint (k-anonymity) and call `render()` when it returns. The server must repeat the
  check; the browser is advice only.

## Known limits

- The common password list is 45 entries, enough for the specimen and nothing more. It is not a
  breach check.
- The estimator does not know about dictionary words beyond that list, so "correct horse battery staple"
  scores Strong although it is a famous example.
- Caps Lock detection uses `KeyboardEvent.getModifierState`, which fires only when a key is pressed:
  the warning appears on the first keystroke, not when the field is focused.
- Browsers differ on whether they report Caps Lock on the Caps Lock key itself; the next keystroke
  corrects it.
- The reveal button does not auto-hide on blur or after a timeout. Add that if your threat model needs it.
- Tested with keyboard and DOM-state assertions in Chromium; not tested by hand with VoiceOver, NVDA
  or JAWS.
