---
version: alpha
name: "Test Management App / Shakedown"
description: "Full-screen test management tool for Shakedown, shown in use by Skarv Lading, an electric vehicle charging operator in Norway, during a release regression. Navy top band with five tabs, a full width result bar that filters, then a section tree, a test table and a case panel where results are recorded step by step."

colors:
  ground: "#F7F8F9"
  on-ground: "#15181C"
  panel: "#FFFFFF"
  on-panel: "#15181C"
  ink: "#15181C"
  ink-2: "#434A54"
  ink-3: "#5E6570"
  line: "#E3E6EA"
  line-2: "#CDD2D9"
  field: "#858C97"
  hover: "#F2F4F7"
  select: "#EFF3F9"
  on-select: "#15181C"
  band: "#14253D"
  on-band: "#FFFFFF"
  band-hi: "#243B5C"
  on-band-hi: "#FFFFFF"
  band-ink-2: "#B9C6DA"
  band-line: "#33496A"
  passed: "#1A7F43"
  on-passed: "#FFFFFF"
  passed-bg: "#EDF7F1"
  on-passed-bg: "#1A7F43"
  failed: "#C22A26"
  on-failed: "#FFFFFF"
  failed-bg: "#FBEAE9"
  on-failed-bg: "#C22A26"
  blocked: "#8F5A00"
  on-blocked: "#FFFFFF"
  blocked-bg: "#FAEFD8"
  on-blocked-bg: "#8F5A00"
  retest: "#6B4FA3"
  on-retest: "#FFFFFF"
  retest-bg: "#EFEBF7"
  on-retest-bg: "#6B4FA3"
  untested: "#5E6570"
  untested-bg: "#EBEDF0"
  on-untested-bg: "#5E6570"
  untested-bar: "#D9DDE3"
  on-untested-bar: "#15181C"

typography:
  page-title:
    fontFamily: "Ubuntu Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.01em
  run-title:
    fontFamily: "Ubuntu Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 700
    lineHeight: 25px
    letterSpacing: -0.01em
  case-title:
    fontFamily: "Ubuntu Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0
  body:
    fontFamily: "Ubuntu Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0
  caption:
    fontFamily: "Ubuntu Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 17px
    letterSpacing: 0
  id:
    fontFamily: "Ubuntu Sans Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0

rounded:
  r: 4px
  r-card: 6px
  round: 999px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-6: 24px

layout:
  band-height: 52px
  tree-width: 248px
  case-width: 468px
  row-height: 35px
  reading-width: 1120px

components:
  band:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band}"
    height: "{layout.band-height}"
  run-bar:
    height: 22px
    gap: 2px
  button-primary:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.r}"
    height: 30px
  button:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field}"
    rounded: "{rounded.r}"
    height: 30px
  result-mark:
    rounded: "{rounded.r}"
    height: 22px
  test-row:
    height: "{layout.row-height}"
    selectedColor: "{colors.select}"
  step-list:
    borderColor: "{colors.line-2}"
    rounded: "{rounded.r-card}"
---

## Overview and intent

Shakedown is a test management tool, shown at one moment: Thursday 10 December 2026, 14:05. Skarv
Lading, an invented charging operator in Norway, is running regression R-118 on the second release
candidate of its driver app, charger firmware and roaming backend. Code freeze is Friday at 16:00.
The run is in trouble in a way the screen has to make plain: 9 tests fail, and all 14 blocked tests
wait on one bench charger, TC-04, offline since 11:40.

The anatomy follows real tools of this kind. Project tabs run across the top, as in TestRail and
Testmo. Below them sit three panes (section tree, tests, case with result entry), as TestRail,
Testiny and Testmo use. Originality comes from the business, the 212 written cases and one quiet
decision: the run bar explains itself, with a note above the blocked segment naming the single cause.

## Colour

Navy is structure (band, primary button, focus ring, selection marker). Green, red, amber, violet and
grey mean a result and are used for nothing else. There is no brand accent. Every result carries a
glyph and a word as well as its colour: check for Passed, cross for Failed, barred circle for Blocked,
turning arrow for Retest, dashed circle for Untested.

In the test table only Failed, Blocked and Retest get a tint, so the exceptions are what the eye
finds. Elsewhere all five marks are tinted.

Measured contrast, WCAG ratio:

| Pair | Ratio |
|---|---|
| Ink on panel | 17.81 |
| Ink-2 on panel | 8.95 |
| Ink-3 on panel, on ground, on selected row | 5.88, 5.53, 5.23 |
| White on band, band-ink-2 on band | 15.42, 8.92 |
| Passed on panel, on passed tint, on selected row | 5.05, 4.61, 4.53 |
| Failed on panel, on failed tint | 5.75, 4.94 |
| Blocked on panel, on blocked tint | 5.78, 5.07 |
| Retest on panel, on retest tint | 6.42, 5.47 |
| Untested on untested tint | 5.01 |
| White on passed, failed, blocked, retest fills | 5.05, 5.75, 5.78, 6.42 |
| Ink on the untested bar segment | 13.06 |
| Field border on panel (needs 3:1) | 3.39 |

## Typography

Ubuntu Sans for everything read, at 13px in the panes, with tabular lining figures. Ubuntu Sans Mono
for identifiers only: case ids, run ids, defect ids, charger names. Both were measured as Google Fonts
serves them: digits are tabular and keep their width in bold.

## Layout

At 1440px the window is filled and each pane scrolls on its own: tree 248px, case panel 468px, the
table takes the rest. Above the panes: the band (52px), then the run header with title, build, the
milestone, the run bar and its legend. The other four tabs are a single column up to 1120px wide.

The header deliberately carries no row of stat tiles. The bar is the summary and the filter.

## Elevation and borders

Flat. Panes are separated by 1px rules (`line-2`), rows by lighter rules (`line`). The only shadows
are under things that float: the toast and the section drawer on narrow screens.

## Shape

4px on controls and marks, 6px on cards and the step list. Avatars are circles with initials.

## Motion

Only the result bars move: segments grow and shrink over 350ms when a result is saved, so the change
is seen. It is switched off under `prefers-reduced-motion`.

## Imagery

No photographs and no faces. A tool of this kind shows initials, and nothing on these screens would
be a picture in a real product. Icons are inline Lucide paths (ISC).

## Components

See `components.html` for each with its states.

- **Run bar and legend**: segments in proportion to counts; segment or legend entry filters the table.
- **Cause note**: shown while any blocked test is linked to the charger defect; it moves with the
  blocked segment and says "14 of 15" when other blocks exist.
- **Section tree**: each section with total, failed, blocked and retest counts and a 2px bar.
- **Bench**: the three test chargers and their state, under the tree.
- **Test table**: grouped by section, collapsible, keyboard up and down moves the selection.
- **Case panel**: status line, four facts, preconditions, numbered steps with expected results (or one
  expected result where no steps are written), history, and a footer that is either "Add result / Pass
  and next" or the result choice.
- **Result entry**: mark each step. Any failed step makes the result Failed and requires the actual
  result and a defect (existing, or a new one created from the result). Blocked requires a reason.

## The data model

`Model` in the page holds 212 cases in 11 sections (Driver app 86, Charger firmware 82, Roaming
backend 44), 11 defects, five people, six runs of the winter milestone and three of the autumn one.
Every count on every screen is summed from it.

Every case in Start and stop a session, and every untested, failed and retest case, is written out as
steps (82 in all). The other 130 are one expected result under their preconditions; the panel heads
them "Expected result" and judges them as a whole. A closing check (history, meter, log) is added only
to the cases where there is something for it to read.

At load: 134 passed, 9 failed, 14 blocked, 6 retest, 49 untested. Section bars sum to the run bar.
The milestone is the sum of its six runs: 422 of 559 passed (75%). R-118 is the only run held test by
test; the others are totals. The release criteria are computed, so recording results can meet or
break them.

## Responsive behaviour

- Below 1360px the priority column is dropped and the panes narrow.
- Below 1180px the section tree becomes a drawer opened by "Sections".
- Below 900px the page scrolls as a document, the case panel becomes a full screen sheet, and the
  tabs scroll sideways inside the band.
- Below 640px table rows become two line cards, and only the section with the selected test is open.

## Accessibility

One `h1`, a skip link, landmarks for the tree, the case panel and each view. Every control is a
button, link or form field with a visible focus ring. The bar segments carry their status and count as
a name. Results are announced by the toast (`role="status"`). Colour never carries meaning alone.

## Do and don't

- Do keep the five result colours for results. A blue link or a green button would read as a status.
- Do write cases as an action and an expected result in the words of the trade.
- Do keep the cause note to one cause. Two notes would compete with the bar.
- Don't add stat tiles, a donut or a pass rate hero above the panes.
- Don't name operating systems, browsers, charger makers or car makers; standards (OCPP, OCPI, CCS2,
  Type 2) are enough.
- Don't replace initials with stock portraits.

## Decisions and what lost

| Chosen | Lost, and why |
|---|---|
| Top band and tabs | Left sidebar: most dashboards in the catalog have one, and the section tree needs that column |
| One segmented bar | Donut: five statuses read better on a line, and a line can be clicked |
| Recording on the steps in the panel | A modal dialog: it hides the steps being judged |
| Run title, build and bar as the header | A stat strip: it is the signature of the catalog's issue tracker theme |
| Start and stop a session as the first section | Alphabetical order: the first screen would be sign-in tests, all passing |

## Tells

| A generated version | This theme |
|---|---|
| Sidebar, four KPI cards, a donut, "98% pass rate" | Top tabs, one bar, a run in trouble |
| Every test green | 63% passed two days in, with the reason on screen |
| "Login test 1" | 212 distinct cases with expected results, the ones still open written as steps |
| Status as a coloured dot | Glyph, word and colour |
| A sparkle "generate with AI" button | None |

## References and what each gave

| Source | Pattern taken |
|---|---|
| TestRail support, "Submitting test results" and "Statuses" | Three panes, Add result and Pass and next, the five statuses |
| Testmo product screenshot | A proportional status bar with the run title; a result panel beside the table |
| Testiny product screenshots | Tree with counts, numbered steps with expected results |
| Qase help, "Test Runs" | A failed step fails the case and asks for a defect |
| Tailwind Catalyst preview | Table and control sizing |

## Known gaps

- No server or sign-in; results last until reload.
- 130 passed and blocked cases have no written steps, only an expected result.
- Cases, runs and milestones cannot be created or edited.
- Only R-118 can be opened test by test.
- No bulk result entry, attachments or elapsed timer, which the real tools have.
- Not checked in Safari or Firefox, on a real phone, or with a screen reader.
