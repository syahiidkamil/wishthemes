---
version: alpha
name: "Guesthouse Booking Admin / Sala Nokyang"
description: "Front desk calendar for Sala Nokyang, an invented 14 room guesthouse in Luang Prabang. White ground, near-black ink, one teal, Spline Sans at 400, 500 and 600, a today column of arrivals, departures and rooms to clean beside a rooms by date tape chart, and a two currency folio in a side sheet."

colors:
  ground: "#FFFFFF"
  on-ground: "#14191A"
  ink: "#14191A"
  on-ink: "#FFFFFF"
  muted: "#54626A"
  panel: "#F1F7F6"
  on-panel: "#14191A"
  accent: "#0A6660"
  on-accent: "#FFFFFF"
  accent-hover: "#08534E"
  line: "#E0E8E7"
  line-soft: "#ECF1F1"
  control: "#74848A"
  weekend: "#F7F9F9"
  today: "#EDF6F5"
  danger: "#9F2A1D"
  on-danger: "#FFFFFF"
  danger-tint: "#FBEDEB"
  warn: "#744800"
  warn-tint: "#FCF2DE"
  direct-tint: "#D4EAE7"
  on-direct-tint: "#083F3B"
  direct-mark: "#0A6660"
  agency-tint: "#E1E6F8"
  on-agency-tint: "#222E66"
  agency-mark: "#3346A0"
  agent-tint: "#F2E0EA"
  on-agent-tint: "#641941"
  agent-mark: "#8B2760"
  walkin-tint: "#E8ECD4"
  on-walkin-tint: "#39420F"
  walkin-mark: "#56621C"

typography:
  body:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  h1:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  h2:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
  brand:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 600
    letterSpacing: -0.01em
  arrival-time:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    fontVariantNumeric: "tabular-nums lining-nums"
  bar:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
  meta:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
  balance:
    fontFamily: "Spline Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    letterSpacing: -0.01em
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  bar: 6px
  control: 8px
  panel: 12px
  mark: 4px

spacing:
  xs: 4px
  sm: 8px
  md: 14px
  lg: 20px

layout:
  top-height: 56px
  today-column: 312px
  today-column-narrow: 280px
  room-label: 148px
  day-min-width: 54px
  row-height: 46px
  bar-height: 32px
  folio-width: 430px

components:
  top-bar:
    height: "{layout.top-height}"
    borderBottom: "1px solid {colors.line}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 34px
  button-secondary:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.control}"
    height: 34px
  tape-bar:
    height: "{layout.bar-height}"
    rounded: "{rounded.bar}"
  channel-mark:
    size: 16px
    rounded: "{rounded.mark}"
  folio:
    width: "{layout.folio-width}"
    balanceBackground: "{colors.panel}"
---

# Sala Nokyang front desk

## Intent

The screen a guesthouse front desk keeps open all day. It answers, in this order: who is coming today and how, who is leaving and still owes, which room must be ready first, and then what the next fortnight looks like. The arrivals lead because the calendar alone looks like any other chart, and because in Luang Prabang people arrive by slow boat, plane and train, at times that decide the afternoon.

The one quiet decision: the list of rooms to clean is ordered by who reaches the door first, not by room number.

## What was rejected

- A row of occupancy and revenue figures. A desk clerk cannot act on them; one sentence over the calendar carries the only number used here (booked room nights of 196).
- Arrivals in a band above the chart. It costs the chart five room rows on a laptop.
- A folio panel under the chart. It opens below the fold.
- Coloring bars by stay status. Channel decides what to do about money, and status can be read from position: a bar crossing today is in the house.

## Color

White ground, near-black ink, one teal for the brand, today and the main action. Four channel tints, each with a letter mark so colour is never the only cue:

| Channel | Tint, text | Mark | Text contrast |
|---|---|---|---|
| Direct (D) | `#D4EAE7`, `#083F3B` | `#0A6660` | 9.4 |
| Online agency (A) | `#E1E6F8`, `#222E66` | `#3346A0` | 10.2 |
| Travel agent (T) | `#F2E0EA`, `#641941` | `#8B2760` | 9.5 |
| Walk-in (W) | `#E8ECD4`, `#39420F` | `#56621C` | 8.9 |

Red is kept for money that has to be collected today, a refused move and an error. An arrival who has not paid yet reads in ink.

| Pairing | Contrast |
|---|---|
| Ink on white | 17.7 |
| Muted on white, on panel, on weekend | 6.3, 5.8, 6.0 |
| Teal on white, white on teal | 6.8 |
| Danger on white, on panel | 7.4, 6.9 |
| Warning text on warning tint | 7.1 |
| Input border on white | 3.9 |

## Type

Spline Sans only, at 400, 500 and 600. Its figures are tabular as served and keep their width in bold (measured), so money columns and day numbers line up. Sizes stay between 12 and 24px; nothing on this screen needs to be large.

## Layout

- Top bar: wordmark, three tabs (Calendar, Reservations, Rooms), the date and time, the signed in clerk.
- Today column, 312px: arrivals as a run down a thin line with a boat, plane or train in each node, then departures, then rooms to clean.
- Calendar: rooms down, 14 days across (or 7), a footer row of booked rooms per night, a legend. At 1440 by 900 the whole fortnight and all 14 rooms fit without scrolling.
- Bars start and end in the middle of a day, so a room that turns over shows both guests on the same date.
- A party size is written on a bar only when it is not two.

## Elevation and shape

Flat: hairline borders and tints. Only the folio sheet, the new booking dialog and the toast lift off the page. Radii: 6px bars, 8px controls, 12px panels.

## Motion

The folio slides in over 0.2s and bar outlines fade. Both stop under `prefers-reduced-motion`.

## Imagery

No photographs, on purpose: a property system's calendar has none, and adding one would be decoration. Guests appear as initials. If a version of this screen needs pictures, use room photographs on the Rooms tab only, one per room type, shot from the door in daylight.

## Components

- **Tape bar**: channel mark, surname, party size when unusual; states for cut at either edge, checked out (hatched), blocking a refused move (red ring).
- **Move outline**: dashed teal where the booking would land, dashed red where it cannot.
- **Arrival item**: time, transport node (filled once checked in), guest and room, how they come, pick-up and balance.
- **Departure row** and **cleaning row**: a room number chip, two lines, one amount or one button.
- **Folio**: guest, stay facts, charge lines, payment lines, kip rounding, balance in US$ and LAK, take a payment, check in or out, move form.
- **Toast**: what changed, with Undo; red when a change is refused.

## Behaviour and the rules it keeps

- One bookings array. Every count, balance, list and table is computed from it.
- A room night belongs to one booking. A move that would clash is refused and names the booking it hits.
- Every room has a capacity (two guests, four in the river family room), and a stay is a whole number of nights, 14 at most. A new booking, a move and a change of nights are all checked against both.
- Check in is disabled while the leaving guest is still in the room, and asks for a second press while the room is not marked clean.
- A guest already in the house cannot be moved in date or room; only the number of nights changes.
- Charges are nights times the room's rate plus extras; balance is charges less payments.
- The US$ room rates are examples. Kip stands beside the nightly rate on the Rooms tab and the folio, because a Lao business prices in kip first.
- Kip is converted at one labelled example rate (21,500 to US$1) and rounded up to the thousand; the difference of a few cents is shown as kip rounding. Change `LAK_PER_USD` to set your own.
- Check out waits until the balance is settled.

## Responsive

- Below 1240px the today column narrows to 280px; the calendar scrolls sideways inside its own frame with the room numbers held on the left.
- Below 900px the today column goes above the calendar (two columns from 641px).
- Below 640px room types drop from the labels, tables keep guest, date and balance, and tabs take their own row.

## Accessibility

- Every bar is a button whose name carries guest, room, dates, channel, state and balance.
- Move by keyboard: focus a bar, press M, use the arrows (Shift with left or right changes the nights), Enter saves, Escape cancels. Each step is announced, including a clash.
- Touch screens do not drag, so scrolling keeps working; the folio moves a booking with three fields.
- The folio and the new booking form are native dialogs: focus is held inside and Escape closes them.

## Do and don't

- Do keep arrivals first and ordered by time; they are what the desk reads all day.
- Do add channels as a tint, a mark letter and a legend entry together.
- Don't add a figure that is not computed from the bookings.
- Don't colour every unpaid balance red; keep it for money due before someone leaves.
- Don't add temple, lotus or lantern ornaments to make it look local. The boat times do that.
