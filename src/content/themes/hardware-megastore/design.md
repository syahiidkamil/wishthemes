---
version: alpha
name: "Hardware Megastore / Korat Depot"
description: "Trade and home megastore for an invented shop in Nakhon Ratchasima. Dense blue header with branch select and a twelve-department mega menu, a department column beside one dated offer, price tags that carry unit, code, aisle and bay, and a paste-a-list quick order that reads stock at the chosen branch. White ground, one blue, Crete Round headings, Saira for everything else."

colors:
  ground: "#FFFFFF"
  on-ground: "#12161D"
  ink: "#12161D"
  on-ink: "#FFFFFF"
  muted: "#565E6B"
  tint: "#F2F4F8"
  on-tint: "#12161D"
  blue: "#0B45A0"
  on-blue: "#FFFFFF"
  blue-deep: "#083675"
  on-blue-deep: "#FFFFFF"
  line: "#DDE1E8"
  field-line: "#7D8797"
  promo: "#E2EAF3"
  on-promo: "#12161D"
  banner: "#013CA2"
  on-banner: "#FFFFFF"
  warn: "#7E5200"
  warn-tint: "#FFF3D6"
  on-warn-tint: "#12161D"
  bad: "#A4122E"
  ok: "#1E6B45"

typography:
  h1:
    fontFamily: "Crete Round, Zilla Slab, Georgia, serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  h2:
    fontFamily: "Crete Round, Zilla Slab, Georgia, serif"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.15
  department-name:
    fontFamily: "Crete Round, Zilla Slab, Georgia, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.15
  wordmark:
    fontFamily: "Crete Round, Zilla Slab, Georgia, serif"
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Saira, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  product-name:
    fontFamily: "Saira, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
  price:
    fontFamily: "Saira, Segoe UI, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    fontVariantNumeric: tabular-nums lining-nums
  tag-meta:
    fontFamily: "Saira, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: tabular-nums lining-nums

rounded:
  control: 4px
  panel: 4px

spacing:
  gutter: 72px
  gutter-tablet: 24px
  gutter-phone: 16px
  section: 40px
  grid: 12px

layout:
  maxWidth: 1296px
  department-column: 248px
  breakpoints:
    fewer-columns: 1180px
    phone-header: 900px
    single-column-blocks: 520px

components:
  header-bar:
    background: "{colors.blue}"
    color: "{colors.on-blue}"
    minHeight: 74px
  all-departments-button:
    background: "{colors.blue-deep}"
    color: "{colors.on-blue}"
    width: 248px
  all-departments-button-open:
    background: "{colors.ground}"
    color: "{colors.blue}"
  button-primary:
    background: "{colors.blue}"
    color: "{colors.on-blue}"
    rounded: "{rounded.control}"
    height: 40px
  button-outline:
    background: "transparent"
    border: "1px solid {colors.blue}"
    color: "{colors.blue}"
    rounded: "{rounded.control}"
    height: 40px
  price-tag:
    background: "{colors.ground}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.panel}"
    picture: 136px
  offer-flag:
    background: "{colors.blue}"
    color: "{colors.on-blue}"
    position: "top left edge"
  chip-selected:
    background: "{colors.blue}"
    color: "{colors.on-blue}"
  quick-order-short-row:
    background: "{colors.warn-tint}"
    color: "{colors.on-warn-tint}"
  tool-panel:
    background: "{colors.banner}"
    color: "{colors.on-banner}"
---

# Korat Depot

A trade and home megastore in Nakhon Ratchasima, Thailand. The shop, its branches, products,
prices and stock are invented. The demo moment is fixed at Saturday 19 December 2026, 14:20.

## Intent

A contractor orders on Saturday for Monday's job, and a householder browses a department. Both need
the same three facts from a price tag: the price with its unit, whether this branch has it, and
where it sits. So every tag carries unit, price, code, aisle and bay, and a stock line for the
chosen branch. A short line never just says "low": it says where the rest is.

The one quiet decision: aisle numbers equal department numbers in all branches, and the quick order
comes back sorted by aisle and bay, so the result reads as a pick list.

## Colour

One blue carries the header, the primary button, links, the offer flag and selected chips. Ink and
two greys do the rest. Warn (brown amber) and bad (dark red) are used only for stock states, each
with words beside the colour. The pale blue `promo` ground matches the studio ground of the offer
photograph; `banner` matches the blue ground of the tool photograph. If you replace either
photograph, resample those two values.

## Type

Crete Round for headings and the wordmark only: its digits are not tabular, so it never sets a
price. Saira for everything else, with tabular lining figures on prices, codes, quantities and
totals. Sentence case throughout.

## Layout

Content is one column of 1296 px with a 248 px department column in the first view, aligned to the
"All departments" button above it. Home order: offer, December prices, departments, aisle stock,
trade quick order, power tools, branches. Grids are hairline-separated, not floating cards. At
1180 px the grids drop columns; at 900 px the header becomes menu, logo and basket over search and
branch, and departments move into a drawer.

## Elevation and shape

Flat. 4 px radius on everything. A shadow appears only under the open mega menu.

## Motion

Almost none: the toast slides 20 px, the menu chevron turns. All of it stops under
`prefers-reduced-motion`.

## Imagery

All pictures were generated with OpenAI's image tool through Codex on 2026-12-23 and show no real
person or product (see `PHOTOS.md`). One set, one rule, so replacements should follow it:

- packshot on a pure white ground, one soft light from the upper left, one short contact shadow;
- three-quarter view turned about 25 degrees, camera about 22 degrees above, long lens;
- the object fills about 88 percent of a square, 600 px, WebP;
- no lettering, logos or labels; plain packaging, with a single blue band on the shop's bulk goods;
- power tools in matte slate grey with a pale grey grip, never a known trade colour.

The two offer photographs are wide studio arrangements of the same goods with empty space on the
left, faded into the panel colour by a CSS mask.

## Components

- **Mega menu**: a disclosure, not an ARIA menu. Up and Down move between departments, Right enters
  the links, Left returns, Escape closes and returns focus to the button. Three columns of grouped
  links with thumbnails, one offer on the right.
- **Price tag**: flag (only when reduced), picture, name, unit, price with struck previous price,
  aisle and bay with code, stock line, add button.
- **Quick order**: one line each, code then quantity (space, comma, `x` or `×`). Unknown codes and
  unreadable lines are named by line number. Repeated codes are added together. Short lines are
  tinted and say which branch holds the rest.
- **Basket**: a right-hand dialog. Total is the sum of lines plus delivery (450 baht, free from
  15,000, none for collection). VAT shown is total times 7 over 107. While any line asks for more than
  the three branches hold together, Place order is disabled and the note under it names the line and
  the most that can be ordered.

## Data

One array of products in `index.html`, each with price, previous price, stock for three branches
and bay. Percent off is `floor((was - price) / was × 100)`. Delivery day is the next day that is not
a Sunday when the order is before 17:00. 7% VAT is the Thai rate confirmed to 30 September 2027;
check it before you ship.

## Responsive behaviour

Rails scroll sideways inside themselves; the page never does. The quick order table becomes stacked
blocks below 900 px. The sticky header is desktop only.

## Accessibility

Skip link, one `h1`, landmarks, visible focus (white on blue surfaces). Text pairs measure 5.9:1 or
better; control edges 3:1 or better. Stock states have words, not colour alone. Dialogs are native
`dialog` elements and return focus.

## Do and don't

- Do keep the unit beside every price and the code on every tag.
- Do state where the rest of a short line is.
- Do compute percent off, totals and weekdays from the data.
- Don't add ratings, countdown timers or a rotating banner.
- Don't use Crete Round for numbers that must line up.
- Don't introduce a second accent colour for sales.
