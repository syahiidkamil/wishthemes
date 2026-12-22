---
version: alpha
name: "Electronics Store / Deadbug Supply"
description: "Parametric store for an invented bench tool shop in Taipei. White ground, near-black ink, one amber fill for actions, Zilla Slab for headings, Anonymous Pro for every spec and price, system sans for the rest. Products are rows with six comparable specs, not a card grid."

colors:
  ground: "#FFFFFF"
  on-ground: "#141414"
  ink: "#141414"
  on-ink: "#FFFFFF"
  muted: "#5D5B55"
  tint: "#F5F4F0"
  on-tint: "#141414"
  line: "#E4E2DB"
  edge: "#8A877E"
  amber: "#F2B100"
  on-amber: "#141414"
  amber-ink: "#7A5300"
  ok: "#2F6B3A"

typography:
  h1:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.015em
  h2:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  product-name:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
  spec:
    fontFamily: "Anonymous Pro, ui-monospace, Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.35
  price:
    fontFamily: "Anonymous Pro, ui-monospace, Menlo, Consolas, monospace"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.2
  column-head:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 12.5px
    fontWeight: 600
    lineHeight: 1.3

rounded:
  control: 6px
  panel: 8px

spacing:
  gutter: 72px
  gutter-tablet: 24px
  gutter-phone: 16px
  section: 48px
  row: 8px

layout:
  maxWidth: 1440px
  breakpoints:
    table-to-blocks: 1099px
    stacked-sections: 899px
    phone: 599px

components:
  button-primary:
    background: "{colors.amber}"
    color: "{colors.on-amber}"
    rounded: "{rounded.control}"
    height: 38px
  button-outline:
    background: "{colors.ground}"
    border: "1px solid {colors.edge}"
    color: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 36px
  department-tab-active:
    indicator: "3px {colors.amber}"
    color: "{colors.ink}"
  probe-toggle-active:
    background: "{colors.ink}"
    color: "{colors.on-ink}"
  product-row:
    border: "1px solid {colors.line}"
    thumbnail: 96px
  compare-tray:
    background: "{colors.ground}"
    border: "1px solid {colors.line}"
---

# Deadbug Supply

A bench tool shop in Zhongzheng, Taipei, named after deadbug prototyping (a chip glued on its back
and wired point to point). The shop, the products, the prices and the counter are invented.

## Intent

The buyer is a repair cafe volunteer choosing a meter that is safe on mains work. They compare on
numbers, so the page is a parts table: six specs per row, the same six for every item in a
department, price and stock at the end of the line. There is no hero. The first screen is the
department name, the filters and the rows, with a docked tray holding the two meters being compared.

One decision is deliberate: the first filter asks **where you will probe** (an appliance on its
plug, the breaker panel or wiring, the meter box) instead of asking the buyer to know CAT ratings.
The same ratings drive a three-rung mark under each rating cell, the safety sentence in the tray and
the guide lower down.

## Colour

White ground, near-black ink, a warm grey tint for the filter strip and footer. Amber `#F2B100` is a
fill only (primary button, ticked boxes, active tab underline, cart count) with ink on it (9.7:1).
Amber text uses `#7A5300` (6.9:1 on white, 6.2:1 on tint). Muted text `#5D5B55` is 6.8:1 on white and
6.2:1 on tint. Control edges `#8A877E` are 3.6:1 on white. Stock dots are `#2F6B3A`, always beside
words.

## Type

Zilla Slab is for headings and the wordmark only; its digits are not tabular. Anonymous Pro sets
every spec, code and price: its digits are tabular and keep their width in bold, and it carries Ω, µ,
± and ×. Everything else is the system sans, so the mono never becomes the voice of the page.

## Layout

A utility strip, a header with search, sticky department tabs, then title, filter strip and table.
Below 1100px each row becomes a block: photo, name and price on top, the six specs labelled in three
columns (two on phones), then stock, Add and Compare. On phones only the probe question shows until
"Filters and sort" is pressed. The sort menu offers every column sort, since the column heads are
hidden there.

## Elevation and shape

Flat. Hairline rules separate rows. Shadows appear only under the docked tray, the compare dialog and
the cart drawer. 6px radius on controls, 8px on panels and photos.

## Motion

Almost none: the cart count bumps once and the Add button reads "Added" for a moment. Everything is
instant under reduced motion.

## Imagery

24 product photographs and one of the counter, all generated with OpenAI's image tool through Codex
on 2026-12-23 as one set (see `PHOTOS.md`). None shows a real person, product or brand. The product
shots share a warm grey ground (`#ECEBE7`), a soft light from the upper left and a three-quarter
view from slightly above; hardware is graphite and light grey with slate blue details, with no
lettering and no yellow or orange holsters. To replace them, shoot your stock the same way, square,
with the object filling about 86% of the frame, and keep the file names.

## Data

All 24 products and the five open box units live in two arrays in `index.html`. Filter counts,
tab counts, sale prices, cart totals, delivery fees, the 5% business tax included in the price and
the dates are computed from them and from one fixed demo moment, Saturday 12 December 2026.

## Components

Department tab, probe toggle, filter select and checkbox, parametric row, rating ladder, stock mark,
compare tray, differences table, open box row, rating station, delivery option, cart line, quantity
stepper, company number field. `components.html` shows them with their states.

## Accessibility

Skip link, one `h1`, real tables with column headers and `aria-sort`, toggle buttons with
`aria-pressed`, visible focus, focus kept when a list re-renders, a polite live region for cart and
compare messages, native dialogs that close on Escape. The rating ladder is hidden from screen
readers because the text beside it says the same thing.

## Do and don't

- Do keep the same six specs across a department, and leave a cell saying "n/a" rather than hiding it.
- Do state why an open box unit costs less, and compute its price from list and percent.
- Don't add star ratings, countdowns or "only N left" lines.
- Don't use amber as text or as a large ground.
- Don't quote a safety category the product's manual does not state. The CAT wording here follows
  published descriptions of measurement categories and is demo copy, not safety advice.
