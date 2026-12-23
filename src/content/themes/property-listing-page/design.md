---
version: alpha
name: Tramuntana Nekretnine
description: A single property listing page for one stone house. The floor plan is drawn from room data and picks the photograph.
colors:
  ground: "#FFFFFF"
  ink: "#1C1B17"
  muted: "#5F5C53"
  tint: "#F4F3ED"
  accent: "#3E5B2A"
  accent-hover: "#30471F"
  on-accent: "#FFFFFF"
  accent-soft: "#E5ECDC"
  line: "#E2E0D6"
  field: "#86826F"
  wall: "#6A675C"
  error: "#8C2B12"
  rule-tint: "#CFCCBF"
  photo-ground: "#B9AE9C"
typography:
  h1:
    fontFamily: "Old Standard TT"
    fontWeight: 400
    fontSize: "clamp(29px, 3vw, 42px)"
    lineHeight: 1.1
  h2:
    fontFamily: "Old Standard TT"
    fontWeight: 400
    fontSize: "clamp(28px, 2.6vw, 36px)"
    lineHeight: 1.15
  h3:
    fontFamily: "Old Standard TT"
    fontWeight: 400
    fontSize: "26px"
    lineHeight: 1.2
  prose:
    fontFamily: "Old Standard TT"
    fontWeight: 400
    fontSize: "21px"
    lineHeight: 1.55
  body:
    fontFamily: "Rubik"
    fontWeight: 400
    fontSize: "16px"
    lineHeight: 1.55
  small:
    fontFamily: "Rubik"
    fontWeight: 400
    fontSize: "13px"
    lineHeight: 1.5
  button:
    fontFamily: "Rubik"
    fontWeight: 500
    fontSize: "14px"
    lineHeight: 1.2
rounded:
  control: "4px"
  media: "6px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  section: "clamp(64px, 8vw, 112px)"
  split-gap: "40px"
layout:
  max-width: "1440px"
  header-height: "64px"
  plan-column: "488px"
components:
  button-primary: { backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}", rounded: "{rounded.control}", height: "40px" }
  room: { backgroundColor: "{colors.ground}", textColor: "{colors.ink}" }
  room-selected: { backgroundColor: "{colors.accent-soft}", borderColor: "{colors.accent}" }
  slot: { borderColor: "{colors.field}", rounded: "{rounded.control}", height: "40px" }
  slot-selected: { backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}" }
---

# Tramuntana Nekretnine

A listing page for one house, not a portal. The buyer is far away, has one evening, and wants to know how the house is laid out before driving two hours to see it. So the first view is the floor plan of both floors next to one photograph. Pressing a room changes the photograph and the facts under it.

## Colour

White ground, warm near-black ink, one olive green taken from the painted shutters in the photographs. A stone tint (`tint`) marks the single money section. Green is used for the chosen room, the chosen viewing slot and the one filled button. Nothing else is coloured.

| Pair | Ratio |
|---|---|
| ink on ground | 17.23 |
| ink on tint | 15.50 |
| ink on accent-soft | 14.25 |
| muted on ground | 6.68 |
| muted on tint | 6.01 |
| muted on accent-soft | 5.53 |
| on-accent on accent | 7.68 |
| on-accent on accent-hover | 10.26 |
| field border on ground (controls) | 3.86 |
| wall on ground | 5.66 |
| error on ground | 8.50 |

## Type

Old Standard TT sets the headings, the two paragraphs about the house and the two client quotes: a nineteenth century face for an 1887 house, at regular weight only except the wordmark. Rubik sets everything a buyer reads as data: room names, areas, prices, dates, form fields. All figures use `tabular-nums lining-nums`. Totals stay in regular weight and grow in size, because Rubik's bold digits are wider.

## Layout

- 1440 wide: title line with price, then a 488px plan column and a 3:2 photograph that takes the rest. Both floors fit above the fold at 900 high.
- Below 900: the photograph comes first, the two floors sit side by side.
- Below 640: one floor at a time behind a two button switch, so the photograph and the plan share a screen.
- Below the fold: two paragraphs beside the house front, a courtyard and town pair, facts, the sums, a viewing form, then the agent with six sold homes and two quotes.

## Elevation and shape

No shadows. Hairlines separate rows, 4px radius on controls, 6px on photographs. Nothing is ever laid on top of a photograph.

## Motion

Only the header's listing name fades in once the title has scrolled away. Smooth scrolling is turned off under `prefers-reduced-motion`.

## The floor plan

Rooms are a data array: name, floor, position in metres, area, window directions, sentence and photograph. Walls, windows, doors and the stair are drawn from a second small array in the same coordinates, so changing a room changes the drawing. Room buttons are absolutely placed over an SVG of the walls. The footprint is 10 by 6 m inside, the areas add to 112.0 m² (60.0 down, 52.0 up).

## Imagery

All pictures of the house and the portrait were generated with OpenAI's image tool through Codex and show no real place or person. One photograph, Motovun, is real (CC BY). `PHOTOS.md` lists each file.

Shot list, to replace with your own: living room from the corner facing two windows, kitchen with the table by its window, entrance with the stair, WC, three bedrooms, bathroom, landing, the house front straight on, the courtyard, one portrait against a stone wall, one view of the nearby town. One house, one lens (about 24mm), one eye height, low winter sun, and one shared grade (a little lighter and less saturated than the generator returns). Keep windows and doors exactly where the plan draws them: that match is what makes the plan believable.

## Components

Header with listing tag, primary and outline buttons, title and price, plan with room states, floor switch, room caption with previous and next, facts rows, cost table with subtotal and total, viewing slots (free, chosen, taken), form fields and messages, agent block, sold table, quote.

## Accessibility

The plan is a radio group: Tab reaches one room per floor, arrow keys walk all nine in order and switch floor. Each room's label reads name, area and floor. The caption under the photograph is a polite live region. Slots are native radios. The sold table becomes stacked rows on a phone with its header kept for screen readers.

## Do and don't

- Do keep the figures computed from the arrays, and dates built from the calendar.
- Do label every estimate as an estimate and every invented fact as invented.
- Don't add a search bar, a mortgage slider or a gallery grid: this page is about one house.
- Don't put a price card or a caption on a photograph.
