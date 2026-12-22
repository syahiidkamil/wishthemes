---
version: alpha
name: "Hub Height"
description: "Job board for wind turbine technicians in Germany. A certificate panel over one ruled table, every job with gross pay and a 28 day rotation strip, cool light ground and one blue."
colors:
  ground: "#FBFCFE"
  on-ground: "#101B2D"
  surface: "#FFFFFF"
  on-surface: "#101B2D"
  tint: "#F2F5FB"
  on-tint: "#586780"
  ink-secondary: "#44536C"
  on-ink-secondary: "#FFFFFF"
  ink-muted: "#586780"
  on-ink-muted: "#FFFFFF"
  line: "#E0E6F0"
  field-line: "#74849F"
  accent: "#1A4FB4"
  on-accent: "#FFFFFF"
  accent-deep: "#143F91"
  on-accent-deep: "#FFFFFF"
  accent-tint: "#EAF0FB"
  on-accent-tint: "#143F91"
  day-off: "#DCE4F3"
  on-day-off: "#101B2D"
  warm: "#8A4300"
  on-warm: "#FFFFFF"
  error: "#A3231A"
  on-error: "#FFFFFF"
typography:
  h1:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.022em
  coverage:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: -0.015em
  h2:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.012em
  role:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14.5px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.005em
  pay:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  body:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  small:
    fontFamily: "TASA Orbiter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
rounded:
  day: 1px
  chip: 6px
  control: 8px
  card: 10px
  panel: 12px
spacing:
  page-side: 40px
  page-side-tablet: 24px
  page-side-phone: 14px
  cell-x: 12px
  cell-y: 10px
  panel: 20px
layout:
  maxWidth: 1360px
  header: 64px
  drawer: 540px
  table-breakpoint: 1180px
  one-column: 760px
components:
  chip:
    height: 32px
    border: field-line
    held: "accent border, accent-tint ground, filled box"
  strip:
    cells: 28
    cell: "6px by 14px"
    week-gap: 3px
    on: accent
    off: day-off
  button-primary:
    background: accent
    text: on-accent
    height: 38px
---

## Intent

A technician near Cuxhaven with current safety training wants January work, on Thursday 17 December.
They need three things from every advert: what it pays, when they are at work, and whether their
certificates cover it. The page is built from those three, and from nothing else.

The one quiet decision is the rotation strip: four weeks drawn on the row, the same scale on every
job, so 14 on 14 off, 7 on 7 off and a five day week can be compared without reading.

Not taken: a hero with a turbine photograph, an employer logo row, category cards, a filter sidebar.

## Colour

Cool light white ground, white surfaces, deep navy ink and one blue, #1A4FB4. Blue means action,
"you hold this" and "day at work". #DCE4F3 is a day off. The warm #8A4300 has one meaning only: a
certificate you do not hold. Closing dates within 7 days are set heavier, not coloured, so urgency
and a missing certificate never look alike.

| Pairing | Ratio |
|---|---|
| ink #101B2D on surface | 17.3 |
| ink-secondary #44536C on surface | 7.8 |
| ink-muted #586780 on surface | 5.7 |
| ink-muted on tint #F2F5FB | 5.2 |
| accent on surface | 7.4 |
| accent-deep on accent-tint | 8.5 |
| warm on surface | 7.3 |
| error on surface | 7.5 |
| field-line #74849F on surface (control edges) | 3.8 |
| accent on day-off (strip on against off) | 5.8 |

## Type

TASA Orbiter only, 400 to 700, with tabular lining figures set in CSS (its default figures are
proportional). Its digits keep one width from 400 to 700, so a bold pay figure lines up with the
regular year under it. Sentence case everywhere.

## Layout

One line of header: wordmark, search, three links, the post button with its price. Then the page
title on one line, the certificate panel, and the table. Maximum width 1360px. A company page adds
four facts above the panel and drops the company column. Posting is a form beside a live preview of
the row it will make. The drawer is 540px from the right.

## Elevation and shape

Ruled rows and hairline borders, no card shadows. The only shadow is under the drawer. Controls 8px,
chips 6px, panels 12px, day cells 1px.

## Motion

The drawer slides 32px in 220ms. Nothing else moves. Reduced motion removes it.

## Imagery

None. There are no photographs, illustrations or logos: the data is the picture. If you add a
company mark, keep it to a small monochrome wordmark in the company column. The page mark is a
dimension line with a dot at hub height, drawn inline.

## Components

- Certificate chip: a toggle with a box; an unheld chip shows "+N", the jobs it alone would add.
- Coverage line: "cover N of M jobs", then the single certificate that opens the most, with a button.
- Rotation strip: inline SVG, 28 cells, a wider gap each week, an accessible label in words.
- Job row: role and contract, company, base, strip and hours, pay and year, closing, certificates.
- Drawer: pay, first four weeks on a calendar from the start date, certificate list with how long
  each record lasts, duties, apply.
- Post a job: three steps; pay and rotation are required and checked.

## Data

One array of 30 jobs and one of 8 companies, all invented. Every count, range, year figure, "closes
in N days" and calendar is computed from them.

- Monthly jobs: year = 12 x gross month.
- Day rate jobs: contracts shorter than a year. "Pro rata" = rate x 365 x days on / cycle, rounded to
  100. The drawer also gives the contract total.
- A company page counts only its own jobs.
- At sea, the data keeps to section 6 of the German Offshore-ArbZV: no stretch over 21 days, and 12
  hour days only with 14 days on.
- Certificate names and how long records last follow the GWO standards Basic Safety Training V20
  (24 months), Advanced Rescue Training V6 (24 months) and Basic Technical Training V10 and V11 (no
  expiry), read in December 2026. Check the current text before you rely on them.
- Trade training is listed in the drawer and is not part of the certificate match.

## Responsive behaviour

Below 1180px each row becomes a card, two to a line, keeping the strip at full size. Below 760px one
card to a line, the header wraps to search and links on their own lines, the company and validity
tables stack. Checked at 360, 390, 768, 900, 1200 and 1440.

## Accessibility

Skip link, one h1 that follows the view, a real table with column headers, strips labelled in words,
calendar cells that say the date and "at work" or "off" to a screen reader, chips as pressed
buttons, a live coverage line and row count, a drawer that traps focus, closes on Escape and returns
focus to its row. Form errors are tied to their fields and the first one takes focus.

## Do and don't

- Do require pay and rotation before a job can be listed.
- Do keep every strip on the same 28 day scale.
- Don't add a second accent, or colour urgency and missing certificates alike.
- Don't write "competitive salary", or a pay range you cannot compute a year from.
- Don't mix employed yearly pay and freelance pro rata pay in one range.
