# Signature pad

## Behaviour

**Pattern:** no APG pattern covers drawing. Drawing is a pointer gesture and cannot be made operable by
keyboard, so the component gives a second way to do the same job instead: **Type**, where the person types
their name and the pad draws it in a script style. That is the equivalent for keyboard and screen reader
users, and it is also what shows when script is off. Choosing the method is an APG Radio Group (Draw, Type);
the typed name is a plain text field; Undo and Clear are buttons.

**Must work:**

- **Draw.** Mouse, finger or pen on a pad with a signature line. A press and drag is a stroke; a tap is a
  dot; a right-click does nothing; a second finger during a stroke is ignored. A stroke that leaves the pad
  stops at its edge. Strokes are smoothed through their midpoints, and a pen's pressure sets how heavy a
  stroke is. Touch does not scroll the page while it is on the pad.
- **Undo and Clear.** Undo removes the last stroke, Clear removes everything. Both wait (disabled) until
  there is something to remove. When the button you are on disables itself, focus moves to the method
  group, never to nothing.
- **Type.** Choosing Type shows a Full name field and draws what is typed on the same pad, shrinking a long
  name to fit. The drawing is kept while you look at Type, and the name is kept while you look at Draw.
  Only the chosen method counts.
- **Method switch.** Left and Right Arrow switch between Draw and Type; Tab does not. Focus stays on the
  group when the method changes.
- **Required.** `validate()` shows a message when there is no signature, marks the method group (or the
  name field in Type) with `aria-invalid`, ties the message to it, moves focus there, and announces it.
  Signing or typing clears it.
- **Result.** A transparent PNG, 1200 by 480, in dark ink, from either method. The form gets it as one
  field, with the method as a second. A reset empties the pad.
- **Sharp.** The strokes are stored as points (in units of the pad's width), so the pad repaints crisply
  when it resizes or sits on a dense screen. They can be read out and put back.
- Disabled, dark mode, 44px targets on touch, reduced motion, and a plain name field when script is off.

## What it is

A field for a signature. Plain JavaScript on a `<canvas>`, no dependencies and no network requests; the
only icons are Tabler arrows and crosses drawn in inline SVG. The markup you write is a label and one text
input; script builds the method switch, the pad and the buttons around it, and moves your input under the
pad as the Type field.

## When to use it, and when not

Use it where a person confirms with a mark: accepting a delivery, a consent form, a permission slip, an
internal approval, a sign-off on a visit.

Do not use it when:

- You need a legally binding electronic signature. This captures an image. It does not identify anyone,
  record when or where it was made, seal the document, or keep an audit trail; those need a signing
  service and usually a lawyer.
- A checkbox saying "I agree" is enough. A drawn mark adds friction and proves nothing more.
- People will sign on small touch screens held in one hand while walking. The pad is a small target and
  the page cannot scroll under a finger that is on it.

## Anatomy

```
Signature                                 .wt-sig__label (yours)
Draw with a mouse... choose Type.         .wt-sig__hint
[ Draw | Type ]                           .wt-sig__modes  (radio group)
+----------------------------------------+
|                Sign here               |   .wt-sig__pad > canvas.wt-sig__canvas (role=img)
|  ------------------------------------  |   the line is drawn by the page and is not exported
+----------------------------------------+
Full name [ Mara Okonkwo ]  (Type only)   .wt-sig__type > your input (.wt-sig__native)
[ Undo ] [ Clear ]                        .wt-sig__btn
(error)                                   .wt-sig__error
(status region)                           role=status
```

The pad is always 5 wide by 2 high; the canvas carries that shape itself, so its drawing is never
stretched.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | The line and "Sign here"; Undo and Clear disabled | Canvas name "Signature pad, empty..." pointing to Type |
| Drawn | Strokes in dark ink; Undo and Clear on | Canvas name "Signature, drawn, N strokes" |
| Typed | The name in a script style on the pad; a Full name field | Canvas name "Signature, typed: Name" |
| Long name | The same, shrunk to fit | |
| Required, empty | Red pad border and a message | `aria-invalid` and `aria-describedby` on the method group |
| Disabled | Dimmed pad, nothing focusable | Native `disabled` on every control, nothing posted |
| Narrow container | The pad keeps its shape, the buttons wrap | Same markup |

## Tokens it reads

`--wt-bg`, `--wt-surface` (disabled controls), `--wt-surface-2` (the chosen method), `--wt-text`,
`--wt-muted`, `--wt-border-strong` (method switch, pad, buttons, name field), `--wt-danger`, `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

The pad is the one place that does not follow the theme. It is paper in both themes, with fixed colours:
ink `#14213D`, note text `#5F636B`, line `#80848C`, paper `#FFFFFF`. The reason is the export: the image
leaves as dark ink on a transparent background and will land on a white document, so what the person sees
must be dark on light even in dark mode.

Contrast was checked for every pair used, light then dark. Text on bg 17.2 and 15.3; muted on bg 6.0 and
7.5 (the hint and the unchosen method); the chosen method's text on surface-2 14.5 and 11.8; danger on bg
6.5 and 7.2; `--wt-border-strong` on bg 3.75 and 4.15; the focus ring on bg 6.1 and 8.0. On the paper: ink
15.97, note text 6.03, and the line 3.75 (a guide, not information). The outline is at least 3.16:1 on
`--wt-surface` and `--wt-surface-2` too, so the field can sit on a panel.

## Keyboard

| Key | What happens |
|---|---|
| Tab | The method group (one stop), then in Type the name field, then Undo and Clear when they are enabled |
| Left, Right Arrow | On the method group: choose Draw or Type |
| Typing | In Type: the pad redraws the name as you go |
| Enter, Space | On Undo: remove the last stroke. On Clear: empty the pad |
| Enter | In the name field: whatever Enter does in your form |

There is no key that draws. That is the reason Type exists.

## Accessibility notes

- **The pad is a picture with a name.** The canvas is `role="img"`; its name says what is on it ("Signature,
  drawn, 2 strokes", "Signature, typed: Mara Okonkwo", or that it is empty and that Type is the way for
  keyboard users). It is not focusable and has no keyboard handler, because nothing a keyboard could do
  there would be a signature.
- **Same job, second route.** Draw and Type produce the same image and the same form field, so someone who
  cannot draw loses nothing. The hint under the label says so.
- **Roles.** The field is a group named by your label; the method switch is a `radiogroup` of native
  radios named "Signature method"; Undo and Clear are buttons with text.
- **Errors.** The message sits under the field, is tied to the control that holds the problem, and is
  announced. It never relies on the red border.
- **Live region.** One polite status: "Signature captured. Undo removes the last stroke." on the first
  stroke, "Last stroke removed.", "Signature cleared.", and the required message.
- **Focus.** Controls that disable themselves hand focus to the method group. The method group is
  never skipped when everything else is disabled.
- **Touch.** The pad sets `touch-action: none` so a stroke does not scroll the page. Buttons and the method
  switch are 40 to 44px on touch; the name field is 16px so iOS does not zoom.
- **Motion.** Only the border colour and the method highlight ease, over `--wt-duration`, which is 0 under
  reduced motion.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens; if your page defines the `--wt-*` properties, delete the three token rules and keep
   the rest.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`, put it inside your
   `<form>`, and change the names.
3. Copy the behaviour `<script>`. It finds every `[data-wt-signature]` on load and defines no globals.

```html
<div class="wt-sig" data-wt-signature data-name="signature" data-required="Sign above, or choose Type and enter your name.">
  <label class="wt-sig__label" for="signer">Signature</label>
  <input class="wt-sig__native" id="signer" type="text" name="signer" autocomplete="name">
</div>
```

| Attribute | Meaning |
|---|---|
| `data-name="signature"` | Name of the form field that carries the PNG; `signature_method` carries "drawn" or "typed" |
| `data-required="Message"` | The text `validate()` shows when nothing is signed |
| `name`, `autocomplete`, `maxlength`, `disabled` on the input | Kept; the typed name posts under that name, in Type only. A disabled input disables the whole pad |

The fields are added when the form's data is read (the `formdata` event), so a submit right after a
stroke cannot miss it. If you read the pad without a form, call `toDataURL()`.

The root gets a `wtSignature` property:

| Member | Meaning |
|---|---|
| `method` | `"drawn"`, `"typed"` or `null` |
| `isEmpty`, `mode` | Nothing to sign with; `"draw"` or `"type"` |
| `toDataURL()` / `value` | A transparent PNG data URL, or `""` when empty |
| `getStrokes()`, `setStrokes(list)` | The drawing as `[{ w, p: [[x, y], ...] }]`, in units of the pad width (x from 0 to 1, y from 0 to 0.4). Put saved strokes back, for example to show a signature on file. Bad entries are dropped and the rest clamped; at most 200 strokes |
| `undo()`, `clear()` | As the buttons |
| `setMode(mode, { focus })` | Choose Draw or Type from script |
| `validate({ focus })`, `setError(text)`, `clearError()` | Required handling |

It dispatches a bubbling `wt-change` with `detail` `{ method, empty }` after every change.

## Known limits

- It is an image, not a legal signature (see above). Nothing is signed, timed or tied to a person.
- Type depends on script fonts the visitor already has (Segoe Script, Snell Roundhand, Apple Chancery,
  Brush Script MT, then the browser's `cursive`). No web fonts are loaded, so the look differs by system.
- The result is the whole pad, not cropped to the ink.
- No upload, no colour or width choice, no pen tilt, and no palm rejection. A pen's pressure is used;
  that part was checked with synthetic events only, not a real pen.
- A stroke is capped at 4000 points and a signature at 200 strokes.
- Touch drags on the pad cannot scroll the page; keep the pad small enough that there is room above and
  below it to grab the page.
- No SVG export; the strokes are available as data and can be turned into one.
- Older browsers without the `formdata` event need you to call `toDataURL()` yourself.
- Tested with keyboard, mouse, emulated touch, synthetic pen events, a dense screen and DOM-state
  assertions in Chromium (101 checks, `misc/screenshots/components/signature-pad/test.mjs`); not tested
  with VoiceOver, NVDA, JAWS or TalkBack, or in Safari or Firefox.
