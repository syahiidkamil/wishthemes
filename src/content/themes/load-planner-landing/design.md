---
version: alpha
name: "Load planner landing / Ralla"
description: "Landing page for Ralla, invented load planning software for pallet haulage. A 13.6 m trailer deck drawn flat from above, three axle bars under their own axles and a gross line, on a dark ground with one green accent for inside a limit. Sofia Sans with Sofia Sans Condensed for pallet labels and weights."

colors:
  ground: "#16191B"
  on-ground: "#ECF0F1"
  surface: "#1C2023"
  on-surface: "#ECF0F1"
  raised: "#24292D"
  on-raised: "#ECF0F1"
  ink: "#ECF0F1"
  ink-2: "#BBC4C9"
  ink-3: "#929DA4"
  line: "#31383D"
  edge: "#6E797F"
  slot-line: "#646F76"
  accent: "#86D4A0"
  on-accent: "#0E1C13"
  accent-hi: "#9BE0B2"
  over: "#FF8B73"
  over-deep: "#6B2E23"
  over-tint: "#2A2020"
  on-over-tint: "#FF8B73"
  d1: "#CBB687"
  d2: "#8AAACB"
  d3: "#AFA0CD"
  on-drop: "#14181A"
  paper: "#FBFBF8"
  paper-ink: "#16191B"
  paper-ink-2: "#4A5257"
  paper-line: "#D6D9D5"
  paper-hold: "#A62F18"

typography:
  h1:
    fontFamily: "Sofia Sans, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: 50px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.022em
  h2:
    fontFamily: "Sofia Sans, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.018em
  lead:
    fontFamily: "Sofia Sans, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Sofia Sans, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    fontVariantNumeric: "tabular-nums lining-nums"
  button:
    fontFamily: "Sofia Sans, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1
  figure:
    fontFamily: "Sofia Sans Condensed, Sofia Sans, Arial Narrow, Arial, sans-serif"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.1
  pallet-number:
    fontFamily: "Sofia Sans Condensed, Sofia Sans, Arial Narrow, Arial, sans-serif"
    fontSize: 23px
    fontWeight: 700
    lineHeight: 1
  pallet-weight:
    fontFamily: "Sofia Sans Condensed, Sofia Sans, Arial Narrow, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1
  price:
    fontFamily: "Sofia Sans Condensed, Sofia Sans, Arial Narrow, Arial, sans-serif"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1
  fine:
    fontFamily: "Sofia Sans, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  slot: 4px
  control: 6px
  panel: 12px
  pill: 999px

spacing:
  base: 4px
  gutter: 32px
  gutter-phone: 16px
  section: 112px
  section-phone: 72px

layout:
  container: 1280px
  cab-column: 148px
  deck-height: 204px
  deck-height-phone: 556px
  breakpoint-compact: 1100px
  breakpoint-menu: 900px
  breakpoint-phone: 760px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    height: 42px
  panel:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.panel}"
  pallet:
    backgroundColor: "{colors.d1}"
    textColor: "{colors.on-drop}"
    rounded: "{rounded.slot}"
  empty-place:
    border: "1px dashed {colors.slot-line}"
    rounded: "{rounded.slot}"
  axle-meter:
    backgroundColor: "{colors.raised}"
    fill: "{colors.accent}"
    height: 10px
  axle-meter-over:
    fill: "135 degree hatch of {colors.over} and {colors.over-deep}"
    height: 10px
  verdict-over:
    backgroundColor: "{colors.over-tint}"
    textColor: "{colors.on-over-tint}"
  loading-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
---

## Intent

Ralla sells to the person who writes the loading order: a dispatcher at a shipper with a yard. The page's argument is that the floor and the weight give different answers, so the product is the first thing on the page: a trailer seen from above with its axle loads under it, showing a plan that fails, and one press that fixes it. "Ralla" is the Italian haulier's word for the fifth wheel.

The one quiet decision: the trailer's own ruler carries the window the load centre may sit in, computed from the limits. The bars say what is wrong; the ruler says which way to move.

## Data and rules

Everything on the page comes from one plan array and two constant objects (`RIG`, `LIMIT`) in the script.

- 33 places: 11 rows of 1.2 m, three lanes. 22 pallets of 1,150 kg: 40 t gross less 14.5 t empty leaves 25.5 t, and 22.17 pallets.
- Beam model: kingpin 1.7 m and trailer axle group 9.4 m from the headboard. The share on the kingpin goes 92% to the drive axle and 8% to the steer axle. Empty: steer 5,300, drive 2,300, on the kingpin 1,900, trailer axles 5,000 kg.
- Flush with the headboard the load centre is at 6.60 m and the drive axle reads 12,512 kg. With a 40 cm gap, 7.00 m and 11,303 kg. For 25,300 kg the centre may sit from 6.94 to 7.44 m.
- Every leg is recomputed: flush is also over after the first drop (11,523 kg). Loading the first drop at the doors reads 13,281 kg after that drop.
- Limits: Directive 96/53/EC Annex I, EUR-Lex consolidated text of 14 August 2019, read on 23 December 2026. 40 t for a five or six axle articulated vehicle, drive axle 11.5 t, tri-axle 24 t at 1.3 to 1.4 m spacing, drive axle at least 25% of gross in international traffic. A revision (2023/0265) had been proposed; check for a newer text before using any figure. The steer figure of 7,500 kg is not from the directive: it is an example plate.
- The model is lengthwise only. It does not check side balance or load securing, and the page says so. It never calls a load legal: it says it is inside the limits it checks.

## Colour

Dark ground, one accent, a soft green. It means "inside the limit" and marks the primary action; nothing else is green apart from section eyebrows. Over a limit is coral, and also a diagonal hatch and the words "Over by", so it never rests on hue. The three drop colours are muted sand, blue and lilac and each pallet also carries its drop number. The loading sheet is the one light surface, because it gets printed.

| Text on ground | Ratio |
|---|---|
| ink on ground / surface / raised | 15.39 / 14.29 / 12.80 |
| ink-2 on ground / surface / over-tint | 9.97 / 9.26 / 8.94 |
| ink-3 on ground / surface | 6.38 / 5.92 |
| accent on ground / surface | 10.04 / 9.33 |
| on-accent on accent / accent-hi | 10.00 / 11.47 |
| over on ground / surface / over-tint | 7.73 / 7.18 / 6.93 |
| on-drop on d1 / d2 / d3 | 9.00 / 7.40 / 7.43 |
| paper-ink / paper-ink-2 / paper-hold on paper | 17.04 / 7.69 / 6.66 |
| edge on surface / ground (control borders) | 3.67 / 3.96 |
| slot-line on ground (empty places) | 3.43 |

## Type

Sofia Sans for everything read as text, at 400 to 600. Sofia Sans Condensed for what sits in a small box or is compared as a figure: pallet labels, axle weights, ruler labels, the price. Both have tabular figures that keep their width in bold as served by Google Fonts.

## Layout

A 1280 px container. The headline sits on one line at desktop width with the lead under it and the three drops as a legend beside it, then the planner panel: head with the gap control, verdict strip, ruler, cab and deck, wheels, three axle blocks placed under their axles, one gross line across the whole vehicle, sources. At 1440 by 900 the whole plan is in the first view.

## Elevation and shape

Flat. Hairline borders, 4 px on pallets, 12 px on panels, pill buttons. No shadows, gradients or glow.

## Motion

Meter widths and the deck offset ease over 250 to 300 ms. Nothing loops. All of it stops under `prefers-reduced-motion`.

## Imagery

No photographs, on purpose: the thing being sold is a drawing that computes, and a truck photograph beside it would be decoration. The trailer, cab and wheels are HTML boxes placed from the model. Icons are Lucide (ISC). If you add a photograph, one loading bay lower down the page is enough; keep the first view for the plan.

## Components

Segmented gap control, verdict strip (over, inside), pallet place (empty, three drops, picked up), ruler with window and marker, axle block (inside, over), gross line, order table that becomes cards on phones, unloading leg with a small floor plan, loading sheet with stamp (inside, hold), price with seat stepper, demo form with field errors. See `components.html`.

## Responsive behaviour

- Under 1100 px the cab narrows, the drop legend moves under the lead and the axle blocks share three equal columns.
- Under 900 px the navigation becomes a menu and two-column sections stack.
- Under 760 px the deck turns upright, headboard at the top, so a place stays wide enough to press; the truck's right side stays on the right. The ruler and wheels are hidden and the axle blocks stack. Arrow keys follow the turned deck.
- Printing prints only the loading sheet, on one page.

## Accessibility

A skip link, one `h1`, landmarks. Each place is a button with a spoken name (town, drop, weight, row, side). One tab stop for the deck: arrows move between places; Enter or a press picks a pallet up, arrows then move it, Escape puts it down. Each move is announced with the new axle loads. Status changes use `role="status"`. Focus is a 2 px accent outline.

## Do and don't

- Do compute every figure from the plan array; change a tare or a limit in one place.
- Do keep the words and the hatch beside the colour when something is over.
- Do say which text of a rule a limit comes from, and use the lower of plate and law.
- Do not call a load legal or compliant.
- Do not replace the flat deck with an isometric container, a map or a row of metric tiles.
- Do not use the green for decoration.
