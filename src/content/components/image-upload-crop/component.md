# Image upload and crop

## Behaviour

**Pattern:** no APG pattern covers an image cropper. It is assembled from native controls that each have
one: the file chooser is a native `<input type="file">` behind a button; Zoom is an APG Slider (a native
range input); the position of the crop is two native range inputs laid invisibly over the frame, so a
screen reader finds two named sliders and the mouse and touch drag the picture itself; Use crop, Cancel,
Change image and Remove are buttons. The frame is fixed and the picture moves under it, so there is no
corner-handle resizing to make operable.

**Must work:**

- **Choosing.** A button opens the browser's chooser for one file. A file dropped anywhere on the field
  does the same; dragging words over it does nothing. Without script, the native input uploads the file
  as chosen.
- **Checking first.** Before anything is shown, the file is checked and turned down in words: wrong
  type ("Choose a JPEG, PNG or WebP image. That file is an SVG image."), over the size limit (its size and
  the limit), empty, not really a picture, too small (its size and the minimum), or too many pixels. The
  pixel count is read from the file's header before anything is decoded, so a very large picture is
  named as too large (with its size) even in a browser that would refuse to open it, and a picture the
  browser cannot open is reported with its size and "Try a smaller copy". Whether a browser opens a large
  picture depends on the file and the browser, not on a pixel count alone: in headless Chromium some
  PNGs under the 50 million default were refused and some over it opened, so a refusal is always
  possible below the limit and is reported as above. The default stays at 50 million because phone
  photos of 48 million pixels are common; lower `data-max-pixels` for a target where that is too many.
  The limits are printed in a hint above the field and tied to the button, and the message is tied to it too.
- **Cropping.** The frame has a fixed shape (square by default, any ratio, optionally round). The picture
  covers it at 100% and can be zoomed to 400%. Drag to move it; it can never leave a gap at an edge.
  Ctrl or Cmd with the wheel (a trackpad pinch) zooms under the pointer; a plain wheel still scrolls the
  page.
- **Keys on the frame.** Arrow keys move the crop over the picture by 10 screen pixels (50 with Shift).
  `+` and `-` zoom by 10%, Page Up and Page Down by 25%, Home shows the whole picture. Focus stays put.
- **Use crop.** Cuts the visible part to a new file (JPEG by default, any of JPEG, PNG or WebP), never
  larger than the size asked for and never blown up past the picture's own pixels, and puts it in the
  form's file input. A transparent picture gets a white background in a JPEG.
- **The form never holds the whole picture.** The moment a file is picked, it is taken out of the input:
  the earlier crop goes back in, or the input is empty. A submit while the editor is open cannot send
  what lies outside the frame.
- **Done.** A preview, the file name, its size in pixels and bytes, Change image and Remove. Cancel on a
  replacement returns to the earlier result. Remove empties everything.
- Disabled, dark mode, 44px targets on touch, reduced motion; every object URL it makes is released.

## What it is

An image field for an avatar, a cover photo or any picture that has to come out a known shape. All of it
happens in the page: the file is read, shown and cut with the browser's own image and canvas support,
and nothing is sent anywhere until the form is. Plain JavaScript, no dependencies, no network requests;
the specimen draws its own made-up pictures on a canvas so it needs no image files.

## When to use it, and when not

Use it for a profile photo, a team logo, a cover image, a product photo with a fixed shape.

Do not use it when:

- You need free-form cropping, rotation, filters or annotation. This keeps one shape and moves the
  picture under it. A photo editor is a different tool.
- You need to keep the original. The form gets the cropped file; the original stays in the page (see
  `source`). To crop on the server instead, send the original and the numbers from `getCrop()`.
- Files are large and many. This takes one picture at a time, and decodes it in the page.
- The user is picking a document or a batch. Use a file dropzone.

## Anatomy

```
Profile photo                             .wt-img__label (yours)
JPEG, PNG or WebP, up to 10 MB, ...       .wt-img__hint
                                          one of three at a time:
(empty)   [ upload icon  Drop an image here, or  [Choose image] ]       .wt-img__empty
(editing) [ frame: the picture, a mask if round, two hidden ranges ]    .wt-img__stage
          Zoom                      150%                                .wt-img__zoom
          [-] ------o------------ [+]
          [Use crop] [Cancel]
(done)    (preview)  name.jpg                                           .wt-img__result
                     512 by 512 pixels, 41 KB
                     [Change image] [Remove]
(error)                                                                 .wt-img__error
(status region)                                                         role=status
```

Script writes all of it from your label and your `<input type="file">`, which it keeps (hidden) as the
thing the form reads.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Dashed drop area, icon, Choose image | The button is described by the limits |
| Dragging a file over | Solid accent border | Class on the field |
| Reading | Nothing changes on screen | `aria-busy`, and "Reading the image." announced |
| Cropping | The frame, Zoom, Use crop, Cancel | Frame is a group "Crop area for name.png"; two sliders; zoom has a value in words |
| Round | A circle, with the outside dimmed | Same controls |
| Done | Preview (round if the frame is), name, size, two buttons | The file is in the form |
| Error | Red dashed border and a message | Message in the button's description, and announced |
| Disabled | Everything off | Native `disabled`; drops ignored |
| Narrow container | The frame shrinks, the buttons wrap | Same markup |

## Tokens it reads

`--wt-bg`, `--wt-surface` (drag highlight, disabled), `--wt-surface-2` (behind the picture), `--wt-text`,
`--wt-muted` (hint, empty text, meta, zoom value), `--wt-border-strong` (drop area, buttons, frame
outline, slider track), `--wt-accent` (zoom thumb, Use crop, drag border), `--wt-on-accent`, `--wt-danger`,
`--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The dimming
outside a round frame is `--wt-bg` at 62% through `color-mix()`; its two rings are fixed white and black
so they show on any picture.

Contrast was checked for every pair used, light then dark. Text on bg 17.2 and 15.3; muted on bg 6.0 and
7.5; muted on surface 5.6 and 6.7; danger on bg 6.5 and 7.2; accent on bg 6.1 and 8.0; Use crop, white on
accent 6.1 and dark ink on the pale accent 7.9; the outlines (`--wt-border-strong` on bg) 3.75 and 4.15; the
focus ring on bg 6.1 and 8.0. The outline is at least 3.16:1 on `--wt-surface` and `--wt-surface-2` too, so
the field can sit on a panel.

## Keyboard

| Key | What happens |
|---|---|
| Tab | Choose image; then in the editor the frame, Zoom, Zoom in (Zoom out when it applies), Use crop, Cancel; when done, Change image and Remove |
| Arrow keys (frame) | Move the crop 10 screen pixels over the picture; with Shift, 50 |
| `+` or `=`, `-` (frame) | Zoom in or out by 10% |
| Page Up, Page Down (frame) | Zoom in or out by 25% |
| Home (frame) | Whole picture, centred, 100% |
| Arrow keys, Home, End (Zoom) | The slider's own: 1% steps, 100% and 400% |
| End (frame) | The frame slider's own: the right edge. Home is not the slider's own here (it shows the whole picture), so the pair is not symmetrical |
| Escape | Does nothing: leaving the editor is the Cancel button, so a stray key cannot throw a crop away |
| Enter, Space | On any button |

Focus moves with the work: to the frame when a picture loads, to Change image when a crop is applied,
to Choose image after Cancel on a first picture or after Remove.

## Accessibility notes

- **Roles.** The field is a group named by your label. The frame is a group named "Crop area for
  name.png"; inside it, "Horizontal position" and "Vertical position" are range inputs with values in
  words ("50 percent across"); Zoom is a labelled range with "150 percent". The picture itself is
  decorative (`alt=""`); the preview in Done has a text alternative.
- **Screen readers and the frame.** A person who cannot see the picture can still set a position and a
  zoom, but cannot tell what is in the frame. Pair it with a way to describe or review the result if that
  matters. A fixed, centred default crop is a fair outcome for most of them.
- **Live region.** One polite status says when the picture is read and loaded, the position after you
  move or zoom (half a second after the last change), that the crop is applied with its size, that it was
  cancelled or removed, and any error. It is emptied and refilled so a repeat is read again.
- **Errors.** Text with an icon, in the button's description, never colour alone.
- **Focus ring.** Around the frame in `--wt-focus` on the page background, never over the picture. A mouse
  press does not draw it; a key press does.
- **Touch.** The frame takes touch itself, so dragging moves the picture and does not scroll the page.
  Buttons and the zoom slider are 44px on coarse pointers and narrow screens. There is no pinch; zoom with
  the slider or the buttons.
- **Motion.** Only border and highlight colours ease, over `--wt-duration`, which is 0 under reduced motion.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens; if your page defines the `--wt-*` properties, delete the three token rules and keep
   the rest.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`, inside your `<form>`.
3. Copy the behaviour `<script>`. It finds every `[data-wt-image]` on load and defines no globals.

```html
<div class="wt-img" data-wt-image data-aspect="1" data-output="512" data-min="200" data-max-mb="10" data-shape="round">
  <label class="wt-img__label" for="avatar">Profile photo</label>
  <input class="wt-img__native" id="avatar" type="file" name="avatar" accept="image/jpeg,image/png,image/webp">
</div>
```

| Attribute | Meaning |
|---|---|
| `data-aspect` | Frame shape: `1` (default), `1.5`, `16:9`, `4:5`. Fixed; there is no free crop |
| `data-output` | Width in pixels of the cropped file (512 by default), never more than the crop holds |
| `data-min` | Shorter side the picture must have, in pixels (none by default) |
| `data-max-mb` | Largest file accepted (10 by default) |
| `data-max-pixels` | Largest picture accepted once decoded (50 million by default) |
| `data-type`, `data-quality` | Output type (`image/jpeg` default, `image/png`, `image/webp`) and quality (0.9) |
| `data-shape="round"` | Show a circular frame and a round preview. The file is still a rectangle |
| `accept`, `name`, `disabled` on the input | `accept` lists the types allowed (jpeg, png, webp, gif); `name` is what the form posts; `disabled` disables it all |

The root gets a `wtImage` property:

| Member | Meaning |
|---|---|
| `load(file, { focus })` | Check and open a `File`. Resolves true when accepted. It is how the specimen's "made-up picture" link works |
| `apply({ focus })` | Cut the crop and attach it. Resolves true when it worked |
| `cancel()`, `remove({ focus })` | As the buttons |
| `getCrop()` | `{ x, y, width, height, zoom }` in the picture's own pixels, and percent |
| `setCrop({ x, y, width })` | Put the frame where a saved crop was |
| `file`, `source`, `state` | The cropped `File` (or null), the original as chosen (or null), and `"empty"`, `"editing"` or `"done"` |

It dispatches a bubbling `wt-change` with `detail` `{ file, name, bytes, width, height }` when a crop is
applied or removed (`file` is null and the numbers are 0 after Remove).

## Known limits

- No rotation, no free-form crop, no pinch zoom, no handles to resize the frame.
- The decoded picture has to fit in the page's memory; the pixel limit is a guard, not a guarantee. HEIC
  and most other formats are refused, because the browser cannot decode them.
- Animated GIFs crop to one frame. Colour profiles are not carried into the new file.
- The cropped file needs `new DataTransfer()` to be set on the input, which older browsers lack. If it
  cannot be attached the field says so and sends nothing, instead of sending the original.
- Orientation from a photo's metadata is left to the browser when it draws the picture; that was not
  tested here.
- A picture the page can read at all is read in full by the page. Nothing is sent to a server, but a
  strict content security policy that blocks `blob:` images would stop it from working.
- Tested with keyboard, mouse, a dropped file, emulated touch and DOM and pixel assertions in Chromium
  (107 checks, `misc/screenshots/components/image-upload-crop/test.mjs`); not tested with VoiceOver,
  NVDA, JAWS or TalkBack, with a real finger or a trackpad pinch, or in Safari or Firefox.
