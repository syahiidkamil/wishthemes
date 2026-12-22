---
version: alpha
name: "Czwartek"
description: "A search and ads agency site built as one client's monthly report: a white sheet on a desk-grey ground, margin notes that lead back to the line they explain, and figures that open the rows behind them."
colors:
  desk: "#ECE8E2"
  sheet: "#FFFFFF"
  tint: "#F8F0F6"
  ink: "#1C171B"
  muted: "#62595F"
  accent: "#6E1E5A"
  accent-strong: "#551647"
  line: "#E5E0E2"
  line-strong: "#8A8188"
  bar: "#A08E99"
  on-desk: "#1C171B"
  on-sheet: "#1C171B"
  on-tint: "#1C171B"
  on-accent: "#FFFFFF"
typography:
  h1:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  h2:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  sheet-heading:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
  summary:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "31px"
    fontWeight: 400
    lineHeight: 1.32
  result-figure:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "'Faustina', Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "'Faustina', Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  note:
    fontFamily: "'Faustina', Georgia, serif"
    fontSize: "15.5px"
    fontWeight: 400
    fontStyle: "italic"
    lineHeight: 1.45
  figure:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    fontVariantNumeric: "tabular-nums lining-nums"
  label:
    fontFamily: "'Inria Sans', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  sheet: "4px"
  control: "8px"
  chip: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  block: "34px"
  section: "96px"
layout:
  sheetMaxWidth: "1040px"
  sheetPadding: "40px 56px 36px"
  noteColumn: "248px"
  noteGap: "40px"
  headerHeight: "64px"
  panelWidth: "440px"
components:
  sheet:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.sheet}"
    shadow: "0 1px 2px rgba(28, 23, 27, 0.08), 0 24px 48px -32px rgba(28, 23, 27, 0.28)"
  button-primary:
    backgroundColor: "{colors.accent}"
    hoverColor: "{colors.accent-strong}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
  figure-button:
    textColor: "{colors.ink}"
    underline: "1.5px dotted {colors.accent}"
    openBackground: "{colors.tint}"
    openTextColor: "{colors.accent}"
  margin-note:
    rule: "2px solid {colors.accent}"
    padding: "0 0 0 12px"
    leader: "1px solid {colors.accent}"
  month-bar:
    height: "12px"
    color: "{colors.bar}"
    currentColor: "{colors.accent}"
  input:
    border: "1px solid {colors.line-strong}"
    rounded: "{rounded.control}"
---

# Czwartek

## Intent

An agency sells next month's work with last month's report. So the home page is one client's
November report, the page the agency sends on the first Thursday of the month (Czwartek is Polish
for Thursday), and the visitor reads it the way a client would: what happened, what it cost, what
went wrong. There is no hero and no headline above the sheet. Services, two dated results, the
people and the audit request sit under it on the desk.

The one quiet decision is the margin note. A note stands level with the line it explains, with a
hairline back to it, is written by the account lead, and is allowed to say that the agency made a
mistake.

## Colour

| Token | Value | Used for |
|---|---|---|
| desk | `#ECE8E2` | The ground around the sheet |
| sheet | `#FFFFFF` | The report |
| tint | `#F8F0F6` | A stopped campaign, an open figure, initials chips, a field with an error |
| ink | `#1C171B` | Text, total rules |
| muted | `#62595F` | Paths, labels, the month before |
| accent | `#6E1E5A` | Wordmark, figure underlines, note rules, current month bar, buttons |
| accent-strong | `#551647` | Button hover |
| line | `#E5E0E2` | Row rules (decorative) |
| line-strong | `#8A8188` | Input edges and section rules |
| bar | `#A08E99` | Past months in the bar strip |

Measured contrast: ink on sheet 17.68, on desk 14.49, on tint 15.82. Muted on sheet 6.74, on desk
5.53, on tint 6.03. Accent on sheet 10.52, on desk 8.62, on tint 9.41. White on accent 10.52, on
accent-strong 13.19. Input edge on sheet 3.77, on desk 3.09. Past month bar on sheet 3.08.

Colour is never the only signal: a stopped campaign also says "Stopped 11 November", a signed row
says "Signed", a missed call says "Missed call", and every bar carries its number.

## Type

Inria Sans sets headings, labels, buttons and every figure in tables. Faustina sets prose, and its
italic sets the margin notes. Figures use `tabular-nums lining-nums`. Inria Sans draws bold digits
about 2% wider than regular ones, so totals stay at weight 400 and are set apart by an ink rule.

## Layout

The sheet is at most 1040px wide and centred. The title block spans it; every block below is two
columns, content then a 248px note column, 40px apart. A script moves each note down to its line
on wide screens. Under 1140px the sheet narrows to 720px and each note sits directly under its
block. Under 760px signed orders become two-line entries and the trace panel becomes a bottom
sheet.

## Elevation and shape

One shadow, under the sheet (the panel borrows it). No cards anywhere: lists on the desk are ruled
entries. Corners are 4px on the sheet, 8px on controls, round on initials.

## Motion

The sheet fades for 150ms when the month changes. Buttons and figures change colour in 100 to 120ms.
Both stop under `prefers-reduced-motion`.

## Imagery

No photographs and no illustrations. The visual is the report itself, built from the data in the
page. If a buyer adds photographs, one place suits them: a small finished-work picture inside a
margin note, on the block it explains. Do not add a picture above the sheet.

## Data

All figures on the sheet come from the arrays at the top of the script: enquiries, ad spend by
campaign and week, clicks by page, signed orders, the fee and the packages. Change a row and the
totals, ratios, bars and the numbers inside the notes follow. The static markup of the sheet is
November as the script renders it, so the page reads without JavaScript: after editing data or
copy, the script overwrites it on load, and you only need to update the static copy for visitors
without scripts.

Rules that must stay true: sources add up to the total, page enquiries add up to unpaid enquiries,
campaign enquiries add up to ad enquiries, campaign spend adds up to ad spend, and signed orders are
never divided into one month's spend.

## Components

`components.html` shows the month switch, the figure button in four states, the bar strip with a
led margin note, the report table with a stopped row, the cost list, the trace panel, a service
entry, a dated result, the initials chip, buttons and the audit form with its error and sent states.

## Responsive behaviour

| Width | What changes |
|---|---|
| 1140px and up | Sheet 1040px, notes in the right column, level with their lines |
| 760 to 1139px | Sheet up to 720px, notes under their blocks, people in two columns |
| Under 760px | Menu button, one column, two-line signed orders, bottom trace panel, 16px sheet padding |

Print shows the sheet and its notes only.

## Accessibility

One `h1`, a skip link, landmarks. Figures are buttons with a label that says what opens. The panel
is a native dialog: Escape closes it and focus returns to the figure. The month switch is a group
of pressed buttons and reports the new month in a polite live region. Form errors are tied to their
fields and focus goes to the first one.

## Do and don't

- Do write the bad news in the note beside the figure it spoils.
- Do date every result and say what did not change.
- Do keep one accent, and keep it for what can be pressed, the current month and the notes.
- Don't add KPI cards, a growth line, partner badges or a logo wall.
- Don't type a figure into the markup or a note: compute it from the rows.
- Don't put a headline or a picture above the sheet.
