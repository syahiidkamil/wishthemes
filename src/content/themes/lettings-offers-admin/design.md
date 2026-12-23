---
version: alpha
name: "Lettings Offers Admin / Sikka Lettings"
description: "The units desk of Sikka Lettings, an invented Dubai lettings agency: a units table beside two offers compared cheque by cheque, with a status chain, viewings, enquiries and the tenancy contract. White ground, hairline tables, one plum accent, Menbere throughout, no photographs."

colors:
  ground: "#FBFAFC"
  on-ground: "#1B151A"
  surface: "#FFFFFF"
  on-surface: "#1B151A"
  panel: "#F3F0F5"
  on-panel: "#1B151A"
  ink: "#1B151A"
  muted: "#625860"
  line: "#E7E2E9"
  line-strong: "#D5CDD8"
  control: "#8A8089"
  accent: "#6D2152"
  on-accent: "#FFFFFF"
  accent-hover: "#551A40"
  accent-tint: "#F6EAF2"
  on-accent-tint: "#6D2152"
  viewing-tint: "#E6F0F5"
  on-viewing-tint: "#1D5270"
  contract-tint: "#FAEFD6"
  on-contract-tint: "#7A5200"
  registered-tint: "#E3F1E9"
  on-registered-tint: "#1D6040"
  keys-tint: "#E8E4EA"
  on-keys-tint: "#2F2930"
  flag: "#9A3412"

typography:
  h1:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  h2:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  pane-title:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  offer-rent:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  body:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  label:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0em
  chart-text:
    fontFamily: "Menbere, Gill Sans, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0em

rounded:
  sm: 6px
  md: 10px
  pill: 999px

spacing:
  base: 4px
  cell-x: 12px
  cell-y: 6px
  pane-x: 18px
  page-pad: 24px
  page-pad-mobile: 12px
  column-gap: 20px
  section-gap: 36px

layout:
  content-max: 1440px
  header-height: 58px
  compare-pane: 588px
  compare-pane-medium: 500px
  unit-row: 47px
  breakpoint-medium: 1439px
  breakpoint-stack: 1199px
  breakpoint-phone: 760px

components:
  top-bar:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    activeRule: "{colors.accent}"
    height: "{layout.header-height}"
  status-filter:
    textColor: "{colors.muted}"
    countColor: "{colors.ink}"
    pressedBorder: "{colors.accent}"
    pressedBackground: "{colors.surface}"
    height: 32px
  unit-row:
    selectedBackground: "{colors.accent-tint}"
    selectedRule: "{colors.accent}"
    hoverBackground: "{colors.ground}"
    height: "{layout.unit-row}"
  status-pill:
    rounded: "{rounded.pill}"
    height: 24px
    typography: "{typography.label}"
  compare-table:
    labelColumn: 132px
    rentTypography: "{typography.offer-rent}"
    headRule: "{colors.line-strong}"
    totalRule: "{colors.line}"
  money-chart:
    offerA: "{colors.ink}"
    offerAStroke: "1.6px dashed 6 4"
    offerB: "{colors.accent}"
    offerBStroke: "2.4px solid"
    offerBArea: "accent at 7 percent"
    height: 116px
  button-primary:
    backgroundColor: "{colors.accent}"
    hoverBackground: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    height: 36px
  button-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.sm}"
    height: 36px
  search:
    borderColor: "{colors.control}"
    rounded: "{rounded.sm}"
    height: 36px
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 2px
---

# Lettings Offers Admin / Sikka Lettings

## Overview and intent

A lettings agent opens this on a Tuesday morning with two offers on one flat: AED 98,000 in one
cheque and AED 105,000 in four. In Dubai the number of cheques is argued as hard as the rent, so
the desk compares offers by their cheque dates, not by ranking the rents. The left side is the
units table; the right side is the pane for the selected unit. Accepting an offer moves the unit to
Contract, fills the tenancy contract fields, lists the cheques and names the next step:
registration, then keys.

Anatomy comes from real products. Top navigation and a deal record with cheques, commission with
VAT and ID copies follow PropSpace, a UAE brokerage CRM. An offer read as a labelled stack ending
in the accept action follows Propoly. Keeping the other offer visible after accepting follows
agentOS. Contract field names are those of the Dubai Land Department unified tenancy contract.

## Colour

White surfaces on an off-white ground, ink for text, one plum. Plum is used for the selected unit,
offers, the second line of the chart and the single primary action. Each status has its own tint
and always carries its word, so no state is read by colour alone. Flag red is used once, for a
viewing to call off.

Measured with contrast.mjs: ink on ground 17.27, muted on surface 6.81, muted on panel 6.03,
muted on plum tint 5.83, white on plum 10.55, plum on plum tint 9.03, viewing pill 7.28, contract
pill 6.06, registered pill 6.44, keys pill 11.29, call off 7.31. Control edges 3.65 or better.

## Typography

Menbere for everything, weights 400 to 600. Its figures are tabular and keep one width in bold
(measured with tabular-figures.mjs), so money columns line up in regular and total rows alike.
Offer rents are the only large figures, at 22px.

## Layout

Header 58px. Under it one line holds the title and the status filters, laid out in the order a
letting moves: Vacant, Viewing, Offer, Contract, Registered, Keys handed over. Two columns follow:
table and a 588px pane (500px below 1440px). At 1440 by 900 both offers and both accept buttons
are in the first view. Below: viewings by day beside enquiries by stage and what still blocks the
keys, then the contract across the full width.

## Elevation and borders

Hairlines only. A shadow appears under the toast and the message dialog, which float.

## Shape

10px corners on cards, 6px on controls, pills for statuses and the contract switcher.

## Motion

None beyond smooth scrolling to a section, which stops under reduced motion.

## Imagery

No photographs, on purpose. A lettings desk works from unit numbers, dates and amounts. Districts
are real; buildings and people are invented. The only drawing is the money chart, generated from
the cheque schedule in the page.

## Components

- Top bar: mark, four section links, unit search, the date and time of the demo, initials.
- Status filters: buttons with counts, in chain order.
- Units table: unit, asking rent, status, viewings this week, best offer with its cheque count.
- Compare table: one column per offer; floor margin, cheque by date, money in hand, what the tenant
  pays by 1 January, conditions, documents, accept.
- Accepted offer: the summary, the cheque list, who to tell and which viewing to call off.
- Enquiries table, viewings table, the list of what still blocks the keys.
- Contract fields, four step bar, received checklist, next step button.
- Toast with undo, and a dialog holding the message to the owner.

## The data model

One set of arrays in `index.html`: units, offers, viewings, other enquiries and contracts.

- A tenancy runs twelve months from 1 January 2027 unless its offer carries its own `start` (the
  let in FR-101 began on 10 December 2026). Cheques are equal amounts spread evenly from that day,
  so they always sum to the rent.
- A unit's status is derived: its contract stage, else open offers, else viewings this week, else
  vacant. Filter counts therefore always sum to the number of units.
- "Booked" enquiries are the upcoming viewings; "offer made", "accepted" and "closed" come from
  offers and contracts. One row per person per unit.
- Keys can be handed over only when the contract is registered, the cheques, deposit and fee are
  ticked as received, and the tenancy has begun. That is this office's practice, not a rule of law.

## Responsive behaviour

- Below 1440px the pane narrows to 500px and offer names drop to their own line.
- Below 1200px the two columns stack, the pane first.
- Below 760px the navigation becomes a menu, filters become a grid, each unit row folds to two
  lines, viewings and enquiries become short lists, and the floor figure hides, keeping the margin.
- No page level horizontal scroll at 360px.

## Accessibility

Skip link, one h1, labelled tables with row headers, filters and the unit button expose their
pressed state, the pane is a live region, focus is visible and returns to a sensible control after
each action. The chart has a text alternative listing every cheque, and its two lines differ by
dash as well as colour.

## Do and don't

- Do compare offers on shared rows, cheque by cheque.
- Do show the owner's floor for that cheque count next to each offer.
- Don't mark an offer "best" or "recommended". The owner decides.
- Don't add KPI cards, a funnel or a kanban board.
- Don't invent a permit or registration number format. None is shown.
- Fee, deposit and VAT rates are the office's quote. Confirm them and the current tenancy rules
  with the Dubai Land Department before real use. The legal note cites Law No. 26 of 2007, articles
  4, 12 and 20, as amended by Law No. 33 of 2008; the English text is a translation.

## Tells table

| A generated version | This theme |
|---|---|
| Skyline photo, gold accents, "luxury living" | No photographs; unit numbers, districts, amounts |
| KPI cards for occupancy and revenue | Status filters in chain order |
| Offer cards ranked by rent with a badge | Shared cheque rows, floor margin, no recommendation |
| "Rent: $105,000" | AED, dated cheques with weekdays, money in hand by month |
| A button that only shows a toast | Unit moves, contract fills, viewing flagged, counts change |
