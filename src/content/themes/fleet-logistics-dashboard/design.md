---
version: alpha
name: Drayline
description: "A dispatcher's screen for one depot and one day. Routes are drawn as a transit-style line map, the same day runs underneath as a timeline, and one sentence replaces the row of KPI cards."

colors:
  sky: "#DCE9F3"
  on-sky: "#10243A"
  plate: "#F8FBFD"
  on-plate: "#10243A"
  wash: "#EAF1F7"
  on-wash: "#10243A"
  ink: "#10243A"
  on-ink: "#F8FBFD"
  muted: "#4C6177"
  line: "#9DB3C6"
  field-border: "#6A7F94"
  late: "#EB5F14"
  on-late: "#10243A"
  idle: "#808E9E"
  on-idle: "#10243A"
  select: "#FFD43B"
  on-select: "#10243A"

typography:
  sentence:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: -0.015em
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: -0.01em
  heading:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: 0em
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  figure:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: 0em
  mono:
    fontFamily: "Overpass Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  plate: 6px
  roundel: 999px

spacing:
  row: 40px
  gutter: 16px
  panel-pad: 20px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-5: 24px
  space-6: 32px
  space-7: 48px

layout:
  page-max: 1360px
  page-pad: 24px
  topbar-height: 60px
  list-width: 432px
  control-height: 36px
  roundel-size: 30px
  measure: 70ch
  stroke-route: 7px
  stroke-casing: 18px
  driven-strength: 0.34
  dim-strength: 0.28
  duration-select: 160ms
  breakpoint-tall-map: 639px
  breakpoint-cards: 899px
  breakpoint-stack: 1099px

components:
  line-map-route:
    toGoColor: "{colors.ink}"
    drivenColor: "{colors.ink}"
    drivenOpacity: 0.34
    lateColor: "{colors.late}"
    lateDash: "10 6"
    idleColor: "{colors.idle}"
    strokeWidth: 7px
    selectedCasing: "{colors.select}"
    casingWidth: 18px
  van-roundel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.figure}"
    rounded: "{rounded.roundel}"
    size: 30px
  van-roundel-selected:
    backgroundColor: "{colors.select}"
    textColor: "{colors.on-select}"
    borderColor: "{colors.ink}"
  terminus-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.on-plate}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    height: 26px
  status-plate-late:
    backgroundColor: "{colors.late}"
    textColor: "{colors.on-late}"
    borderColor: "{colors.ink}"
    borderStyle: dashed
    rounded: "{rounded.plate}"
  status-plate-idle:
    backgroundColor: "{colors.idle}"
    textColor: "{colors.on-idle}"
    rounded: "{rounded.plate}"
  status-plate-on-time:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.on-plate}"
    borderColor: "{colors.field-border}"
    rounded: "{rounded.plate}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.plate}"
    height: 36px
  button-secondary:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.on-plate}"
    borderColor: "{colors.field-border}"
    rounded: "{rounded.plate}"
    height: 36px
  filter-plate:
    backgroundColor: "{colors.plate}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    countOnSelected: "{colors.select}"
    rounded: "{rounded.plate}"
    height: 36px
  van-list-row:
    hoverBackground: "{colors.wash}"
    selectedBackground: "{colors.sky}"
    selectedRule: "{colors.ink}"
    rounded: "{rounded.plate}"
  timeline-row:
    height: 40px
    plannedColor: "{colors.field-border}"
    drivenColor: "{colors.ink}"
    drivenOpacity: 0.34
    nowLine: "{colors.ink}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# Drayline

## Overview and intent

Drayline is the screen a dispatcher keeps open all day at one depot. Today it is Wharf Road depot of Pellham Freight, Thursday 3 December 2026, 14:20: eight vans, 38 drops, 31 made. The dispatcher's question is never "what are my KPIs", it is "which van needs me right now, and can another van take the slack". Everything on the page serves that question, in that order.

Three ideas carry the design, and a rebuild in any stack has to keep all three:

1. **A map you read in a second, not a street map.** Routes are drawn like a transit diagram: each van's route leaves the depot on its own line and bends only at 0, 45 or 90 degrees. Drops are stations: a tick for a drop made, an open circle for a drop still to make. The van itself is a numbered roundel sitting on its line between the last drop it made and the next one. A street map shows where a van is; the line map shows how far through its day it is, which is what a dispatcher acts on.
2. **The same day as a timeline, tied to the map.** Under the map, one strip per van runs from 06:00 to 20:00 with the planned shift, the stretch already driven, the expected rest of the day, and a vertical "now" line at 14:20. Selecting a van anywhere (map, list or timeline) selects it everywhere and opens its manifest.
3. **One sentence instead of KPI cards.** "31 of 38 drops done. Two vans are late and one has been idle for 47 minutes." It is computed from the same data as everything else, so it changes when the dispatcher moves a drop. The phrases "Two vans are late" and "one has been idle" are buttons that filter the board.

All of it is drawn from one array of drops. Moving a drop to another van changes that array, and the map ticks, both manifests, the per-van counts, the filter counts and the sentence are all recomputed from it. There is no second copy of any number.

## Colour

The palette is a road-sign palette on a pale sky ground: navy ink, white plates, and two signal colours that are only ever used for the two conditions a dispatcher must not miss.

| Token | Hex | Role |
|---|---|---|
| `sky` | `#DCE9F3` | The page ground, also the river on the map and the selected row in lists. |
| `plate` | `#F8FBFD` | Panels and sign plates. Everything you read sits on a plate. |
| `wash` | `#EAF1F7` | Hover on rows and controls. |
| `ink` | `#10243A` | Text, lines still to drive, roundels, primary buttons, focus rings. |
| `muted` | `#4C6177` | Secondary text, axis labels, notes. 6.15:1 on plate, 5.18:1 on sky. |
| `line` | `#9DB3C6` | Panel borders and hour gridlines. Structure only, never data. |
| `field-border` | `#6A7F94` | Control borders and the planned bar on the timeline. 3.98:1 on plate. |
| `late` | `#EB5F14` | Late: fills only, always with ink text, always with a dashed edge or dashed line. |
| `idle` | `#808E9E` | Idle: fills and the idle stretch of a route, always with ink text. |
| `select` | `#FFD43B` | The selected van: roundel, casing under its route, terminus plate. Also counts in pills. |

Rules that matter more than the hex values:

- **Orange is never text on sky.** `late` on sky is 2.90:1. It is used as a fill with `on-late` (ink) text at 4.63:1, or as a line. The brief's starting value `#E8590C` gave ink text 4.39:1, so the lightness was raised to `#EB5F14`, same hue.
- **Status is never colour alone.** A late route is orange *and* dashed *and* carries a plate saying "Late 17 min". An idle route is grey and carries "Idle 47 min". In the list, every status is a word. In the timeline, an expected-late stretch is a dashed outline.
- **Finished stretches are ink at reduced strength** (`driven-strength` 0.34), as the brief asks. They are deliberately recessive, about 2.3:1 on plate: the information they carry (drops made) is also given by the full-strength ticks on top of them, the counts in the list and the manifest. Nothing a dispatcher needs is carried by the faded line alone.
- **Yellow means "the one you are looking at"**, nothing else. It is the highlighter of the screen.

Measured pairs (WCAG 2.x): ink on sky 12.72, ink on plate 15.13, ink on wash 13.80, muted on sky 5.18, muted on plate 6.15, muted on wash 5.61, ink on late 4.63, ink on idle 4.70, ink on select 11.03, select on ink 11.03, plate on ink 15.13. Graphics: late line on plate 3.27, idle line on plate 3.22, field-border on plate 3.98.

## Typography

**Overpass** is a road-sign face (it descends from the Highway Gothic tradition), so the brand voice and the signage on the map are the same letters. **Overpass Mono** carries every time, plate number and count, because those are compared down a column and must line up.

| Token | Size | Weight | Use |
|---|---|---|---|
| `sentence` | 40px (clamp 26 to 40) | 800 | The one sentence. The loudest thing on the page, on purpose. |
| `title` | 22px | 800 | The screen title (H1, the depot name) and the wordmark. |
| `heading` | 18px | 800 | Panel headings. |
| `body` | 15px | 400 | Running text; 13px for notes and rows. |
| `figure` | 15px | 800 | Van numbers inside roundels. |
| `mono` | 13px | 400, 600 | Times, plates, drop counts, axis labels, tags on the map. |

Tabular figures are set on `mono` and on the manifest's numeric columns, where digits stack. Labels are sentence case everywhere; there are no tracked uppercase labels.

## Layout and grid

The page is capped at 1360px with 24px side padding. Top to bottom:

1. **Top bar** (60px): wordmark, workspace, screen nav (Today is current; the others are plain links to screens not built), the date and time in mono, and the primary action, "4 open alerts", which jumps to the alerts.
2. **Intro**: the depot name as H1 with a mono dateline, the sentence, and the status filter as a row of sign plates aligned to the sentence's baseline.
3. **Board**: the line map (fluid) and the van list (432px) side by side, both on plates with a 16px gutter. The map is vertically centred in its panel so the two panels share a height.
4. **The day**: the timeline, full width.
5. **Manifest** of the selected van, full width, as a table.
6. **Alerts**: four columns separated by vertical rules, not cards.
7. **Footer**: one line with the data time.

Rows are 40px (`row`) in the timeline; list rows are two lines; manifest rows are 56px. Running text never exceeds 70 characters.

## Elevation and borders

There are no shadows. Separation comes from three steps of value (sky ground, plate panel, wash hover) and 1px `line` borders. Controls get a 1.5px `field-border` edge so they pass 3:1. The only strong outlines are on sign plates (1.5px ink), because a sign has a printed border.

## Shape

Two shapes, both from road signs:

- **Plates**, radius 6px (`rounded.plate`): panels, buttons, filter, status words, terminus labels on the map, the depot, the "now" tag.
- **Roundels**, fully round (`rounded.roundel`): a van's number, wherever the van appears.

Nothing else is round, and nothing uses a 12 to 16px "card" radius. In CSS the radius properties are `--radius-plate` and `--radius-roundel`, because `--plate` is already the colour.

## Motion

Almost none, because a dispatch screen is watched, not browsed. Selection and hover change in 160ms (`duration-select`). The page loads in its finished state; nothing animates in, nothing loops, the clock does not tick (it is a fixed demo time). With `prefers-reduced-motion: reduce`, every transition is 0ms and smooth scrolling is off.

## Components

**Line map (signature).** Inline SVG drawn by the page's own script from route geometry and the drops array. Per route: a yellow casing (only when selected), the driven stretch in faded ink, the stretch still to go in ink (or dashed `late`, or `idle`), a tick per drop made, an open circle per drop to make (filled `late` if it will miss its window), a terminus plate with the van number and area, a status plate for late or idle, and the van roundel. Stops are spaced evenly like stations, except the gap the van is driving through, which counts 2.4 times as long so the roundel never covers the stop it is heading for. Two layouts share the drawing code: wide (900 by 510) and tall (400 by 616) below 640px, so the map is never just shrunk. Each route is a focusable button (`role="button"`, `aria-pressed`, a full spoken label); focus shows a solid 2.5px ink ring around the roundel.

**Van list.** A `listbox` with roving tabindex: Arrow Up and Down select the previous or next visible van, Home and End jump. Each row: roundel, driver, drop pips and "4 of 5" in mono, a status plate in words, and the next stop with its ETA (or "Returning, depot 14:38", or "Back at depot 12:41"). Selected: sky ground, 3px ink rule at the left, yellow roundel.

**Status filter.** Native radio inputs styled as plates (All, On time, Late, Idle, each with a live count). Arrow keys move between them natively. Filtering hides list rows and dims the other routes and timeline rows to 0.28, so the map keeps its shape.

**Timeline.** Drawn at the container's real pixel width (redrawn on resize), so text never scales. Per van: planned shift (4px, `field-border`), driven (ink at reduced strength), idle stretch (hatched `idle`), expected rest of day (outlined; dashed `late` if late), ticks at drop times, open circles at expected times, a cross at a failed attempt. The now line is ink with a "14:20" plate. Rows are buttons.

**Manifest.** A table of the selected van's drops in order: window, planned, actual or expected, parcels, state, and for drops not yet made a "Move to van" select with a Move button. Moving puts the drop at the end of the other van's run (expected 25 minutes after that van's last drop, or 25 minutes from now if it has none) and brings the giving van's later drops 25 minutes earlier. A yellow notice confirms what moved and offers Undo. The moved drop carries a "from van 3" tag in its new manifest.

**Alerts.** Four alerts (late against a window, long idle, failed delivery, low charge), each with an icon tile, title, one or two lines of cause, raised time, Acknowledge (primary) and Show van. Acknowledging greys the alert, moves it to the end, and lowers the count in the header and the heading; at zero an empty state says so. Focus moves to the next Acknowledge button.

**Buttons.** Primary: ink fill, plate text. Secondary: plate fill, `field-border` edge. Hover: muted fill (primary) or wash (secondary). Disabled: muted text, dashed border.

## Responsive behaviour

| Width | Behaviour |
|---|---|
| 1240px and up | Everything as described. |
| 1100 to 1239px | Workspace name hidden; alerts two by two. |
| 900 to 1099px | Map full width, van list below in two columns; filter under the sentence. |
| 640 to 899px | Screen nav hidden; manifest rows become cards (times in three columns, state and move on one line). |
| Below 640px | The map switches to the tall layout; van list one column; timeline compact (roundels only, labels every 4 hours); alerts stacked. |

The signature (line map with roundels and late and idle plates) is present at every width.

## Accessibility

- One H1 (the depot), landmarks for header, main and footer, a skip link.
- Every control works by keyboard: Tab to each route and timeline row (Enter or Space selects), arrow keys in the list and filter, native select and buttons in the manifest and alerts. The alerts link moves focus to the alerts heading.
- Focus ring: 2px ink, offset 2px (15:1 on plate); on SVG routes a solid ink ring around the roundel replaces the browser outline.
- A polite live region announces selections, filters, moves (with both new counts and the late total) and acknowledgements.
- The sentence buttons expose `aria-pressed`; routes and timeline rows expose `aria-pressed` and a full label ("Van 3, Senait, Eastmoor. Late 17 min. 3 of 5 drops done.").
- Colour is never the only carrier of status (see Colour).

## Do and don't

- Do draw routes as diagrams: straight runs, 45-degree bends, even station spacing. Don't put a street map or a map library behind them.
- Do derive every number from the drops array. Don't hard-code a count anywhere that can change.
- Do keep the sentence as the page's summary. Don't add KPI cards, donuts or a "welcome back" line.
- Do put `late` and `idle` in fills with ink text and pair them with a dash or a word. Don't set orange text on sky.
- Do keep yellow for the selection only.
- Do use Overpass Mono for times, plates and counts. Don't use it for prose.
- Don't add shadows, glass or a large uniform radius; plates and roundels are the whole shape language.

## Icons

Tabler Icons (MIT, copyright Pawel Kuna), inline as symbols, 2px stroke, round caps: bell, clock, player-pause, circle-x, battery-1, check, arrow-back-up. Used in the alerts, the manifest states and the header button only; the map uses no icons.
