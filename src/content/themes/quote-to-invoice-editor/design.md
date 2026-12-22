---
version: alpha
name: "Íocta Quote to Invoice"
description: "The quote to invoice editor of an invented app for sole traders, shown with a piano tuner in Galway. Jobs by stage, one form, and an A4 sheet that changes as the form is typed. The VAT rate follows from the lines by Ireland's two-thirds rule. White and warm off-white, one carbon-copy violet."

colors:
  ground: "#FBFAF7"
  on-ground: "#17151D"
  surface: "#FFFFFF"
  on-surface: "#17151D"
  desk: "#F1EFF5"
  on-desk: "#17151D"
  ink: "#17151D"
  muted: "#5F5B68"
  accent: "#4B2C91"
  on-accent: "#FFFFFF"
  accent-hover: "#3A2172"
  line: "#E3E0E9"
  rule: "#CFCBD8"
  edge: "#928E9B"
  copy: "#DDD6EE"
  late: "#7E5200"
  late-bg: "#FFF3D6"
  on-late-bg: "#7E5200"

typography:
  h1:
    fontFamily: "'Stack Sans Text', system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Stack Sans Text', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Stack Sans Text', system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.35
  figure:
    fontFamily: "'Stack Sans Text', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    fontFeature: tabular-nums lining-nums
  paper:
    fontFamily: "'Yrsa', Georgia, serif"
    fontSize: "max(2.3cqw, 10.5px)"
    fontWeight: 400
    lineHeight: 1.35

rounded:
  control: 6px
  panel: 10px
  avatar: 999px

spacing:
  page: 24px
  page-phone: 14px
  unit: 8px

layout:
  topbar-h: 56px
  jobs-w: 264px
  paper-w: 560px
---

# Íocta Quote to Invoice

## Intent
A sole trader turns an accepted quote into an invoice in one sitting, often from a van. The screen
holds the three things that job needs: which job, what to charge, and what the customer will receive.
Nothing is a report: no totals cards, no charts.

## The one decision
Ireland's two-thirds rule decides the VAT rate from the goods in a job. The form shows it as a single
track the width of the price, filled by what the parts cost, with a mark at two thirds. Crossing the
mark moves the whole invoice from 13.5% to 23% and a sentence says why. The rule is from Revenue's
guidance (two-thirds rule and repair of movable goods, read 23 December 2026). A real product must
recheck it before release.

## Colour
One accent, `accent`, the violet of a carbon-copy invoice book: primary buttons, the active tab, the
meter and the rules on the paper. `late` with `late-bg` appears only on overdue invoices. Paid is a
check mark and muted text, not green. `desk` sits behind the sheet so the white paper reads as paper.
Text pairs measure 5.78:1 or better. `edge` is for input borders and stage dots (3.06:1 or better); `rule` and `line` are decorative dividers. `copy` is the pale sheet under the paper, the carbon copy.

## Type
Stack Sans Text for everything the trader types and reads in the app. Yrsa only on the sheet and the
wordmark, so what goes to the customer reads as a letter, not as a screen. Figures are tabular in
both. On the sheet every size is in `cqw`, so the page scales like a PDF.

## Layout
A 56px top bar with Jobs, Repeats and Reminders. Below it three columns: jobs by stage (264px), the
form (fluid) and the paper (560px, 472px below 1400). Each scrolls on its own. The sheet keeps A4
proportion and fits the first view at 1440 by 900. Repeats and Reminders are centred pages up to
1120px.

## Shape and elevation
6px controls, 10px panels, hairlines in `line`. The only shadow is under the sheet and the toast.

## Motion
The rate chip flashes once when the rate changes, the toast fades. Both stop under reduced motion.

## Imagery
None. An invoice from a sole trader carries no photograph, and people appear as names and initials.
The wordmark is two offset rectangles, an original and its copy.

## Components
Job row, stage line, line item row, price list button, two-thirds meter, totals block, paper sheet,
segmented control, reminder step, queue table, toast. See `components.html`.

## Responsive
Below 1400px the paper column narrows. Below 1180px the form and the paper take turns behind an
Edit and Preview switch. Below 900px there is one column and the job list is a drawer. Where the
form is narrower than 540px a line item becomes a block with its own labels. No page scrolls
sideways at 360px.

## Accessibility
Every control has a label. The rate sentence is announced politely. Stage and status are words, not
colour alone. Focus is a 2px violet outline. The drawer closes on Escape and returns focus.

## Decisions and what lost
| Choice | Rejected | Why |
|---|---|---|
| Three columns: jobs, form, paper | One document page under a top nav | Seeing the sheet change while typing is the point |
| Lines typed in a form, cost beside them | Typing straight onto the sheet | The cost column must never be on the customer's page |
| Rate worked out from the lines | A VAT rate dropdown | A dropdown hides the two-thirds rule, the thing a trader gets wrong |
| Violet, the carbon copy ink | Carbon blue | Six themes already use blue, one uses violet |
| Stack Sans Text and Yrsa | One family | The serif marks what the customer receives |
| No photographs | A workshop photograph | A sole trader's invoice has none |

References studied: Invoify (live editor beside a sheet), invoice-generator.com, FreeAgent (stage line
above the document), Invoice Ninja quote docs (a quote that stays linked to its invoice), Tradify
(saved parts), Square Invoices Ireland, and Revenue's two-thirds rule and VAT invoice pages.

## Do and do not
Do compute every figure from the job's lines, keep cost off the paper, lock an issued invoice, and
number invoices in sequence. Do not add KPI cards, a chart, a module sidebar, a second accent on the
paper, or marketing copy inside the app.
