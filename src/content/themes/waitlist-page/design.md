---
version: alpha
name: Waitlist Page / Longtable
description: A waitlist page for Lisbon neighbourhood supper clubs designed as a toy-like take-a-number ticket dispenser. Saturated pink field, heavy rounded Fredoka type, 3px ink outlines, no shadows, and your place in line as the largest thing on the page.

colors:
  pink: "#FF8DB5"
  on-pink: "#1E0A14"
  muted-on-pink: "#4D1631"
  pink-soft: "#FFC4DA"
  on-pink-soft: "#1E0A14"
  ticket: "#FFFDF8"
  on-ticket: "#1E0A14"
  muted-on-ticket: "#6B4E5C"
  ticket-rule: "#E4D9CE"
  ink: "#1E0A14"
  on-ink: "#FFFDF8"
  butter: "#FFE272"
  on-butter: "#1E0A14"
  cherry: "#B5123E"
  on-cherry: "#FFFDF8"

typography:
  numeral:
    fontFamily: "Fredoka, ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, sans-serif"
    fontSize: 256px
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: -0.04em
  headline:
    fontFamily: "Fredoka, ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, sans-serif"
    fontSize: 84px
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: -0.02em
  heading:
    fontFamily: "Fredoka, ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, sans-serif"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.015em
  body:
    fontFamily: "Fredoka, ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  label:
    fontFamily: "Fredoka, ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em

rounded:
  control: 999px
  ticket: 28px
  panel: 40px

spacing:
  space-half: 4px
  base: 8px
  space-1h: 12px
  space-2: 16px
  gutter: 24px
  space-4: 32px
  space-5: 48px
  space-6: 64px
  space-7: 96px
  section: 120px

layout:
  page-max: 1280px
  columns: 12
  page-gutter: 32px
  page-gutter-mobile: 16px
  header-height: 80px
  header-height-mobile: 64px
  measure: 58ch
  outline: 3px
  control-height: 54px
  target-min: 44px
  breakpoint-desktop: 1080px
  breakpoint-nav: 960px
  breakpoint-tablet: 820px
  breakpoint-mobile: 720px

motion:
  fast: 150ms
  bar: 420ms
  feed: 520ms
  ease-toy: "cubic-bezier(0.22, 1.12, 0.36, 1)"
  ease-out: "cubic-bezier(0.2, 0.8, 0.2, 1)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.space-4}"
  button-primary-hover:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.on-butter}"
  button-butter:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.on-butter}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
    height: "{layout.target-min}"
  counter-pill:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.on-butter}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
    minHeight: "{layout.target-min}"
  input-field:
    backgroundColor: "{colors.ticket}"
    textColor: "{colors.on-ticket}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    focusBackground: "{colors.butter}"
    errorBorder: "{colors.cherry}"
    errorText: "{colors.cherry}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
  dispenser-hood:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.on-butter}"
    slotColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    topRadius: "{rounded.panel}"
    bottomRadius: "{rounded.ticket}"
  ticket-paper:
    backgroundColor: "{colors.ticket}"
    textColor: "{colors.on-ticket}"
    mutedColor: "{colors.muted-on-ticket}"
    footerBackground: "{colors.butter}"
    perforationColor: "{colors.ticket-rule}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    bottomRadius: "{rounded.ticket}"
  step-item:
    backgroundColor: transparent
    numeralColor: "{colors.pink-soft}"
    activeNumeralColor: "{colors.butter}"
    textColor: "{colors.on-pink}"
    numeralHeight: 240px
  tally-panel:
    backgroundColor: "{colors.ticket}"
    textColor: "{colors.on-ticket}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.panel}"
    padding: "{spacing.space-5}"
  tally-bar:
    trackBackground: "{colors.ticket}"
    fillDefault: "{colors.pink}"
    fillLeader: "{colors.butter}"
    fillChosen: "{colors.ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
    height: 28px
  bill-ticket:
    backgroundColor: "{colors.ticket}"
    textColor: "{colors.on-ticket}"
    totalBackground: "{colors.butter}"
    perforationColor: "{colors.ticket-rule}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.ticket}"
  faq-item:
    backgroundColor: "{colors.ticket}"
    openHeaderBackground: "{colors.butter}"
    textColor: "{colors.on-ticket}"
    linkColor: "{colors.cherry}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.ticket}"
    minHeight: 68px
  footer-stage:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    headingColor: "{colors.butter}"
    topRadius: "{rounded.panel}"
  focus-ring:
    color: "{colors.ink}"
    colorOnDark: "{colors.butter}"
    width: 2px
    offset: 2px
---

# design.md: Waitlist Page / Longtable

> This file is the source of truth for the theme. Tokens in the front matter are normative; the prose explains the intent behind each decision so a rebuild in React, Vue, Svelte, or another stack keeps the page's character and not just its hex values. `index.html` is the reference render, where every colour, radius, space, and duration lives as a CSS custom property on `:root` (`--pink`, `--on-pink`, `--ticket`, `--butter`, `--cherry`, `--control`, `--panel`, `--base`, `--gutter`, `--section`; `--radius-ticket` disambiguates the 28px ticket radius from the `--ticket` colour token).

## Overview and intent

Longtable is an app for Lisbon neighbourhood supper clubs: one host, one long table, eight to twelve neighbours, and the grocery bill split down the middle. Each neighbourhood opens the day 300 locals join its list.

**A waitlist is a queue, so the page is a ticket dispenser.** Instead of a generic email capture box floating over a blurred gradient, the hero is a physical take-a-number dispenser hanging a crisp white ticket with a giant queue number (`No. 2,418`). Before you join, it shows the ticket now serving; the moment you submit, a fresh ticket (`No. 2,419`) slides out of the dark slot, your chosen neighbourhood's tally bar rises by one, and the form turns into your personal referral row.

**Personality**: warm, neighbourhood-first, playful, direct, toy-like without feeling childish. Like a bakery counter ticket dispenser painted in bright enamel.

**Icons**: none. Numerals do the work across the entire page (the giant queue number, the 240px step numbers `1`, `2`, `3`, the tabular neighbourhood counts `281 / 300`, the dinner math `€13.50`, and the numbered FAQ items `01` to `06`). The brand's small ticket-stub mark, the select chevron, and the accordion `+` / `-` toggle are built from pure CSS geometry.

### What must survive a rebuild

1. **Your place in line is the largest thing on the page**, both before (`No. 2,418`) and after (`No. 2,419`) joining. Do not shrink the ticket into a small badge beside an oversized form.
2. **One state drives the whole page.** Submitting either form (hero or footer) feeds the ticket out of the slot, increments the chosen neighbourhood's tally and lowers its remainder, updates the queue total across Lisbon (`973 -> 974` in the five opening areas; `2,418 -> 2,419` overall), advances the active step in "How it works" from 1 to 2, persists in `localStorage`, and replaces both forms with the referral row. Clicking `"Not you?"` reverses all of it cleanly.
3. **Saturated pink is the field, white tickets hold detail, butter yellow marks counters and the active state, and cherry red stays strictly on white ticket surfaces.**
4. **3px ink outlines and flat colour blocks create all separation.** There are zero box-shadows, zero gradients, and zero blurred backgrounds anywhere.
5. **All arithmetic reconciles.** Neighbourhood counts (`281 + 244 + 197 + 163 + 88 = 973`, plus `1,445` who asked by email for a street not on the tally yet `= 2,418` tickets in the whole Lisbon queue; tickets are numbered city-wide, so the ticket number and the five-area total are different counts and the tally footer states the sum) and the worked dinner example (`€34.00 + €16.50 + €9.50 + €8.00 + €19.50 + €8.50 = €96.00`, divided by `8 = €12.00`, plus `€1.50 = €13.50`) must stay exact in every state.

### Page order

1. Quiet 80px header (Longtable wordmark left; four section links and a butter pill CTA right).
2. Hero: left column with the H1 `"Dinner with the people on your street."`, two lines of copy, and live counter pills; right column with the rounded dispenser hood, dark slot, hanging white ticket (`Now serving`, `No. 2,418`), and the waitlist form panel directly beneath it.
3. How it works: three steps directly on the pink field with 240px numerals (`1`, `2`, `3`) sitting behind the text (never three cards).
4. Neighbourhood tally: a large white 40px-radius panel holding five rows, each with a thick outlined bar towards 300 and `"19 to go"` style remainders.
5. What a dinner costs: split layout with a seat-size switcher (defaulting to the exact 8-guest worked example) beside a notched supper-split ticket whose grocery lines add up to `€96.00` and divide cleanly to `€13.50` per seat.
6. Six questions in a numbered keyboard-accessible accordion.
7. Full-bleed ink footer with rounded top corners holding the waitlist form a second time (inside a white form panel) and the colophon.

## Colour

All contrast ratios below were calculated with the WCAG 2.1 relative luminance formula. Every text and control pairing clears AA (4.5:1 for normal text, 3:1 for large text and UI boundaries); primary surfaces clear AAA.

| Token | Hex | Role | Measured contrast |
|---|---|---|---|
| `pink` | `#FF8DB5` | Saturated rose-pink page field. | ground |
| `on-pink` / `ink` | `#1E0A14` | Primary text, all 3px outlines, dispenser slot, primary buttons, footer stage. Warm plum-black so it belongs to the pink. | 8.78:1 on pink, 18.63:1 on ticket, 14.77:1 on butter |
| `muted-on-pink` | `#4D1631` | Supporting metadata notes directly on the pink field. | 6.60:1 on pink |
| `pink-soft` | `#FFC4DA` | Inactive 240px step numerals behind ink text, tally pick buttons, and soft hover wash on pink. | ink on it 12.76:1 |
| `ticket` | `#FFFDF8` | Warm paper white for tickets, form panels, inputs, tally tracks, and accordion items. | surface |
| `on-ticket` | `#1E0A14` | Primary text on ticket surfaces. | 18.63:1 on ticket |
| `muted-on-ticket` | `#6B4E5C` | Dates, helper captions, and subtle metadata on ticket surfaces. | 7.20:1 on ticket, 5.71:1 on butter |
| `ticket-rule` | `#E4D9CE` | Decorative dashed tear-perforation lines and inner grocery row dividers only. Never for text or control borders. | decorative |
| `on-ink` | `#FFFDF8` | Text on filled ink buttons and the ink footer stage. | 18.63:1 on ink |
| `butter` | `#FFE272` | Counters, active step numeral, dispenser hood, ticket footer band, tally leader bar, open accordion header, and dinner total band. | ink on it 14.77:1; on ink 14.77:1 |
| `cherry` | `#B5123E` | Inline form validation errors, invalid input borders, and the one link colour on ticket surfaces. | 6.62:1 on ticket |
| `on-cherry` | `#FFFDF8` | Text if cherry is ever used as a filled badge or banner. | 6.62:1 on cherry |

### How colour is disciplined

- **Cherry stays strictly on `ticket` white.** On `pink`, `#B5123E` measures only 3.12:1 and fails AA for normal text. Placing both waitlist forms inside white `ticket` panels guarantees that inline error messages and `"Not you?"` reset links always hit 6.62:1.
- **Butter means "live count or active state".** It highlights the dispenser hood, the `"Now serving"` tag, the active 240px step numeral, the leading neighbourhood bar, the dinner total band, and hover states on ink buttons.
- **No fourth accent hue.** Pink is the stage, butter is the live signal, cherry is error and link on paper, and ink draws every boundary.

## Typography

One family carries the whole page so the rounded voice never fractures: **Fredoka** via a single Google Fonts request with `display=swap`:

`https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap`

Fallback stack: `"Fredoka", ui-rounded, "Hiragino Maru Gothic ProN", "Quicksand", sans-serif`. Avoid Inter, Roboto, Arial, or `system-ui` as fallbacks so the rounded silhouette degrades gracefully even if webfonts are blocked.

| Token | Weight | Size | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `numeral` | 700 | `clamp(84px, 32cqi, 256px)` (`--size-numeral`, container units of the ticket); step numerals use `clamp(180px, 19vw, 240px)` (`--size-step-numeral`) | 0.92 | -0.04em | Ticket queue number and giant step numerals |
| `headline` | 700 | `clamp(42px, 5.8vw, 84px)` | 0.98 | -0.02em | Hero `<h1>` |
| `heading` | 700 | `clamp(28px, 3.2vw, 44px)` | 1.06 | -0.015em | Section `<h2>` headings |
| `body` | 400 | 18px | 1.55 | 0em | Running copy (measure capped at `58ch`, always under 70 characters) |
| `label` | 500 (600 in controls) | 15px | 1.25 | 0em | Form labels, pills, captions, metadata |

### Numeral rules

- **Container-scaled ticket numbers**: Five-character numbers like `2,418` would overflow a 7-column ticket at the brief's starting size of `clamp(96px, 22vw, 320px)`. Setting `container-type: inline-size` on `.ticket-paper` and scaling `.ticket-numeral` with `--size-numeral: clamp(84px, 32cqi, 256px)` at `line-height: 0.92` guarantees the numeral fills the ticket dramatically at 1440px (roughly 208px), clears the caption beneath Fredoka's comma descender, and fits cleanly inside the slot-aligned ticket at 360px with zero horizontal overflow. A container query adds optical right padding above `420px` so `2,418` sits visually centered despite the `"No."` prefix.
- **240px step numerals**: Single digits `1`, `2`, `3` run at 240px on desktop (`176px` on narrow phones) directly behind the step text with no stroke crossing behind the ink copy.
- **Tabular figures only where digits stack**: Apply `font-variant-numeric: tabular-nums` exclusively to the neighbourhood tally counts/remainders and the dinner grocery receipt column. Standalone display numbers (`2,418`, `973`, `1`, `2`, `3`) stay proportional.

## Layout and grid

- **Container**: 12 columns, `1280px` max width, `24px` column gutters, `32px` page gutters on desktop (`20px` at 820px, `16px` under 720px).
- **Spacing**: Strict 8px base (`4, 8, 12, 16, 24, 32, 48, 64, 96, 120px`). Major vertical rhythm between sections is `120px` on desktop, stepping down to `88px` on tablet and `72px` on mobile.
- **Above the fold at 1440x900**: The 80px header stays quiet at the top. Below it, the hero splits 5 columns (H1 aligned horizontally with the top of the hanging ticket, two-line lede, live counter pills, and a single-line metadata note) to 7 columns (dispenser hood, hanging ticket `No. 2,418` emerging directly out of the dark ink slot, and waitlist form panel). The full dispenser, giant numeral, both form fields, and `"Take a number"` button sit comfortably within the first 900px vertical viewport.
- **Section cadence**: Alternates open pink field (Hero, How it works, What a dinner costs copy) with chunky white ticket panels (Neighbourhood tally, Supper-split bill, FAQ items) before anchoring the page in a rounded-top ink footer.

## Elevation and borders

There is no elevation in the shadow sense: **zero `box-shadow`**, no soft ambient glow, and no hard offset neo-brutalist shadows. Every layer separates through two devices:

1. **The 3px ink outline (`--outline: 3px`)**: Consistent across every button, input, pill, dispenser hood, ticket, tally bar track, tally bar fill, and panel. A uniform thick line gives the page its enamel-sign, toy-like tactility.
2. **Flat colour contrast**: Warm white (`#FFFDF8`) and butter yellow (`#FFE272`) surfaces sit cleanly on saturated pink (`#FF8DB5`), and the footer flips onto `#1E0A14` ink with a butter-outlined white form panel.

Dashed `3px` rules in `--ticket-rule` (`#E4D9CE`) mark tear perforations and inner grocery list rows only.

## Shape

Three deliberate radii define the entire silhouette. Avoid intermediate 8px to 16px card corners.

- **`control: 999px`**: Every interactive control and badge (buttons, email input, neighbourhood select, referral input, counter pills, step tabs, tally progress tracks and fills, rank badges, accordion toggle circles).
- **`ticket: 28px`**: Paper objects and repeatable rows (the hanging ticket's bottom corners, the supper-split ticket, neighbourhood tally rows, FAQ accordion items, and mobile-collapsed panels).
- **`panel: 40px`**: Large enclosing shells (dispenser hood top corners, form panels on desktop, the neighbourhood tally container, and the ink footer's top corners).

### Ticket punch-notches

Both the hero queue ticket and the dinner-cost ticket feature semicircular side cutouts aligned with their dashed perforation lines. Each notch is a 28px circle filled with `var(--pink)` and bordered in `3px solid var(--ink)`, positioned straddling the ticket's vertical border and clipped on its outer half with `clip-path: inset(...)`. Because the outer half is clipped flush with the ticket edge, the notch interrupts the straight border cleanly without protruding past the column or causing horizontal overflow at 360px.

## Motion

Motion mimics a mechanical counter ticket dispenser: crisp, purposeful, and triggered only by user action. Nothing animates on page load, nothing fades in on scroll, and nothing loops.

- **Ticket feed (`520ms`, `--ease-toy`)**: Submitting a valid waitlist form clips `.ticket-paper` inside `.ticket-track` (tucked halfway into the dark ink dispenser slot) and slides it from `translateY(-56%)` to `0`, making ticket `No. 2,419` emerge physically out of the slot.
- **Tally bar growth (`420ms`, `--ease-toy`)**: The chosen neighbourhood's thick outlined capsule bar widens smoothly when the user joins or resets.
- **Control response (`150ms`, `--ease-out`)**: Buttons, tabs, and accordion headers swap fill colour crisply; pressed buttons nudge `2px` downward on `:active`.
- **Reduced motion (`prefers-reduced-motion: reduce`)**: The ticket feed animation is removed, all transitions and smooth scrolling are disabled, and state updates swap instantaneously.

## Components

### Header and mobile navigation

80px tall on desktop (`64px` below 720px). Left: the `Longtable` wordmark paired with a pure-CSS butter ticket-stub emblem. Right: four non-wrapping text links (`How it works`, `Neighbourhoods`, `Dinner math`, `Questions`) and a butter pill CTA (`Take a number`, updating to `Ticket #2,419` once joined, which scrolls to the dispenser and focuses the email field or referral link). At 960px and below (tablet and mobile), navigation folds behind a 44px-tall `Menu` button opening a white outlined dropdown panel that closes on link click, outside click, focus leaving the menu, or `Escape` (returning focus to the `Menu` button).

### Ticket dispenser and hanging ticket

- **Dispenser hood**: Butter rounded top (`40px` top radius, `28px` bottom radius), two pink circular rivets, uppercase tracked label `"LONGTABLE · LISBON DISPENSER"`, and a full-width 24px pill slot in solid ink (`20px` on mobile).
- **Ticket paper**: Inset strictly inside the straight width of the dark ink slot so its top edge emerges directly from inside the slot mouth with no gap. Contains four bands:
  1. Top stub: status pill (`Now serving` in butter; switches to `Your ticket` in ink with butter text once joined) and date (`Thu 3 Dec 2026`).
  2. Perforation bar with left and right pink punch-notches.
  3. Giant queue numeral (`No. 2,418` default; `No. 2,419` joined), optically centered above a one-line caption (`Next ticket out of the slot is No. 2,419.` or `Held for <email>`).
  4. Butter footer strip showing the leading neighbourhood (`Alfama leads the race · 281 / 300 · 19 to go`), updating live as the visitor previews options in the neighbourhood dropdown or locks in their seat.

### Waitlist form and referral row

Housed in a `ticket`-white 40px panel (`28px` on mobile) directly under the hero ticket and repeated inside the ink footer.

- **Fields**: Native `<input type="email">` and `<select>` styled as 54px-tall `999px` pills with 3px ink outlines. Unselected `<select>` placeholders use `muted-on-ticket` (`7.20:1`) to match the email placeholder until a street is chosen. Focus fills the field in butter yellow alongside the 2px ink focus ring.
- **Validation states**: Custom `novalidate` validation checks empty email, malformed email, and unselected neighbourhood on submit, re-validating as the user corrects an invalid field. Invalid fields switch their border to `cherry` (`#B5123E`), set `aria-invalid="true"`, reveal an inline `cherry` error message wired via `aria-describedby`, announce once via `#live-status`, and move focus to the first invalid control.
- **Joined / referral state**: On valid submission, both forms hide and reveal the referral panel: `"Ticket No. 2,419 is yours."`, `"Each neighbour who joins moves you up 10 places."`, a readonly 54px butter pill holding `https://longtable.example/r/2419-<neighbourhood>` (auto-selecting on focus), a matching 54px `"Copy link"` button (switches to `"Copied"` for 2 seconds and uses a selection fallback if `navigator.clipboard` is unavailable), and a `cherry` `"Not you?"` reset button. State persists under `longtable_waitlist_v1` in `localStorage`.

### Three steps ("How it works")

An `<ol>` of three open columns on the pink ground, never boxed into cards, aligned flush with the page's left grid edge. Each step places a 240px numeral (`1`, `2`, `3`) directly behind the heading and copy (`z-index: 0` vs `z-index: 1`) with the status pill positioned cleanly below the paragraph so the giant numerals stay unobstructed. Inactive numerals use `--pink-soft` (`#FFC4DA`); the active step's numeral lights up in `--butter` (`#FFE272`) and its status pill flips to ink with butter text. Default active step is 1 before joining and 2 after joining; a three-pill button group (with arrow-key support and polite live announcements) lets keyboard and mouse users highlight any step.

### Neighbourhood tally

A white 40px panel displaying five rows (Alfama 281, Graça 244, Campo de Ourique 197, Arroios 163, Benfica 88; total 973) separated by dashed `3px` `--ticket-rule` dividers, with a butter header counter (`973 of 1,500 to open all five`) and a footer line that reconciles the tally with the ticket number (`973 in these five neighbourhoods, plus 1,445 who asked for a street not on the tally yet: 2,418 tickets in the Lisbon queue.`). Each row has a circular rank numeral, neighbourhood name, optional status pill (`Closest to opening` or `Your street`), fixed-track aligned tabular count (`281 / 300`), aligned remainder (`19 to go`, highlighted in butter on the leading street), a uniform 44px-tall `--pink-soft` `"Pick"` button (carrying visually hidden street names such as `"Pick Alfama"` for full screen-reader context and hidden once joined) that selects that street in the form and focuses the email field, and a 28px-tall flush single-outlined progress bar with `role="progressbar"` and `aria-valuetext`. Joining wraps your chosen row in a butter `28px`-radius highlight with a 3px ink outline. Clicking `"Don't see your street?"` opens FAQ item 06 (`#faq-new-area`) and focuses its summary.

### Worked dinner cost ticket

A split section pairing a 3-way table-size selector (`8 guests`, `10 guests`, `12 guests`) and a butter host-policy callout with a notched white supper-split ticket. Loads on the exact 8-guest worked example (`€96.00` groceries / `8 = €12.00` + `€1.50` fee = `€13.50` per seat) and recalculates all market lines and totals from a single cents-based data object when switched to 10 guests (`€115.00` -> `€13.00`) or 12 guests (`€132.00` -> `€12.50`).

### Six-question accordion

Native `<details>` and `<summary>` items styled as white 28px-radius rows with 3px ink outlines, numbered `01` to `06` in pink pills (switching to ink/butter when open) and a pure-CSS `+` / `-` toggle circle. Opening an item turns its summary bar butter yellow. `.faq-item` avoids `overflow: hidden` (rounding `<summary>` corners explicitly). Because the summary sits flush against the item's 3px ink outline, an outset ring would melt into that outline; the summary's focus ring is therefore drawn inset (`outline-offset: -6px`), ink on ticket or butter. Progressive enhancement adds `ArrowUp`, `ArrowDown`, `Home`, and `End` keyboard movement between summaries while preserving native `Enter`/`Space` toggling and no-JS resilience.

## Responsive behaviour

| Breakpoint | Layout adaptation |
|---|---|
| `1080px` and up | 12-column hero (5 cols copy, 7 cols dispenser and form), 3-column steps, 5/7 split on dinner math and footer, 4/8 split on FAQ |
| `961px` to `1079px` | Hero, dinner math, FAQ, and footer stack to single column; dispenser centers up to 720px wide; steps stay 3-column with tighter gutters |
| `720px` to `960px` | Navigation folds into the collapsible `Menu` drawer so links never wrap or overflow at 768px; below 820px steps become horizontal full-width rows with a `200px` left-anchored numeral and `58ch` right column (eliminating empty right-hand space), stacked intro paragraphs expand to `58ch`, and the tally panel tightens padding and shifts to 28px radius |
| `360px` to `719px` | Page gutter drops to 16px, header to 64px; streamlined hero copy and wrapping counter pills bring the dispenser hood and hanging ticket (`84px`+ numeral) high into the first screen; step and seat selectors sit in 3-column single rows; tally rows place street above bar and count/remainder beside a compact 44px `Pick` button; dinner total stays side-by-side; form fields and referral copy row stack vertically with 54px touch targets; step numerals scale to 176px above each step heading |

Zero horizontal overflow is maintained at 360px, 768px, and 1440px. The signature ticket dispenser is never hidden or collapsed on small screens.

## Accessibility

- **Landmarks and headings**: Skip link (`Skip to your ticket`), `<header>`, `<nav aria-label="Primary">`, `<main>`, labelled `<section>` regions, `<footer>`, and exactly one `<h1>`.
- **Keyboard operation**: Every interactive control is a native `<button>`, `<a>`, `<input>`, `<select>`, or `<summary>`. Tab order matches visual order; step and table-size button groups support `ArrowLeft`, `ArrowRight`, `Home`, and `End`; FAQ summaries support `ArrowUp`, `ArrowDown`, `Home`, and `End`; mobile navigation closes on `Escape` (restoring focus) or when keyboard focus leaves the menu.
- **Focus visibility**: Universal `2px solid` focus ring with `2px` offset (`--ink` on pink, ticket, and butter at 8.78:1 to 18.63:1; `--butter` on the dark ink footer at 14.77:1). Importantly, `.form-panel :focus-visible` explicitly overrides `.on-dark :focus-visible` back to `--ink` so focus rings inside the white footer form panel stay 18.63:1 instead of falling back to yellow-on-white.
- **Live feedback**: A single visually hidden `role="status" aria-live="polite"` region announces ticket issuance, validation errors, referral copy confirmation, ticket reset, neighbourhood picks, and dinner table-size changes without double-speaking.
- **Touch targets**: All primary controls are `54px` tall; compact pills and nav links meet or exceed `44px`.

## Do and don't

- **Do** keep the hanging ticket and its giant queue number as the focal point of the first screen at both 1440px and 360px.
- **Do** keep every colour, radius, spacing step, and animation duration bound to `:root` custom properties matching this file.
- **Do** place inline errors and `cherry` links exclusively on `ticket` white surfaces.
- **Do** reconcile every queue number, neighbourhood tally, remainder, and euro cent from one state model.
- **Do** render "How it works" directly on the pink field with 240px flat numerals sitting behind the text.
- **Don't** add box-shadows of any kind, including soft elevation shadows or hard offset neo-brutalist shadows.
- **Don't** put `cherry` (`#B5123E`) text directly on the `pink` field or on the dark `ink` footer.
- **Don't** wrap the three "How it works" steps in cards or add icons inside tinted rounded squares.
- **Don't** introduce an external icon library, emoji icons, gradients, blurred blobs, or stock avatar testimonials.
- **Don't** animate anything on initial page load or on scroll; only user interaction moves the ticket or bars.
- **Don't** add a second font family or fall back to Inter, Roboto, Arial, or `system-ui`.
