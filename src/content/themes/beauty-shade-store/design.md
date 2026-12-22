---
version: alpha
name: "Agyeman / Shade Finder Store"
description: "A small skin and lip care shop in Accra. White ground, warm near-black ink, one hibiscus accent, Afacad Flux throughout. The colour on the page is the buyer's skin tone and nine tints painted on it."

colors:
  ground: "#FFFFFF"
  on-ground: "#1C1416"
  ink: "#1C1416"
  muted: "#665A5E"
  tint: "#FBEFF3"
  on-tint: "#1C1416"
  soft: "#F5F2F1"
  on-soft: "#1C1416"
  line: "#E8E2E4"
  edge: "#8A7E81"
  accent: "#9C1F4F"
  on-accent: "#FFFFFF"

typography:
  h1:
    fontFamily: "Afacad Flux, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  h2:
    fontFamily: "Afacad Flux, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  shade-name:
    fontFamily: "Afacad Flux, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Afacad Flux, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Afacad Flux, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.35
  caption:
    fontFamily: "Afacad Flux, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4

rounded:
  sm: "8px"
  md: "12px"
  full: "999px"

spacing:
  base: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-6: "24px"
  s-8: "32px"
  s-12: "48px"
  s-24: "96px"

layout:
  container: "1296px"
  gutter: "72px"
  header: "68px"
  drawer: "420px"

components:
  button-primary: "accent fill, white label, 48px tall, radius sm"
  button-quiet: "1px edge border, ink label, radius sm"
  swatch-patch: "rounded rectangle in the chosen skin colour carrying three painted balm strokes"
  shade-tab: "role label, shade name, one line; 2px accent top border when selected"
  skin-radio: "44px circle of the skin colour with its name under it"
  shelf-card: "square photograph on soft, name and price on one line, size, one sentence, one button"
  bag-drawer: "dialog from the right with lines, gift wrap, area, totals and arrival day"
---

# Agyeman: design notes

## Intent

A buyer on a phone or laptop in Accra wants to know which tint is hers, what it looks like on her
skin, what it costs and when it arrives. The finder answers the first two before anything else is
shown; the shelf, the routine, the ingredients and the delivery table follow. It is a small maker's
shop, not a cosmetics campaign.

## The one decision

The tints are painted on the buyer's skin tone. Each swatch is computed as
`pigment x cover + skin x (1 - cover)` from the shade data and the chosen depth and undertone, and
the page says it is a screen approximation. Everything else stays white and quiet so that the nine
colours and the six skin depths are the only colour in view.

A swatch is drawn as a balm swipe, not a pill: one path with a round start and a ragged tail, an SVG
filter (`#balm`) that roughens the edge and adds a fine waxy grain, and a soft blurred highlight
(`#sheen`). The fill is always the computed colour. The caption on the skin patch switches between
white, ink and black so it stays at 4.5:1 or better on all 18 skin colours.

## Colour

White ground, ink `#1C1416`, muted `#665A5E`, one hibiscus accent `#9C1F4F` for the primary button,
links, focus ring and selected state. `#FBEFF3` for the notice line, the routine band and the
selected delivery row. `#8A7E81` is the edge for controls (3:1 on white); `#E8E2E4` is a divider only.
The accent is the only accent: the skin tones and swatches are data.

## Type

Afacad Flux, 400, 500 and 600. The served font carries the cedi sign and tabular figures; it does
not carry the Twi letters, so copy uses plain Latin letters. Headlines are 500, never black.

## Layout

A thin notice line, a 68px header, then the finder beside a photograph that bleeds to the right
edge. Below: nine swatches in one row, a three column shelf, a tinted routine band, a photograph
beside an ingredient list, a delivery table, footer. Section padding 80px on desktop, 56px on phones.
The finder fits a 1440 x 900 first view. Below 960px the photograph moves under the finder (square,
then 4:5 on phones), the nine patches go three across below 1200px and the delivery table stacks on
phones. On a short screen the bag drawer scrolls as one column so the lines are never squeezed.

## Elevation, shape, motion

Flat. Hairlines and space separate sections. The only shadow is on the bag drawer. Radius 8px on
controls, 12px on photographs and panels. The drawer slides; nothing else moves, and reduced motion
removes the slide.

## Imagery

One matched set on a pale warm grey ground (close to `#F4F1EF`), soft window light from the upper
left, soft shadow to the lower right, true colour, no props beyond the raw ingredient:

1. A hand with three swatch strokes beside the open tube (first view, 2:3).
2. Tinted balm tube and cap. 3. Open tin of plain shea balm. 4. Jar of sobolo scrub with dried
calyces. 5. Jar of whipped body butter. 6. Tin of cocoa hand balm with cocoa beans. 7. Black soap
bar with a paper band. (2 to 7 square.)
8. A sack of shea nuts held by hands, a real photograph from Ghana (public domain).

Pictures 1 to 7 were generated with OpenAI's image tool through Codex on 23 December 2026. They show
no real person, product or brand. To replace them, photograph your own products in the same light on
the same ground and keep the square crop; a real hand with real swatches is better than a generated
one. `PHOTOS.md` lists each file.

## Data rules

- One array each for shades, skin tones, products, ingredients, routine steps and delivery areas.
  No price, total, date or swatch colour is typed into the markup.
- Suggestions: the evening pick is the deepest visible tint that suits the undertone; the everyday
  pick is lighter than it and close to the skin; the bright pick has the most colour without going
  much darker than the skin. All 18 depth and undertone combinations give three different shades and
  every shade is suggested to someone.
- Routine price is the three items less 10%. Bag total is its lines, the delivery fee and gift wrap.
- Arrival skips Sundays and 25 and 26 December; same-day applies before 14:00 in the central areas.
- The demo moment is Thursday 17 December 2026, 11:20, Accra. Change `TODAY` to move it.

## Accessibility

Skip link, real radio inputs for skin and undertone, visible focus ring, live regions for the picked
shade, the delivery answer and the bag announcements, a native dialog for the bag. Swatches always
carry the shade name, so colour is never the only signal.

## Do and do not

Do keep the finder in the first view. Do repaint every swatch from the same tone. Do say that screen
colour is approximate and that the balm has no sun protection. Do not add a face, a glow headline, a
pink field, a countdown, star ratings or a "clean" claim.
