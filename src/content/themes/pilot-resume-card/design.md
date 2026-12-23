---
version: alpha
name: "Pilot Flight Record / Marlon Kaupa"
description: "A pilot's résumé and contact card for an invented commercial pilot in Goroka. Flight hours come before employment as a logbook totals grid that adds up across and down, the header card carries a QR code that holds the whole contact, and the same card folds into a one-page view for phones. White ground, neutral ink, Ysabeau, no photographs."

colors:
  ground: "#FFFFFF"
  on-ground: "#111213"
  ink: "#111213"
  muted: "#53565C"
  panel: "#F4F4F5"
  on-panel: "#111213"
  accent: "#2A2D33"
  on-accent: "#FFFFFF"
  accent-hover: "#43474F"
  hair: "#E2E3E5"
  rule: "#9A9DA3"
  edge: "#85888E"
  warn: "#7D4A00"
  warn-bg: "#FFF3DC"
  on-warn-bg: "#111213"

fonts:
  font: '"Ysabeau", "Optima", "Gill Sans", "Segoe UI", system-ui, sans-serif'

typography:
  h1:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.01em
  h2:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 27px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  h3:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  role:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 21px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0em
  body:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  table:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  label:
    fontFamily: '"Ysabeau", "Optima", "Gill Sans", sans-serif'
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em

rounded:
  control: 8px
  switch: 10px
  qr: 10px
  card: 14px

spacing:
  section: 56px
  first-section: 36px
  card-padding: 24px 28px
  card-gap: 36px
  row: 8px
  gutter: 32px
  gutter-phone: 16px

layout:
  max-width: 1144px
  card-columns: "1fr, up to 340px, 146px"
  breakpoints: "920px, 780px, 620px"
  print: "A4, 11mm by 12mm margins, two pages for the record, one for the card"

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 40px
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 40px
  contact-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-panel}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  total-column:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    fontWeight: 600
  certificate-near-expiry:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.on-warn-bg}"
    accentColor: "{colors.warn}"
---

# Pilot flight record

## Intent

A chief pilot with a stack of applications checks the same things in the same order: hours, whether
they add up, recency, type ratings, medical and checks. The page is built in that order, as a record
rather than a sales page. It has no photograph, no adjectives about passion, no skill bars and no
figure cards. AOPA's advice to pilots (break flight time out in whole hours, keep simulator time out
of the total, make the columns add up) sets the shape of the grid.

The one quiet decision: the QR code holds the whole contact card, not a link to a page, so a scan
saves it where there is no mobile data.

## Colour

Ink, two greys and white. The assigned accent is a neutral ink (`#2A2D33`) used for the one filled
button, the focus ring and nothing else. The only hue on the page is amber, and only on a
certificate inside 60 days of expiry. Measured with the WCAG formula:

| Pair | Ratio |
|---|---|
| ink on ground | 18.75 |
| ink on panel, ink on warn-bg | 17.06 |
| muted on ground | 7.36 |
| muted on panel, muted on warn-bg, warn on warn-bg | 6.70 |
| white on accent | 13.80 |
| white on accent-hover | 9.32 |
| edge (control border) on ground | 3.55 |
| edge on panel | 3.23 |

`rule` is used for link underlines, the subtotal line and the print card border, none of which
carry meaning alone.

## Type

One family, Ysabeau, a sans with Garamond proportions: it reads as a document rather than an app.
Its x-height is small, so body text is 17px. Figures are lining and tabular
(`font-variant-numeric: lining-nums tabular-nums`) in every table; digits keep the same width in
bold, so a bold total lines up under the rows above it (measured as served by Google Fonts).

## Layout

One centred column, 1080px of content. The header names the document and switches views. The contact
card spans the column: identity and Save contact, contact rows, QR. Below it the flight time grid,
then aircraft, employment, strips and terrain, certificates, education, references. Sections are
separated by space and hairlines, not boxes; the card is the only filled panel.

The grid has type rows against PIC, SIC, Dual and Total ("By role"), then Night, Instrument and
Cross-country ("Of which"), because the last three are parts of the total and do not add to it.
Both margins arrive at 4,860.

## Elevation and shape

Flat. The only shadow is the 1px lift under the current view in the switch. Radii: 8px controls,
10px switch and QR tile, 14px card.

## Motion

Only the "Saved" message fades. Smooth scrolling and the fade stop under `prefers-reduced-motion`.

## Imagery

No photographs and no drawings. The single picture is the QR code, drawn as one SVG path from a
matrix in the script. There is nothing to replace with stock. If you add a portrait, keep it out of
the print sheet unless the employer asks for one.

## Data

Everything numeric comes from the constants at the top of the script:

- `LOG`: one row per year, type and job with PIC, SIC, dual, night, instrument and cross-country.
  Every total, the year row, hours per job and the card summary are sums of it.
- `MONTHS_2026`: this year by month, for the "since 1 September" figure. It must add to the 2026
  rows; the console says so if it does not.
- `CERTS`: dates as the holder entered them. Days left are counted from `PREPARED`. No licensing
  or medical rule is built in.
- `STRIPS`: strips landed at by province.

Employment text is plain HTML; its hours are filled in from `LOG` by the job's `data-at`.

## The QR code

The code is level M and 61 modules square. It must hold exactly the text that Save contact writes.
If you change the card or the hours, the page hides the old code and says so. To make a new one,
save the contact, turn that `.vcf` into a level M QR code with any generator that takes raw text,
and put the module rows (`1` dark, `0` light, no quiet zone) and the same text in `QR`. On macOS,
CoreImage's `CIQRCodeGenerator` makes it and `CIDetector` reads it back. The tile sizes in CSS are
whole pixels per module (2px in the record, 4px in the card view); if the module count changes, set
them to match. Keep the card text short: every extra line makes the modules smaller.

## Components

- **View switch**: two links, `#record` and `#card`; the current one carries `aria-current="page"`.
- **Contact card**: one element that is the record's header and, in the card view, the whole page
  with an hours summary.
- **Flight time grid**: group label rows, type rows, a subtotal, a double-ruled grand total, a tinted
  total column. Below 780px it turns on its side (types across, measures down) so the total stays
  on screen.
- **Certificates**: undated licence and ratings as a two-column list; dated ones in a table sorted
  by expiry.
- **Buttons**: one filled button per screen (Save contact), the rest outlined.

## Responsive behaviour

- Above 920px: the card has three columns.
- 920 to 620px: identity and contact rows stack, the code keeps the right column.
- Below 780px: the flight grid transposes; aircraft and certificate tables become stacked rows.
- Below 620px: one column; the header keeps the view switch and a print icon.

## Accessibility

Real tables with column and row headers, one `h1`, a skip link, visible focus, 40px controls. The QR
has an accessible name and is never the only way to get the contact: the button writes the same file.
Zero cells are muted but still written as 0.

## Print

The print sheet drops the header and buttons, always uses the wide grid, keeps the code, and fits the
record on two A4 pages and the card on one (checked in Chrome).

## Do and don't

- Do keep whole hours and keep simulator time outside every total.
- Do let amber mean one thing: a date that is close.
- Don't turn the hours into cards, bars or a chart.
- Don't move the card to a side column; it becomes a sidebar résumé.
- Don't add ratings out of five, a progress bar or a slogan.
