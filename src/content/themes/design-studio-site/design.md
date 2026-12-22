---
version: alpha
name: "Design Studio Site / Lira Ocampo"
description: "One-page site for Lira Ocampo, an invented design studio in Mexico City. White ground, near-black ink, lime only as a block behind ink. Work comes first: four large tiles that open in place into a case. Darker Grotesque for headings, Asap for text, figures and the client wordmarks."

colors:
  paper: "#FFFFFF"
  on-paper: "#10140C"
  soft: "#F4F4EF"
  on-soft: "#10140C"
  ink: "#10140C"
  on-ink: "#FFFFFF"
  muted: "#5A5F52"
  line: "#E1E3DA"
  edge: "#83887A"
  lime: "#8FE03A"
  on-lime: "#10140C"
  on-lime-muted: "#33500F"

typography:
  statement:
    fontFamily: "Darker Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.01em
  h2:
    fontFamily: "Darker Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: 76px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.02em
  case-title:
    fontFamily: "Darker Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
  tile-title:
    fontFamily: "Darker Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: 29px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "Darker Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: 25px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.01em
  body:
    fontFamily: "Asap, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  meta:
    fontFamily: "Asap, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  client-wordmark:
    fontFamily: "Asap, system-ui, sans-serif"
    fontSize: 98px
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: -0.005em
    fontStretch: 75%

rounded:
  sm: 4px
  full: 9999px

spacing:
  gap: 24px
  row: 40px
  section: 112px
  section-mobile: 64px
  gutter: "clamp(18px, 4vw, 56px)"

layout:
  maxWidth: 1440px
  work: "two tiles to a row, 7fr 5fr then 5fr 7fr; one column below 900px"
  case: "4fr text and 8fr pieces; one column below 1100px"
  tileRatio: "761 / 560 and 543 / 560; 4 / 5 below 600px"

components:
  mark:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
    padding: "6px 12px 10px"
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
    rounded: "{rounded.sm}"
    height: 42px
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 42px
  tile-toggle:
    size: 38px
    borderColor: "{colors.edge}"
    rounded: "{rounded.full}"
    openBackgroundColor: "{colors.lime}"
  case:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.on-soft}"
    rounded: "{rounded.sm}"
  contact-band:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
---

# Lira Ocampo

## Intent

The reader is the owner of a bakery with three shops who is comparing four studios. The page answers two questions fast: has this studio done something like mine, and how do I reach a person. So the work is in the first view with the client's trade under each tile, and a named person, a date and a button sit beside the studio's one sentence.

## Colour

White is the page. Ink does the reading. Lime appears only as a block with ink on it: the wordmark, the primary button, the open state of a tile, the week bars and the contact band. Lime on white measures about 1.6 to 1, so it is never text and never a thin line. Everything colourful on the page belongs to a client's identity or a photograph.

| Pair | Ratio |
|---|---|
| ink on paper | 18.63 |
| muted on paper | 6.58 |
| muted on soft | 5.96 |
| ink on lime | 11.43 |
| on-lime-muted on lime | 5.62 |
| edge on paper (control edge, not text) | 3.64 |

## Type

Darker Grotesque sets headings and nothing with digits, because its figures are proportional and widen in bold. Asap sets text, every figure (tabular) and the client artwork. Its width axis gives the clients a condensed cut without a third family.

## Layout

A header with the wordmark, four links and Mexico City's time. One sentence, then the work: two rows of two unequal tiles. Then Services as plain lists with a week by week run of one identity, the Studio with two photographs and four names, and the contact band.

## Elevation and shape

The page itself is flat: hairlines and 4px corners. Shadows belong only to printed pieces (bag, price slip, packet, sign), so that they read as objects lying on something.

## Motion

A photograph scales slightly under the pointer and an opened case rises 10px as it appears. Both stop under `prefers-reduced-motion`.

## Imagery

Each tile shows one piece of the client's printed matter:

| Tile | Shot | Piece laid on it |
|---|---|---|
| Horno Sabino | none, flat artwork on a brown board | bread bag with a crimped top and the day's price slip |
| Semillas Almácigo | a parcel being tied in window light | a maize packet |
| Casa Ocotillo | lettered keys, close | the reading room arrow sign |
| Taller Aguada | palette, brushes and a blank notebook, from above | the notebook cover |

The studio section uses two photographs of hands and printed matter. A photograph is captioned as the studio's project only when its objects are unmarked. See `PHOTOS.md`.

## Components

- **Project tile:** a link with a picture, the name in bold, the trade in ink and the discipline in grey, over a hairline. The round plus turns into a lime cross when the case is open.
- **Case:** opens under its row on wide screens and under its own tile below 900px. Text column (client, trade, city, year, brief, what was made, colours), then the pieces. Previous, Close and Next at the foot. Escape closes, Back closes, and the address carries `#case-<id>`.
- **Without JavaScript:** all four cases are printed under their tiles. Lists built from data (prices, packets, calendar, term, weeks) need JavaScript.
- **Data:** bread prices, seeds and sowing months, term classes, pigments and the week run are arrays at the top of the script. Years, trades and briefs are written once, inside each project.

## Responsive behaviour

Below 1100px the sentence and the availability line stack and the case becomes one column. Below 900px the links move to a second header row and the tiles stack. Below 600px tiles become 4 by 5 and the bakery tile keeps only the bag.

## Accessibility

A skip link, one `h1`, landmarks, `aria-expanded` and `aria-controls` on each tile, focus moved to the case heading on open and returned to the tile on close, a visible 2px ink focus ring, and a status line for the copy button.

## Do

- Keep four to six projects, each large. Add a filter only from six.
- Name the client's trade on the tile.
- Draw identity as printed pieces a press could make.

## Don't

- Do not add a logo row, a client marquee, device mockups or a custom cursor.
- Do not set lime as text or as a rule on white.
- Do not set a figure in Darker Grotesque.
- Do not caption a photograph with a visible third party design as the studio's own.
