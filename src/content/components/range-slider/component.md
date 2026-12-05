# Slider and range input

## Behaviour

**Pattern:** WAI-ARIA APG Slider for one thumb and Multi-Thumb Slider for two. Each thumb is a
`role="slider"` element with its own value, limits and name.

**Must work:**

- `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext` on every thumb, kept current.
  In the dual slider each thumb's limits follow the other: the lower thumb's maximum is the upper value
  minus the minimum gap, and the upper thumb's minimum is the lower value plus the gap.
- Keys: Right and Up add a step, Left and Down subtract one (Left and Right swap in right-to-left),
  Page Up and Page Down move by a tenth of the range, Home and End go to the lowest and highest value
  that thumb may take.
- Pointer: drag a thumb (it never jumps when grabbed), or press the track to send the nearest thumb
  there and keep dragging. Touch works the same; vertical swipes still scroll the page.
- Thumbs never cross. When both sit on one value, a press on them waits for the first two pixels of
  movement and takes the upper thumb if you go right, the lower if you go left. At the minimum only the
  upper can move, at the maximum only the lower.
- Ticks at any spacing, scale labels that thin out to fit and stay inside the box, and a tooltip that
  shows on hover, keyboard focus and drag, always, or never.
- Values formatted with `Intl.NumberFormat` (currency, unit), a noun ("2 guests"), or a list of named
  steps whose names are the value a screen reader hears.
- Hidden inputs so a plain form post works, a disabled state, and `dir="rtl"`.

## What it is

A horizontal slider built from plain elements. One thumb picks a value; two pick a range. It snaps to a
step, shows its value in a tooltip, and tells assistive technology the same thing in words. Plain
JavaScript, no dependencies, no network requests.

## When to use it, and when not

Use it when an approximate value is enough and the feel of the control matters: price bands, volume,
quality settings, durations.

Do not use it when:

- People need an exact number such as a quantity or an amount. Use a number field, or pair the slider
  with one. A slider is hard to land on a precise value with a thumb.
- There are only two or three choices. Use a segmented control or radio buttons.
- The range is huge (a date over ten years). Dragging 1px would move months; use a date picker.
- The control must be vertical. This version is horizontal only.

## Anatomy

```
Label                                   Summary text            .wt-slider__label, .wt-slider__out (aria-hidden)
           [$180]  tooltip                                      .wt-slider__tip (aria-hidden)
 ----------(o)==========(o)------------                        .wt-slider__track > .wt-slider__range, thumbs
 |        |        |        |        |                          .wt-slider__ticks (aria-hidden)
$40      $180     $320     $460     $600                        .wt-slider__scale (aria-hidden)
```

- The **thumbs** are `div[role=slider][tabindex=0]`. A lone thumb is named by the visible label with
  `aria-labelledby`; two thumbs sit in a `role=group` named by the label and each has its own
  `aria-label` ("Minimum nightly rate", "Maximum nightly rate").
- The **summary** at the top right repeats the value for sighted people and is `aria-hidden`: a live
  summary would be read out at every frame of a drag.
- The **scale** and **ticks** are decoration. The values they show are already in `aria-valuetext`.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Rest | Accent filled range, white thumbs with an accent ring | `role=slider` with value, limits and text |
| Hover | A soft halo around the thumb, tooltip if enabled | |
| Focus | 2px focus ring offset by 2px, tooltip if enabled | `:focus-visible` only, so a mouse press does not leave a ring |
| Dragging | Halo, `grabbing` cursor, tooltip | Thumb gets focus; one `wt-change` on release |
| Minimum gap reached | The thumb stops against the other | Limits update on both thumbs |
| Thumbs together | The upper thumb draws over the lower | See the tie rule above |
| Labelled steps | Named stops under the track | `aria-valuetext` is the name |
| Disabled | Grey track and thumbs, no halo, not draggable | `aria-disabled="true"`, `tabindex="-1"` |
| Right to left | Track and keys mirrored | `getComputedStyle().direction` |
| Narrow | Scale labels thin out; the thumb target is 44px | |

## Tokens it reads

`--wt-bg` (thumb fill), `--wt-surface` (disabled thumb), `--wt-text` and `--wt-bg` (the tooltip is the
page colours swapped), `--wt-muted` (scale), `--wt-border` (disabled track), `--wt-border-strong`
(track, ticks, disabled range), `--wt-accent` (range, thumb ring, halo), `--wt-focus`, `--wt-radius-sm`,
`--wt-font`, `--wt-space`, `--wt-duration`. The halo and the tooltip shadow are mixed from tokens with
`color-mix()`. `--wt-slider-thumb` (20px, 24px on touch screens) sets the thumb size.

Contrast was checked for every pair used, in both themes: text on bg (15.3:1 or more), muted on bg
(6.0:1 or more), accent and focus on bg (6.1:1 or more), the track and ticks `--wt-border-strong` on
`--wt-bg` (3.75:1 light, 4.15:1 dark), and at least 3.17:1 on `--wt-surface` and `--wt-surface-2`, so the
slider can sit on a tinted panel as well.

## Keyboard

| Key | What happens |
|---|---|
| Right Arrow, Up Arrow | Increase by one step (Right decreases in right-to-left) |
| Left Arrow, Down Arrow | Decrease by one step |
| Page Up, Page Down | Move by `data-page`, default a tenth of the range rounded to a step |
| Home | Go to this thumb's lowest allowed value |
| End | Go to this thumb's highest allowed value |
| Tab | Next thumb, then the next control |

Modifier keys (Alt, Ctrl, Meta) are left alone so browser and screen reader commands still work.

## Accessibility notes

- **Roles.** `role=slider` on each thumb with `aria-valuenow` always inside `aria-valuemin` and
  `aria-valuemax`. No `aria-orientation` (horizontal is the default).
- **Names and values.** `aria-valuetext` carries the formatted value ("$180", "3 days", "High") so
  screen readers do not read a bare number.
- **Live regions.** None in the component. The demo form's result line is a polite status that updates
  only when a change is committed (a key press, or releasing the pointer), not on every drag frame.
  Listen to `wt-change` for that, and `wt-input` for per-frame updates.
- **Focus.** A pointer press focuses the thumb; focus is never lost during a drag. The most recently
  focused thumb is drawn on top, so two thumbs on one value can both be reached.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`; nothing else animates.
- **Touch.** `touch-action: pan-y` on the control, a 44px target around the thumb, and pointer capture
  so a drag that leaves the track keeps working. The target is the thumb's `::after` box: it is inset
  from inside the thumb's 2px border, so it is `-14px` around the 20px thumb and `-12px` around the 24px
  touch thumb. Both come to 44px, checked with a hit test 21.5px from the centre (inside) and 23px
  (outside). When two thumbs sit on one value the upper one covers the lower one's target.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own), delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your page's
   typeface.
2. Copy one `.wt-slider` block between `<!-- component: start -->` and `<!-- component: end -->`. Give
   the label a unique id and point each thumb's `aria-labelledby` (or `aria-label`) at it. For a single
   slider, use one thumb and no `role=group`; for a range, use two thumbs and the group.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-slider]` on
   load and defines no globals.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-min`, `data-max`, `data-step` | The range and the snap. Defaults 0, 100, 1 |
| `data-values="120,380"` | Initial value, or lower and upper values |
| `data-min-gap="30"` | Smallest distance between two thumbs (a multiple of the step) |
| `data-page="60"` | Page Up and Page Down distance |
| `data-currency="USD"`, `data-unit="day"`, `data-unit-display="long"` | Format values with `Intl.NumberFormat` |
| `data-noun="guest"`, `data-noun-plural="guests"` | Append a counted noun |
| `data-labels="Draft,Standard,High,Best"` | Named steps; min, max and step are derived |
| `data-locale="en-US"` | Locale for number formatting; defaults to en-US so output is predictable |
| `data-tick-step="140"`, `data-tick-labels` | Draw a tick every N and label it |
| `data-tooltip="active"` | `active` (default, on hover, focus and drag), `always`, or `off` |
| `data-name="rate"` | Hidden inputs `rate_min` and `rate_max` (or `rate` for one thumb) in `.wt-slider__values-out` |
| `data-disabled` | Disabled state |

The root gets a `wtSlider` property: `values` and `setValues(array)`. It dispatches bubbling
`wt-input` (every change) and `wt-change` (committed: each key press, or pointer release) events with
`detail.values`.

## Known limits

- Horizontal only. A vertical slider needs `aria-orientation="vertical"`, up and down arrows that
  agree with the visual direction, and a rotated layout; it is not built here.
- Values come in order from the lowest thumb to the highest. Two thumbs cannot swap places.
- `data-min-gap` should be a multiple of the step; otherwise a limit can fall between two steps.
- Scale labels are thinned by width only, not by meaning: the first and last always stay, the ones
  between are every second, third, and so on.
- A tooltip near the top of a clipped container is cut off; the component reserves 24px above the track
  for it but does not move it.
- Tested with keyboard, mouse and emulated touch input in Chromium, and DOM-state assertions; not
  tested by hand with VoiceOver, NVDA or JAWS.
