---
version: alpha
name: Bakery Cafe Site (İmbat Fırın)
description: A one-page site for a wood-oven bakery and tea room in İzmir, built as an oven timetable. Rows of loads in time order with a photograph strip and a derived state each, a demo clock that recounts every tray, a hold form and walking directions. Near-white ground, near-black ink, one amber, Lora throughout.

colors:
  ground: "#FFFDF8"
  on-ground: "#211A12"
  surface: "#FFFFFF"
  on-surface: "#211A12"
  ink: "#211A12"
  on-ink: "#FFFDF8"
  muted: "#665C4F"
  accent: "#F5BD3A"
  on-accent: "#211A12"
  accent-hover: "#E9AE24"
  accent-text: "#7C5300"
  line: "#E9E2D4"
  field-border: "#8A8172"
  error: "#A32C16"

typography:
  h1:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: "clamp(34px, 3.7vw, 52px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.018em
  h2:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: "clamp(28px, 2.8vw, 38px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.012em
  h3:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
  clock:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  row-time:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.1
  body:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Lora, Georgia, Times New Roman, serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45

rounded:
  s: 6px
  m: 10px

spacing:
  gutter: "clamp(20px, 5.5vw, 80px)"
  section: "clamp(72px, 8vw, 120px)"
  row: 14px
  strip: 132px

layout:
  max-width: 1280px
  row-columns: "104px 232px 1fr 196px"
  breakpoints: "1100px, 860px, 620px"

components:
  firstline: "Open or closed dot, address, hours. Always the first thing on the page."
  load-row: "Time and load name, product and one line, photograph strip, state with count, tray marks and price. data-state: later, oven, fresh, counter, last, gone, closed."
  nowline: "An amber rule between the loads that are out and the loads still coming."
  clock: "Large time, minus and plus 15 minute buttons, a range slider with a tick per load, a reset link."
  tray-marks: "One 26 by 9 px box per tray, filled with ink in proportion to what is left."
  hold-form: "Quantity stepper from 1 to 12, pickup time inside hours, name, one amber button with the sum."
  receipt: "A short definition list that says which load the tray comes from before and after holding."
---

## Intent

The page answers one question first: is it still there? A bakery visitor on a phone in the morning
does not want a story; they want to know which tray is out, how many are left and when the next one
comes. So the hero is a timetable, and every number on it comes from one array of loads in the page.

## Colour

Near-white and near-black carry the page, so the bread carries the warmth. Amber marks only three
things: now (the rule and the slider thumb), just out (the one filled state) and the one primary
button. Amber text (`#7C5300`) is for "last tray", the now label, held notes and step numbers. Amber
fill never carries white text. Contrast, measured: ink on ground 16.9, muted 6.4, amber text 6.7,
ink on amber 10.0, error 7.1, field border 3.8 (controls only).

## Type

Lora for everything, at four weights. Figures are lining everywhere and tabular in times, counts,
prices and hours; measured as served, its digits keep one width from 400 to 700. Turkish words carry
`lang="tr"` so İ and ı stay right in any change of case.

## Layout

A thin first line, a plain header, then the board head: the title with three one-line answers on the
left, the clock on the right. Below, one row per load: time, name, photograph strip, state. Sections
after the board are plain: a price list beside two photographs, the room, the hold form, directions.
A load that is gone shrinks to a ledger line with a 40px strip, so the page shortens as the morning sells
out and a sold-out morning never repeats one large picture.

## Elevation and shape

No shadows. Hairlines separate rows; one ink rule opens the hold section and each price group.
Radii are 6px on controls and 10px on photographs and the receipt.

## Motion

None beyond the browser's smooth scroll, which is off under `prefers-reduced-motion`. Moving the clock
changes text, tray marks and photographs with no animation.

## Imagery

All photographs were generated with OpenAI's image tool through Codex on 2026-12-23; they show no
real person, shop or product. One morning: window light from the left, low and warm, a 50 mm look,
pale ash wood, brushed steel and white marble, hands only, no faces and no lettering. See `PHOTOS.md`.

The strip says the state. A load still to come shows its bread washed out (saturation 0.3, opacity 0.42),
a load in the oven shows the peel (gevrek) or the fire (everything else), a load on the counter shows the
bread, and a load that is gone shows the empty tray. The room section uses three pictures of its own:
the room, the dough and the wrapping. To replace the set: shoot each product on its own tray from above and
slightly in front, keep the food in a horizontal band (strips are cropped to about 4:1), and shoot one
empty tray with crumbs on the same surface.

## Components

- **Load row**: state is text first ("Last tray"), with colour and picture as support. Never colour alone.
- **Tray marks**: an `img` role with a label such as "2 of 5 trays left".
- **Clock**: a native range input, so arrows, Home and End work. The buttons step 15 minutes.
- **Hold**: one hold at a time. It takes from the freshest gevrek load that is out by the pickup time
  and will still have enough; if none will, it names the first time that works.

## The rules the data keeps

A load never sells more than it holds, sells nothing before it is out or while the doors are shut, and
its count only falls during the day. Pickup times fall inside opening hours. Holds are 1 to 12 gevrek.

## Responsive behaviour

Under 1100px the strip drops under the name. Under 860px the navigation folds into a menu button and
the two-column sections stack. Under 620px a row is time and state, then name, then the strip.

## Accessibility

Skip link, one `h1`, ordered list for the loads, native controls, a visible ink focus ring, live
regions for the answers, the receipt and the form message, and text for every state.

## Do

- Put open or closed, the address and the hours on the first line.
- Derive counts, answers and the next load from one array.
- Say which load a held tray comes from.
- Keep amber rare.

## Don't

- Don't put the name over a dark photograph or add a cart.
- Don't draw wheat, a chalkboard or a "since" year.
- Don't add a second accent or a second font.
- Don't show a count the data cannot explain.
