---
version: alpha
name: "Furniture Workshop Store / Werkstatt Zinken"
description: "Store for an invented solid wood joinery in the Bregenzerwald. One room photograph edge to edge with a priced tag pinned on the table, a calm white ground, Andada Pro over Livvic, and one forest green accent used only for actions and the chosen state."

colors:
  ground: "#FBFBF9"
  on-ground: "#171A16"
  soft: "#F2F3EE"
  on-soft: "#171A16"
  ink: "#171A16"
  muted: "#5C6158"
  accent: "#2F5D3A"
  on-accent: "#FFFFFF"
  line: "rgba(23, 26, 22, 0.12)"
  edge: "#7E847A"
  day-open: "#E1E3DC"
  day-closed: "#858B7F"

typography:
  wordmark:
    fontFamily: "Andada Pro, Georgia, serif"
    fontSize: 19px
    fontWeight: 500
  h1:
    fontFamily: "Andada Pro, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.65vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.015em
  h2:
    fontFamily: "Andada Pro, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.35rem + 1.35vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.015em
  card-name:
    fontFamily: "Andada Pro, Georgia, serif"
    fontSize: 19px
    fontWeight: 500
    lineHeight: 24px
  body:
    fontFamily: "Livvic, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  price:
    fontFamily: "Livvic, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 1.4rem + 0.7vw, 2rem)"
    fontWeight: 600
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  control: 4px
  photo: 4px
  tag: 6px

spacing:
  gutter: "clamp(16px, 3vw, 40px)"
  section: "clamp(48px, 6vw, 88px)"
  grid-gap: 24px

layout:
  container: 1360px
  breakpoints: [430, 560, 760, 900, 960, 1000, 1200]

components:
  price-tag:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "14px 18px 4px"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 48px
  choice-tile:
    borderColor: "{colors.edge}"
    selectedBorderColor: "{colors.accent}"
    rounded: "{rounded.control}"
---

## Overview and intent

Werkstatt Zinken is a joinery in Bezau that builds solid wood furniture to order. The demo day is Saturday 12 December 2026. A couple from Innsbruck want the dining table in ash or in oak, and want to know when it would arrive. Everything on the page serves those two questions.

The first view is a photograph of a furnished room, edge to edge, with no headline over it. One piece, the Grat table, carries its name, size and price on the picture. That tag is the one distinctive decision. The h1 sits under the photograph, beside the collections and their counts.

Each piece is named after the joint that holds it (Grat, Keil, Steg, Zinken, Fuge, Nut, Zapfen, Dollen), and the piece view shows that joint close up as a crop of the same photograph. The brand name means dovetails.

## Colour

A white ground with a cool green-grey soft panel, ink and one muted grey. Forest green marks what can be pressed and what is chosen: the primary button, links, the selected tile and collection, the delivery week in the schedule. It is never a large field. Wood supplies all the warmth on the page, so the chrome stays neutral.

| Pair | Ratio |
|---|---|
| ink on ground | 16.95 |
| ink on soft | 15.75 |
| muted on ground | 6.13 |
| muted on soft | 5.70 |
| green on ground | 7.38 |
| white on green | 7.64 |
| edge on ground (control borders) | 3.71 |
| day-closed on ground (schedule) | 3.38 |

## Typography

Andada Pro 500 for headings and names, a text serif with a workshop plainness. Livvic for everything else, including prices; its figures are tabular as served by Google Fonts, in regular and bold. No third family. Sentence case throughout.

## Layout

- Header 64px, sticky, hairline below.
- Room photograph at its own 1672 by 830 ratio, full width.
- A one line strip: h1 left, collections right.
- Grid of pieces: 4 columns, 3 below 1200, 2 below 900, 1 below 560.
- Piece view: photograph and joint on the left (sticky on tall desktop screens), choices on the right. Order of the right column: wood, size, finish, quantity and price, button, facts, delivery weeks.
- Four woods in 4 columns, 2 below 1000.
- Making: photograph beside five steps. Delivery and care: charges table beside care notes and three questions.

## Elevation and borders

Hairlines separate sections and rows. Only two things float: the price tag (0 6px 22px at 9 percent ink) and the order drawer. No gradients, no glass.

## Shape

4px radius on controls and photographs, 6px on the price tag. Nothing is a pill except the order count.

## Motion

Quiet and short: a 200ms crossfade when the wood changes the photograph, a 2 percent image scale on card hover, a rotating chevron on questions. All transitions collapse under `prefers-reduced-motion`.

## Imagery

All fourteen pictures were generated for this theme with OpenAI's image tool through Codex on 2026-12-23. They show no real person, product or place. `PHOTOS.md` lists each file.

The direction for a replacement shoot, so the range still reads as one maker:

- One house, one season. Pale cool limewash walls (not beige), wide pale fir floor, soft window light from the left, snow outside. Neutral white balance.
- One room picture, wide, with the hero piece's top clear in the upper middle where the tag's dot lands (45.75 percent across, 41 percent down).
- One studio corner for every piece: same wall, same floor, same light, 3:2, piece centred with even margin, 50mm at about 100cm.
- The sideboard is turned about 35 degrees so the through dovetails on its side panel show: from the front they cannot be seen. Check any joint in a picture at full size before the page names it.
- The hero piece photographed once per wood from an identical camera position, because the page swaps them in place.
- Four boards in one frame, face up, left to right ash, elm, oak, fir. The page crops them; the crop boxes are in the `WOODS` array.
- One picture of hands at the bench, no face.

After replacing a photograph, check the `joint.box` crop for that piece (x, y, width in a 1536 by 1024 frame).

## Components

`components.html` shows each with its states: header with order count, price tag, collection strip, piece card (rest, hover, focus), choice tiles, quantity, price and buttons, facts and delivery weeks, the joint, wood card, making step, delivery table and questions, order drawer (lines and totals, sent, empty).

## The data model

One `WOODS` array, one `PIECES` array, one `FINISHES` array and three delivery regions. Nothing is typed twice on the page.

- Price = round(ash base x wood factor) + finish surcharge. Factors: ash 1, silver fir 0.85, oak 1.15, elm 1.35. Surcharge is on the ash base to the nearest 5 euros: white oil 4 percent, lye and soap 3 percent.
- Weight = round(volume in cubic metres x density). Densities: ash 690, oak 710, elm 670, silver fir 470 kg per cubic metre.
- Lead time in weeks: ash 8, fir 8, oak 10, elm 14, counted as five working days each from Monday 14 December 2026. Weekends, 24 December to 6 January, 29 March, 6, 17 and 27 May 2027 are skipped. Delivery is the working week after the last working day, written as dates only (ash and fir 22 to 26 February 2027), never as a calendar week number, because the making steps count weeks from 1.
- A card's "from" price is the lowest over every size and wood (silver fir in the smallest size), with the range of lead times beside it, not one wood's.
- Listed prices include Austrian VAT at 20 percent. Delivery is 95 (Vorarlberg and Tyrol), 160 (rest of Austria) or 220 (Germany), once per order. For Germany the drawer replaces 20 percent with German VAT at 19 percent (total less gross / 120).

The dates are fixed for the demo. A real shop takes today's date and its own closure list.

## Responsive behaviour

Below 900px the price tag leaves the photograph and sits just under it, and the photograph is cropped to 4:3 around the table. Below 760px the navigation folds into a menu. Below 430px the header tightens so the order button stays on screen. The drawer is full width on a phone.

## Accessibility

Skip link, landmarks, one h1, native radio inputs behind the tiles, a modal `dialog` for the order with focus returned to the button that opened it, a live region for additions and removals, 44px targets, visible focus, text alternatives that name the wood shown.

## Do and don't

- Do keep one price tag per photograph. Two or more turn the room into a catalogue page.
- Do keep green for actions and chosen states.
- Do photograph every piece in the same corner. One picture from another house breaks the range.
- Don't put a headline over the room.
- Don't draw wood swatches or add sale badges, star ratings or countdowns.
- Don't show a wood that was not photographed as if it had been: say "Photographed in ash".

## Tells table

| What a generated version of this store does | What this one does |
|---|---|
| Beige page, thin sans, "timeless craftsmanship" over a hero picture | White ground, cool light, no words on the picture except one price tag |
| Rooms from different houses passed off as one range | One room and one studio corner |
| Drawn wood swatches | Crops of one picture of four boards |
| Sale badges, star ratings, "add to cart" | "From" price with weeks, and "Add to order" with a delivery week |
| Three icon cards about sustainability | Four woods with their forest, felling and density |
| Weight and lead time typed as copy | Derived from volume, density and the closure calendar |
