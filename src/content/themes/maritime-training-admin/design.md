---
version: alpha
name: "Academy Admin / Davit Maritime Training"
description: "Registrar's admin for Davit Maritime Training, an invented seafarer training centre in Batangas, on the afternoon a Basic Training cohort closes. A top bar, a summary that is also the filter, a matrix of trainees by STCW module that ends in the certificate register, and a trainee drawer."

colors:
  ground: "#FFFFFF"
  on-ground: "#161A1F"
  panel: "#F6F7F8"
  on-panel: "#161A1F"
  absent: "#EDEFF1"
  on-absent: "#161A1F"
  soft: "#FFF0E8"
  on-soft: "#B5420C"
  ink: "#161A1F"
  muted: "#58616C"
  tick: "#3D454E"
  accent: "#B5420C"
  on-accent: "#FFFFFF"
  accent-hover: "#9B3709"
  on-accent-hover: "#FFFFFF"
  line: "#E5E8EB"
  edge: "#838B95"

typography:
  page-title:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  summary-number:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  certificate-name:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: -0.015em
  body:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  table:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  column-head:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 12.5px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  caption:
    fontFamily: "Alexandria, system-ui, sans-serif"
    fontSize: 11.5px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0

rounded:
  control: 6px
  panel: 10px
  chip: 999px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  page-x: 32px

layout:
  topbar-height: 56px
  row-height: 32px
  module-column: 148px
  register-column: 216px
  drawer-width: 440px
  picker-width: 344px
  certificate-dialog-width: 640px

components:
  topbar:
    height: "{layout.topbar-height}"
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    hoverColor: "{colors.accent-hover}"
    rounded: "{rounded.control}"
    height: 32px
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 32px
  summary-band:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
  summary-term:
    selectedColor: "{colors.ground}"
    selectedRule: "2px {colors.ink}"
    rounded: "{rounded.control}"
  result-chip-not-yet:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.chip}"
    height: 20px
  result-chip-absent:
    backgroundColor: "{colors.absent}"
    textColor: "{colors.ink}"
    borderStyle: "1px dashed {colors.edge}"
    rounded: "{rounded.chip}"
    height: 20px
  register-column:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
  trainee-drawer:
    width: "{layout.drawer-width}"
    borderColor: "{colors.line}"
  result-picker:
    width: "{layout.picker-width}"
    rounded: "{rounded.panel}"
  certificate-sheet:
    borderColor: "{colors.edge}"
---

## Overview and intent

The admin of a training centre that runs the STCW Basic Training course for seafarers. The cohort
trains for eleven days, 5 to 18 December, with no Sundays and no class on the 8 December holiday. It is shown
at one moment: Friday 18 December 2026, 15:30, when the registrar closes cohort BT-2026-50 and the
certificates go to print on Monday. The job is to turn 96 practical results (24 trainees by four
modules) into certificate numbers, and to leave every held trainee with a next step.

The anatomy follows real tools of this kind: a gradebook with names down and work across, cell states,
a crosshair while entering and a side panel per student, under a top bar as training management
systems use. The originality is in the business, the data and one quiet decision: **the gradebook
ends in the certificate register**. The last column prints the number each certificate will carry, in
roll order, and the numbers move the moment a result changes.

## Colour

White, ink and greys. One accent, lifeboat orange, and it means one thing: **this needs the
registrar** (not yet competent, money due, a missing date) plus the single primary button and the
current tab. Competent and eligible have no colour. Selection is white or grey with an ink rule, never
orange.

Measured contrast, WCAG ratio:

| Pair | Ratio |
|---|---|
| Ink on ground, panel, absent | 17.48, 16.29, 15.16 |
| Muted on ground, panel, absent, soft | 6.28, 5.86, 5.45, 5.65 |
| Accent on ground, soft, panel | 5.60, 5.04, 5.22 |
| White on accent, on accent hover | 5.60, 7.13 |
| Tick on ground, panel | 9.72, 9.07 |
| Control edge on ground, panel (needs 3:1) | 3.45, 3.21 |

## Typography

Alexandria alone, at 13px in tables and 14px elsewhere, with tabular lining figures. It was measured
as Google Fonts serves it: digits align, keep their width in bold, and the peso sign and the letter
in Peñaflor come from the family itself.

A certificate number is set in two weights: the prefix in muted, the running sequence in ink 600. The
eye reads 01187, 01188, 01189, held, 01190, so a gap is visible without a legend.

## Layout

The top bar (56px) holds the four views. A cohort opens with its title, one line of facts and two
actions. Under it is one band that is both the summary and the filter, written as an equation in
28px figures: 24 trainees = 19 eligible + 3 not yet competent + 1 absent + 1 fee pending. Then the matrix, full
width, 32px rows, sticky header: number, trainee, four modules, days, fee, certificate.

There is no sidebar (the matrix needs the width) and no row of stat cards (cards would hide that the
four groups are disjoint and add up).

## Elevation and borders

Flat. Rows and sections are separated by 1px `line` rules. The register column has a left rule and the
`panel` ground. Only the result picker has a soft shadow, because it floats over cells.

## Shape

6px on controls, 10px on the picker and dialog, pills only on the two result chips. Avatars are
circles with initials.

## Motion

Nothing moves on its own. Hover and column highlight fade in 100 to 120ms. Everything is switched off
under `prefers-reduced-motion`.

## Imagery

No photographs and no faces. A registrar's system shows names and numbers, and initials are what a
real one would hold for most trainees. The mark is a small davit, the arm that lowers a lifeboat,
drawn as inline SVG. Icons are inline Lucide paths (ISC).

## Components

See `components.html` for each with its states.

- **Summary equation**: each term filters the matrix; the terms always add up to the roll.
- **Gradebook matrix**: competent is a quiet tick; not yet is an orange chip with the re-assessment
  date or "no date"; absent is a dashed grey chip with the same date or "no date". Held rows carry a 3px orange mark.
- **Register column**: the number, or "Held:" and the reason.
- **Result picker**: three results. Not yet asks which practical was not shown and requires a
  re-assessment date (two scheduled sessions or another date after today). Absent offers the same dates
  and does not require one. Either result without a date counts as a missing date.
- **Trainee record**: attendance by day, every practical as shown, not yet shown or not sat, the fee
  with its receipt, and the certificate or why it is held.
- **Certificate specimen**: the sheet that prints, in a native dialog, marked as a specimen.
- **Tables**: courses, refreshers due, print run and held back.

## The data model

One block at the top of the page script holds the cohort, the four modules with their practicals, the
24 trainees and the dates. Every count, total, weekday, fee and certificate number is computed from it.

- A trainee is eligible only with every module competent, 11 of 11 days and the fee paid.
- The first matching reason wins (not yet competent, then absent, then fee), so the groups never
  overlap.
- Days attended are derived: each module owns its training days (PSSR 3, EFA 2, FPFF 3, PST 3) and is
  assessed on the last one, which an absent result misses. The eleven-day length follows a Philippine
  centre's listing (pntc.edu.ph/stcw-courses); the split by module is the theme's own.
- Certificate numbers run from 01187 in roll order over the eligible only. Validity is five years.
- At load: 19 + 3 + 1 + 1 = 24, numbers 01187 to 01205, fees ₱105,500.00 of ₱108,000.00.

The modules are named after STCW tables A-VI/1-1 to A-VI/1-4. The practical lists are short working
labels written for the theme, not the text of the convention: a real centre enters its own approved
checklist.

## Responsive behaviour

- Below 1360px the trainee's role is dropped from the matrix.
- Below 1200px modules show their short codes, and the register shows the running number only, with
  the prefix in its header.
- Below 1024px the matrix scrolls sideways with the names pinned.
- Below 900px the top bar becomes a menu button.
- Below 760px names shorten to surname and initial, three modules fit on a 360px screen, the lists
  become stacked records and the drawer is full width. Below 720px the picker is a bottom sheet.

## Accessibility

One `h1`, a skip link, a real table with row and column headers, and buttons for everything that acts.
The module cells are one keyboard grid: arrows move, Enter opens, C, N and A record a result. The
drawer and picker trap focus and return it on Escape. Changes are announced in a live region, with the
new certificate range. Colour never carries a result alone: every state has a shape or a word.

## Do and don't

- Do keep orange for things that need the registrar. An orange heading or link would read as a fault.
- Do leave competent quiet. Ninety green pills would bury the five problems.
- Do keep the groups disjoint so the equation stays true.
- Don't add a donut, a pass rate or course cards with progress rings.
- Don't add trainee photographs or a greeting.
