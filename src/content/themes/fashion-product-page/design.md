---
version: alpha
name: "Fashion Product Page / Atelier Sololaki"
description: "Product page for Atelier Sololaki, an invented coat and knitwear label in Tbilisi. White ground, near-black ink, no accent colour, a two-column photograph grid beside a sticky buy box, Hedvig Letters Serif for names and titles, Mulish for everything else."

colors:
  paper: "#FFFFFF"
  on-paper: "#161514"
  soft: "#F4F1EC"
  on-soft: "#161514"
  ink: "#161514"
  on-ink: "#FFFFFF"
  ink-hover: "#383532"
  muted: "#66625E"
  line: "#E4E0DA"
  control: "#8A847E"
  alert: "#9B2C1F"
  photo: "#E8E9EA"
  scrim: "rgb(22 21 20 / 0.4)"

typography:
  h1:
    fontFamily: "Hedvig Letters Serif, Iowan Old Style, Georgia, serif"
    fontSize: 42px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.012em
  h1-mobile:
    fontFamily: "Hedvig Letters Serif, Iowan Old Style, Georgia, serif"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.012em
  h2:
    fontFamily: "Hedvig Letters Serif, Iowan Old Style, Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.008em
  wordmark:
    fontFamily: "Mulish, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: -0.012em
  body:
    fontFamily: "Mulish, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  price:
    fontFamily: "Mulish, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  small:
    fontFamily: "Mulish, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  button:
    fontFamily: "Mulish, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0em

rounded:
  control: 2px
  size-circle: 50%
  pill: 18px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section: 96px

layout:
  head: 64px
  gap-shot: 4px
  buy-column: 448px
  buy-column-medium: 368px
  content-max: 1216px
  page-max: 1600px
  breakpoint-medium: 1100px
  breakpoint-phone: 759px

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: 50px
  button-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.control}"
  size-circle:
    size: 46px
    borderColor: "{colors.control}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
  select:
    height: 38px
    borderColor: "{colors.control}"
    rounded: "{rounded.control}"
  look-panel:
    backgroundColor: "{colors.paper}"
    padding: 24px
---

## Intent

A shopper on a phone has one question: will a medium fit me over a thick jumper, and what does it
cost to have it here. The photographs sell the coat, the box beside them answers the question, and
nothing else asks for attention. The anatomy is the one buyers know from fashion stores: tall
photographs, a short buy box, care and measurements, a few pieces to go with it.

The business is invented. The one decision that is its own: size is answered in **centimetres of
room**, from the same table as the measurements, never as "true to size".

## Colour

There is no accent. Ink does the work of buttons, chosen sizes and links, so the camel of the coat
is the only colour on the first screen. `soft` marks the styling section, the size finder and the
chosen row of the table. `alert` appears only when something is wrong or nearly gone ("2 left").

| Pair | Ratio |
|---|---|
| `ink` on `paper` | 18.24 |
| `muted` on `paper` | 6.05 |
| `muted` on `soft` | 5.37 |
| `alert` on `paper` | 7.57 |
| `on-ink` on `ink` | 18.24 |
| `control` border on `paper` | 3.70 (control edges, not text) |
| `control` border on `soft` | 3.28 (control edges, not text) |

A camel accent was tried on paper and dropped: it cannot carry text on white.

## Type

Hedvig Letters Serif sets the product name and section titles and nothing with a figure in it (its
digits are proportional). Mulish sets everything else: its digits are tabular, align across weights
and keep their width in bold, so prices and the measurement table line up.

Mulish has no glyph for the lari sign, so money is written "GEL 690". Change the currency in one
place, the `money()` function.

## Layout

- Header 64px: wordmark, four links, the bag. No dark announcement bar.
- Product: photographs in two columns running to the left edge, 4px apart, every tile 4:5; the buy
  box 448px, sticky when the window is at least 700px tall.
- Below: composition and care (5 parts) beside measurements (7 parts) in a 1216px column, then "Wear
  it with" on `soft` (three pieces and a total), then delivery and returns in three columns.

The buy box order is fixed: path and reference, name, price, instalment, two sentences, colour,
size, fit line, size finder, button, delivery.

## Elevation and shape

Flat. No shadows. Hairlines in `line`, one ink rule above the delivery columns and under the table
head. Radius 2px on buttons and fields, circles only for sizes, pills only for the finder's choice.

## Motion

None beyond smooth scrolling to the measurements, which is off under reduced motion. A shop page
that animates its photographs delays the thing people came to look at.

## Imagery

One garment, one adult model, one light (overcast snow), so the grid reads as one shoot. The order:

1. side view that shows the whole shape and the pocket
2. front, hood up, hands holding snow
3. close crop of the sleeve seam
4. close crop of the hood edge and lining
5. front, collar folded across
6. close crop of pocket and cuff

To replace them: shoot the garment on one person against a quiet backdrop, keep two or three
full-shape views and as many close crops of the materials, export at 4:5, at least 1000px wide. A
full-length view, a back view and a flat packshot would be the first three to add; this set has
none of them. See `PHOTOS.md`.

State a colour in words when only one is photographed. Add swatches only when each swatch changes
the photographs.

## Components and data

Everything with a number comes from the objects at the top of the script:

- `COAT`: price and, per size, chest, length, sleeve, shoulder, stock.
- `PIECES`: the three styling pieces. The look total is the coat plus these.
- `CITIES`: delivery fee and working days. `FREE_OVER` is 800; Tbilisi is always free.
- `ROOM` (14cm) and `LAYERS` (T-shirt 1cm, light knit 4cm, thick jumper 8cm) drive the fit line, the
  "fits up to" column and the finder: a size fits a chest up to `chest - bulk - ROOM`.

States built: no size chosen, chosen, low stock, sold out, all stock already in the bag, finder
empty, out of range, past the largest size, recommended size sold out, missing sizes for the whole
look, bag empty, bag with lines, menu open.

The bag is in memory only. Checkout answers that it is not part of the template.

## Responsive behaviour

- Up to 1100px: one column of photographs beside a 368px box; care and measurements stack; the look
  total moves under the pieces.
- Up to 759px: photographs become a swipe row with a "1 of 6" counter, then the box; the menu folds;
  pieces become rows; an add bar appears once the main button has scrolled off the top.

No page-level sideways scroll at 320, 360, 390, 768, 1024 or 1440.

## Accessibility

- Sizes are real radio buttons with labels that name "2 left" and "sold out"; arrows move between
  them.
- Errors are announced (`role="alert"`) and sit next to the control they are about.
- The bag is a `dialog`: focus stays inside, Escape closes it.
- The photograph row takes a tab stop only where it scrolls.
- Every photograph has alternative text that says what it shows of the garment.

## Do and don't

- Do keep the box short enough to read without scrolling on a laptop.
- Do answer size with a measurement.
- Don't add a thumbnail strip over one large picture.
- Don't add ratings, viewer counts, countdowns or struck-through prices.
- Don't set prices or measurements in the serif.
- Don't add colour: the garment is the colour.
