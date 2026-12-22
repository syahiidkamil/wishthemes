---
version: alpha
name: Trapphus Repairs Desk
description: "The repairs desk of an invented Malmö management office that looks after 31 housing co-operatives. One queue table ordered by time left, a ticket that replaces the table, saved replies that fill themselves, and a map of the stairwell the flat belongs to. White ground, one green, red and amber only for clocks."

colors:
  bg: "#FFFFFF"
  on-bg: "#151A17"
  soft: "#F5F8F6"
  on-soft: "#151A17"
  tint: "#E9F4EE"
  on-tint: "#1E6B45"
  ink: "#151A17"
  muted: "#56615B"
  line: "#E2E7E4"
  edge: "#828D87"
  chip-edge: "#B7C1BB"
  accent: "#1E6B45"
  on-accent: "#FFFFFF"
  accent-hover: "#175737"
  booked-edge: "#C4E0D1"
  late: "#A3161C"
  late-bg: "#FDECEC"
  on-late-bg: "#A3161C"
  warn: "#8A5A00"
  warn-bg: "#FFF4D6"
  on-warn-bg: "#8A5A00"
  warn-edge: "#EBD294"

typography:
  view-title:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  table:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.35
  subject:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 13.5px
    fontWeight: 600
    lineHeight: 1.3
  small-label:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.35
  figure:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    fontFeature: tabular-nums lining-nums
  statement:
    fontFamily: "'Martel Sans', system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.25

rounded:
  control: 6px
  panel: 8px
  avatar: 999px

spacing:
  page: 24px
  page-phone: 14px
  row: 56px
  panel-gap: 32px

layout:
  topbar-h: 60px
  page-max: 1440px
  flat-panel-w: 372px
  stacked-below: 900px
  two-up-pickers-below: 1180px

components:
  nav-tab-current:
    textColor: "{colors.ink}"
    underline: "{colors.accent}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 34px
  button:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 34px
  clock-over:
    backgroundColor: "{colors.late-bg}"
    textColor: "{colors.late}"
  clock-soon:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.warn}"
  clock-running:
    textColor: "{colors.ink}"
    meterColor: "{colors.accent}"
  clock-met:
    textColor: "{colors.muted}"
  table-panel:
    borderColor: "{colors.line}"
    rounded: "{rounded.panel}"
    headBackground: "{colors.soft}"
  chip-field-filled:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.accent}"
  chip-field-missing:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.warn}"
  stair-cell-current:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  stair-cell-heating:
    backgroundColor: "{colors.late-bg}"
    borderColor: "{colors.late}"
---

## Overview and intent

Trapphus (Swedish for stairwell) is a help desk for repairs in housing co-operatives. The person at
the desk has one job on Monday morning: see which reports are running out of time, answer the
resident, and get a technician through the door. So the page is a working table, not a dashboard:
no cards of totals, no chart on the first screen, no sidebar.

The one quiet decision is the stairwell. Swedish flat numbers carry their own geometry (first two
digits the floor, 10 being the entrance floor; last two the place on that floor, clockwise from the
left of the stair), so the flat panel can draw the neighbours of the flat in front of you and mark
their open reports. Two cold flats on the same position are probably one riser, and the desk sees it
before the second technician is booked.

## Rules the screen enforces

- The queue is ordered by the next clock still running, most overdue first. A clock is over, soon
  (under two hours), running, met, or met late.
- Targets in hours, first reply and repair: Urgent 1 and 24, High 4 and 48, Normal 10 and 80, Low
  20 and 160. Office hours 07:00 to 17:00 on weekdays, Swedish holidays skipped. Urgent and heating
  reports count around the clock.
- A first reply stops the first-reply clock. The repair clock runs until the report is closed.
- Queue counts are computed from the tickets. The score average is the sum over the count, and the
  count is shown.
- A saved answer cannot be sent while a field is empty.
- A technician cannot be booked into a window that overlaps their visit at another address; the
  window is greyed out and says where they are.

## Colour

White ground, one near-black, one grey for meta text, one green. Green marks what you can press,
the current view, the current flat and a filled field. Red and amber are reserved for clocks,
priority and the riser warning, so a coloured cell always means time. No gradients and no coloured
bars for their own sake. Measured contrast: ink on white 17.6, muted on white 6.5, green on white
6.5, red on its tint 6.8, amber on its tint 5.4, control edge on white 3.4.

## Typography

Martel Sans at 400, 600 and 700, one family for everything. Figures in columns are set at 400 with
tabular lining numerals; bold digits are wider in this face, so totals stay at regular weight.
Sentence case everywhere.

## Layout

A 60px top bar holds the views (All open, Mine, Unassigned, Waiting on resident, Closed, Report),
Log a report and the desk initials. The queue is one bordered table across the page with two clock
columns. Opening a report replaces the table with the thread and, beside it, the flat (372px). Queue
and thread are never on screen together. Report is two ruled columns, then tables.

## Elevation and shape

Flat surfaces divided by hairlines. Radii 6px on controls and 8px on panels. Shadows only on the
dialog and the toast.

## Motion

None. Views swap instantly, which suits a tool that is used all day.

## Imagery

No photographs and no portraits. The only marks are a stair-shaped wordmark, a few stroke icons in
the Lucide style (ISC) and initials for the two desk members. If a real product adds photos of the
fault, they belong inside the thread, not in the queue.

## Components

- Nav tab with count badge
- Queue row, with the stairwell hint under the address and a Take button on unassigned reports
- Clock cell in five states
- Priority mark (filled square, or outline for Low) and status chip
- Thread message and internal note
- Saved-answer preview with filled and missing field chips, and an Edit text mode
- Flat panel with clocks and the stairwell grid
- Score bars, key and value rows, technician table
- Empty state, toast, the two dialogs

## Responsive behaviour

Below 900px the views move to their own scrolling row, the table becomes cards with the two clocks
side by side, and an opened report reads title, clocks, thread, reply, then the flat. Between 900
and 1180px the reply pickers sit two to a row and the flat panel narrows to 320px. No horizontal
page scroll from 360px.

## Accessibility

Skip link, one h1, table headers, labelled controls, visible focus, toasts announced politely,
native dialogs. Status is always a word, never colour alone. Keys: / searches the queue, j and k
step through reports, Escape returns to the queue. Screen readers were not tested.

## Replacing the data

Everything comes from the arrays at the top of the script: `COOPS`, `TICKETS`, `CLOSED_ROWS`,
`TARGETS`, `ANSWERS`, `TECHS`. `NOW` is fixed so the demo is the same every time; replace it with the
current time, connect the arrays to your API, and keep `addOfficeMinutes` and `clock` as the single
place where clocks are computed. Times are kept as local minutes with no time-zone conversion, so
convert on the way in.

## Do and don't

Do keep the clocks in their own columns, keep the count beside every average, and keep the flat
number logic when you localise it (other countries number flats differently, so change `floorText`
and the grid together). Do not add summary cards above the queue, do not colour things that are not
about time, do not show the queue and a thread side by side, and do not use emoji for scores.
