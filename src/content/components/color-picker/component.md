# Colour picker

## Behaviour

**Pattern:** no APG pattern covers a two-dimensional colour area; the closest are the APG Slider, the APG
Radio Group and, for the popover, a non-modal Dialog. The hue slider is a native `<input type="range">`.
The saturation and brightness area is two native range inputs laid invisibly over one drawn square, so a
screen reader finds two named sliders ("Saturation", "Brightness") and the mouse and touch work on the
square. The presets are a native radio group. The popover is a button that opens a dialog.

**Must work:**

- **Area.** Left and Right Arrow change saturation by 1, Up and Down change brightness by 1; with Shift
  the step is 10. Page Up and Page Down change brightness by 10. Home and End set saturation to 0 and
  100. Values stop at the ends. One Tab stop for the pair; brightness is reachable by screen reader
  navigation but is not a second Tab stop.
- **Pointer and touch.** Pressing the area sets the colour under the pointer and focuses the area.
  Dragging follows the pointer, and beyond the edge clamps to the edge. Touch does not scroll the page
  while it is on the area.
- **Hue.** A slider from 0 to 360 with a spectrum track. Arrow keys move 1 degree, Shift or Page Up and
  Page Down 10, Home 0, End 360.
- **Hex.** A full six-digit value applies as you type without rewriting your text. Enter or leaving the
  field applies the value and tidies it to `#RRGGBB`; three digits expand (`abc` is `#AABBCC`); spaces and
  case are ignored. Anything else shows a message tied to the field and keeps the last good colour.
  Escape puts the last colour back.
- **Grey keeps its hue.** A grey or black has no hue, so choosing one leaves the hue slider where it was,
  and adding saturation back returns to the same hue instead of jumping to red.
- **Contrast readout.** Two lines say how white text and dark text read on the colour, as a WCAG ratio
  and a verdict: passes AAA, passes AA, large text only, fails. Ratios are cut, not rounded, so 4.496 never
  reads as 4.50.
- **Presets.** Twelve swatches in one radio group. Arrow keys move and choose. The one that matches the
  value shows a tick and a ring; a colour that is not a preset ticks none.
- **Popover (optional).** A button showing the colour and its hex opens the panel with focus in the area.
  Escape closes it and returns to the button; so do a click elsewhere and tabbing out. Escape in the hex
  field first only takes the typing back.
- **Form.** The value posts as `#RRGGBB` under the field's name. Without script, the browser's own colour
  input stays and works.
- Events: `wt-input` while the colour moves, `wt-change` when it settles; disabled; 44px targets and 16px
  text on narrow or touch screens; dark mode; reduced motion.

## What it is

A colour field that lets people see what they are choosing: a saturation and brightness area, a hue
slider, a hex box, presets, and a readout of how legible white and dark text would be on the result.
Plain JavaScript, no dependencies, no network requests; the icons are inline SVG from Tabler. The markup
you write is one label and one `<input type="color">`; script builds the rest.

## When to use it, and when not

Use it for a brand or accent colour in settings, a theme editor, a label or tag colour, or a chart series.

Do not use it when:

- The choices are a handful of fixed colours. Show the swatches alone as a radio group; the area and hue
  are noise.
- You need transparency, a gradient, or a colour in another space (HSL numbers, CMYK, wide-gamut). This
  edits sRGB hex only.
- The browser's own picker is enough and you do not care how it looks. A bare `<input type="color">` costs
  nothing and is what this falls back to.
- You need to grab a colour from the screen. There is no eyedropper here.

## Anatomy

Script writes this from your label and native input.

```
Brand colour                              .wt-cp__label (yours)
[ chip  #1F5FBF  v ]                      .wt-cp__trigger   (popover only)
+-- panel (role=dialog in a popover) ----+   .wt-cp__panel
| [ area: saturation / brightness     ]  |   .wt-cp__area  > two range inputs + .wt-cp__thumb
| ====o=============== hue              |   .wt-cp__hue   (input type=range)
| [chip]  Hex  [ #1F5FBF           ]     |   .wt-cp__hex, .wt-cp__error
| Aa  White text 6.09:1, passes AA       |   .wt-cp__contrast
| Aa  Dark text 2.82:1, fails            |
| Presets  (o)(o)(o)(o)(o)(o)(o)         |   .wt-cp__presets  (radio group)
+----------------------------------------+
(hidden input, name from the native one)
(status region)                               role=status
```

Inline, the same panel sits under the label with no button, and the root is a group named by the label.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Default | Chosen colour in the area, hue, hex, readout; matching preset ticked | Sliders have values; one radio checked |
| Focus in the area | A ring around the area and a larger thumb | `:focus-visible` on the range inputs |
| Dragging | The thumb follows the pointer | `wt-input` events, one `wt-change` on release |
| Light colour, dark colour | The readout flips between pass and fail | Text in the list: ratio and verdict |
| Grey | Thumb on the left edge, hue slider unmoved | Saturation 0 |
| Invalid hex | Red outline and a message; last colour stays | `aria-invalid`, message in `aria-describedby`, announced |
| Preset chosen | Tick and ring on the swatch | Radio checked, named "Name, #hex" |
| Disabled | Panel dimmed, nothing focusable, nothing posted | Native `disabled` on every control, including the hidden output that carries the value |
| Popover closed, open | A button with the colour and hex; or the panel under it | `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` |
| Narrow container | Presets wrap, nothing overflows | Same markup |

## Tokens it reads

`--wt-bg` (panel, boxes), `--wt-text`, `--wt-muted` (legend, readout, chevron), `--wt-border` (panel edge),
`--wt-border-strong` (outline of the area, hue track, chips, swatches, hex and button), `--wt-danger`
(error and failing readout lines), `--wt-focus`, `--wt-surface` (disabled field), `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-font-mono`, `--wt-space`, `--wt-duration`. The popover shadow is
`--wt-text` at 14% through `color-mix()`. The area, hue track and thumbs draw colours, not tokens; they use
`--wt-cp-h`, `--wt-cp-s`, `--wt-cp-v` and `--wt-cp-color`, which script sets on the root.

Contrast was checked for every token pair used, light then dark. Text on bg 17.2 and 15.3; muted on bg
6.0 and 7.5; danger on bg 6.5 and 7.2; the outlines (`--wt-border-strong` on bg) 3.75 and 4.15; the focus
ring on bg 6.1 and 8.0; the disabled hex field, muted on surface, 5.6 and 6.7. The outline is at
least 3.16:1 on `--wt-surface` and `--wt-surface-2` too, so the picker can sit on a panel. Two things are not a
token pair: the thumbs are a white ring inside a dark ring, which separates from any colour under them, and
the tick on a swatch is white or `#1A1B1E`, whichever reads better on that swatch. Measured on the twelve presets, the best of the two is 4.29:1 on Ember (`#D9541E`, the weakest), 4.65:1 on Moss, and 5.31:1 or more on the other ten (ratios cut, not rounded).
The readout compares against pure white and `#1A1B1E`, the Plain Stock ink, not against your page.

## Keyboard

| Key | What happens |
|---|---|
| Tab | Area, hue, hex field, the presets (one stop on the checked one); with a popover, the button first |
| Left, Right Arrow (area) | Saturation 1 less or more; with Shift, 10 |
| Up, Down Arrow (area) | Brightness 1 more or less; with Shift, 10 |
| Page Up, Page Down (area) | Brightness 10 more or less |
| Home, End (area) | Saturation 0 or 100 |
| Left, Right Arrow (hue) | 1 degree; with Shift, 10 |
| Page Up, Page Down (hue) | 10 degrees |
| Home, End (hue) | 0 or 360 |
| Enter (hex field) | Apply the text; does not submit the form |
| Escape (hex field) | Put the last colour back; a second Escape closes a popover |
| Arrow keys (presets) | Move to the next or previous swatch and choose it |
| Enter, Space (button) | Open the popover with focus in the area |
| Escape (popover) | Close it and return to the button |

## Accessibility notes

- **Roles.** Saturation, brightness and hue are `input type="range"` with names. Brightness is
  `aria-orientation="vertical"`. The presets are a `radiogroup` of native radios named like "Brick,
  #B3261E". The popover button has `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`; the panel
  is a dialog named "Choose a colour". Inline, the root is a group named by your label.
- **The area for a screen reader.** The two sliders are real, so a person can read and set each value;
  the square is only the picture and the mouse target. The area has a hint, read with the slider: arrow
  keys change saturation and brightness, Shift for larger steps. Each slider carries `aria-valuetext`, kept
  in step on every change: "Saturation 84%, brightness 76%" on the area, "216 degrees" on hue, so a screen
  reader does not read a bare "84".
- **Live region.** One polite status says "Colour #RRGGBB" half a second after the last change, and reads
  the hex error. It is emptied and refilled so a repeat is read again.
- **Not colour alone.** The readout is words and numbers. A failing line is red and says "fails". A chosen
  preset has a tick and a ring. The invalid hex has an icon and a message.
- **Focus.** The ring around the area is `--wt-focus` on the page background, never over the colours. A
  mouse press does not draw it; a key press does.
- **Touch.** The area sets `touch-action: none` so dragging does not scroll the page. Targets are 44px on
  coarse pointers and narrow screens; the hex field is 16px so iOS does not zoom.
- **Motion.** Only the border colour eases, over `--wt-duration`, which is 0 under reduced motion.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens; if your page defines the `--wt-*` properties, delete the three token rules and keep
   the rest.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: a label and a native
   colour input inside `div.wt-cp[data-wt-colour]`. Give the label an id and point the input's
   `aria-labelledby` at it. Add `data-popover` for the button-and-popover form.
3. Copy the behaviour `<script>`. It finds every `[data-wt-colour]` on load and defines no globals.

```html
<div class="wt-cp" data-wt-colour data-popover>
  <span class="wt-cp__label" id="brand-label">Brand colour</span>
  <input class="wt-cp__native" type="color" name="brand" value="#1F5FBF" aria-labelledby="brand-label">
</div>
```

| Attribute | Meaning |
|---|---|
| `name`, `value`, `disabled` on the native input | Carried over to the hidden input that posts the value, and the starting colour |
| `data-popover` on the root | Show a button that opens the panel, instead of the panel inline |
| `data-presets="Harbour:#1F5FBF,Fjord:#0E7490"` | Replace the twelve presets; names are used in the accessible names |

The root gets a `wtColour` property: `value` (read or set; setting fires no event and ignores text that is
not a colour), `enter(text)` (type into the hex field and press Enter; returns whether it was a colour),
`open({ focus })` and `close({ restoreFocus })` for a popover. It dispatches bubbling `wt-input` (every
movement) and `wt-change` (when it settles: pointer released, a key press, a hex applied, a preset chosen)
events, each with `detail.value` as `#RRGGBB`.

## Known limits

- Hex only: no alpha, no HSL or RGB number fields, no gradients, no wide-gamut colour. sRGB throughout.
- No eyedropper. The browser's `EyeDropper` is not wired up.
- The readout is a WCAG 2 ratio against white and `#1A1B1E`, not APCA, and not against your own
  background. It answers "can this colour carry text", not "is my page accessible".
- The popover opens downward only, as wide as 288px. It does not flip or reposition at the screen edge
  (on a 360px phone it fits when the field sits at the left), and it is not modal: focus is not trapped.
- Moving brightness with the Up and Down keys while the Saturation slider has focus is the one place the
  keys do not match the slider's own meaning; it is deliberate, so the arrows match what is drawn.
- The hue thumb and track are styled for Firefox too, but only Chromium was checked.
- Recent colours and saved palettes are not included; they need storage and a policy for it.
- Tested with keyboard, mouse, emulated touch and DOM-state assertions in Chromium (116 checks,
  `misc/screenshots/components/color-picker/test.mjs`); not tested with VoiceOver, NVDA, JAWS or TalkBack,
  or in Safari or Firefox.
