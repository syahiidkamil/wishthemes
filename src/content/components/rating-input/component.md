# Rating input

## Behaviour

**Pattern:** WAI-ARIA APG Radio Group. The stars are a `<fieldset role="radiogroup">` of native radio
buttons with the stars drawn over them, so the arrow keys, the form value and the screen reader
announcements ("3 stars, radio button, 3 of 5") come from the browser. The read-only average is not a
control: it is `role="img"` with a text alternative.

**Must work:**

- One tab stop for the whole row, on the chosen star (or the first). Right and Down choose the next
  value, Left and Up the previous, wrapping at the ends; Space chooses the focused one. Selection follows
  focus.
- Hover previews a value in a lighter fill and shows its number; leaving the stars restores the chosen
  value. Click or tap chooses. Preview is never a choice.
- Half steps: ten radios behind five stars, each half a star wide, so the left half of a star is
  the half value and the arrow keys move by half a star.
- A Clear button that appears once something is chosen, returns focus to the first star, and announces
  "Rating cleared."
- Required with an error message (`aria-invalid`, message tied by `aria-describedby`), cleared when a
  star is chosen.
- A read-only display for averages: partial fill to any decimal (4.3 fills three tenths of the fifth
  star), the number, the count, and one sentence as its accessible name ("Rated 4.3 out of 5, from 218
  reviews"). A zero count reads "No ratings yet".
- Three sizes from one variable, a scale of any length (5 and 10 shown), disabled, and a touch layout
  with 40px stars.

## What it is

A row of stars that records a rating and can show one. The same drawing serves both jobs: with radios
behind it, it is an input; without them, it is a display of an average. Plain JavaScript, no
dependencies, no network requests; the stars are inline SVG from Tabler, not characters or emoji.

## When to use it, and when not

Use it for a quick, low-stakes opinion on one thing: a recipe, an article, a support chat, a seller.

Do not use it when:

- The question is "was this helpful" (two choices) or "how likely are you to recommend" (a 0 to 10
  score with its own scale). Use a segmented control or a labelled numeric scale.
- The rating needs words to be meaningful. Five unlabelled stars mean different things to different
  people; if it matters, label the ends ("Poor", "Excellent") or the steps.
- You want to show a distribution (how many people gave five stars). Use a bar breakdown beside the
  average, not stars.
- A single star toggles something ("favourite"). That is a toggle button with `aria-pressed`.

## Anatomy

```
Legend                                    .wt-rate__legend
[*][*][*][*][ ]  4   Clear                .wt-rate__stars  .wt-rate__value  .wt-rate__clear
 ^ outline row (track), filled row (fill, cut at the value), radios over both (hits)
(error under the stars)                   .wt-rate__error
(status region)                           role=status
```

- `.wt-rate__stars` is `max` times the star size wide. The `.wt-rate__fill` row inside it has
  `width: calc(var(--v) * var(--wt-rate-size))`, which is what makes partial stars exact.
- `.wt-rate__hits` holds one `<label class="wt-rate__hit">` per value, each with a transparent radio
  covering it and a hidden name ("3.5 stars"). They sit over the drawing and take every press.
- Script draws the stars (two rows of `<svg><use>`), so with script off the control still works as a
  radio group but is invisible. The sprite symbol is copied once per page.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Unrated | Outline stars, no number | No radio checked |
| Rated | Filled stars to the value, the number | A radio checked |
| Hover preview | Lighter fill, the hovered number | No change to the form |
| Focus | 2px ring around the stars | `:focus-visible` |
| Half step | A half-filled star | Radio value ends in .5 |
| Required, empty | Red outline and a message | `aria-invalid="true"`, error in `aria-describedby` |
| Disabled | Grey fill, `not-allowed` cursor | Native `disabled`, out of the tab order |
| Average (display) | Partial fill, number, count | `role="img"` and one `aria-label` |
| No ratings | Empty stars and "No ratings yet" | `aria-label="No ratings yet"` |
| Large, small | 32px or 16px stars | `--wt-rate-size` |
| Touch | 40px stars (26px small) | `(pointer: coarse)` |
| Container too narrow | Stars shrink so the whole row fits (never below 12px); the number wraps below | `--wt-rate-fit`, set by the script from the width it has |

## Tokens it reads

`--wt-bg` (preview mix), `--wt-text` (number), `--wt-muted` (count), `--wt-border-strong` (outline and
the disabled fill), `--wt-accent` (filled stars and Clear), `--wt-danger` (error), `--wt-focus`,
`--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The preview fill is `--wt-accent` mixed
with `--wt-bg` using `color-mix()`. `--wt-rate-size` sets the star size (24px by default).

Contrast was checked for every pair used, in both themes: the outline on bg (3.75:1 light, 4.15:1 dark),
the filled stars on bg (6.1:1 or more), the error outline and message on bg (6.5:1 or more), the number
and count on bg (6.0:1 or more), the Clear link on bg (6.1:1 or more), focus ring on bg (6.1:1 or more).
The preview fill is lighter than the chosen one but keeps the accent outline, which is what carries the
3:1.

## Keyboard

| Key | What happens |
|---|---|
| Tab | Moves to the chosen star (or the first), then to Clear when shown |
| Right Arrow, Down Arrow | Choose the next value, wrapping from the last to the first |
| Left Arrow, Up Arrow | Choose the previous value, wrapping from the first to the last |
| Space | Choose the focused value if it is not chosen |
| Enter, Space (on Clear) | Clear the rating and move focus to the first star |

Disabled radios are skipped. Home and End are not defined for native radios.

## Accessibility notes

- **Roles.** `role="radiogroup"` on the fieldset (so `aria-invalid` is allowed), named by the legend;
  each star is a radio named "N stars". The average is `role="img"`.
- **Names.** Say what is rated in the legend ("Taste", "Your rating"). The drawn stars and the number are
  `aria-hidden`; the radios carry all the information.
- **Unique `name`.** Every instance needs its own radio `name`, or the browser merges groups.
- **Colour.** The value is shown by how many stars are filled and by the number, never by colour alone.
  The outline of an empty star is visible against the page.
- **Live region.** One polite status for "Rating cleared." and for the required message. Choosing a
  star is not announced by the component; the browser already announces the radio.
- **Touch.** Hover preview does not apply; a tap chooses. Half steps are a half star wide, 20px at the
  touch size, which is below the 44px guideline: prefer whole stars for touch audiences.
- **Narrow containers.** A row of `max` stars that is wider than its container shrinks its stars to
  fit (a ten-point row on touch is 260px at 26px a star, so in a 194px column it draws 19px stars). Below
  24px a star is under the WCAG 2.2 AA target-size minimum, so give a ten-point control a wide column on
  touch, or use five stars. The fill jumps to its new width rather than sliding.
- **Motion.** The fill eases over `--wt-duration`, which is 0ms under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own), delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your page's
   typeface.
2. Copy the `<svg class="wt-rate__sprite">` once per page. For an input, copy one `fieldset.wt-rate`
   between `<!-- component: start -->` and `<!-- component: end -->`; give the radios a `name` no other
   group uses and one `<label class="wt-rate__hit">` per value (ten radios at 0.5 steps for five stars). For an average, use
   `<div class="wt-rate wt-rate--display" data-wt-rating data-value="4.3" data-count="218"></div>` and
   nothing else; script writes the markup.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-rating]` on
   load and defines no globals.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-max="5"` | Number of stars (the sprite and the radios must match) |
| `data-clearable` | Show a Clear button once there is a rating |
| `data-required="Message"` | `validate()` fails with this message when nothing is chosen |
| `data-value`, `data-count` | For the display: the average and how many reviews it comes from |
| `data-error`, `data-demo-preview` | Start in that state (used by the specimen) |
| `disabled` on the fieldset | Disabled state |
| `wt-rate--sm`, `wt-rate--lg` | 16px or 32px stars |

The root gets a `wtRating` property: `value` (read or set; 0 is none), `validate()`, `setError(text)`,
`clearError()`. It dispatches a bubbling `wt-change` event with `detail.value` (a number, or null when
cleared) after every change.

## Known limits

- Right-to-left is not handled: the fill grows from the start side but the radio order and arrow
  direction are the browser's and have not been checked.
- The value cannot be unchosen by clicking the same star again, by design: that gesture is
  undiscoverable. Use Clear.
- A display value is not rounded for you. Pass 4.3, not 4.28571.
- Half-step targets are narrow on touch screens (see Accessibility).
- With script off the radios work but the stars are not drawn.
- Tested with keyboard, mouse, emulated touch and DOM-state assertions in Chromium; not tested by hand
  with VoiceOver, NVDA or JAWS.
