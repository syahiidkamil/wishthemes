---
version: alpha
name: Fleet Dispatch Board
description: "The dispatch board of Transportes Quilvo, an invented refrigerated haulier in Curicó, Chile, during cherry season. Dark, blue for the trucks' progress, amber only for what can still be fixed, red only for a miss or a box out of range. One row per truck across the day, a fixed port cutoff, and the spare time of every truck written past that line."

colors:
  ground: "#0F141B"
  on-ground: "#E6ECF3"
  panel: "#171E28"
  on-panel: "#E6ECF3"
  raise: "#1E2735"
  on-raise: "#E6ECF3"
  after: "#131A23"
  on-after: "#E6ECF3"
  line: "#2A3442"
  edge: "#5A6A80"
  ink: "#E6ECF3"
  muted: "#9AA7B6"
  accent: "#6EA8FF"
  on-accent: "#0F141B"
  warn: "#F2B84B"
  breach: "#FF7A6B"
  ok: "#5FCB8E"

typography:
  page-title:
    fontFamily: "Varta, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
  section-title:
    fontFamily: "Varta, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  body:
    fontFamily: "Varta, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  small:
    fontFamily: "Varta, system-ui, sans-serif"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 17px
  unit-id:
    fontFamily: "Inconsolata, ui-monospace, monospace"
    fontSize: 15px
    fontWeight: 700
    fontFeature: tabular-nums
  figure:
    fontFamily: "Inconsolata, ui-monospace, monospace"
    fontSize: 14px
    fontWeight: 500
    fontFeature: tabular-nums
  due-count:
    fontFamily: "Inconsolata, ui-monospace, monospace"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 30px
    fontFeature: tabular-nums

rounded:
  board: 0px
  control: 6px

spacing:
  gutter: 16px
  row: 52px
  rail-pad: 16px

layout:
  topbar-h: 56px
  summary-h: 56px
  rail-w: 344px
  unit-col-w: 204px
  drawer-w: 480px
  rail-above-board-below: 1180px
  stacked-rows-below: 760px
  axis: "06:00 to 24:00"

components:
  tab-current:
    textColor: "{colors.ink}"
    underline: "{colors.accent}"
    height: 56px
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 32px
  bar-driven:
    backgroundColor: "{colors.accent}"
    height: 14px
  bar-forecast:
    backgroundColor: "rgba(110, 168, 255, 0.26)"
    borderColor: "{colors.accent}"
    height: 14px
  bar-finished:
    backgroundColor: "color-mix(in srgb, {colors.accent} 55%, {colors.ground})"
    height: 14px
  bar-queue:
    pattern: "45 degree hatch of {colors.muted}"
    height: 14px
  cutoff-line:
    color: "{colors.ink}"
    width: 2px
  now-line:
    color: "{colors.accent}"
    width: 1px
  margin-column:
    backgroundColor: "{colors.after}"
    textColor: "{colors.muted}"
    tight: "{colors.warn}"
    late: "{colors.breach}"
  drawer:
    backgroundColor: "{colors.panel}"
    width: "{layout.drawer-w}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 2px
---

# design.md: Transportes Quilvo, dispatch board

This file explains the fleet dispatch theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole product in one file; `components.html` shows the parts on one sheet with the same tokens and class names. The front matter above equals the CSS custom properties in `index.html`.

## Intent

A dispatcher at a refrigerated haulier has 13 sealed boxes of cherries and one question: which of them will miss the stack that closes at 20:00, and what should I do first. The screen answers it without a map. Each truck is a row across the day, the port cutoff is a fixed vertical line, and the hours after that line are used as a column where each row writes its spare or late time. The exceptions rail ranks problems by minutes left to act, and every fix shows the gate-in time it would produce before it is pressed.

Everything on screen comes from one model in the page. A truck's ETA is its departure plus two road legs plus the gate queue; a box makes the stack only if the ETA is at or before 20:00; minutes out of range are read from the temperature samples; declared value is pallets times 200 boxes times a price per variety and size.

## The one distinctive decision

The empty hours after a deadline are wasted space on most timelines. Here they are the margin column. The figure sits on the far side of the line it is measured from, so the eye reads distance to the cutoff as distance on screen. A late bar runs into the column in red.

## Colour

A near-black ground with a blue cast and two steps above it. Blue is the trucks: solid for what has been driven, outlined for what is forecast. Amber means a person can still do something: a tight margin, a time to leave by, a countdown. Red means only a missed cutoff or a box above its alarm temperature. Green confirms what is finished: gated in, in range. Status is always written as well as coloured.

| Pairing | Ratio |
|---|---|
| ink on ground | 15.54 |
| ink on panel | 14.09 |
| muted on ground | 7.55 |
| muted on panel | 6.85 |
| accent on ground | 7.66 |
| accent on panel | 6.95 |
| warn on ground | 10.33 |
| warn on panel | 9.37 |
| breach on ground | 7.26 |
| breach on panel | 6.58 |
| ok on ground | 9.17 |
| ok on panel | 8.32 |
| edge on ground (control edges only) | 3.35 |
| edge on panel (control edges only) | 3.04 |

## Typography

Varta for the interface and Inconsolata for anything a dispatcher reads aloud on the radio or checks against paper: unit ids, plates, times, container numbers and money. Both were measured as tabular as Google Fonts serves them. Figures use `tabular-nums lining-nums`. Sentence case, no uppercase kickers, no oversized numbers except the minutes left in the exceptions rail.

## Layout

A top bar with four tabs, a one line summary under it, then the board and the rail. There is no sidebar: the timeline needs the width. The unit column is 204px; the rest is time. At 1440 by 900 all 14 rows and all four exceptions are visible.

Three small habits keep the board readable. Each bar starts with the town its box was sealed in. A finished trip is drawn at 55 percent strength with a muted unit id, so the eye lands on what is still at stake. A row with no box says in the track what the tractor is doing, so an empty line never reads as missing data.

## Elevation and shape

The board is flat and square. Controls are 6px. Only the truck drawer casts a shadow, because only it floats.

## Motion

The row that changes after an action flashes once. Nothing loops, pulses or counts up, and reduced motion stops the flash.

## Imagery

None, on purpose. A dispatch board has no photographs, and a drawn map or vehicle icons would add nothing a time axis does not already say. If you add a photograph (a packhouse, the port), keep it out of the board.

## Data

`QV` in `index.html` is the model: packhouses, loads with their pallet lines, trucks, the gate queue, the driver rules and the exceptions. To change the story, edit the model and the views follow. A truck that brings its tractor home too late in the driver's hours to run again carries `takeover`, the rested driver waiting at the packhouse. The two places named for stops on the road (`REST_PLACE`, `GENSET_PLACE`) have to move if the stop times or legs do. Replace the leg minutes, the prices and the queue with your own. The setpoint is shown as the exporter's written instruction; check the temperature your commodity needs.

## Components

Top bar with tabs and countdown, summary line, order switch, timeline row (driven, forecast, queue, loading, waiting, rest and stop segments, gate marker), now and cutoff lines, margin column, exception block with outcome buttons, done list with undo, truck file drawer with legs, temperature trace and manifest, data tables, filter chips. All are on `components.html`.

## Responsive behaviour

Below 1180px the rail moves above the board. Below 760px each row becomes two lines, the second a full width timeline with the now and cutoff lines, tables stack, and the drawer covers the screen. The page never scrolls sideways.

## Accessibility

Landmarks, one heading of level one, a skip link, focus rings in the accent, a sentence label on every row, a polite live region that announces the result of an action, and a drawer that traps focus and closes on Escape. Colour is never the only sign.

## Do and don't

- Do keep the cutoff a fixed line and write the margin beyond it.
- Do show the outcome of a fix before it is applied.
- Do keep red for a miss or a breach.
- Don't add a map, vehicle icons, KPI cards or a status donut.
- Don't add a sidebar. The timeline is the page.
- Don't animate the clock or the trucks.
