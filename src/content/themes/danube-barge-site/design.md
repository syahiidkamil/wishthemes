---
version: alpha
name: "River Barge Operator / Vodostaj"
description: "Site for Vodostaj, an invented Serbian operator of pushed barge convoys on the Danube. The river is drawn to scale by kilometre, with gauges above and convoys below, before any sales copy. Pale water ground, near-black ink, one river blue, one red for actions and for the gauge that sets the draught, Trirong alone."

colors:
  ground: "#EDF3F5"
  on-ground: "#0F1C26"
  panel: "#FFFFFF"
  on-panel: "#0F1C26"
  ink: "#0F1C26"
  muted: "#4C5D69"
  river: "#1D5C85"
  water: "#D5E5EC"
  on-water: "#0F1C26"
  red: "#B1261B"
  on-red: "#FFFFFF"
  red-deep: "#8C1D14"
  line: "#CBD8DE"
  line-strong: "#6E808B"
  sets-row: "#FBEDEB"

typography:
  h1:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 38px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
  h2:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0em
  h3:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0em
  wordmark:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
    fontVariantNumeric: "lining-nums tabular-nums"
  gauge-reading:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
    fontVariantNumeric: "lining-nums tabular-nums"
  table:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
    fontVariantNumeric: "lining-nums tabular-nums"
  meta:
    fontFamily: "Trirong, Georgia, Times New Roman, serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  control: 4px
  card: 8px

spacing:
  page: 1296px
  gutter: "clamp(16px, 5vw, 72px)"
  section: 80px
  section-mobile: 56px

layout:
  content-max: 1296px
  header-height: 64px
  photo-band: "clamp(250px, 26vw, 340px)"
  strip-km-top: 1646.5
  strip-km-end: 150

components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.control}"
    height: 40px
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.on-red}"
  button-line:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 40px
  field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 42px
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  gauge-sets:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.red}"
    rounded: "{rounded.control}"
---

# Vodostaj

## Intent

A grain shipper with a parcel for the lower Danube asks three things before anything else: how much a barge takes this week, where the convoys are, and what a slot costs. The page answers them in that order. Gauges and positions come before any description of the company, as they do on a river information service. Vodostaj is invented, and so are its readings, rates, loads and convoys.

## Colour

Pale water `#EDF3F5` is the ground and white `#FFFFFF` the panel. Ink is `#0F1C26`, secondary text `#4C5D69`. River blue `#1D5C85` is the line of the river, gauge readings and links. Red `#B1261B` has two jobs only: actions, and the single thing that decides today (the gauge that sets the draught, its table row, the current surcharge band, the convoy you asked for). If a second thing is red, it should be because it also decides something.

Measured pairs: ink on ground 15.4:1, muted on ground 6.1:1, red on ground 5.9:1, white on red 6.6:1, river on ground 6.4:1, control borders `#6E808B` on panel 4.1:1.

## Type

Trirong only, 400, 500 and 600. Its bold digits are wider than its regular ones, so every figure in a table, total or readout is set in 400. Sentence case everywhere.

## Layout

One 1296px column. The first view is a full-width photograph band with a solid plate at its foot, then the strip. The plate carries a status sentence computed from the gauges, not a slogan. Below: gauges, cargo, quote, offices.

## The river strip

The one decision that makes this theme: every object on the river is placed by its kilometre. `x = (1646.5 - km) / (1646.5 - 150)`, downstream to the right. Gauges stand above the line, ports and locks on it, convoys below in two lanes, the pushboat drawn on the upstream side of a downbound convoy and on the downstream side of an upbound one. Empty stretches stay empty. Under 1040px the same ordered list turns vertical, upstream at the top, with kilometres in a left column and gaps that grow with distance.

## Data

All figures come from arrays at the top of the script: ports, locks, gauges, waybills, cargo, surcharge bands.

- Draught at a gauge: `min(2.50, (reading + crossing figure - 30) / 100)` m.
- Route draught: the lowest draught of the gauges between the two ports.
- Load per barge: `1,650 t x (draught - 0.60) / 1.90`, so 1,042 t at 1.80 m.
- Transit: km divided by 14 km/h downstream or 8 upstream, plus 2 h per lock.
- Rate: `4.00 + 0.0113 x km` EUR per tonne, 1.25 times upstream, then the low-water surcharge.

Port kilometres come from the Danube Commission's port lists (Budapest 1640, Mohács 1450, Vukovar 1335, Novi Sad 1254, Belgrade 1168, Smederevo 1116, Lom 743, Svishtov 554, Ruse 495, Silistra 380, Cernavodă 299), lock kilometres from the DoRIS lock list (942.95 and 863.70). The Budapest gauge at 1646.5 is from a Hungarian decree seen only as a search result. Galați at 150 and the positions of the other gauges (drawn at their port) are approximate. Check them all against a current official source before using them for a real river.

## Elevation and shape

No shadows. Panels are separated by a 1px line `#CBD8DE`; radius 4px on controls, 8px on panels and photographs.

## Motion

None beyond smooth scrolling to anchors, which is off under reduced motion.

## Imagery

Real river photographs, plain daylight, taken from the bank or the water:

1. A pushed convoy seen from the side, wide, with water below it for the plate.
2. A crane at a quay.
3. A lock chamber on the river.
4. A moored pushboat and barge at a port.

No sea-going container ships, no globes, no people as the subject. The current set is from spring and summer; a winter convoy would suit the December date better. Replace any file keeping its name; credits are in `PHOTOS.md`, and painted company names were removed from two files.

## Components

Header, red and outlined buttons, fields with an error line, status plate, waybill field with its readout, gauge marker (normal and deciding), port, lock, convoy button (normal and lit), gauge table, surcharge bands, barge cross-section with a slider, cargo table that becomes cards on a phone, estimate list, confirmation line, office block, footer. All are on `components.html`.

## Responsive behaviour

1400px and wider shows full gauge labels; 1041 to 1399 shortens them; on the horizontal strip Smederevo's label sits 16px right of its tick so it stays clear of Novi Sad's; 1040 and below turns the river vertical; 860 and below folds the navigation behind Menu; 640 and below stacks forms and turns cargo rows into cards. No horizontal page scroll at 360px.

## Accessibility

The strip is an ordered list in river order, so it reads the same with styles off. Convoys are buttons with `aria-pressed`; the readout and estimate are polite live regions; the waybill error is an alert. Status is never colour alone: the deciding gauge says "sets", its row carries a tag.

## Do and don't

- Do put today's levels before anything about the company.
- Do compute every figure from the data arrays.
- Do label what is approximate or invented.
- Don't draw a map or bend the river: distance is the point.
- Don't add a second accent or use red for decoration.
- Don't set figures in bold.
