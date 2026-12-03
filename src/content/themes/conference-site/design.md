---
version: alpha
name: Conference Site / Upkeep 2027
description: "A two-tone split conference site for Upkeep 2027 in Lisbon. Tomato red on the left, warm bone on the right, and giant condensed numerals 13 and 14 acting as the architectural spine of the schedule."

colors:
  tomato: "#EB432A"
  on-tomato: "#17110F"
  bone: "#F3EDE2"
  on-bone: "#17110F"
  bone-tint: "#E8DFCF"
  on-bone-tint: "#17110F"
  ink: "#17110F"
  on-ink: "#F3EDE2"
  muted-on-bone: "#5E544C"
  muted-on-ink: "#C5BBB0"
  star: "#FFD23F"
  on-star: "#17110F"
  rule: "#17110F"

typography:
  numeral:
    fontFamily: "'Big Shoulders Display', 'Big Shoulders', 'DIN Condensed', 'Franklin Gothic Condensed', Impact, sans-serif"
    fontSize: 248px
    fontWeight: 900
    lineHeight: 0.78
    letterSpacing: -0.02em
  title:
    fontFamily: "'Big Shoulders Display', 'Big Shoulders', 'DIN Condensed', 'Franklin Gothic Condensed', Impact, sans-serif"
    fontSize: 220px
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: -0.01em
  heading:
    fontFamily: "'Big Shoulders Display', 'Big Shoulders', 'DIN Condensed', 'Franklin Gothic Condensed', Impact, sans-serif"
    fontSize: 72px
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: 0.01em
  session:
    fontFamily: "'Public Sans', 'Helvetica Neue', 'Liberation Sans', sans-serif"
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.28
    letterSpacing: -0.01em
  body:
    fontFamily: "'Public Sans', 'Helvetica Neue', 'Liberation Sans', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  time:
    fontFamily: "'Public Sans', 'Helvetica Neue', 'Liberation Sans', sans-serif"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0em

rounded:
  none: 0px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 96px
  row: 56px
  gutter: 24px
  section: 144px

layout:
  page-max: 1440px
  content-max: 1344px
  header-height: 68px
  measure: 64ch
  rule-heavy: 3px
  rule-mid: 2px
  rule-thin: 1px
  control-height: 52px
  target-min: 44px
  breakpoint-tablet: 1180px
  breakpoint-stack: 960px
  breakpoint-mobile: 640px
  breakpoint-narrow: 460px

motion:
  dur-snap: 120ms
  dur-fade: 150ms
  dur-slide: 220ms
  dur-flash: 900ms
  ease-snap: "cubic-bezier(0.2, 0, 0, 1)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.rule-mid}"
    typography: "{typography.time}"
    rounded: "{rounded.none}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.space-5}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    typography: "{typography.time}"
    rounded: "{rounded.none}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.space-5}"
  day-tab:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.on-bone}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
    height: "{layout.control-height}"
  track-filter:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    selectedBackground: "{colors.tomato}"
    selectedText: "{colors.on-tomato}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
    height: "{layout.control-height}"
  session-row:
    backgroundColor: "{colors.bone}"
    breakBackground: "{colors.bone-tint}"
    textColor: "{colors.on-bone}"
    mutedColor: "{colors.muted-on-bone}"
    dividerColor: "{colors.rule}"
    starredBorderColor: "{colors.star}"
    clashBorderColor: "{colors.tomato}"
    minHeight: "{spacing.row}"
  star-button:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    starredBackground: "{colors.star}"
    starredText: "{colors.on-star}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
    minHeight: "{layout.target-min}"
  clash-banner:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.on-tomato}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
  speaker-tile:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.on-bone}"
    mutedColor: "{colors.muted-on-bone}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
    plateAspectRatio: "16 / 10"
  ticket-stepper:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
    buttonSize: "{layout.target-min}"
  order-summary:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.on-tomato}"
    headingColor: "{colors.bone}"
    borderColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
    padding: "{spacing.space-6}"
  venue-plan:
    backgroundColor: "{colors.bone}"
    activeBayFill: "{colors.star}"
    stageFill: "{colors.tomato}"
    wallColor: "{colors.rule}"
    borderWidth: "{layout.rule-mid}"
    rounded: "{rounded.none}"
  focus-ring:
    color: "{colors.ink}"
    colorOnInk: "{colors.on-ink}"
    width: 2px
    offset: 2px
---

# design.md: Conference Site / Upkeep 2027

> This file is the normative design specification for the Upkeep 2027 conference theme. Every token in the YAML front matter maps verbatim to a CSS custom property on `:root` in `index.html` (`tomato` is `--tomato`, `row` is `--row`, `none` is `--none`). The prose below explains the architectural reasoning so a rebuild in React, Vue, or another stack keeps the poster logic and not merely the hex values.

## Overview and intent

Upkeep 2027 is a two-day conference about maintaining software: Thursday 13 and Friday 14 May 2027 in Lisbon, 420 seats, two rooms (Main hall and Workshop room). The audience is working engineers, database specialists, reliability leads and engineering managers who keep existing systems running. They arrive at a conference site with three practical questions: what is on the schedule, who is speaking, and what does a seat cost?

**The schedule is the hero, not a mood film.** Instead of a dark full-bleed stage photo with a tagline and a ticking clock, the page opens as a crisp Swiss poster split cleanly down the middle. Tomato red holds the conference identity, dates, seat count, primary ticket action and static day count ("161 days to go"). Warm bone holds the two days stacked vertically behind monumental condensed numerals `13` and `14`, each accompanied immediately by its first three sessions.

**Personality**: plain-spoken, civic, architectural, unhurried. A printed timetable posted on a railway wall rather than a hype deck.

### What must survive a rebuild

1. **The 50/50 split and the giant dates `13` and `14` are the architecture.** On desktop the vertical 2px ink spine divides tomato and bone through both the header and the hero, and returns in the Code of Conduct band. On narrow screens the halves stack, and the `13` and `14` numerals stay large (`128px` at `360px` wide) so the concept never collapses into a generic list.
2. **Zero rounded corners anywhere.** Every button, tab, stepper, table, speaker plate, floor plan bay and input uses `0px` radius.
3. **One canonical data model drives the programme.** Hero previews, the Day 13 and Day 14 timetables, track filters, the 12 speaker tiles, `My agenda` persistence in `localStorage`, and minute-level clash detection all read from the same `SPEAKERS` and `SESSIONS` arrays.
4. **No photographs and no ticking countdown.** Speakers appear as two-letter monograms over geometric stripe, dot and check patterns in tomato, ink and bone. The day count (`161 days to go`, from Thursday 3 December 2026 to Thursday 13 May 2027) is static text.
5. **Strict colour contrast discipline on tomato.** Body copy, labels and controls on tomato are always ink (`#17110F`). Bone (`#F3EDE2`) on tomato is reserved strictly for condensed display headings at `32px` and above.

### Programme and pricing rules

- **Schedule**: 09:00 to 18:00 both days. Each day contains 6 Main hall talks (45 minutes, 360 seats), 2 Workshop room sessions (90 minutes, 60 seats), and 5 shared breaks or meals.
- **Overlaps by design**: Each 90-minute workshop overlaps two 45-minute Main hall talks (`10:25 to 11:55` overlaps `10:25 to 11:10` and `11:40 to 12:25`; `14:00 to 15:30` overlaps `14:00 to 14:45` and `14:55 to 15:40`), making clash detection genuinely useful.
- **Speakers**: 12 speakers, 12 Main hall talks, and 4 workshops led by 4 of those same speakers (Helena Nogueira, Nadia Benali, Chidi Nwosu, Rafael Echeverría), scheduled so no speaker overlaps themselves.
- **Tickets**: Whole-euro arithmetic computed by one pure function. Early is €290 (open until Sunday 31 January 2027), Standard is €360, Student is €120. Quantity per tier ranges from 0 to 10; the starting state selects 1 Early ticket (€290). All prices include 23% Portuguese VAT (`total - total / 1.23`).

## Colour

Every text and control pair was measured with the WCAG 2 relative luminance formula.

| Token | Hex | Role | Measured contrast |
|---|---|---|---|
| `tomato` | `#EB432A` | Left split ground, active track filter, day numeral plate, order summary, clash warning, venue stage | Adjusted +2% lightness from `#E63B22` at the same 7.7 deg hue so ink passes AA |
| `on-tomato` | `#17110F` | All body copy, facts, links, icons and controls on tomato | 4.78:1 on `tomato` (AA) |
| `bone` | `#F3EDE2` | Right split ground, timetable rows, speaker tiles, ticket table, floor plan | 3.36:1 on `tomato` (AA Large, used only at 32px+) |
| `on-bone` | `#17110F` | Primary text, numerals and icons on bone | 16.04:1 on `bone` (AAA) |
| `bone-tint` | `#E8DFCF` | Break and lunch rows, table headers, quiet containers, floor plan courtyard | Surface separation without shadows |
| `on-bone-tint` | `#17110F` | Text on `bone-tint` | 14.14:1 on `bone-tint` (AAA) |
| `ink` | `#17110F` | Giant numerals, primary buttons, active tabs, workshop tags, footer ground | 16.04:1 against `bone` |
| `on-ink` | `#F3EDE2` | Text and icons on `ink` | 16.04:1 on `ink` (AAA) |
| `muted-on-bone` | `#5E544C` | Speaker roles, abstracts, durations and secondary notes on bone | 6.33:1 on `bone`, 5.58:1 on `bone-tint` (AA+) |
| `muted-on-ink` | `#C5BBB0` | Secondary footer copy and agenda group counts on ink | 9.88:1 on `ink` (AAA) |
| `star` | `#FFD23F` | Starred session buttons, starred row marker bar, early deadline tag, active venue bay | 12.94:1 with `on-star` (AAA) |
| `on-star` | `#17110F` | Text and icons on `star` | 12.94:1 on `star` (AAA) |
| `rule` | `#17110F` | Full-strength 1px, 2px and 3px structural rules and grid borders | 16.04:1 on `bone`, 4.78:1 on `tomato` |

How colour is governed:

- **Why `#EB432A` instead of `#E63B22`**: `#17110F` on `#E63B22` measures 4.46:1, just 0.04 short of WCAG AA for normal text. Raising the lightness slightly to `#EB432A` preserves the exact tomato hue (7.77 deg vs 7.65 deg) while lifting ink contrast to 4.78:1 (AA pass) and keeping bone display headings at 3.36:1 (AA Large pass).
- **Never set body copy in bone on tomato.** Bone on tomato only meets AA at large display sizes, so it is restricted to headings `32px` and up (`UPKEEP`, `YOUR ORDER`, `CODE OF CONDUCT`).
- **Star yellow (`#FFD23F`) has one meaning: user selection.** It marks starred sessions, the header agenda pill once non-empty, the early deadline callout, inline validation alerts on ink, and the active room on the floor plan. It is never decorative background fill.
- **No gradients, no translucent glass fills, no shadows.** Layering happens exclusively through solid colour blocks and full-strength `rule` lines.

## Typography

Two Google Fonts families loaded through one `<link>` with `display=swap`:

`https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Public+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap`

- **Big Shoulders Display (900, uppercase)** is the structural display voice: the giant `13` and `14` day numerals (`clamp(144px, 17vw, 248px)`, line-height `0.78`), the `UPKEEP` hero title (`clamp(100px, 14.8vw, 220px)`, line-height `0.82`), section headings (`clamp(44px, 5.2vw, 72px)`), speaker names, monograms, ticket tier names, totals and floor plan bay headings. Because Big Shoulders Display is severely condensed, huge numerals stay tall without consuming horizontal width. Fallback stack: `"Big Shoulders Display", "Big Shoulders", "DIN Condensed", "Franklin Gothic Condensed", Impact, sans-serif`. Note: if Google Fonts serves the consolidated variable family under `Big Shoulders`, swap only the URL parameter while keeping both names in the stack.
- **Public Sans (400, 500, 600, 700)** carries every readable element: session titles (`19px` 700), body paragraphs (`16px` 400, line-height `1.55`), schedule times (`15px` 700), metadata (`14px` and `13px`), form inputs and controls. Fallback stack: `"Public Sans", "Helvetica Neue", "Liberation Sans", sans-serif`.
- **Tabular figures (`font-variant-numeric: tabular-nums`)** are applied strictly where digits align vertically: timetable start/end times, ticket prices, steppers, line subtotals, and agenda counts. Standalone editorial figures (`161` days to go, `UPKEEP 13·14`) remain proportional unless aligned in a column.
- **Line measure**: running prose is capped at `64ch` (`--measure`), well below the 70-character ceiling.
- **No tiny uppercase tracked eyebrow labels above section headings.** Every major section opens directly with its bold uppercase `Big Shoulders Display` heading anchored over a `3px` ink rule.

## Layout and grid

- **Page ceiling**: `1440px` for the full-bleed split sections (`header`, `hero`, `conduct`), `1344px` (`--content-max`) with `24px` gutters (`--gutter`) for full-width bone bands (`timetable`, `speakers`, `tickets`, `venue`, `footer`).
- **Header (`68px` tall)**: sticky top bar that stays under `80px` so the brand and split remain legible at catalog thumbnail scale. On desktop (`> 960px`) it mirrors the exact `1fr 1fr` tomato/bone split and `2px` center seam of the hero beneath it.
- **Hero (`1fr 1fr`, `min-height: min(calc(100vh - 68px), 832px)`)**: fits inside `1440x900` without clipping. Left half holds the H1 `UPKEEP`, deck, 2-column event facts strip, primary and secondary buttons, and the grounded `161 days to go` ledger line. Right half divides vertically into two equal `1fr` day slabs (`13` over `14`), each a 2-column grid of giant numeral beside its first three sessions and a jump link to the full day.
- **Section rhythm**: `144px` spacing (`--section`) between adjacent sections (`padding-block: calc(var(--section) / 2)`, giving `72px` top and bottom on desktop, `48px` under `960px`, `36px` under `640px`), separated by full-width `2px` ink rules.
- **Speaker grid**: 4 columns (`> 1180px`), 3 columns (`961 to 1180px`), 2 columns (`641 to 960px`), 1 column (`<= 640px`). Built with `gap: 2px; background: var(--rule); border: 2px solid var(--rule);` so internal seams never double up.
- **Tickets**: asymmetric 2-column grid (`1.55fr` ruled table left, `1fr` tomato order summary right, `minmax(300px, 1fr)`).
- **Venue**: asymmetric 2-column grid (`1.45fr` interactive schematic floor plan left, `1fr` address and transit list right).
- **Code of Conduct**: returns to the full-bleed `1fr 1fr` tomato/bone split, balancing the opening hero before closing on the full-bleed `ink` footer.

## Elevation and borders

There is zero elevation: no `box-shadow`, no `backdrop-filter`, no border gradients. Structure is carried by three calibrated rule weights, all in `var(--rule)` (`#17110F`):

1. **`3px` (`--rule-heavy`)**: major section header underlines, outer floor plan perimeter, and the order summary total rule.
2. **`2px` (`--rule-mid`)**: the central split spine, header and section dividers, every button, tab, stepper, input, speaker grid seam, and timetable row divider.
3. **`1px` (`--rule-thin`)**: subordinate internal dividers (hero preview rows, speaker session list separator, transit rows, disclosure body divider).

Surface alternation (`tomato`, `bone`, `bone-tint`, `ink`) provides grouping without cards or drop shadows.

## Shape

Strict `0px` (`--none`) across the entire interface: containers, buttons, tabs, filter controls, inputs, tags, badges and floor plan rooms are crisp rectangles. The only circles in the entire theme exist inside two inline SVG contexts: geometric dot patterns on speaker monogram tiles (KT, LN, MS) and architectural planter symbols inside the courtyard of the venue schematic.

## Motion

Motion behaves like mechanical architectural signage: crisp, immediate, and quiet.

- **State changes**: `120ms` (`--dur-snap`) with `cubic-bezier(0.2, 0, 0, 1)` for colour inversions on buttons, tabs, filters, steppers and floor plan bays.
- **Star confirmation**: `150ms` (`--dur-fade`) subtle scale pulse (`1` to `1.26` to `1`) on the star icon when added.
- **Cross-section jump**: `900ms` (`--dur-flash`) single yellow-to-bone highlight wash on the destination timetable row or speaker tile when jumping from the hero or speaker grid.
- **Nothing moves on load, on scroll, or in a loop.** No entrance animations, no parallax, and no ticking countdown timer.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` collapses all transitions and animations to `0.01ms` and disables smooth scrolling; JS checks `matchMedia("(prefers-reduced-motion: reduce)")` before adding flash or pop classes.

## Components

### Header and mobile menu
- **Desktop**: `1fr 1fr` split with wordmark (`UPKEEP 2027`, `13 & 14 MAY`, `Lisbon · 420 seats`) on tomato left, five navigation links and the live `My agenda` counter button on bone right.
- **States**: nav links show a `2px` bottom ink bar on hover and `aria-current="location"` for the section in view (cleared at the hero). The `My agenda` button switches its background from `bone` to `star` (`#FFD23F`) whenever one or more sessions are saved, and inverts to `ink` with `bone`/`star` on hover.
- **Mobile (`<= 960px`)**: collapses into a tomato bar keeping the live `My agenda` shortcut beside a `44px` `Menu` button (`aria-expanded`, `aria-controls`). Below `640px`, the `My agenda` button condenses to star + count while keeping its accessible label. Opening `Menu` reveals a full-width bone drawer of full-width ruled link rows (each row is the whole tap target, and its focus ring spans the drawer) and moves focus to the first link; pressing `Escape`, clicking outside or activating any link closes it and returns focus to the trigger. Below `460px`, the date subtitle hides so the wordmark, agenda shortcut and menu button retain generous clearance.

### Buttons
- **Primary**: `52px` tall, `ink` fill, `bone` text, `2px` ink border. Hover inverts to `bone` fill with `ink` text.
- **Secondary**: `52px` tall, transparent fill, `ink` text, `2px` ink border. Hover fills `ink` with `bone` text.
- **Small**: `44px` tall (`--target-min`), `14px` bold text, used for agenda actions and order editing.
- **Disabled**: `opacity: 0.52`, `cursor: not-allowed`, hover inversion suppressed.

### Timetable day tabs and track filters
- **Day tabs**: native `<button role="tab">` group inside `role="tablist"` (`13 Thu May`, `14 Fri May`, `My agenda`). Active tab fills `ink` with `bone` text (`aria-selected="true"`, `tabindex="0"`); inactive tabs stay `bone` (`tabindex="-1"`). `ArrowLeft`, `ArrowRight`, `Home` and `End` switch tabs and move focus. `My agenda` carries a tabular count badge and, when overlaps exist, a `tomato` clash pill.
- **Track filters**: `All tracks (8)`, `Main hall (6)`, `Workshop room (2)` toggle buttons joined in a single `2px`-ruled segmented bar using `aria-pressed`. Active filter fills `tomato` with `ink` text; hidden when `My agenda` is active.

### Session rows and star button
- **Talk / Workshop row**: 4-column desktop grid (`164px` time and length, fluid title/speaker/abstract capped at `62ch`, `216px` room badge and capacity, `132px` star button), top-aligned (`align-items: start`), `56px` minimum height, `2px` bottom ink rule and `6px` left status edge.
- **Break row**: `bone-tint` surface, compact padding, thin room badge, no star button.
- **Starred state**: left edge turns `star` (`#FFD23F`), star button fills `star` with filled star icon and label `"Starred"` (`aria-pressed="true"`). Clicking preserves focus on the toggled button.
- **Clash state**: left edge turns `tomato`, an inline tomato-and-ink alert badge names the exact overlapping session and time range, and a full-width `clash-banner` summarises all overlaps at the top of the panel. The banner is plain markup, not `role="alert"`: it re-renders on every tab switch, and an alert would repeat itself each time. The warning is spoken once, by the polite live region, at the moment the clashing star is added.
- **Star button name**: the accessible name stays constant (`Star <title> for My agenda`) and `aria-pressed` carries the state, so a screen reader hears "pressed" or "not pressed" rather than a label that contradicts it.
- **Empty `My agenda` state**: `bone-tint` bordered panel explaining how starring works, with direct buttons to switch to Day 13 or Day 14.

### Speaker monogram tiles
- **Anatomy**: top `16:10` pattern plate holding an inline SVG geometric pattern (vertical, horizontal or diagonal stripes, large or small checks, grid or offset dots) strictly in `tomato`, `ink` and `bone`, topped by a centered `2px`-bordered rectangular monogram box (`ink` or `bone` fill for 16:1 letter contrast). Below the plate: uppercase `Big Shoulders Display` name (`32px`), role and city in `muted-on-bone`, and clickable talk (and optional workshop) jump buttons.
- **Interaction**: activating a speaker's talk or workshop switches the timetable to that day, resets incompatible track filters, scrolls to the exact session row, flashes it once, and moves focus to its star button.

### Ticket table and order summary
- **Table**: semantic `<table>` inside a `2px`-ruled ledger frame with `<thead>` and row `<th scope="row">` headers for Early (€290), Standard (€360) and Student (€120). Each row has a 3-part quantity stepper (`44px` minus button, `48px` tabular count, `44px` plus button) and a right-aligned tabular line subtotal (muted when `€0`). Minus disables at `0`; plus disables at `10`.
- **Order summary**: tomato-ground aside with bone display heading (`YOUR ORDER`, `40px`), itemised lines, giant `64px` total, computed 23% VAT line, and `"Reserve N seats"` primary button. When `0` seats are selected, the button disables with a plain prompt.
- **Inline reservation flow**: clicking `"Reserve"` opens a 2-field form (`Full name`, `Email for tickets and invoice`, linked via `aria-describedby` to inline errors) with `"Hold seats and send invoice"` and `"Cancel"` actions (and `Escape` to cancel) inside the summary. Submitting validates both fields, shows high-contrast `ink`/`star` inline error messages, focuses the first invalid field, and on success prints a confirmation reference (`UPK-2027-0XXX`) with an `"Edit order"` button back.

### Venue schematic floor plan
- **Toolbar + interactive SVG**: four toggle buttons (`Main hall (360)`, `Workshop room (60)`, `Courtyard`, `Foyer & quiet room`) paired with four focusable SVG `<g role="button" tabindex="0" aria-pressed>` bays inside a `role="group"` `880x480` architectural plan showing walls, door breaks, stage, seating rows, worktables, courtyard planters, street entrance arrow, scale bar (`0 to 20 m`) and North arrow.
- **Active state**: selected bay fills with `star` (`#FFD23F`) and updates the `aria-live="polite"` caption strip below the plan with seating, accessibility and equipment notes.

## Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| `> 1180px` | Full 50/50 split header and hero (`1440px` inner cap), 4-column speaker grid, 4-column timetable rows, side-by-side ticket table and tomato summary, side-by-side floor plan and transit list |
| `961px to 1180px` | Tighter split padding, 3-column speaker grid, compact 4-column timetable rows |
| `641px to 960px` | Header folds into tomato bar keeping `My agenda` beside `Menu`; hero stacks tomato over bone while `13` and `14` stay large (`128px to 176px`) in a fixed `156px` numeral column; timetable rows use a 3-column grid (`136px minmax(0, 1fr) 120px`) with inline room badges and right-aligned star buttons; speaker grid drops to 2 columns; tickets, venue and conduct stack to 1 column |
| `<= 640px` (`360px` target) | `16px` gutters, `72px` inter-section spacing; hero `UPKEEP` scales to `clamp(100px, 29vw, 136px)` and `13`/`14` remain `128px` tall; day tabs arrange in a 2-over-1 ruled grid, track filters in a 1-over-2 ruled grid, and venue room tabs in a 2x2 ruled grid; timetable rows stack cleanly with a single-line time/duration bar and full-width star buttons; speaker tiles switch to a compact horizontal header (`92px` pattern column beside name and role) with ruled session links below; ticket table transforms into structured stacked rows with unit price left, stepper right, and a ruled line subtotal bar; zero horizontal overflow |
| `<= 460px` | Header date tag (`13 & 14 MAY`) hides and `UPKEEP 2027` scales to `26px` nowrap so the wordmark, compact agenda button and `Menu` stay on one horizontal line with ample clearance |

## Accessibility

- **Contrast**: every text and control pair passes WCAG AA (`4.78:1` minimum for body/controls on tomato, `6.33:1` for muted text on bone, `16.04:1` for ink on bone and bone on ink, `3.36:1` for bone display text at `>= 32px` on tomato).
- **Focus ring**: universal `2px solid` ring with `2px` offset (`--ink` on bone and tomato, `--on-ink` on ink surfaces).
- **Landmarks and headings**: single `<h1>` (`UPKEEP`), skip link (`Skip to main content`), `<header>`, `<nav aria-label="Primary">`, `<main>`, labelled `<section>` landmarks, and `<footer>`.
- **Keyboard operation**: roving-tabindex tablist with Left/Right/Home/End keys, Space/Enter on all toggles and SVG room bays, Escape to dismiss the mobile menu, focus retention when starring sessions, and focus movement to the first invalid input on form error.
- **Live regions**: polite `role="status"` announcements for timetable tab switches, track filtering, starring, clash warnings, clipboard copy, and ticket totals. The visible clash banners are not live regions, so overlaps are announced once, not on every re-render.
- **Touch targets**: every interactive control (buttons, tabs, filters, star buttons, ticket steppers, menu trigger, inputs) meets at least `44px` height.

## Icons

Tabler Icons (Copyright (c) 2020-2026 Paweł Kuna, MIT License), outline style at `2px` stroke width, bundled as a hidden inline `<svg>` symbol sprite: `star` (and filled variant via `.i--filled`), `arrow-right`, `alert-triangle`, `minus`, `plus`, `menu`, `x`, `check`, `map-pin`, `calendar`, and `chevron-down`. Every icon is decorative (`aria-hidden="true"`) and paired with visible text or an explicit `aria-label`.

## Do and don't

- Do keep the 50/50 tomato-and-bone split and the giant `13` and `14` numerals in the first viewport on desktop, and keep `13` and `14` monumental when stacked on mobile.
- Do set all body copy, controls and metadata on tomato in ink (`#17110F`); reserve bone (`#F3EDE2`) on tomato strictly for condensed display headings `32px` and larger.
- Do drive hero previews, day timetables, track filters, speaker tiles, `My agenda` and clash detection from one canonical session array.
- Do keep every radius at `0px` and every structural seam at `1px`, `2px`, or `3px` solid ink.
- Do use `Big Shoulders Display` 900 uppercase for numerals, titles, names and headings, and `Public Sans` with `tabular-nums` for times, prices and counts.
- Do keep `161 days to go` as static text anchored to Thursday 3 December 2026.
- Don't add speaker photographs, circular avatars, sponsor logo strips, or a ticking JavaScript countdown clock.
- Don't add drop shadows, neo-brutalist offset shadows, gradients, glass blur, or paper grain.
- Don't put tiny uppercase tracked eyebrow labels above section headings.
- Don't animate sections in on scroll or add looping decorative motion.
- Don't use `#E63B22` with `#17110F` body copy without checking contrast: `#EB432A` is calibrated specifically so ink body text clears WCAG AA (4.78:1).
