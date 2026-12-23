---
version: alpha
name: "Sookdeo's Roti Shop counter rail"
description: "A counter screen for a small roti shop: paper tickets on a rail by age, sold-out switches, riders and today's takings. Off-white, typewriter tickets, turmeric for waiting."
colors:
  ground: "#FBFAF6"
  on-ground: "#18160F"
  paper: "#FFFFFF"
  on-paper: "#18160F"
  panel: "#F2EFE6"
  on-panel: "#18160F"
  ink: "#18160F"
  on-ink: "#FFFFFF"
  ink-2: "#3B372C"
  muted: "#575347"
  line: "#E2DDCF"
  edge: "#8A8472"
  rail: "#B9B29F"
  clip: "#8A8472"
  turmeric: "#F0B323"
  on-turmeric: "#18160F"
  amber: "#755200"
  brick: "#9E2F1B"
  on-brick: "#FFFFFF"
  brick-tint: "#FBEBE6"
  on-brick-tint: "#9E2F1B"
typography:
  h1: { fontFamily: "Courier Prime", fontSize: "21px", fontWeight: 700, lineHeight: 1.2 }
  h2: { fontFamily: "Courier Prime", fontSize: "19px", fontWeight: 700, lineHeight: 1.3 }
  total: { fontFamily: "Courier Prime", fontSize: "32px", fontWeight: 700, lineHeight: 1.15 }
  ticket-number: { fontFamily: "Courier Prime", fontSize: "24px", fontWeight: 700, lineHeight: 1.1 }
  ticket-item: { fontFamily: "Courier Prime", fontSize: "16.5px", fontWeight: 700, lineHeight: 1.3, textTransform: "uppercase" }
  ticket-detail: { fontFamily: "Courier Prime", fontSize: "14.5px", fontWeight: 400, lineHeight: 1.3 }
  figure: { fontFamily: "Courier Prime", fontSize: "15px", fontWeight: 400, lineHeight: 1.4 }
  body: { fontFamily: "Biryani", fontSize: "14px", fontWeight: 400, lineHeight: 1.55 }
  button: { fontFamily: "Biryani", fontSize: "13px", fontWeight: 700, lineHeight: 1 }
  label: { fontFamily: "Biryani", fontSize: "12px", fontWeight: 600, lineHeight: 1.5 }
rounded:
  control: "6px"
  panel: "8px"
  ticket: "0px"
spacing:
  page: "24px"
  page-phone: "16px"
  ticket-gap: "9px"
  column-gap: "40px"
  section: "28px"
layout:
  rail: "one row, oldest at the left, 164px minimum per ticket at 1440, 176px below 1180, 250px with snap below 681"
  lower: "three columns, two below 1180, one below 681"
components:
  ticket: { background: "{colors.paper}", text: "{colors.on-paper}", font: "{typography.ticket-item}" }
  ticket-head-waiting: { background: "{colors.turmeric}", text: "{colors.on-turmeric}" }
  ticket-head-late: { background: "{colors.brick}", text: "{colors.on-brick}" }
  call-block: { background: "{colors.brick-tint}", text: "{colors.on-brick-tint}" }
  bump: { background: "{colors.paper}", text: "{colors.ink}", border: "1.5px solid {colors.ink}", radius: "{rounded.control}" }
  button-solid: { background: "{colors.ink}", text: "{colors.on-ink}", radius: "{rounded.control}" }
  shelf: { background: "{colors.panel}", radius: "{rounded.panel}" }
  switch-on: { background: "{colors.brick}", knob: "{colors.on-brick}" }
---

# Sookdeo's Roti Shop counter rail

## Intent

The counter lead of a roti shop in Chaguanas looks up on a Friday at 12:07 and needs three answers:
what is oldest, what can no longer be sold, and where the riders are. The shop, its customers, riders,
prices and takings are invented.

The first object is the rail of tickets. Everything under it is what the counter reaches for next.
There is no sidebar, no chart and no row of summary cards: kitchen display products (Square KDS,
Fresh KDS, Loyverse KDS) give the whole screen to tickets, and this one keeps that and adds the
counter's three lists underneath.

The quiet decision: each ticket hangs from a thin rail and carries its position number, which is the
key that marks it ready, the way a bump bar works.

Rejected: status columns (a new, cooking, ready board hides which ticket is oldest), a two-row ticket
grid (the oldest stops being the leftmost), a side column for takings and riders (it takes width the
tickets need), food photographs, chilli symbols.

## Data

One menu list holds every price. One orders list holds every ticket of the day. Every figure on the
screen is computed from them:

- A ticket total is the sum of quantity times menu price.
- Takings are the money taken on paid tickets. The split by payment and the split by item add up to
  the same figure.
- Age is 12:07 minus the time the order was placed. At 10 minutes the head turns turmeric, at 15
  brick. The minutes are always written, so colour is never the only signal.
- A sold-out item leaves the phone and app menu. Every open ticket that holds it asks for a call and
  cannot be marked ready until the plate is swapped or taken off. A paid ticket that gets cheaper
  shows what to give back. One that gets dearer shows what to collect, and the difference joins
  takings, as cash, only when it is collected.
- A rider who is out cannot be given the next parcel to leave with. Marking them back closes their
  drops, and cash due at the door joins takings.

No tax line: how restaurant food is taxed in Trinidad and Tobago was not verified, so the screen does
not claim it.

## Colour

Off-white ground, white paper tickets, one pale panel. Turmeric `#F0B323` is a fill for "waiting"
only; its text partner on light grounds is `#755200`, used for money still to collect. Brick
`#9E2F1B` means late, sold out or owed back. Ink does the rest. There is no green.

| Pairing | Ratio |
|---|---|
| Ink on ground | 17.3 |
| Muted on ground / panel / paper | 7.4 / 6.7 / 7.7 |
| Secondary ink on paper | 11.9 |
| Amber text on paper | 7.1 |
| Ink on turmeric | 9.6 |
| White on brick | 7.3 |
| Brick on tint / panel | 6.3 / 6.4 |
| Control edge on ground / paper / panel (3:1 needed) | 3.6 / 3.7 / 3.3 |

## Type

Courier Prime sets the tickets, the headings and the money; its digits have one width in both weights
(measured), so columns line up. Biryani sets controls and labels. Biryani sits high in its line box,
so button labels use `text-box: trim-both cap alphabetic`, which browsers without support ignore. It
has no multiplication sign: quantities are plain numerals.

Item names are upper case and bold, as on a kitchen printer. Bread and pepper take one line each.
"plenty pepper" is bold and underlined because it changes how the plate is made.

## Layout

A 62px top bar with the shop, section links and the clock. The rail heading says how many tickets are
open and how old the oldest is. Under the rail: the ready shelf across the width, then three columns,
sold-out switches with the customer menu, riders, takings.

## Elevation, shape, motion

Only tickets lift, with a soft low shadow, because they hang. Tickets have square corners and a fine
torn lower edge; controls have 6px corners. Motion is limited to the switch knob and the message at
the bottom, both off under `prefers-reduced-motion`.

## Imagery

No photographs, on purpose: a counter screen carries none, and food tiles would turn it into a till.
The icons are Lucide (ISC): counter, phone, app. If a photograph is ever wanted, it belongs on the
customer menu, not here.

## Components

`components.html` shows the top bar, the ticket in each state (new, waiting, late, sold out, after
the call), the ready shelf, the switch, the menu rows, the rider rows and the takings tables.

## Responsive behaviour

The rail is always one row and scrolls sideways when the tickets do not fit; a line under it says
newer tickets are further right. Below 681px tickets are 250px wide and snap, the key hint and key
caps go away, and the "On the rail" column of the menu table is dropped. Touch devices get 44px
controls.

## Accessibility

Keys 1 to 9 mark the ticket in that position ready and U brings the last one back; a checkbox turns
the keys off. Every ticket action is also a button. Focus moves to the next ticket after one leaves.
Sold-out controls are switches with names. Changes are announced in a polite live region. Late, sold
out and owed are written in words as well as coloured.

## Do and don't

- Do keep one orders list and compute every total from it.
- Do keep the oldest ticket at the left.
- Do write minutes and states in words.
- Don't group tickets into status columns.
- Don't use turmeric as decoration; it means waiting.
- Don't add a revenue chart or summary cards above the rail.
- Don't add a tax line without checking the rate that applies.
