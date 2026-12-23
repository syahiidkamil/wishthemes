---
version: alpha
name: "Flower Wholesale Portal / Koelcel"
description: "Order page for Koelcel, an invented cut flower wholesaler in Aalsmeer. White ground, near-black warm ink, one deep red for what you have ordered and for the deadline, Cardo for names and text, DM Mono for every price and count, and a variety by stem length grid that is the order form."

colors:
  ground: "#FFFDFB"
  on-ground: "#1B1613"
  panel: "#F8F2EC"
  on-panel: "#1B1613"
  ink: "#1B1613"
  on-ink: "#FFFFFF"
  muted: "#5F5650"
  accent: "#A5162B"
  on-accent: "#FFFFFF"
  accent-deep: "#86101F"
  line: "#E7DED6"
  field: "#8A8078"

typography:
  h1:
    fontFamily: "Cardo, Iowan Old Style, Palatino, Georgia, serif"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.005em
  h2:
    fontFamily: "Cardo, Iowan Old Style, Palatino, Georgia, serif"
    fontSize: 29px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.005em
  body:
    fontFamily: "Cardo, Iowan Old Style, Palatino, Georgia, serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  wordmark:
    fontFamily: "Cardo, Iowan Old Style, Palatino, Georgia, serif"
    fontSize: 29px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
  variety-name:
    fontFamily: "Cardo, Iowan Old Style, Palatino, Georgia, serif"
    fontSize: 23px
    fontWeight: 400
    lineHeight: 1.15
    fontStyle: italic
  price:
    fontFamily: "DM Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.3
    fontVariantNumeric: tabular-nums
  total:
    fontFamily: "DM Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 23px
    fontWeight: 500
    lineHeight: 1.3
  meta:
    fontFamily: "DM Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  sm: 4px
  lg: 8px
  sheet: 12px

spacing:
  gutter: 40px
  gutter-tablet: 24px
  gutter-phone: 16px
  section: 96px
  column-gap: 28px
  cell: 12px

layout:
  maxWidth: 1440px
  orderPanel: 336px
  varietyColumn: 292px
  breakpoints: "1300px, 1180px, 1060px, 900px, 640px"

components:
  cutoff-band:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-panel}"
    height: 48px
  matrix-cell:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    padding: "8px 12px 9px"
  matrix-cell-ordered:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.accent}"
  quantity-field:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.field}"
    height: 28px
  order-panel:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
    width: 336px
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    height: 44px
    rounded: "{rounded.sm}"
---

# Koelcel: order by ten

## Intent

A florist has 48 minutes before Christmas week closes. The page is the price list and the price list is the order form: rose varieties down, stem lengths across, price per stem and boxes in stock in every cell, a field under each. The total, VAT and delivery day sit beside it and follow every keystroke. The demo moment is Wednesday 16 December 2026, 09:12, at an invented shop in Utrecht.

Koelcel, the shop, the six rose names, the rounds and all prices are invented.

## Colour

White with a warm cast, warm near-black ink, and one deep red. Red means two things only: what you have ordered (price, field, row count) and the deadline (minutes left, closed day, errors). Nothing else is coloured; the flowers bring the colour. The panel tint marks an ordered cell and holds the order and the cut-off band.

| Pair | Contrast |
|---|---|
| ink on ground / on panel | 17.7 / 16.2 |
| muted on ground / on panel | 7.0 / 6.4 |
| accent on ground / on panel | 7.5 / 6.9 |
| white on accent / on accent-deep | 7.6 / 10.0 |
| field line on ground / on panel | 3.8 / 3.5 (control edge) |

## Type

Cardo, an old-style serif, for names, headings and running text; variety names in its italic. DM Mono for every price, stem count, time and field, so digits keep one width in the grid and in the sums. No third family.

## Layout

Header, a one-line cut-off band, then two columns: the grid and lists (flexible) and the order panel (336px, sticky). Six rows and five lengths fit a 1440 x 900 first view. Other flowers follow as a ruled list in the same column, so the order panel stays beside them. Delivery days and rounds, box prices and the trade account form run full width below.

## Elevation, shape, motion

Flat. Hairlines separate, a 1px ink rule opens a table. No shadows. Corners are 4px on controls, 8px on the order panel, 12px on the phone sheet. The only motion is the sheet sliding up on small screens, and smooth anchor scrolling; both stop under reduced motion.

## Imagery

Six small rose heads, each a tight square crop from above or three quarter, natural light, green or pale ground, one head to a frame, one colour per row. One wide view of buckets on auction trolleys beside the delivery rounds. To replace them, keep the crop rule (the head fills the square) and the colour the row names. Sources and licences are in `PHOTOS.md`.

## Components

- **Price cell**: price per stem, "n in stock", a field. States: empty, ordered, 3 boxes or more (new price with the list price struck), 8 boxes or more, sold out (muted price, no field).
- **Order panel**: delivery day, four day buttons (closed days struck), lines with remove buttons, sums, button, confirmation.
- **Cut-off band**: which delivery, when it closes, time left, and a demo control that moves the clock past 10:00.
- **List line**: flower, length and stems a box, price a stem and a box, stock, field.
- **Phone bar**: total with VAT, box count and day, a button that opens the order as a sheet.

## Rules in the data

One price array per variety (cents a stem at 40 to 80 cm). A longer stem never costs less. A rose box is 200 stems. Line = stems x price; 3 boxes of one cell take 2 ct off each stem, 8 take 4 ct. Delivery is EUR 18.50, free from 5 boxes. VAT 9% on flowers and delivery. A delivery day closes three working days before it at 10:00. Quantities are capped at stock. A short delivery is reported within two hours of delivery. Boxes are the unit of sale; they are repacked into buckets of water for the round.

**Check the VAT rate before you use this.** 9% on cut flowers is the Dutch rate as of December 2026. The 2027 tax plan, as presented in September 2026, proposed 21% on flowers and plants from 1 January 2028; the cabinet then took that item out of the plan and put the decision off to the 2028 tax plan. A rise is therefore neither passed nor ruled out. The rate is `VAT_PCT` in `index.html`; the footnote under the grid also says "Before 9% VAT".

## Responsive behaviour

- Above 1180px: grid and sticky order panel side by side.
- 1180px and below: full width grid; the order becomes a bottom sheet opened from a fixed bar.
- 1060px and below: section links move into a Menu button.
- 640px and below: each variety becomes a block with its five lengths in a row of five, so the grid stays a grid at 360px without sideways scrolling.

## Accessibility

A real table with a caption, row and column headers, and a named field in every cell ("Boxes of Winterkoning 60 cm, 18 in stock"). Arrow keys and Enter walk the grid and skip sold-out cells; Tab works as usual. The sheet traps focus, closes on Escape and returns focus. Stock limits and order confirmation are announced. Visible 2px red focus outline. The form marks invalid fields with text, not colour alone.

## Do and don't

- Do keep the price, the stock and the field together in the cell.
- Do compute every total from the price array; type no sum by hand.
- Do say what happens after the cut-off instead of only that there is one.
- Don't add a bouquet hero, tulip fields, a windmill, script lettering or blush pink.
- Don't use red for decoration.
- Don't turn the grid into product cards with "Add to cart".
