---
version: alpha
name: "Trading platform landing / Halfspread"
description: "Landing page for Halfspread, an invented Cyprus CFD broker that shows the cost before the order. White ground, warm near-black ink, one burnt orange that is only ever a cost, Libertinus Serif for words and Cousine for figures. A watch list and a working cost ticket fill the first view."

colors:
  ground: "#FFFFFF"
  on-ground: "#171512"
  tint: "#F7F4EF"
  on-tint: "#171512"
  ink: "#171512"
  on-ink: "#FFFFFF"
  muted: "#5E5951"
  cost: "#A94504"
  cost-soft: "#FBEBDD"
  cost-mid: "#CD7F45"
  line: "#E6E1D9"
  edge: "#8A847A"
  band-muted: "#CFC9BF"

typography:
  h1:
    fontFamily: "Libertinus Serif, Linux Libertine, Georgia, serif"
    fontSize: 50px
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: -0.015em
  h2:
    fontFamily: "Libertinus Serif, Linux Libertine, Georgia, serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.01em
  h3:
    fontFamily: "Libertinus Serif, Linux Libertine, Georgia, serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
  panel-title:
    fontFamily: "Libertinus Serif, Linux Libertine, Georgia, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Libertinus Serif, Linux Libertine, Georgia, serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Libertinus Serif, Linux Libertine, Georgia, serif"
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.4
  figure:
    fontFamily: "Cousine, Liberation Mono, Courier New, monospace"
    fontSize: 14.6px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  total:
    fontFamily: "Cousine, Liberation Mono, Courier New, monospace"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  cell: 4px
  control: 6px
  panel: 10px

spacing:
  base: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  row: 34px
  section: 112px
  section-mobile: 72px

layout:
  maxWidth: 1264px
  gutter: 24px
  gutterMobile: 16px
  ticketColumn: 500px
  columnGap: 20px
  headerHeight: 64px

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
  risk-warning:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  panel:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: "{rounded.panel}"
  row-selected:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
  cost-figure:
    textColor: "{colors.cost}"
  night-held:
    backgroundColor: "{colors.cost-soft}"
    textColor: "{colors.cost}"
    rounded: "{rounded.cell}"
  night-closing:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.cell}"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
---

## Overview and intent

A landing page for a CFD broker. The reader is a retail trader in Limassol on Friday 18 December
2026 who wants to know what holding EUR/USD for a few nights will cost. The page answers before it
asks for anything: a short headline, then a watch list and a cost ticket that work.

The anatomy, in order: risk warning, header, headline, watch list and ticket, "What each line is"
(spread, commission, overnight funding, what the ticket cannot know), a practice account with a
statement, three steps to open an account, footer. There is no app mockup, FAQ, testimonial,
logo row or price table, and nothing on the page promises a return.

## The one distinctive decision

Orange is only ever a cost. A charge, a night that is charged and the distance the price has to travel
to pay for both are orange. Buttons are ink, selection is ink and tint, and a gain or a loss is plain
ink with a sign. So the eye can find what it will pay without reading a legend.

## The data and its rules

One array, `RATE_SHEET`, holds every instrument: contract size, price step, bid, spread, commission,
nightly funding in each direction, the weekday charged three times and the leverage cap. One function,
`costOf`, produces the three lines. The watch list, the ticket, the explanations and the practice
statement all read it, so two places cannot disagree.

| Rule | How it holds |
|---|---|
| Lines sum to the total | Each line is rounded to cents first, then added |
| Spread | spread in price units times the value of one unit at this size |
| Commission | rate per lot, times lots, open and close |
| Overnight funding | nightly rate at this size times nights charged |
| Nights charged | Monday to Friday count once, the triple weekday three times, weekends none |
| Level price | the first price step at which commission and funding are paid (the spread is paid by the move from sell to buy) |
| Margin | notional in euro divided by the leverage cap, shown as held money, not as a cost |

The default ticket: 0.10 lot of EUR/USD, buy, Monday to Friday. Spread $0.60, commission $0.70,
funding four nights, six charged, at $0.62 ($3.72), total $5.02, which is 5.02 pips and 4.31 euro. Currencies and
gold charge Wednesday three times; oil and indices charge Friday three times. That second rule is this
invented firm's rate sheet, not a market rule. The strip shows an ordinary week and says that
Christmas and New Year differ; the actual holiday calendar is not modelled.

The leverage caps follow the EU retail limits (30:1 major pairs, 20:1 other pairs, gold and major
indices, 10:1 other commodities). The loss line states negative balance protection, part of the same
rules (ESMA's 2018 CFD measures, which CySEC kept as national measures). Check the caps, that line and
the warning wording against your own regulator.

## Colour

White ground, warm ink, one muted tone, one warm tint and one orange with a soft and a middle step.
No green and no red: a result is a signed number.

| Pair | Contrast |
|---|---|
| ink on ground | 18.22 |
| muted on ground | 6.95 |
| ink on tint | 16.61 |
| muted on tint | 6.33 |
| cost on ground | 5.93 |
| cost on tint | 5.41 |
| cost on cost-soft | 5.09 |
| ink on cost-soft | 15.64 |
| muted on cost-soft | 5.96 |
| on-ink on ink | 18.22 |
| band-muted on ink | 11.07 |
| edge on ground (control border, needs 3) | 3.71 |
| edge on tint (control border, needs 3) | 3.38 |
| cost-mid on ground (bar segment, needs 3) | 3.13 |

The hairline `line` colour is decoration only; no control relies on it.

## Type

Libertinus Serif for every word, Cousine for every price and charge. Libertinus has a small x-height,
so nothing is set below 14px in it and body text is 17px. Libertinus widens its bold digits, which is
why money is set in Cousine, whose digits keep one width at both weights.

## Layout

One column of 1216px. The first view is a 500px ticket beside the watch list, both inside 1440 by 900.
Below, sections are separated by space; inside "What each line is" each charge is a row of two columns,
words on the left and its own small figure on the right, with a hairline above.

## Elevation and shape

One soft shadow, on the ticket, because it is the thing to use. Everything else is a hairline. Controls
6px, panels 10px, day cells 4px.

## Motion

None beyond smooth scrolling to a section, which stops under `prefers-reduced-motion`. Prices are a
dated snapshot and never tick.

## Imagery

No photographs, on purpose. A page about charges has nothing to photograph, and a trader holding a
phone or a candlestick backdrop would be decoration. The figures drawn from data (the level ruler, the
half-spread scale, the night strip) are the visuals. If a fork needs a photograph, place it in the
practice section, never beside the ticket, and keep faces and screens out of it.

## Components

- Risk warning: full-width ink band above the header, the loss percentage in bold.
- Watch list: group tabs, a table whose selected row carries the tint and an ink rule.
- Cost ticket: direction switch, instrument select, size stepper (0.01 to 5 lots), opening day, a
  twelve-day strip with the closing day, three cost lines and a total, the level sentence and ruler,
  margin, one button.
- Half-spread scale, commission table, two week rows, list of what the ticket cannot know.
- Statement: trade, price moved, before costs, costs, result, with a total and a balance.
- Numbered steps, dialog, footer.

## Responsive behaviour

- Under 1180px the watch list folds sell and buy under the instrument name; under 961px the two panels
  stack.
- Under 1100px the navigation becomes a Menu button.
- Under 640px the watch list keeps instrument, spread and one night, the day strip wraps to a week a
  row, and the statement drops "Price moved".

## Accessibility

Skip link, one h1, landmarks, a visible 2px focus outline. Every control is a button, select or input.
The strip's days are buttons with a spoken label and a pressed state. The total and the level sentence
are announced when they change. The ruler is hidden from screen readers because the sentence above it
says the same thing; the half-spread scale carries its figures in a label.

## Adaptation boundaries

- Replace the loss percentage, the warning wording, the rates, the leverage caps and the holiday rule
  with your own before publishing. They are examples. Drop the negative balance protection sentence
  if your clients do not have it.
- Keep every figure flowing from the rate sheet. Do not type a price or a total into the markup.

## Do and don't

- Do show the cost and the level price before any button that opens an account.
- Do keep orange for charges. A second use takes away what the colour means.
- Do keep the warning first and readable on a phone.
- Don't add returns, profit calculators, bonuses, leverage boasts or rising arrows.
- Don't add a chart to the first view; this page is about the price of the order.
- Don't show a regulator's mark or licence number you do not hold.
