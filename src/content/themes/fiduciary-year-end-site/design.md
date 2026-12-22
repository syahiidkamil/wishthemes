---
version: alpha
name: "Fiduciary Year-End Site / Birsig Treuhand"
description: "Website of Birsig Treuhand, an invented Basel fiduciary for self-employed people. December as a month grid drawn on the page, days gone crossed through, pale mint ground, one teal, Besley headings over Titillium Web."

colors:
  ground: "#ECF3EE"
  on-ground: "#12201C"
  paper: "#FBFDFB"
  on-paper: "#12201C"
  tint: "#DEEAE2"
  on-tint: "#12201C"
  ink: "#12201C"
  on-ink: "#FBFDFB"
  muted: "#4F5F59"
  teal: "#0F5C55"
  on-teal: "#FFFFFF"
  teal-deep: "#0A453F"
  line: "#C3D5CA"
  edge: "#647B71"
  error: "#9A2D14"

typography:
  h1:
    fontFamily: "'Besley', Georgia, 'Times New Roman', serif"
    fontSize: 49.6px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.018em
  h2:
    fontFamily: "'Besley', Georgia, 'Times New Roman', serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.008em
  h3:
    fontFamily: "'Besley', Georgia, 'Times New Roman', serif"
    fontSize: 19.2px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.008em
  day-number:
    fontFamily: "'Besley', Georgia, 'Times New Roman', serif"
    fontSize: 19.2px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0em
  body:
    fontFamily: "'Titillium Web', 'Segoe UI', system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  day-entry:
    fontFamily: "'Titillium Web', 'Segoe UI', system-ui, sans-serif"
    fontSize: 14.7px
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: 0em
  meta:
    fontFamily: "'Titillium Web', 'Segoe UI', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em

rounded:
  sm: 6px
  md: 6px
  lg: 10px
  full: 50%

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 72px

layout:
  maxWidth: 1272px
  margin: 40px
  sideColumn: 312px
  columnGap: 40px
  dayHeight: 128px
  breakpoints:
    stacked-month: 1140px
    one-column: 900px
    phone: 760px

components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.on-teal}"
    rounded: "{rounded.sm}"
    height: 44px
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.teal}"
    rounded: "{rounded.sm}"
    height: 44px
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.sm}"
    height: 44px
  day-law:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.on-teal}"
  day-ours:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  day-holiday:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
---

# Birsig Treuhand

## Intent

A self-employed person arrives in the middle of December with one question: what must I still do
before the year ends? The page answers with the month itself. December is drawn straight on the page,
today is ringed, and the few dates that matter are written in their days. Everything after it is the
ordinary anatomy of a fiduciary site: a calculator, prices, a document list, two people, an address
and a form.

The demo moment is fixed at Monday 14 December 2026. All dates, counts, limits, fees and totals come
from one data block at the top of the script. Move `TODAY` and the crossed days, the ring, the
countdown and the next-date note follow.

## Colour

A pale mint ground, a green-black ink and one teal. The teal marks what can be pressed and the one
date set by law; it never fills a section.

| Pair | Ratio |
|---|---|
| ink on ground | 14.91 |
| ink on paper | 16.45 |
| ink on tint | 13.59 |
| muted on ground | 5.98 |
| muted on tint | 5.45 |
| teal on ground | 6.94 |
| on-teal on teal | 7.83 |
| on-teal on teal-deep | 10.85 |
| error on ground | 6.75 |
| edge on ground (control borders, 3:1 needed) | 4.04 |

`line` is for hairlines and grid rules only; it is too light for a control edge.

## Type

Besley carries headings and day numbers: a Clarendon with a bookish, clerical voice that suits dates.
Titillium Web carries text and every money figure, because its digits keep one width in bold. Besley's
bold digits are wider, so totals set in Besley stay at regular weight.

## Layout

At 1440 the month takes the wide column and the countdown, the next date and the dates after December
sit in a 312px column on the right. Below 1140px the heading comes first, then the month, then the
later dates in three columns. Below 760px the day cells shrink to numbers and the entries are listed
under the grid. Sections are separated by a hairline and space, never by boxes.

## Elevation and shape

No shadows. Controls and the note under the ledger have a 6px radius, the photograph 10px. The only
circles are today's ring and the initials.

## Motion

One thing moves: the paid-so-far bar grows when a figure changes. It stops under
`prefers-reduced-motion`, as does smooth scrolling.

## Imagery

One photograph, in "Where to find us": the Birsig flowing into the Rhine at the Schifflände in Basel,
the river the firm is named after. The page lifts it slightly with `--photo-grade`
(`saturate(1.18) contrast(1.08)`). No photograph in the first view: the month is the picture.

To replace it, use one plain, daylight photograph of a place that means something to the firm, taken
from a distance, without recognisable people, 3:2, at least 1500px wide.

## Components

- **Day states.** Past (a single stroke through the number), today (ring), our date (white cell),
  ask your provider (teal outline), holiday (tint), by law (teal fill). Each dated state also says its
  name in words, so colour is never the only signal.
- **Segmented choice.** Two radios drawn as one control for the pension fund question.
- **Ledger.** Limit, paid, room, with the rule that was applied written under it. No estimate of tax
  saved: it depends on canton and income.
- **Price table.** One line per service, a column with 8.1 % VAT and a total for someone who is not
  VAT registered. On a phone each line becomes a block with labelled amounts.
- **Document list.** Three short lists by where the paper comes from.
- **Request form.** Two required fields with inline messages and a sent state. It sends nothing.

## What the page claims, and on what basis

Legal limits and dates were read in December 2026 from official sources. Recheck them every year.

| Claim | Basis |
|---|---|
| 2026: CHF 7'258 with a pension fund; without, 20 % of earned income up to CHF 36'288 | Federal Social Insurance Office; Federal Tax Administration circular 18a |
| 2027: CHF 7'373 and CHF 36'864 | Federal Social Insurance Office |
| Counts only if credited to the 3a account by 31 December | Circular 18a |
| Earned income of a self-employed person: profit after own AHV, IV and EO, before 3a | Circular 18a |
| AHV instalments due 10 days after the quarter ends | AHV leaflet 2.02 |
| Basel-Stadt return for 2026 due 31 March 2027 | Basel-Stadt tax guide 2026 |
| 25 December is not a clearing day; 24 and 31 December are | Swiss payment clearing-day schedule |

"Our date" entries, hours and fees are the invented firm's own. "Ask your provider" on 18 December
stands for the fact that at least one large bank asks for money from elsewhere earlier than the legal
date; the page does not say which.

## Do

- Keep the three kinds of date apart: by law, the firm's, the provider's.
- Keep the firm's cut-off dates earlier than the legal ones.
- Derive every figure from the data block.
- Cross out only days that are over.

## Don't

- No tax-saved figure, no deadline countdown in hours, no banner that shouts.
- No card around the month: it sits on the page.
- No flag red, mountains, piggy banks or coin icons.
