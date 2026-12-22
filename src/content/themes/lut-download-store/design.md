---
version: alpha
name: "LUT Download Store / Answer Print"
description: "A dark neutral shop for video colour lookup tables. One large before and after frame with nine looks graded live under it, price and licence beside, then the tone curve, the file contents, install steps, licences and questions. Gothic A1 for everything, Kode Mono for LUT values only."

colors:
  ground: "#1B1B1B"
  on-ground: "#ECECEC"
  panel: "#262626"
  on-panel: "#ECECEC"
  ink: "#ECECEC"
  on-ink: "#1B1B1B"
  muted: "#A6A6A6"
  faint: "#8C8C8C"
  line: "#363636"
  edge: "#737373"
  button: "#F2F2F2"
  on-button: "#1B1B1B"
  curve-red: "#C98A8A"
  curve-green: "#8FBF95"
  curve-blue: "#8CA6D6"

typography:
  h1:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Segoe UI, system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: -0.01em
  h2:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Segoe UI, system-ui, sans-serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  price:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Segoe UI, system-ui, sans-serif"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  value:
    fontFamily: "Kode Mono, ui-monospace, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  button:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0em

rounded:
  control: 6px
  frame: 6px
  chip: 4px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  section: 96px

layout:
  page-padding: 40px
  side-column: 340px
  frame-ratio: "16 / 9"
  header-height: 64px

components:
  button-primary:
    backgroundColor: "{colors.button}"
    textColor: "{colors.on-button}"
    rounded: "{rounded.control}"
    height: 48px
  button-outline:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 44px
  compare-frame:
    description: "Two canvases on one 16:9 box; the top one is clipped to the right of a 2px divider"
  look-strip:
    description: "Nine toggle buttons, each a live 16:9 grade of the current frame with code and name"
  wedge:
    description: "One frame cut into nine vertical bands, each through one look, with keys under the bands"
  memory-patch:
    description: "A 160x90 crop of a test frame, flat on the left half and graded on the right, with its RGB values"
  picker-readout:
    description: "One mono line giving the pixel under the pointer, flat and graded"
  licence-choice:
    description: "Two radio cards that move every price on the page"
---

## Intent

A colourist sells nine looks as files. The buyer is an editor with flat winter footage and a delivery
date, so the page answers one question first: what does this look do to a picture like mine. The frame
is the hero, the price sits beside it, and everything below is evidence.

The quiet distinctive decision is the picker under the frame. It reads the pixel under the pointer
before and after, in mono, from the same table that is sold.

## Rejected alternatives

- A grid of product cards: looks cannot be compared on nine different pictures.
- A light ground: colour is judged against its surround, and a white page shifts it.
- CSS filters for the preview: they would not be the table the buyer receives.
- A mono face for the interface: it reads as tool cosplay, and Kode Mono has no won sign.
- Generated test frames: licensed photographs of hands, snow, pine, sea and candle light exist.

## Colour

Neutral only. A colourist judges colour against a grey surround, so the chrome carries no hue at all:
no accent, no coloured link, no coloured focus ring. The three curve colours appear only inside the
tone curve, where they are the data. The primary button is near white with dark ink.

| Pair | Ratio |
|---|---|
| ink on ground | 14.6 |
| muted on ground | 7.1 |
| muted on panel | 6.2 |
| faint on panel | 4.5 |
| button ink on button | 15.4 |
| edge on ground (control borders) | 3.6 |

`line` (1.4) is decorative: dividers only, never the only edge of a control.

## Type

Gothic A1 carries headings, text and prices, and it covers the won sign and Hangul. Kode Mono is for
LUT values, file names and file excerpts, never for prices: it has no won sign. Bold digits in Gothic
A1 are wider than regular ones, so totals are set in weight 400.

## Layout

At 1440 the first view holds the header, the frame (about 990 px wide), the test-frame row with the
picker, the nine looks and the right column with the title, the chosen look, licence, price and two
buttons. Below it, in order: the tone curve with the greys under it, beside the memory colours; the nine-band wedge
above the file list and file excerpt; install tabs; the licence table; questions with their heading in
a left column. Sections sit on a hairline with 96 px of space, 64 px on phones. No sidebar.

## Elevation and shape

Flat. Hairlines and tone separate things; there are no shadows or glows. Radius 6 px on controls and
the frame.

## Motion

None beyond the divider following the pointer and a short opacity change on hover. Nothing loops.
Everything respects `prefers-reduced-motion`.

## Imagery

Five test frames, 16:9, flattened with one fixed curve to stand in for a flat camera profile (see
`PHOTOS.md`). The set covers the things a buyer checks: skin on hands (two frames, one in candle
light), snow and pine under an overcast sky, a low warm sun, and a grey sea. No faces. Replace them
with stills from your own flat or neutral picture profile, about 1600 px wide, keeping the file names.
`frames.js` holds smaller copies and is read only when the page is opened from disk, because a browser
will not let a local page read the pixels of a local image; regenerate it or delete it when you
replace the frames.

## Components and data

- **One table per look.** Each look is a function of red, green and blue (black and white points with a
  soft toe and shoulder, an S curve, hue moves, saturation, split tone) sampled into 33 x 33 x 33 =
  35,937 rows. The preview, the tone curve, the swatches and the download read the same table, with
  tetrahedral interpolation as the Cube 1.0 specification recommends.
- **The evidence is cut from real pixels.** Each memory colour is a crop of a test frame, flat on the
  left and graded on the right, with the mean of its centre pixels before and after. The wedge is the
  evening frame in nine bands. When one look's three channels are equal along the grey axis the curve
  draws one line and says so.
- **The .cube file** carries comment lines for licence, licensee and order, `TITLE`, `LUT_3D_SIZE 33`,
  the domain and the rows with red changing fastest. Printable ASCII only, lines under 250 bytes, so a
  name with other letters is asked for a second time in Latin; the receipt and `licence.txt` keep it as typed.
- **Prices** come from three constants: 29,000 a look, 149,000 for all nine, studio at three times.
  The saving is nine single looks less the bundle. VAT is included at 10%, shown as amount / 11.
- **Checkout** is a dialog. It takes a name for the licence and an email, takes no payment, and builds
  the files in the browser; all nine also come as a stored zip.

## Responsive behaviour

Below 1120 px the title moves above the frame and the price column under the look strip. Below 960 px
the look strip scrolls sideways with snap points inside its own box. Below 900 px the header links
become a menu. Below 640 px the five test frames form one row, the wedge prints the whole 16:9 frame and is keyed
by number only, and patches shrink. No page-level sideways scroll at 360 px.

## Accessibility

A skip link, one h1, landmarks, visible white focus rings. The divider has a range input for keyboard
use (arrow keys); look and frame choices are toggle buttons with `aria-pressed` and arrow keys. The frame has a text
alternative that names the scene and the look. The checkout is a native dialog that returns focus.

## Do and don't

- Do keep the chrome neutral. A coloured button changes how the frame looks.
- Do show every look on the same frame.
- Do compute sizes, prices and savings from one source.
- Do say that the test frames are flattened stand-ins, and replace them with real flat stills.
- Don't fake a grade with CSS filters. Apply the table that is sold.
- Don't add countdowns, strike-through prices or customer counts.
- Don't set prices in the mono face.
