---
version: alpha
name: "Waiting List / Huispot"
description: "A waiting list and launch teaser page for Huispot, an invented shared-expenses app for student houses in Utrecht. One flat yellow poster field with ink and white, a two-field form, an anchored opening-date strip that switches itself on launch day, and a working HTML house ledger below."

colors:
  accent: "#FFD84D"
  yellow: "#FFD84D"
  on-yellow: "#1C1A10"
  yellow-hover: "#FFE27A"
  ink: "#1C1A10"
  on-ink: "#FFD84D"
  on-ink-white: "#FFFFFF"
  white: "#FFFFFF"
  on-white: "#1C1A10"
  tint: "#FFF6CF"
  on-tint: "#1C1A10"
  muted-on-yellow: "#5E4E00"
  muted-on-white: "#5E574A"
  error: "#9F1D12"

typography:
  wordmark:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 80px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: -0.02em
  headline-mobile:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(26px, 7.5vw, 32px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: -0.02em
  date:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(26px, 3vw, 40px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
    fontFeature: "tnum"
  date-mobile:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(20px, 5.5vw, 22px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
    fontFeature: "tnum"
  month:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em
  section-heading:
    fontFamily: "Sen, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.015em
  lead:
    fontFamily: "Sen, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  body:
    fontFamily: "Sen, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  label:
    fontFamily: "Sen, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  small:
    fontFamily: "Sen, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  figure:
    fontFamily: "Sen, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em
    fontFeature: "tnum lnum"

rounded:
  radius: 6px
  none: 0px
  full: 999px

spacing:
  base: 4px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 72px
  space-9: 96px
  edge: "clamp(20px, 6vw, 96px)"
  section-pad-desktop: 72px
  section-pad-mobile: 48px

layout:
  content-max: 1120px
  poster-core-max: "min(62vw, 900px)"
  edge: "clamp(20px, 6vw, 96px)"
  border-thin: 1px
  border-thick: 2px
  focus-width: 3px
  focus-offset: 3px
  breakpoint-desktop: 900px
  breakpoint-tablet: 720px
  breakpoint-wide-row: 640px

motion:
  duration-fade: 120ms
  duration-turn: 150ms
  ease: ease-out

components:
  poster:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.on-yellow}"
    paddingInline: "{layout.edge}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thick}"
    rounded: "{rounded.radius}"
    height: 56px
    fontSize: 17px
    fontWeight: 700
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thick}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thick}"
    rounded: "{rounded.radius}"
    height: 48px
    fontSize: 16px
    fontWeight: 600
  button-secondary-hover:
    backgroundColor: "{colors.yellow-hover}"
  field-input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    placeholderColor: "{colors.muted-on-white}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thick}"
    errorRingColor: "{colors.error}"
    rounded: "{rounded.radius}"
    height: 52px
    fontSize: 17px
  plate:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    errorTextColor: "{colors.error}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thin}"
    rounded: "{rounded.radius}"
  date-strip:
    borderTopColor: "{colors.ink}"
    borderTopWidth: "{layout.border-thin}"
    leadColor: "{colors.muted-on-yellow}"
    dateColor: "{colors.on-yellow}"
    tailColor: "{colors.on-yellow}"
  ledger-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thin}"
    rounded: "{rounded.radius}"
    expandedBackground: "{colors.tint}"
    expandedTextColor: "{colors.on-tint}"
  initial-disc:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thin}"
    rounded: "{rounded.full}"
    size: 28px
  balance-bar:
    trackColor: "{colors.tint}"
    zeroLineColor: "{colors.ink}"
    positiveFill: "{colors.ink}"
    negativeFill: "{colors.white}"
    negativeBorder: "{colors.ink}"
  faq-item:
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thin}"
    minHeight: 44px
  toggle-button:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-white}"
    hoverBackground: "{colors.tint}"
    pressedBackground: "{colors.ink}"
    pressedTextColor: "{colors.on-ink-white}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.border-thin}"
    rounded: "{rounded.radius}"
    minHeight: 44px
  focus-ring:
    color: "{colors.ink}"
    width: "{layout.focus-width}"
    offset: "{layout.focus-offset}"
---

# Waiting List / Huispot

## Overview and intent

Huispot (`huispot.example`) is an invented shared-expenses app for student houses in Utrecht, the Netherlands. The name joins Dutch "huis" (house) and "pot" (shared kitty). It sits one letter away from "hutspot", a harmless Dutch stew pun that fits a shared household pot.

The visitor is a student who received a link in a house group chat with "shall we use this?". Within ten seconds, the first view must answer three questions: what it does, when it opens, and whether it is worth an email address.

The page is designed as a calm poster on top and a quiet white ledger sheet below:

1. **The yellow poster (first view)**: wordmark and one-line scope top bar, two-line headline, one sentence, two-field form (email and city) with consent line, and an anchored opening-date strip at the bottom.
2. **One house, one month (`#house`)**: a working HTML fragment showing one closed month for an invented student house (**De Lege Kast**, November 2026) with expandable Transactions, Balance with zero-line bars, and Settlements.
3. **How it works (`#how`)**: three plain rows separated by 1px ink rules, no icons and no cards.
4. **Where and when (`#rollout`)**: city rollout columns computed from the date being shown.
5. **Questions (`#questions`)**: six native `<details>` disclosures.
6. **Footer and privacy note (`#privacy`)**: a five-line plain privacy note, a team contact line, and the template preview control.

The one quiet, distinctive decision is the anchored date strip at the bottom of the poster that turns itself into the launch state once the visitor's local calendar passes the opening date. Everything else behaves conventionally: a form looks and acts like a form, disclosures use native HTML, and every number reconciles to the cent.

## Colour

Only three colours appear on the poster: yellow (`#FFD84D`, also exposed as `accent` for tools that look for one), ink (`#1C1A10`) and white (`#FFFFFF`). Below the poster, white carries the page, warm pale tint (`#FFF6CF`) highlights expanded transaction rows and balance bar tracks, muted inks carry secondary copy, and deep brick red (`#9F1D12`) is reserved strictly for validation and failure messages on white plates.

There is no dark mode, no second accent colour, no gradient, no glow, no glass, and no green or red for positive and negative balances. Balances use sign, words ("gets back" and "pays") and bar fill (solid ink versus outlined white).

Yellow against white measures **1.38:1**, which fails non-text contrast on its own. Because of this:

- Every white surface on the yellow poster carries an ink edge (1px on plates, 2px on inputs and secondary buttons).
- Yellow is never used as text on white and never used as a border or divider on white.
- Error text (`#9F1D12`) always sits on a white plate with a 1px ink edge (7.9:1), never directly on yellow (5.7:1).
- Tint (`#FFF6CF`) measures 1.09:1 against white and is only a fill behind text or behind a balance bar, never a boundary.

Measured contrast ratios (WCAG 2.x):

| Pair | Hex values | Ratio | Role |
|---|---|---|---|
| Ink on yellow | `#1C1A10` on `#FFD84D` | 12.6:1 | Poster headline, lead, labels, date |
| Muted-on-yellow on yellow | `#5E4E00` on `#FFD84D` | 5.9:1 | Date lead, consent line |
| Ink on white | `#1C1A10` on `#FFFFFF` | 17.4:1 | Body copy, headings, inputs, ledger |
| Muted-on-white on white | `#5E574A` on `#FFFFFF` | 7.2:1 | Subtitles, metadata, notes |
| Yellow on ink | `#FFD84D` on `#1C1A10` | 12.6:1 | Primary button text, skip link |
| White on ink | `#FFFFFF` on `#1C1A10` | 17.4:1 | Pressed footer preview toggle |
| Error on white | `#9F1D12` on `#FFFFFF` | 7.9:1 | Validation and offline messages on plates |
| Ink on tint | `#1C1A10` on `#FFF6CF` | 16.1:1 | Expanded transaction details |
| Muted-on-white on tint | `#5E574A` on `#FFF6CF` | 6.6:1 | Secondary text inside expanded rows |
| Yellow against white | `#FFD84D` against `#FFFFFF` | 1.38:1 | Never unbordered; always separated by ink |

## Typography

Two families loaded through a single Google Fonts `<link>`:

`https://fonts.googleapis.com/css2?family=Sen:wght@400..700&family=Unbounded:wght@500..800&display=swap`

Fallbacks: `system-ui, sans-serif`.

- **Unbounded** is a very wide display typeface. It is restricted strictly to four roles and is never set below 20px: the wordmark (700, 24px), the two-line poster headline (700, `clamp(26px, 7.5vw, 32px)` under 720px and `clamp(44px, 5.6vw, 80px)` from 720px), the opening date (500, `clamp(20px, 5.5vw, 22px)` under 720px and `clamp(26px, 3vw, 40px)` from 720px, with `font-variant-numeric: tabular-nums`), and the rollout month headings (500, 22px). It is never used in paragraphs, labels or small text.
- **Sen** carries everything else: lead copy (19px mobile, 22px desktop), body text (17px/1.55), labels (15px 600), small metadata (14px), buttons (17px 700 primary, 16px 600 secondary) and all ledger tables.
- **The one-weight rule for figures**: every numeric column in the house fragment (transaction amounts, total spent, paid, share, balance and settlement amounts) is set in **Sen 400** with `font-variant-numeric: tabular-nums lining-nums`. Sen's bold digits are 2.0px wider at 100px than its regular digits, so setting a total row in bold breaks vertical right-edge alignment. The total row is distinguished by its 1px ink top rule, not by heavier figures.
- Sentence case is used everywhere. There are no uppercase eyebrows and no wide-tracked small caps labels.

## Layout

- **One left edge**: `--edge: clamp(20px, 6vw, 96px)` aligns every element from top bar to footer. Nothing is centred.
- **The poster (`.poster`)**: `min-height: 100vh; min-height: 100svh;`, three grid rows (`auto 1fr auto`): top bar, vertically centred core block, and anchored date strip. From 900px up, `.poster-core` is capped at `min(62vw, 900px)` so the right third of the yellow field remains intentionally open.
- **First-view fit**: the poster holds the top bar, two-line headline (each line `.headline-line` set with `white-space: nowrap` so lines never break inside themselves), lead sentence, both fields, submit button, consent line and date strip without scrolling at 1280x800, 1440x900, 390x844 and 360x800.
- **White sections (`.page-section`)**: 72px vertical padding on desktop (720px and up), 48px on phones, content max-width 1120px left-aligned to `--edge`. Sections are separated by 1px ink rules.

## Elevation and borders

The page is completely flat: **no drop shadows anywhere**. Depth and separation come solely from surface switches (yellow poster to white sheet) and crisp ink rules:

- **1px ink (`--border-thin`)** everywhere: section dividers, the date strip top rule, the ledger panel and internal pane dividers, transaction rows, balance table rows, initial discs, negative balance bars, FAQ rows, white notification plates and footer preview toggle buttons.
- **2px ink (`--border-thick`)** in only two places: text inputs and selects on yellow, and buttons on yellow (`.btn-primary` border matches its ink fill at rest and becomes a 2px ink edge on white at hover with zero layout shift; `.btn-secondary` carries a 2px ink edge on white).
- **Inset error ring**: invalid fields retain their 2px ink outer border and add `box-shadow: inset 0 0 0 2px var(--error)` so error signalling stays on the white interior.
- **Focus ring**: 3px solid ink outline at 3px offset (`--focus-width`, `--focus-offset`) on every control, never suppressed. The one exception is a line moved to by script (the success line, `tabindex="-1"`): it takes focus so a screen reader reads it, and draws no ring, because a box round plain text reads as a bug however focus arrived.

Keeping outlines at 1px everywhere except form controls prevents the yellow-and-ink palette from sliding into a thick-outlined neo-brutalist look.

## Shape

- `--radius: 6px` on form controls, buttons, plates, toggle buttons and the ledger panel.
- `--radius-none: 0px` on horizontal rules, table dividers and balance bars.
- `--radius-full: 999px` only on the 28px housemate initial discs.

## Motion

Motion is kept minimal and lives exclusively inside `@media (prefers-reduced-motion: no-preference)`:

- 120ms opacity fade (`--duration-fade`) when the success view replaces the form.
- 150ms rotation (`--duration-turn`) on the chevron of an expanded transaction row or FAQ item.
- 1px downward press (`translateY(1px)`) on `:active` for primary and secondary buttons.

Under `prefers-reduced-motion: reduce`, no animations, transitions or active transforms run.

## Imagery

**No photographs: the field and the fragment are the picture.** There are no `<img>` elements, no illustrations, no phone frames, no avatars and no store badges. Housemates are represented by 28px white discs with a 1px ink border and their initial. Icons are inline Lucide SVGs (ISC licence, stroke 2), limited to five glyphs: `arrow-right`, `chevron-down`, `copy`, `check` and `share`.

## Components

Class names are plain and stable so standalone component sheets can reuse them directly:

- **Wordmark (`.wordmark`)**: Unbounded 700, 24px, links to `#top`. Paired with `.poster-tagline` on the right of `.poster-bar`.
- **Primary button (`.btn-primary`)**: 56px tall, ink fill, yellow text, 2px ink border. Hover swaps to white fill with ink text (no size change). While submitting, shows "Adding you..." with `aria-disabled="true"` (not `disabled`) and ignores repeat clicks.
- **Secondary button (`.btn-secondary`)**: 48px tall, white fill, ink text, 2px ink border, `--yellow-hover` on hover. Used for Copy link and Share in the success view.
- **Text input and select (`.field-input`, `.field-select`)**: 52px tall, 17px text (prevents mobile zoom), white fill, 2px ink border, 6px radius. Select uses an inline SVG `chevron-down` background. Invalid state sets `aria-invalid="true"`, `aria-describedby` to the error plate, and a 2px inset `--error` ring.
- **Plates (`.plate`, `.error-plate`, `.preview-plate`)**: small inline-block white cards with a 1px ink edge on the yellow poster. Used for field validation errors, the offline failure message and the preview notice.
- **Consent line (`.consent-line`)**: `HUIS.consentLine(city, view)` plus a link to `#privacy`. "One email, when your city opens." while the chosen city is on a list (or is Elsewhere), "No list: this starts your house." once it is open. No checkbox.
- **Date strip (`.date-strip`)**: 1px ink top rule, lead (`.date-lead`), Unbounded date (`.date-value`), tail (`.date-tail`), optional `.preview-plate`, and a `<noscript>` line that says the date needs JavaScript (the date is never typed into the markup, so it cannot go stale).
- **Success view (`.success-view`)**: replaces the form in place while keeping the date strip. Shows optional `.success-already` ("You were already on the list."), `.success-headline` (`HUIS.successLine`), `.success-rule` (`HUIS.ruleLine`: "one of you on the list is enough" while a city is on a list, "send the link, and the rest of the house is in" on the open day), `.invite-block` (read-only `.invite-input`, Copy link with 2-second "Copied" check state and selection fallback, conditional Share button when `navigator.share` exists) and `.btn-text` ("Use another email").
- **Ledger panel (`.ledger-panel`)**: white bordered container with three panes:
  - **Transactions (`.tx-list`, `.tx-trigger`, `.tx-detail`, `.tx-total-row`)**: 9 expandable button rows with `aria-expanded` and `aria-controls`. Expanded details sit on `--tint` with a shares table in house order and notes from `HUIS.lineNotes`. On viewports under 640px, the split tag moves from the row button into the expanded panel.
  - **Balance (`.balance-table`, `.initial-disc`, `.bar-track`)**: 5 rows inside `.pane-scroll` (which has `position: relative`, so its screen-reader-only header span cannot widen the page). Paid, Share and Balance in Sen 400 tabular figures, state label ("gets back" or "pays"), and zero-centred bar (solid ink right for positive, white with 1px ink edge left for negative). Compact form (`.person-figs`) on phones and between 900px and 1099px: Paid and Share fold into one line under the name ("paid € 186,20, share € 95,58") and the bar is dropped, so the result column is never scrolled out of view.
  - **Settlements (`.settle-heading`, `.settle-detail`, `.settle-list`, `.settle-row`)**: computed sentence, computed small-debts summary, and payment rows with inline `arrow-right` between payer and payee.
- **How it works rows (`.facts-list`, `.fact-row`)**: three text rows separated by 1px ink rules, title left and sentence right on desktop.
- **Rollout columns (`.rollout-grid`, `.rollout-col`, `.rollout-month`)**: three columns on desktop rebuilt dynamically from `HUIS.rollout(view)`.
- **Questions (`.faq-list`, `.faq-item`, `.faq-summary`)**: six native `<details>` items with 44px minimum summary height and rotating `chevron-down`.
- **Footer preview control (`.preview-control`, `.toggle-btn`)**: grouped toggle buttons ("Waiting list" and "Launch day") using `aria-pressed`.

## The data model

All figures, counts, dates, weekdays, money strings and sentences in `index.html` are computed by the self-contained `HUIS` IIFE pasted verbatim between `/* MODEL */` and `/* END MODEL */`. Nothing computed by `HUIS` is typed outside that block.

- **Money**: stored as integer cents and formatted via `Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" })` (Dutch form, e.g. `€ 452,27`, `€ -38,50`, `€ 1.234,50`).
- **Dates**: stored and subtracted as `{ y, m, d }` calendar parts via UTC day numbers, never millisecond diffs, so day counts stay exact across daylight-saving clock changes and time zones.
- **Splitting and rounding (`HUIS.split`)**: largest-remainder method with ties broken in `HOUSE.people` order, so every share is within 1 cent of exact and sums match the line amount.
- **Move-out rule (`HUIS.daysLived`)**: fixed costs (`rule: "fixed"`) weight each member by days lived in the month; equal costs (`rule: "equal"`) exclude anyone after their `leftOn` date. Note: `daysLived` assumes the housemate who moved out lived there from the 1st of the month through `leftOn`.
- **Settlement (`HUIS.settle`)**: exact minimum-payment partition over zero-sum subsets (32 subsets for 5 people), then largest debtor to largest creditor inside each group.
- **Invariants** (kept by the model, and worth re-testing whenever you edit the data): every line's shares sum to the line within one cent of exact; balances sum to zero; the payments applied to the balances leave everyone at zero; the payment count is at most people minus one and equals an independently searched minimum; the move-out weight is exactly the days lived over the days in the month, with no share in any line dated after the move-out; one line is paid by someone with no share in it; money prints in the Dutch form; the weekday matches the date; the day count is the same in every time zone and across a clock change; the poster, the rollout and the success lines never contradict one another in any state; no computed figure or sentence is typed outside the model block.

**How to customise the data** (edit only the data constants at the top of `HUIS`, never the functions):

- **Change the launch date or launch city**: update `LAUNCH` (`cityId` and `iso`).
- **Change the rollout cities**: edit `CITIES` (preserving select order; `offset` sets how many months after the launch city's opening month each city opens; leave `elsewhere` without an `offset`).
- **Change the sample house or month**: edit `HOUSE` (`name`, `month`, `people`, optional `leftOn`) and `LINES` (`date`, `what`, `paidBy`, `cents`, `rule`: `"fixed"`, `"equal"`, or `"with"` with a `with` array). Every total, balance, bar scale, settlement row, line note and the house summary updates automatically.

## The three states and the footer preview control

`HUIS.view(HUIS.localToday(), override)` derives the active state from the visitor's local calendar:

1. **Waiting (before `LAUNCH.iso`)**: date strip shows "Opens in Utrecht on", the formatted date and "in N days" (singular "in 1 day"). Button reads "Get on the list".
2. **Launch (on or after `LAUNCH.iso`)**: date strip shows "Open in Utrecht today" on opening day and "Open in Utrecht" afterwards; once a second city's month is over it counts ("Open in 3 cities"), and once every planned month is over it says "Open in all 5 cities", with the remaining planned cities in the tail (omitted when none is left). The button and the line under it follow the chosen city's status in `HUIS.cityRows(view)`: an open city reads "Start your house" and "No list: this starts your house.", a city still planned (and Elsewhere) reads "Get on the list" and "One email, when your city opens.". After a sign-up in an open city the success line is "Utrecht is open. Your house is ready: send the link."
3. **Preview (via the footer control)**: clicking the state that does not match the real clock shows it with a white `.preview-plate` in the date strip. Previewing "Waiting list" after launch day targets `today + 59` days and shifts the rollout months relative to that previewed date so no city ever opens before Utrecht. Clicking the button matching the real clock clears the preview. Switching states never alters `localStorage` and resets the form to its starting state.

**Form persistence and backend hook**: `submitToList(email, cityId, customCity)` returns a `Promise` resolving to `{ alreadyOnList }`. The demo implementation waits 400ms, rejects when `navigator.onLine === false` (triggering the offline white plate while keeping field values intact), and stores entries in `localStorage` under key `huispot-waitlist` keyed by `HUIS.emailKey(email)` inside a `try/catch` (falling back cleanly if storage is blocked). Replace the body of `submitToList` with a `fetch()` call to connect a real backend without modifying the UI code.

## Responsive behaviour

Measured at 360, 390, 768, 1024, 1440 and 1920px with zero page-level horizontal overflow (`overflow-x: clip` on `body` as a guardrail, never hiding content):

- **360px to 639px (phone)**: fields and button stack vertically; headline uses `clamp(26px, 7.5vw, 32px)` so "Who owes whom" fits on one line down to 360px; date stays at `clamp(20px, 5.5vw, 22px)` (never under 20px, single line down to 360px); launch tail wraps cleanly; ledger panes stack (Transactions, Balance, Settlements); transaction split tags move into the expanded detail; the balance table uses its compact form (Paid and Share under the name, no bar) and never scrolls sideways; How it works rows and rollout columns stack.
- **640px and up**: transaction rows show split tags inline; invite input and copy/share buttons sit in a row.
- **720px and up**: desktop type scale (`clamp(44px, 5.6vw, 80px)` headline, `clamp(26px, 3vw, 40px)` date, 22px lead, 32px section headings); 72px section padding; 2-column How it works rows; 3-column rollout grid; horizontal footer preview bar.
- **900px and up**: `.poster-core` caps at `min(62vw, 900px)` leaving the right third open; form fields and submit button sit in one row (email `1fr`, city up to `200px`, button up to `200px`, with "Which city?" spanning columns 1 and 2 on row 2 when Elsewhere is chosen); ledger switches to two columns (Transactions left, Balance over Settlements right).

## Accessibility

- **Document and landmarks**: `lang="en"`, descriptive `<title>` and `<meta name="description">`, one `<h1>`, `<header>`, `<main>`, named `<section>` regions, and `<footer>`.
- **Skip link**: "Skip to the form" is the first tab stop and jumps directly to `#email`.
- **Keyboard order**: follows visual order top to bottom (skip link, wordmark, email, city, conditional custom city, submit button, privacy link, house ledger triggers and scroll region, rollout link, FAQ summaries, footer links and preview toggles). Nothing inside the date strip is focusable.
- **Form semantics**: visible `<label>` above every input, `novalidate` with custom inline validation on white plates (`role="alert"`), `aria-invalid="true"` and `aria-describedby` linked to the active message, `aria-disabled="true"` (not `disabled`) during submission so focus is never dropped to `<body>`.
- **Focus management**: validation errors move focus to the offending field; offline failures restore the button and return focus to it; success moves focus to the first visible line of `.success-view` (`tabindex="-1"`); "Use another email" restores the form and focuses `#email`.
- **Disclosures and toggles**: native `<details>`/`<summary>` for FAQ, `<button aria-expanded aria-controls>` for transaction rows, `<button aria-pressed>` inside `role="group"` for footer previews.
- **Reduced motion**: all animations, transitions and active shifts sit behind `@media (prefers-reduced-motion: no-preference)`.

## Do and don't

- **Do** compute every amount, date, weekday, day count, summary and settlement sentence from `HUIS`.
- **Do** keep every white surface on the yellow poster bounded by a 1px or 2px ink edge.
- **Do** keep all figures in Sen 400 with `tabular-nums lining-nums` so columns align vertically.
- **Do** keep Unbounded strictly for the wordmark, headline, opening date and rollout month names at 20px or larger.
- **Don't** add a queue position, a signup counter, a ticking clock, confetti or a referral leaderboard.
- **Don't** introduce green or red for balances, a second accent colour on the poster, gradients, glows or shadows.
- **Don't** wrap the house fragment in a phone bezel or add photographs, illustrations or emojis.
- **Don't** name real payment services, banks, card schemes, app stores or rival apps.

## The tells table

| What a generated version of this page contains | What this page does instead |
|---|---|
| "Join 2,318 others", queue numbers, referral ladder | No count of people at all. Specific rule ("Houses come in whole") and specific opening date |
| Flip clock or ticking seconds | Opening date first, then calendar days computed from the visitor's local day. No hours, no seconds |
| Phone bezel with a tilted screenshot | Working HTML ledger window with real rows, balances and minimum payments |
| Mint green or orange money-app palette | Flat yellow field, ink and white only. Nothing else on the poster |
| Confetti on sign-up | Quiet success view with the house rule, invite link and copy/share buttons |
| Centred hero with one floating input | Everything hangs from one left edge; the right third of the field stays empty on desktop |
| Uppercase "COMING SOON" eyebrow or "Early access" pill | Wordmark left, one plain scope line right, headline below |
| Three identical icon cards for "How it works" | Three text rows separated by 1px ink rules, no icons |
| Press logos, testimonials, "Trusted by" strip | None. No claim or number outside the data model |
| Gradient button with glow | Flat ink button with yellow text; hover flips to white with a 2px ink edge |
| Wide display font in paragraphs or small text | Unbounded only for wordmark, headline, date and month names at 20px or above; Sen everywhere else |
| Plausible numbers that do not add up | Single integer-cent model with a list of invariants it must keep (see The data model) |
| Single generic success state | Six states: new, already on the list, Elsewhere, launch day, another city on launch day, and offline failure keeping field input |

## Notes, caveats and placeholders

**Placeholders to replace before production**: the privacy note (`#privacy`) and the business answers in Questions (pricing in "What does it cost?", retention window in "What happens to my email?", and contact address `hello@huispot.example`) are template placeholders only. Replace them with real product policies and have your privacy notice reviewed by qualified counsel; nothing in this template is legal advice. Remove the footer preview control before publishing a live waiting list.

**Not verified**:

- Whether "huispot" is an attested dictionary word in Dutch has not been checked against a Dutch dictionary (it is used here as a transparent Dutch compound of "huis" and "pot").
- February as a moving month for student rooms in Utrecht was noted as background context only and has not been independently verified; the page does not make this claim.
- The placeholder privacy note has not been verified against any jurisdiction's data-protection law.
