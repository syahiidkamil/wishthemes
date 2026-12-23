---
version: alpha
name: "Rim Chaouachi"
description: "A one-page site for a freelance sworn translator that opens on the work: a diploma and its translation, line facing numbered line, then a tickable price list that says whether the papers arrive before the appointment."
colors:
  ground: "#FBF6EC"
  panel: "#FFFCF5"
  ink: "#1C1A16"
  muted: "#5E584C"
  accent: "#46348C"
  accent-hover: "#37286F"
  tint: "#ECE7F1"
  line: "#E2DACA"
  edge: "#8A8273"
  late: "#8F2D12"
  on-ground: "#1C1A16"
  on-panel: "#1C1A16"
  on-tint: "#1C1A16"
  on-accent: "#FFFFFF"
typography:
  h1:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "58px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.012em"
  h2:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.005em"
  h3:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.15
  verdict:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  specimen-line:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.4
  specimen-title:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "20px"
    fontWeight: 400
    letterSpacing: "0.035em"
  note:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "14px"
    fontWeight: 400
    fontStyle: "italic"
  figure:
    fontFamily: "'Charis SIL', Cambria, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    fontVariantNumeric: "tabular-nums lining-nums"
rounded:
  cell: "4px"
  control: "6px"
  panel: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "56px"
  section: "88px"
layout:
  contentMaxWidth: "1184px"
  gutter: "64px"
  pricePanelWidth: "420px"
  navHeight: "68px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    hoverColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
  line-pair:
    columns: "1fr {layout.gutter} 1fr"
    selectedBackground: "{colors.tint}"
    numberColor: "{colors.accent}"
    selectedNumberBackground: "{colors.accent}"
  price-row:
    rule: "1px solid {colors.line}"
    checkbox: "{colors.accent}"
  answer-panel:
    backgroundColor: "{colors.panel}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.panel}"
  calendar-day:
    workingDay: "{colors.tint}"
    ready: "{colors.accent}"
    appointment: "2px solid {colors.ink}"
    rounded: "{rounded.cell}"
  input:
    border: "1px solid {colors.edge}"
    rounded: "{rounded.control}"
---

# Rim Chaouachi

## Intent

A nurse in Sousse has a visa appointment on Friday and six documents to get into German. What she
needs to know about a sworn translator is what the work looks like, what it costs and whether it
will be ready. So the page has no hero image and no headline: under the name come twelve numbered
lines of a specimen diploma, French on the left and German on the right, drawn straight on the page.

The one quiet decision is the number gutter. One column of line numbers runs between the two
languages, the same gutter splits the name from the trade and "what sworn covers" from what it does
not, and line 12 exists on the German side only, because it is the translator's own statement.

## Colour

| Token | Value | Used for |
|---|---|---|
| ground | `#FBF6EC` | The page |
| panel | `#FFFCF5` | The date check and the inputs |
| ink | `#1C1A16` | Text, the appointment day's border |
| muted | `#5E584C` | Second lines, French on phones, small print |
| accent | `#46348C` | Line numbers, links, buttons, ticks, the ready day, "In time" |
| accent-hover | `#37286F` | Button and link hover |
| tint | `#ECE7F1` | The selected pair and working days |
| line | `#E2DACA` | Hairlines (decorative) |
| edge | `#8A8273` | Input edges and table head rules |
| late | `#8F2D12` | "Not in time" and field errors |

Measured contrast: ink on ground 16.13, on panel 16.96, on tint 14.29. Muted on ground 6.55, on
panel 6.89, on tint 5.80. Accent on ground 9.15, on panel 9.62, on tint 8.11. White on accent 9.86,
on accent-hover 12.39. Late on ground 7.64, on panel 8.03. Input edge on ground 3.53, on panel 3.71.
Colour is never the only signal: the verdict says "In time" or "Not in time" and every marked day
carries a word.

## Type

Charis SIL alone, weights 400 and 700 and the 400 italic. A transitional serif with full accents
for French and German, which makes the page read like a bilingual edition. Its bold figures are
wider than the regular ones, so totals stay at weight 400 and are set apart by size and rules.
Italic is for second names and for what a translator describes in brackets.

## Layout

Content is at most 1184px wide. The title, the column heads, every line pair, the line note and the
covers list share one grid: `1fr 64px 1fr`. French is set flush right and German flush left, so
each pair meets at its number. Prices are a two column layout (list, then a 420px date check that
stays in view); "send and collect", "about" and the request use a 320px side column.

## Elevation and shape

No shadows and no cards around the specimen. One bordered panel holds the date check. Corners are
4px on rows and days, 6px on controls, 8px on the panel.

## Motion

Smooth scrolling for in-page links, off under `prefers-reduced-motion`. Nothing else moves.

## Imagery

No photographs, illustrations, flags, globes or drawn stamps. A stamp on a source document is
written out, as a translator writes it: `[Rundstempel des Instituts]`. Line 12 ends with the
translator's name and capacity, then `[Unterschrift] [Stempel]` where she signs and stamps. If a buyer adds a portrait,
it belongs beside "About Rim", never above the specimen.

## Data and rules

The six documents are one array (`DOCS`) with pages and a rate per page. Totals, the courier line,
the request summary, the verdict and the calendar are computed from it and from two dates.

- Three pages a working day, counted from the working day after the scans arrive.
- Saturdays, Sundays and the dates in `HOLIDAYS` are not working days. 17 December 2026 is a public
  holiday in Tunisia, and so is 1 January 2027. Add later holidays before widening the date inputs.
- A typed date outside a field's `min` and `max` is refused with the range, not scheduled.
- The courier adds one working day and 12 DT.
- In time means in the client's hands before the day of the appointment.
- When it is late, the page says how many pages would still make it.

With all six ticked: 8 pages, 410 DT, scans on Thursday 10 December, ready Tuesday 15.

What the page says about acceptance is deliberately short: "your recognition office decides; ask it
before you order". Behind it: the recommendation of Germany's vocational training institute (BIBB)
for nursing recognition offices, dated February 2025, says no federal rule demands a translator
appointed in Germany and that translations sworn abroad should generally be accepted, while the
competent authority decides. It is one profession and one country. No Tunisian statute is cited on
the page, and embassy visa rules are not stated. A buyer must check their own rules.

The specimen, its institute ("Sidi Exemple"), the holder ("Nour Spécimen") and the numbers are
invented and marked as a specimen. Have a reader of French and German check any line you change.

## Components

- **Line pair**: a button holding the French line, the number and the German line. Pressing it marks
  both and shows the translator's note for that line. Line 7 is selected at load.
- **Price row**: a tick box with the English and French names, pages, rate, amount. An unticked row
  greys and strikes its amount.
- **Date check**: two date inputs, a collect or courier choice, a verdict, a week calendar.
- **Facing lists**: two ruled lists either side of the gutter.
- **Steps**: a definition list, term then detail.
- **Request fields**: name, email, note; errors sit under the field and focus moves to the first.

## Responsive behaviour

Under 1040px the date check sits below the price list. Under 820px the nav folds into a Menu
button, each pair stacks (number, French in muted ink, German) and the gutter line goes. Under
560px the rate column hides and the steps stack.

## Accessibility

A skip link, one `h1`, `lang` on every French and German line, pairs that work from the keyboard
with `aria-pressed`, a live region for the line note and the verdict, visible focus, a calendar
hidden from screen readers because the verdict sentence says the same thing.

## Do and don't

- Do keep the specimen on the bare page. A sheet of paper with a shadow turns it into a mock-up.
- Do keep a specimen clearly marked and its names obviously invented.
- Do change the figures in `DOCS`, not in the markup.
- Don't add flags, a globe, a greeting in many languages, a seal graphic or a fountain pen.
- Don't promise that an office will accept the translation.
- Don't add Arabic sample text without a face that sets it and a reader who checks it.
