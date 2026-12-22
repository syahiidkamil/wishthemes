---
version: alpha
name: "Grocery Store / Silvermine Greens"
description: "Shop page for an invented online grocer in Cape Town. Cream ground, white product cards, an aubergine header that carries search and the delivery slot, a basket that stays open beside the grid, loose goods priced per kg, one family (Familjen Grotesk) with tabular figures."

colors:
  ground: "#FBF9F4"
  on-ground: "#1C1A17"
  surface: "#FFFFFF"
  on-surface: "#1C1A17"
  ink: "#1C1A17"
  ink-2: "#4A443C"
  muted: "#6A6358"
  line: "#E7E1D5"
  control: "#8A8276"
  accent: "#4A1D3F"
  accent-hover: "#35122D"
  on-accent: "#FFFFFF"
  on-accent-2: "#E4D3DF"
  accent-tint: "#F4ECF2"
  offer: "#FFD84A"
  on-offer: "#1C1A17"
  warn: "#8A4300"
  warn-tint: "#FBF0DE"
  photo-ground: "#EDE7DB"

typography:
  band-heading:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  section-heading:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: -0.015em
  price:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: -0.01em
    fontVariantNumeric: "tabular-nums lining-nums"
  total:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
    fontVariantNumeric: "tabular-nums lining-nums"
  card-name:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  meta:
    fontFamily: "Familjen Grotesk, Schibsted Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.45

rounded:
  card: 12px
  control: 8px
  dialog: 16px
  pill: 999px

spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  band: 48px

layout:
  header-height: 68px
  aisle-strip-height: 52px
  basket-width: "340px, 310px at 1320px and under, hidden under 1120px"
  page-padding: "24px, 20px at 1320px and under, 14px under 760px"
  grid: "auto-fill, minimum 178px (164px at 1320px and under), 2 columns under 760px"
  photo-ratio: "4 / 3"

components:
  header: "aubergine band: wordmark, search, delivery slot chip, sign in, basket total"
  aisle-strip: "white strip of aisle buttons with counts, selected one underlined; cut-off time at the right"
  offer-card: "96px photo, price and old price, yellow saving, small add button"
  product-card: "photo, name, farm and pick day, price, unit price or estimate, add button or stepper"
  stepper: "aubergine bar with minus, amount, plus; loose goods move in 250 g steps"
  basket: "slot line, lines with steppers, sold-out line with a swap, free delivery meter, summary, checkout"
  slot-picker: "three days of four windows with fees; full windows disabled; same data as the table lower down"
---

# Silvermine Greens

## Intent

A weekly shop, not a landing page. The first view already holds the delivery slot, the aisles, the
offers, products you can add and a basket that adds up. The shopper's question at 16:30 on a Friday
is "what will this cost and when does it arrive", so those two facts never leave the screen.

The one quiet decision: every card says which farm the thing came from and when it was picked, baked
or roasted. No ratings, no freshness badges.

## Colour

Cream ground so white cards read without shadows. Aubergine is the only action colour: header,
buttons, steppers, chosen slot, selected aisle. Yellow means an offer and nothing else. The amber
`warn` pair is used for one thing, a line that sold out. No green, which every grocer reaches for.

Measured contrast: ink on ground 16.5, ink-2 on ground 9.14, muted on ground 5.64, muted on white
5.93, white on aubergine 13.65, on-accent-2 on aubergine 9.54, ink on yellow 12.54, warn on
warn-tint 6.46. Control borders on white are 3.79.

## Type

Familjen Grotesk at 400, 500, 600 and 700, loaded from one Google Fonts link. Figures are tabular as
served (tested), and `font-variant-numeric: tabular-nums lining-nums` is set on the body, so basket
amounts line up. Sentence case everywhere.

## Layout

- From 1120px: content and a sticky basket column. Header and aisle strip stay at the top, so the
  slot, the aisles and the cut-off time are always reachable.
- Under 1120px: the basket becomes a bottom bar that opens a full-height sheet (a `dialog`).
- Under 760px: the header stacks (wordmark and total, search, slot), the aisle strip sticks, the grid
  is two columns, the offers rail scrolls sideways.

## Elevation and shape

Cards are flat with a 1px line. Only things that float have a shadow: dialogs and the phone basket
bar. Cards 12px radius, controls 8px.

## Motion

Colour changes in 150ms, the delivery meter fills in 300ms, a photo grows 3% on hover. All of it sits
inside `prefers-reduced-motion: no-preference`.

## Imagery

One product to a photograph, on wood, linen, paper or a plain board, in daylight, no packaging, no
labels, no people. Cropped to 4:3 and shown at about 200px wide, so the subject fills the frame.
These are openly licensed photographs from many photographers, not one studio set: light and
backgrounds vary. A real shop should replace them with its own pack shots taken on one surface, at
one angle, 560 by 420 or larger, keeping the `photo-<name>.webp` file names. Credits are in
`PHOTOS.md`.

## Data

`<script id="model">` in `index.html` is the only source: products, farms, aisles, delivery days and
windows, the starting basket, and `totals()`. Money is in cents and loose goods in grams.

- A line is price times quantity, or price per kg times grams, rounded to a cent.
- A sold-out line stays visible and is not charged.
- Delivery costs the chosen window's fee under R500 and nothing from R500.
- VAT shown is 15/115 of the standard-rated lines plus the delivery fee. Fresh fruit and vegetables,
  eggs, milk, brown bread, rice and dried pulses are treated as zero-rated. This is demo data, not
  tax advice.

## Components

`components.html` shows each control with its states. It shares the page's style block.

## Accessibility

Skip link, one `h1`, landmarks, labelled search, buttons for every control, `aria-pressed` on aisles
and slots, live region for confirmations, focus returned to the control used (or its neighbour) after
the basket redraws, native dialogs for the slot picker and the phone basket.

## Do and do not

- Do keep the unit price on every card. It is what lets a shopper compare.
- Do mark loose amounts as estimates wherever they are summed.
- Do not add a second action colour, star ratings or a countdown timer.
- Do not put a promotional banner above the offers rail; the shop starts in the first view.

## Known gaps

No product detail page, account, address form, payment or order history. Search is a text match, not
ranked. Stock does not change while the page is open. Not checked in Safari, Firefox, on a real phone
or with a screen reader.
