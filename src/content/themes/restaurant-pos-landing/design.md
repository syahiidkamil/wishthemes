---
version: alpha
name: "Restaurant POS landing / Passline"
description: "Landing page for Passline, an invented restaurant point of sale. A kitchen board with an 86 button, a handheld order, a table QR menu and a delivery listing read one array of counts, so a sold out dish is struck through on all four at once. Off-white ground, one deep green, Special Gothic with PT Mono for kitchen slips."

colors:
  ground: "#FAFBF8"
  on-ground: "#151A16"
  card: "#FFFFFF"
  on-card: "#151A16"
  panel: "#EFF3EC"
  on-panel: "#151A16"
  ink: "#151A16"
  on-ink: "#FFFFFF"
  on-ink-muted: "#C9D3C7"
  muted: "#545E56"
  accent: "#1E5B3C"
  accent-hover: "#16452D"
  on-accent: "#FFFFFF"
  line: "#DDE4D9"
  line-strong: "#7E887F"
  out: "#A3261B"
  on-out: "#FFFFFF"
  out-bg: "#FBE9E6"
  on-out-bg: "#A3261B"
  low: "#7A4B00"
  low-bg: "#FBF0D6"

typography:
  h1:
    fontFamily: "Special Gothic, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(36px, 4.3vw, 58px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.022em
  h2:
    fontFamily: "Special Gothic, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.018em
  lead:
    fontFamily: "Special Gothic, system-ui, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Special Gothic, system-ui, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    fontVariantNumeric: "tabular-nums lining-nums"
  button:
    fontFamily: "Special Gothic, system-ui, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1
  count:
    fontFamily: "Special Gothic, system-ui, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
  slip:
    fontFamily: "PT Mono, ui-monospace, Menlo, monospace"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.65

rounded:
  control: 8px
  card: 12px
  panel: 18px
  slip: 4px

spacing:
  base: 4px
  gutter: 40px
  gutter-phone: 16px
  section: 112px
  section-phone: 72px

layout:
  container: 1296px
  header-height: 64px
  board-columns: "2.06fr board, 3fr for three screens"
  breakpoint-stack: 1179px
  breakpoint-menu: 1000px
  breakpoint-phone: 760px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 40px
  button-86:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.line-strong}"
    rounded: "{rounded.control}"
    height: 32px
  button-86-pressed:
    backgroundColor: "{colors.out}"
    textColor: "{colors.on-out}"
  screen:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.card}"
  board-head:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  row-sold-out:
    backgroundColor: "{colors.out-bg}"
    textColor: "{colors.on-out-bg}"
  strike:
    color: "{colors.out}"
    height: 1.5px
  kitchen-slip:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.slip}"
---

## Intent

Passline sells to the person who runs a grill floor and has had to walk back to a table to say the fish is gone. The page says one thing, "Sell the last sea bass once", and then lets the visitor do it: fire an order and the count falls on the kitchen board, the waiter's handheld, a guest's QR menu and the delivery listing together.

The one quiet decision: when a dish goes, one red line is drawn across its name on every screen at the same moment.

86 is kitchen shorthand for sold out. The page spells that out once under the board.

## Data and rules

Everything comes from one array (`MENU`) and a short queue of table orders (`ORDERS`) in the script.

- left = prepped - sold - waste. Sea bass: 18 - 15 - 0 = 3.
- A dish is unavailable when its count is 0 or the kitchen has 86'd it. An order holding one cannot be fired until it is swapped.
- Low means 4 or fewer. It is shown in words and in the count's colour.
- Mezze and salads are made to order and not counted.
- Price: USD 59 per site with 2 tills, USD 15 for each extra till. Four tills are USD 89.
- The four slips are written from the figures at the start of the evening and at close (178 prepped, 160 sold, 3 thrown away, 15 left), so firing and undoing never rewrite them.
- "Now" is Saturday 19 December 2026, 20:14. Each fire moves the clock one minute.

## Colour

Off-white ground, a pale green-grey panel behind the four screens, white cards. One accent, a deep green, for the primary action and the menu's section labels. Red means unavailable and amber means running low; each state also has a word ("Sold out", "86'd", "left") or a shape, so neither rests on hue. The kitchen board has an ink header because it is the screen the others read.

| Pair | Ratio |
|---|---|
| ink on ground / card / panel / out-bg | 16.97 / 17.63 / 15.70 / 15.03 |
| muted on ground / card / panel / out-bg | 6.50 / 6.75 / 6.01 / 5.75 |
| accent on card, white on accent | 8.02 |
| white on accent-hover | 10.92 |
| out on card / out-bg, white on out | 7.37 / 6.28 / 7.37 |
| low on card / ground | 7.41 / 7.13 |
| on-ink-muted on ink | 11.44 |
| line-strong on card / ground / panel (control edges, 3:1 needed) | 3.67 / 3.54 / 3.27 |

`line` is a decorative hairline and is not used for control edges.

## Type

Special Gothic for everything, 400 to 700. Its figures are tabular as served by Google Fonts and keep their width in bold. PT Mono is used only for kitchen slips and for what a station receives.

## Layout

A 1296 px container. The first view is the headline, one sentence and the four screens: the board takes a little under half the width, the three guest and floor screens share the rest. Below 1180 px the board goes full width with the three screens under it. Below 760 px the three screens become tabs (Handheld, Table menu, Delivery) and the board keeps dish, count and 86 button, with the other figures written under the dish name.

Under the first view: a line naming the kinds of kitchen, a station table, four slips from one evening, an offline table, one price with a till stepper, a demo form and the footer.

## Elevation and shape

Flat. Hairline borders, 8 px controls, 12 px cards, 18 px panels. Only the slips carry a soft shadow, because they are loose paper.

## Motion

The strike draws over 450 ms. Nothing loops and nothing moves on scroll. `prefers-reduced-motion` removes the draw.

## Imagery

No photographs, on purpose. The product is the picture: four live panels built in HTML. Do not add a tablet render, a chef or payment logos. If you must add a photograph, one of the grill or the pass, without faces, belongs below the slips and never in the first view. Icons are Lucide (ISC).

## Components

- **Board row**: dish with station, prepped, sold, waste, count and the 86 button. States: on, low, held by the kitchen, sold out.
- **Handheld order**: lines with counts, total, Fire to kitchen, tables still to fire and fired tonight. A sold out line opens a swap box with two counted alternatives.
- **Guest menu and delivery listing**: the same names and prices; a sold out dish is struck and loses its add mark.
- **Kitchen slip**: preformatted PT Mono, 26 characters wide.
- **Station table** and **offline table**: real tables that fold into labelled blocks on a phone.
- **Price stepper** and **demo form** with inline errors and a confirmation panel.

`components.html` shows these standalone.

## Responsive behaviour

No page scrolls sideways at 360 px. Touch targets on phones are 44 px for the 86 buttons, tabs, stepper and form. The header links move into a menu under 1000 px; Escape closes it.

## Accessibility

One `h1`, a skip link, real tables with row and column headers, buttons with `aria-pressed` and names that say what they will do, a live region that announces each change, visible focus, arrow keys across the phone tabs. A sold out dish is said in words as well as struck through.

## Do and don't

- Do keep one source for counts. A second typed figure will disagree with the first.
- Do keep the strike simultaneous; it is the argument of the page.
- Don't add KPI tiles, a feature grid, a tilted device or customer logos.
- Don't use red for anything but unavailable, or green fill for anything but the primary action.
- Don't move the 86 button out of the first view.
