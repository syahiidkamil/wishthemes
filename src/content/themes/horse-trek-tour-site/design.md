---
version: alpha
name: "Horse Trek Tour Site / Ashuu Rides"
description: "One-page site for Ashuu Rides, an invented six-day horse trek from Karakol, Kyrgyzstan. The itinerary is six tall photographs side by side; a pressed day widens into a landscape with its account under it. Warm off-white, near-black ink, one sandstone red, Rasa throughout."

colors:
  ground: "#FBF8F2"
  on-ground: "#17130F"
  panel: "#F3EEE4"
  on-panel: "#17130F"
  ink: "#17130F"
  on-ink: "#FBF8F2"
  muted: "#5C544B"
  accent: "#9E1B1F"
  on-accent: "#FFFFFF"
  accent-deep: "#7F1418"
  on-accent-deep: "#FFFFFF"
  line: "#E3DBCD"
  edge: "#8C8274"
  white: "#FFFFFF"
  on-white: "#17130F"

typography:
  brand:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.45
  h1:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.005em
  h1-phone:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.1
  h2:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.005em
  h2-phone:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.1
  day-title:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  lede:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  price:
    fontFamily: "Rasa, Iowan Old Style, Georgia, serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  photo: 6px
  field: 8px
  card: 12px
  pill: 999px

spacing:
  gutter: 32px
  gutter-1279: 24px
  gutter-phone: 16px
  day-gap: 8px
  section: 112px
  section-phone: 80px
  split-gap: 96px
  page-max: 1440px

layout:
  header-height: 88px
  shot-height: "clamp(430px, calc(100vh - 288px), 640px)"
  unroll: 236px
  open-column-grow: 4.2
  band-height: 176px
  band-height-phone: 128px
  breakpoint-bands: 1100px

components:
  button-accent:
    backgroundColor: "#9E1B1F"
    textColor: "#FFFFFF"
    hoverBackgroundColor: "#7F1418"
    rounded: 999px
    height: 40px
  button-ghost:
    backgroundColor: "#FBF8F2"
    textColor: "#9E1B1F"
    borderColor: "#9E1B1F"
    rounded: 999px
  day-column:
    backgroundColor: "#FBF8F2"
    rounded: 6px
  calculator:
    backgroundColor: "#FFFFFF"
    borderColor: "#E3DBCD"
    rounded: 12px
  chip-selected:
    backgroundColor: "#9E1B1F"
    textColor: "#FFFFFF"
    rounded: 999px
  field:
    backgroundColor: "#FFFFFF"
    borderColor: "#8C8274"
    rounded: 8px
---

# Ashuu Rides

## Overview and intent

For a small operator who sells one multi-day trip direct: a ride, a walk, a sail, a cycle. A buyer asks what each day is like, what it costs for their group, whether they are able to do it and how to reach the start. The page answers in that order.

The one distinctive decision: **the itinerary is the row of photographs**. There is no hero and no list of days under one. Pressing a day widens its column, the tall slice becomes the whole landscape, and the account of the day opens under it, level with the other five.

Considered and rejected: one hero photograph above an accordion of days (the pictures become decoration); a sideways-scrolling film (hides days); destination cards for a catalogue of trips (every travel template); invented place names (the photographs are real, so an invented caption would present one place as another).

## Data rules

One array, `DAYS`, holds each day's title, sleeping place, riding hours, photograph and account, plus `way`, a list of `[km from the day's start, height in m]`. Everything numeric is derived from it: distance is the last km of a day, the highest point is the largest height, climb is the sum of the rises, the totals are sums, and the height line is those points. A console error fires if a day does not start where the day before ends.

Prices are `PRICES` (by group size) and `DEPOSIT`. Departures are computed: every Monday from mid-June whose Saturday falls by 15 September. A month with none says why and offers the nearest.

## Colour

Warm off-white, near-black ink and one red. The red is the Jeti-Oguz sandstone and it is used for the brand, the actions, the price and the open day on the height line. No gradients, no tinted photographs.

| Pair | Ratio |
|---|---|
| ink on ground | 17.43 |
| muted on ground | 7.01 |
| muted on panel | 6.43 |
| red on ground | 7.53 |
| white on red | 7.98 |
| white on red-deep | 10.42 |
| ground on ink (selected month) | 17.43 |
| edge on ground (control borders, 3:1 needed) | 3.56 |

`line` is for hairlines and chart gridlines only; a control edge uses `edge`.

## Type

Rasa, one family, 400 to 700. It has true tabular figures at the same width in bold (measured), so prices and heights line up. Sentence case. No small capitals, no letterspaced eyebrows.

## Layout

Width stops at 1440px for the header, the strip and the sections, so left edges line up. The header is one line: brand, the page's `h1`, four links, one button. Six equal columns with 8px between them; the open one takes `flex-grow: 4.2` and its photograph gives up `unroll` of height to the account, so the row stays level. A one-line summary (distance, hours, nights, price range, season) closes the first view. Sections are two columns (text and calculator, rules and a portrait, journey legs and a wide photograph) and are separated by space, not boxes. The calculator is the one card.

## Elevation and shape

Flat: hairlines and tint, no shadows. Photographs 6px, fields 8px, the calculator 12px, buttons and chips fully round.

## Motion

The open column grows and its photograph shortens over 550ms; the account fades up after it. Hover scales a closed photograph by 2.5%. All of it stops under `prefers-reduced-motion`.

## Imagery

The shot list, one per day, all landscape a rider would see: day 1 horses at the start; day 2 the first camp; day 3 the valley reached after the pass; day 4 the lake that is the far point; day 5 the last camp; day 6 the view on the way home. Then one saddled horse close up (riding section) and one wide picture of riders in the country (journey section). Clear daylight, open sky, no filters, no faces, no drone sunsets. A photograph taken elsewhere says so in its caption. Credits and replacement rules: `PHOTOS.md`.

## Components

- **Day column:** photograph, a round plus mark, day and date, title (the button, stretched over photograph and caption), sleeping place, `km · hours · height`, and the hidden account.
- **Height line:** SVG drawn from `DAYS` at the box's width; day bands with dates, the pass in red, sleeping places as circles, the open day in red. Pressing a band opens that day.
- **Price bands and calculator:** table with the current band tinted; month segments, Monday chips, a rider stepper, price each, group total, deposit and balance.
- **Rules list:** term on the left, one sentence on the right.
- **Enquiry form:** departure shared with the calculator; answers the weight limit and a first-time rider in words. It sends nothing.

## Responsive behaviour

- 1100px and up: six columns.
- 640 to 1099px: six bands, photograph left and caption right; the open one goes full width. Navigation folds into a Menu button.
- Under 640px: photograph above caption, 128px tall; the height line shortens its labels.

## Accessibility

Each day is a real button with `aria-expanded` and `aria-controls`; left and right arrows move between days and Escape closes. The height line has a text summary, and every figure it shows is also in the captions. The price result is announced politely. Form errors are written under their fields and focus moves to the first.

## Do and don't

- Do keep one trip and six (or five to seven) photographs; do write each day in the operator's own words.
- Do change heights, season and prices in the arrays, never in the markup.
- Don't add a hero, a map with a dashed route, review stars, icon rows or an "adventure awaits" line.
- Don't caption a photograph as a place it does not show.
- Don't trust the heights, season or route here for a real ride: the business is invented and the figures are approximate.
