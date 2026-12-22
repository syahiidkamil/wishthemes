---
version: alpha
name: "Driving School Calendar / Changeover"
description: "Office lesson calendar for an invented driving school in Brno. Instructor columns, a Needs a home column, a visible 15 minute changeover after every booking, three car colours, one family (Nunito Sans), white and teal."

colors:
  bg: "#FFFFFF"
  on-bg: "#14191B"
  soft: "#F7F9F9"
  on-soft: "#14191B"
  ink: "#14191B"
  on-ink: "#FFFFFF"
  muted: "#55646A"
  line: "#E3E8E9"
  line-soft: "#F1F4F4"
  control: "#7A8B91"
  accent: "#0C6D70"
  on-accent: "#FFFFFF"
  accent-strong: "#095557"
  accent-soft: "#E6F2F2"
  on-accent-soft: "#0C6D70"
  car1: "#2F5AA8"
  car1-soft: "#EBF1FB"
  car2: "#8A5A00"
  car2-soft: "#FBF3DF"
  car3: "#7D3C78"
  car3-soft: "#F6ECF5"
  theory: "#55646A"
  theory-soft: "#EEF1F2"
  danger: "#A3161C"
  danger-soft: "#FDECEC"
  on-danger-soft: "#A3161C"
  ok: "#1E6B45"
  ok-soft: "#E9F4EE"
  on-ok-soft: "#1E6B45"

typography:
  title:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.2
  h2:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
  column-name:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.25
  learner:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: 13.5px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  meta:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  block: 6px
  control: 6px
  drawer: 10px
  pill: 999px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-6: 24px
  s-8: 32px

layout:
  topbar: 56px
  datebar: 56px
  column-head: 68px
  gutter: 56px
  hour-height: 60px
  day-start: "07:00"
  day-end: "19:00"
  columns: 5
  drawer-width: 420px
  breakpoint-phone: 760px
  breakpoint-compact: 1100px

components:
  booking:
    rounded: "{rounded.block}"
    barWidth: 3px
    ground: "car soft colour"
    shadow: none
  changeover-tail:
    height: 15px
    pattern: "diagonal hatch in the car colour"
  unplaced:
    backgroundColor: "{colors.bg}"
    border: "1.5px dashed car colour"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    hover: "{colors.accent-strong}"
    rounded: "{rounded.control}"
  input:
    borderColor: "{colors.control}"
    rounded: "{rounded.control}"
  drawer:
    width: "{layout.drawer-width}"
    rounded: "{rounded.drawer}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 2px
---

# Driving School Calendar / Changeover

## Overview and intent

The office calendar of **Autoškola Ponávka**, an invented driving school in Brno, in a product called
**Changeover** (`changeover.example`). The page opens on Wednesday 9 December 2026 at 07:40, the
morning instructor Tomáš Pokorný calls in sick with four drives (8 units). The office has to place
them: Jana Kratochvílová has 2 units free, Petr Hudec 4, so three fit today and one goes to
Thursday. A calendar that only shows bookings would not do the job; this one says what cannot be
done and why.

The anatomy is the one buyers know from booking calendars: a top bar, a date stepper, people as
columns and time as rows, a right drawer for a booking. There is no sidebar and no mini month, so
the five columns get the width. Runner-up layouts and the reference table are in the brief notes:
cars as columns lost because the learner books a person, and a week time grid as the second view
lost to an instructor by day matrix that shows who has room.

The one quiet decision: **the changeover is visible.** Every booking carries a 15 minute hatched
tail, so a gap that looks free but is not can be seen before anyone tries to use it.

## Rules the screen enforces

- One instructor, one car and one learner at a time, with 15 minutes between bookings.
- 8 teaching units (45 minutes each) per instructor a day, driving, tests and theory together.
- Instructor hours; a sick instructor takes nothing that day.
- Automatic learners drive the automatic car, manual learners a manual one.
- A class B course has 28 practical units; single drives beyond that are refresher drives at
  650 Kč a unit.
- Nothing can be booked or moved into time that has passed, and a drive that has started offers no
  Move or Cancel.
- The school is closed on Sundays and on the Czech public holidays in the data.

The school's 8 unit and 15 minute rules are the invented school's own. The 28 unit course matches
the Czech minimum as reported by secondary sources citing Act 247/2000 Sb.; a real school should
check the current text.

## Colour

White page, near-black ink, one teal for everything the user can act on, and three hues that mean
one thing: which car. Red appears only for refusals and sickness. Theory is grey. Colour is never
the only cue: every booking prints its car's name.

| Pair | Foreground | Background | Measured ratio |
|---|---|---|---|
| Ink on white | `#14191B` | `#FFFFFF` | 17.73:1 |
| Muted on white | `#55646A` | `#FFFFFF` | 6.15:1 |
| Muted on car 1 soft | `#55646A` | `#EBF1FB` | 5.42:1 |
| Muted on car 2 soft | `#55646A` | `#FBF3DF` | 5.56:1 |
| Muted on car 3 soft | `#55646A` | `#F6ECF5` | 5.34:1 |
| Car 1 on car 1 soft | `#2F5AA8` | `#EBF1FB` | 5.88:1 |
| Car 2 on car 2 soft | `#8A5A00` | `#FBF3DF` | 5.36:1 |
| Car 3 on car 3 soft | `#7D3C78` | `#F6ECF5` | 6.54:1 |
| White on accent | `#FFFFFF` | `#0C6D70` | 6.11:1 |
| Danger on danger soft | `#A3161C` | `#FDECEC` | 6.84:1 |
| Control edge on white | `#7A8B91` | `#FFFFFF` | 3.54:1 (edges only) |

## Typography

One family, Nunito Sans, through one Google Fonts link
(`family=Nunito+Sans:wght@400;500;600;700;800`). Measured: its figures are tabular without asking
and keep the same width in bold, so times and units line up. Sentence case everywhere; the largest
text is the 22px date.

## Layout

At 1440 by 900 the whole day fits without scrolling: 56px top bar, 56px date bar, 68px column heads,
720px of grid at one pixel a minute. Columns: Needs a home first, then one per instructor. A column
head carries the name, the units taught against the limit of 8 as an 8-segment meter, and the hours.
Time outside hours is shaded and hatched.
A block shows its time and car, the learner, the units toward 28 and, when 75px or taller, the
pickup point. A 45 minute block keeps the first two lines.

## Elevation and shape

Flat. Hairlines separate; a booking is a tinted block with a 3px bar and 6px corners. Shadow only on
what floats: the drawer, popovers and the drag preview.

## Motion

Quiet and short: the drawer slides in, the toast fades. Everything stops under
`prefers-reduced-motion`.

## Imagery

None. A lesson calendar has no photograph to show; people are initials. Icons are inline SVG from
Lucide (ISC).

## Components

- **Booking block**: time and car, learner, units toward 28, pickup when tall enough.
- **Changeover tail**: the hatched 15 minutes under each booking.
- **Unplaced booking**: white with a dashed car-colour outline, "was" the instructor, and Move.
- **Column head**: initials, name, 8-segment unit meter, hours; or Off sick.
- **Lesson details drawer**: facts, course bar of 28, fees, past drives with running total, a message
  to copy, Move and Cancel.
- **Move drive**: day, start, car and a verdict for every instructor, free places, reasons.
- **Week matrix**, **Month grid**, **Bookings table**: all read the same bookings array.
- **Toast** with Undo or Open Move. It clears when a drawer opens or the view changes, so it never
  covers a drawer's buttons.
- **New booking**: opened from the button it says "Choose a learner", offers a free slot and shows no
  refusal; choosing a learner fits the first place that passes every rule until the office picks a
  day, time, instructor or car.

## Responsive behaviour

Under 760px the day view shows one column at a time, chosen from a row of chips (with counts), and
moving is done with Move rather than drag. The drawer becomes a full-screen sheet, the week a list
per day, the month shows counts, and bookings become cards. From 760 to 1100px all five columns stay
and the pickup line is hidden. No page-level horizontal scroll at 360px.

## Accessibility

Every booking is a button; Enter opens details, M opens Move, Escape closes. Drawers are dialogs
that trap and return focus. Toasts and refusals are announced politely. Every drag has a keyboard
and touch equivalent in Move.

## Replacing the data

`CO.build()` in `index.html` returns instructors, cars, learners and one `events` array; every count,
total and verdict is computed from it. Replace the builder with a fetch and keep the shape. The rules
are one function, `CO.check`, which returns plain sentences; change the rules there and every view and
the Move panel follow.

## Do and do not

- Do keep colour for the car only. Do not colour by lesson type or status.
- Do say why a move is refused. Do not silently snap back.
- Do keep the changeover visible. Do not shrink the hour height below the point where 15 minutes can
  be seen.
- Do not add a greeting, KPI cards or a left rail: the columns need the width.
