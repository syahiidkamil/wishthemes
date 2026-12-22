---
version: alpha
name: "Shek O Desk"
description: "Light price-ladder screen for an invented Hong Kong crypto desk: ink actions, blue bids, orange asks, figures in Cascadia Mono."
colors:
  ground: "#FAFAF8"
  surface: "#FFFFFF"
  ink: "#16181B"
  on-ink: "#FFFFFF"
  muted: "#5B6068"
  line: "#E4E3DD"
  edge: "#84878D"
  bid: "#1757C2"
  on-bid: "#FFFFFF"
  bid-row: "#E8F0FC"
  bid-bar: "#CFDFF8"
  ask: "#A44400"
  on-ask: "#FFFFFF"
  ask-row: "#FCEEE3"
  ask-bar: "#F7D8C0"
  price-col: "#F4F3EE"
  row-line: "#EFEEE9"
  volume: "#D6D5CF"
typography:
  h1:
    fontFamily: "Mohave"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.35
  h2:
    fontFamily: "Mohave"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Mohave"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "Mohave"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.3
  figure:
    fontFamily: "Cascadia Mono"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
layout:
  header: "56px"
  ladderColumn: "560px"
  ticketColumn: "340px"
  row: "26px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.sm}"
    height: "36px"
  input:
    borderColor: "{colors.edge}"
    rounded: "{rounded.sm}"
    height: "34px"
  ladder-row:
    height: "{layout.row}"
  own-order-chip:
    backgroundColor: "{colors.bid}"
    textColor: "{colors.on-bid}"
---

# Shek O Desk

The screen of a small, invented crypto desk in Hong Kong. A trader works one client buy of 2 BTC
without walking up the asks. Everything on the screen answers that: where the price is, where your
orders stand in the queue, what is done and what hurrying would cost.

## Intent

The page is a working screen, not a marketing page. The price ladder is the centre and the largest
thing on it. Candles sit to its left, the client order and the ticket to its right, the wallets and
order lists under it. There are no KPI cards and no gains: cost is read against the price at which
the client asked (the arrival price), never against a return.

One quiet distinctive decision: the ticket column prints what taking the unfilled coins at once
would cost, walked from the visible asks (levels swept, average, more than resting at the bid).

## Colour

| Token | Value | Used for |
|---|---|---|
| ground | `#FAFAF8` | page |
| surface | `#FFFFFF` | panels, inputs |
| ink | `#16181B` | text, primary button, candles, filled part of the meter |
| muted | `#5B6068` | secondary text, column names |
| line | `#E4E3DD` | hairlines between panels and rows |
| edge | `#84878D` | borders of inputs and outline buttons (3:1) |
| price-col / row-line | `#F4F3EE` `#EFEEE9` | the ladder's price column and its row rules |
| volume | `#D6D5CF` | volume bars under the candles |
| bid / bid-row / bid-bar | `#1757C2` `#E8F0FC` `#CFDFF8` | buy side |
| ask / ask-row / ask-bar | `#A44400` `#FCEEE3` `#F7D8C0` | sell side |

Blue and orange replace green and red: red reads as a loss, and green against red fails a large
share of colour-blind readers. Colour is never the only cue: the letters B and S and the column
names sit beside it. Profit and loss are printed in ink with a sign.

## Type

Mohave for names, labels, buttons and sentences. It runs small, so nothing goes under 14px; muted
labels use weight 500. Both faces draw a slashed zero, so 0 and O are never confused.
Cascadia Mono for every price, size and time, with tabular figures; both faces keep one digit
width in bold. Sentence case everywhere.

## Layout

At 1440 x 900: a 56px header, a pair strip, then three columns (chart and trades, ladder, client
order with ticket). Panels are divided by one hairline, not set in floating cards. Under the fold:
wallets and positions, then working orders and fills.

The ladder is static: each row is a price, and the price does not move under you. It recentres only
when the best bid or ask nears an edge and neither the pointer nor the keyboard focus is in it.

## Elevation and shape

Flat. 4px radius on controls, 6px on panels, no shadows, no gradients.

## Motion

Only the data moves, as the replay advances. Pause stops it. Nothing animates for decoration.

## Imagery

None. A ladder, a chart drawn from the tape and initials for the trader are what the real tools of
this trade show; a photograph would be decoration. The brand mark is a small stepped ladder drawn
in SVG.

## Data model

`createDesk(seed)` in the page holds one seeded order book and tape per pair. Ladder, candles,
trade list, fills and wallets all read from it, so they cannot disagree.

- Price then time priority. A new order waits behind the size already at its price; it fills only
  when trades have eaten that queue. Cancels are treated as behind you unless the level becomes
  smaller than your queue.
- Post-only. An order that would take the other side is refused with the reason.
- The client order cannot be over-filled or bought above its cap. Client HKD and coins are a
  separate account from the desk's.
- Money is integers: HKD cents, price in ticks, size in lots. A fill debits price x quantity plus a
  0.10% fee. Available plus reserved equals balance. P&L = (mark - average) x quantity.

`desk.checks()` in the console runs these invariants against the running page.

## Components

Header with replay controls and clock, pair tabs, candle chart with volume, trade list, price
ladder (size bars, best bid and ask, last trade, own-order chips reading size then queue ahead), client order meter, order
ticket, take-cost note, wallet table, order and fill tables, footer note. `components.html` shows
each on one sheet with its states.

## Responsive

Under 1100px the ladder and ticket sit side by side and the chart drops below. Under 760px the page
is one column: client order, ladder, ticket, take cost, chart, trades, tables. Wide tables scroll
inside their own region; the page never scrolls sideways at 360px.

## Accessibility

The ladder is a grid with one tab stop: arrows move, Enter places, Escape or Delete cancels your
orders at that price. Status changes are announced politely. Focus is visible. Text meets WCAG AA.
The replay can be paused.

## Do and don't

| Do | Don't |
|---|---|
| Keep prices still while the pointer is on the ladder | Auto-scroll the ladder under a click |
| Say why an order was refused | Fail silently or place a different order |
| Read cost against the arrival price | Show a percentage gain or promise a return |
| Keep client money in its own account | Pool balances to make a total look bigger |
| Use blue and orange with B and S | Use green and red, or colour alone |
| Keep figures in the mono face, right-aligned | Set prices in the label face |

## Choices and what lost

| Choice | Taken | Rejected, and why |
|---|---|---|
| Shell | Chart left, ladder centre and widest, ticket right | Ticket left of a narrow book, as exchange pages do: the ladder is the work here, so it gets the centre |
| Colour | Ink actions, blue bids, orange asks, light ground | Green and red on black: reads as gain and loss, fails red-green colour blindness, and is the usual trading template |
| Order entry | Post-only resting orders | Market buttons and leverage: the job is to not move the price |
| BTC tick | HK$50 | HK$10: the book was so dense that taking 1.4 BTC cost under HK$80, and the take-cost line said nothing |
| Queue | Cancels treated as behind you until the level is smaller than your queue | Spreading cancels through the queue: it would promise fills the desk cannot know |

Outside references studied: the depth-of-market help pages of TradingView and Quantower, the public
trade pages of Kraken Pro, Hyperliquid and dYdX, and the HeroUI banking demo. One behaviour taken
from each; no layout, text or artwork copied.

## Replacing the data

Change the seed (130) or the pair table in the model to get another morning. Tick sizes are HK$50
(BTC), HK$0.5 (ETH), HK$0.05 (SOL) and HK$0.0005 (USDT); keep tick size, lot size and fee in the
pair table and the ladder, ticket and tables follow them. The trader, the desk and the
client are invented; so are all prices, volumes and balances.
