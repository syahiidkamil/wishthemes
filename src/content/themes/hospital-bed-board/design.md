---
version: alpha
name: "Nyandungu Bed Board"
description: "Dark night bed board for an invented district hospital in Kigali: 96 beds drawn as their bays, an amber lamp colour used only for placing patients, B612 throughout."
colors:
  ground: "#101418"
  panel: "#1A2027"
  panel-2: "#222A33"
  well: "#141A1F"
  back: "#171D23"
  line: "#28313A"
  edge: "#66737F"
  ink: "#E5E9EC"
  muted: "#97A2AC"
  dim: "#848F9A"
  filled: "#8793A0"
  amber: "#F0B54A"
  on-amber: "#101418"
  amber-soft: "#2E2719"
  alert: "#FF8A80"
  clear: "#7FD6A0"
typography:
  h1:
    fontFamily: "B612"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.25
  h2:
    fontFamily: "B612"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "B612"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  figure:
    fontFamily: "B612"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.2
  bed-initials:
    fontFamily: "B612"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.15
  bed-code:
    fontFamily: "B612 Mono"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1
rounded:
  r: "6px"
  r-lg: "10px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "28px"
layout:
  topBar: "52px"
  wardLabel: "136px"
  dock: "352px"
  bedColumns: "10"
  bedHeight: "37px"
components:
  bed:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.r}"
    height: "{layout.bedHeight}"
  bed-fit:
    backgroundColor: "{colors.amber-soft}"
    borderColor: "{colors.amber}"
  bed-chosen:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.on-amber}"
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.on-amber}"
    rounded: "{rounded.r}"
    height: "34px"
  button:
    borderColor: "{colors.edge}"
    rounded: "{rounded.r}"
    height: "34px"
  waiting-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.r-lg}"
---

# Nyandungu Bed Board

## Intent

The screen a night site manager keeps open in a dimmed ward office. At 02:40 three people wait in
emergency and the question is which empty bed each one can go to, and why the others cannot. The
hospital is drawn as rooms (wards, then bays, then two facing rows of beds), not as a table and not
as a card per patient. Everything else on the screen serves that question.

The hospital, its staff and its patients are invented. Patients appear by initials and an invented
hospital number, the way a shared night board should show them. Nothing here is clinical advice, and
the placement rules are illustrative: a hospital adapting this theme writes its own.

## Colour

Charcoal, two greys for surfaces, one lamp. Each colour has one job.

| Token | Hex | Used for | Contrast (measured) |
|---|---|---|---|
| ink | `#E5E9EC` | Text | 15.2 on ground, 13.4 on panel |
| muted | `#97A2AC` | Labels, secondary text | 7.1 on ground, 6.3 on panel |
| dim | `#848F9A` | Beds stepped back while placing | 5.3 on well, 5.9 on closed |
| amber | `#F0B54A` | Placing only: fit beds, the chosen bed, Hold, a bed on the way | 10.1 on ground; `#101418` on it 10.1 |
| alert | `#FF8A80` | A wait over 4 hours, isolation, a thin ratio | 8.1 on ground, 7.2 on panel |
| clear | `#7FD6A0` | Free beds | 10.6 on ground |
| edge | `#66737F` | Control outlines | 3.8 on ground, 3.4 on panel |

Amber never draws data. If it appears, a person is being placed. No state is shown by colour alone:
a free bed says Free, a cleaning bed is hatched and shows its ready time, a held bed carries an
arrow mark, isolation says ISO.

## Type

B612, a family drawn for cockpit displays, because initials and two-letter flags have to survive at
11 to 13px on a dim screen. Bed numbers and the O2 and ISO flags are never under 11px, nor a subscript
under 9px: they are safety marks. Its digits are tabular and keep their width in bold. B612 Mono is used
for bed numbers and codes only: it gives a full stop or a space a whole cell, which pulls initials
and clock times apart.

## Layout

- Top bar (52px): hospital, two views (Board, Handover), the board's time, who is on.
- Census: one line of counts. Each count is a button that lights its beds. A 4px bar shows the share.
- Wards: six rows. Each ward is a grid of 10 bed columns; a bay is a block of 2 rows; side rooms sit
  at the right edge. Columns a ward does not use carry its night note.
- Waiting dock (352px): who waits, what they need, how long, and how many beds fit now.
- Night staff: nurses to patients per ward, along the bottom.

At 1440 x 900 the whole hospital, the waiting list and the staff are in the first view.

## Elevation and shape

Surfaces are separated by 1px lines and two greys. Radii are 6px (beds, buttons) and 10px (cards).
Shadows appear only under things that float: the toast and the phone bar. No gradient, no glow. The
two repeating patterns are functional: the hatch means a bed is being cleaned.

## Motion

Only a 150ms colour change on beds when the placement changes, turned off by
`prefers-reduced-motion`. Nothing pulses or loops: a board that blinks at night is read as an alarm.

## Imagery

None, on purpose. A bed board has no photographs, and patients are never shown by face. The icons are
Lucide (ISC): monitor, planned home, on the way, close. The mark is four tiles with one lit.

## Data model

One array, `WARDS`, holds wards, bays and beds. Every figure on both views is computed from it, with
`QUEUE` (people waiting) and `LOG` (movements since midnight).

Always true:

- beds = occupied + free + cleaning + on the way + closed (96 = 81 + 7 + 5 + 0 + 3 at load)
- occupancy = occupied / (beds less closed) = 81 / 93 = 87.1%
- ward rows sum to the census; the handover totals row equals the census
- since-midnight in, out and moved are counts of log entries
- nurse ratio = occupied beds in the ward / nurses on it
- nobody on oxygen or a monitor is in a bed without that point

Placement rules, in the order a reason is reported: occupied or closed beds are not offered; children
go to paediatrics only; adults not to paediatrics, maternity or high dependency; bays are single sex;
airborne isolation needs a side room; oxygen and monitor need a point at the bed; isolation rooms are
kept for isolation; a medical patient in a surgical bed is offered as an outlier. A bed being cleaned
is offered from its ready time (45 minutes after cleaning began).

## Components

Bed tile (occupied, free, cleaning, closed, held, fits, chosen, outlier, fits later, does not fit,
stepped back), bay, ward row, census count, proportional bar, waiting card (idle, chosen, held), bed
choice, buttons, placing chip, bed detail sheet, undo toast, phone placing bar, staff cell, handover
table. All are in `components.html` with the same class names.

## Responsive behaviour

- Below 1400px the dock narrows to 304px and the ward label to 104px.
- Below 1280px tiles show initials or a ready time only, and short reasons ("Men", "No O2"); the
  full reason stays in the label a screen reader hears and on the waiting card.
- Below 1100px the waiting list moves above the wards, three across.
- Below 760px: census counts four across, bays wrap, tiles are 44px tall, bed detail opens as a
  bottom sheet, and a bar at the foot holds the chosen bed once the card's button scrolls away.
- Print gives the handover in black on white.

## Accessibility

Each bed is a button whose name says ward, bay, number, state, needs and, while placing, whether it
fits and why not. One tab stop per ward; arrow keys move between beds. Escape shows every bed again.
Choosing, holding and undoing are announced in a polite live region. The detail sheet is a native
modal dialog and returns focus to its bed. Screen readers have not been run against it.

## Do and don't

- Do write the reason on the bed that is refused. Do not hide unfit beds.
- Do keep amber for placing. Do not use it for charts, links or headings.
- Do show initials and a number. Do not put full names or faces on a shared board.
- Do leave the decision to the manager. Do not add an automatic "best bed".
- Do compute every count. Do not type a total.
- Do not add KPI cards, a donut or a heartbeat line above the board.
