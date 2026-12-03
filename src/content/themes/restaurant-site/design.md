---
version: alpha
name: Restaurant Site / Persimmon Hall
description: A 28-seat wood-fire dining room page with no photographs. Deep green field, a cream menu card pinned at a slight angle, and flat cut-paper food shapes in persimmon, leaf, bone and paper.

colors:
  green: "#1F4A36"
  on-green: "#F6EEDC"
  green-deep: "#163627"
  on-green-deep: "#F6EEDC"
  paper: "#F6EEDC"
  on-paper: "#1B1A14"
  ink: "#1B1A14"
  on-ink: "#F6EEDC"
  persimmon: "#F2762E"
  on-persimmon: "#1B1A14"
  leaf: "#8DB36B"
  on-leaf: "#1B1A14"
  bone: "#E9DFC6"
  on-bone: "#1B1A14"
  muted-on-paper: "#5F5A48"
  muted-on-green: "#C8D1BE"
  field-border: "#7F7864"
  rule-on-paper: "#D4CAB0"
  rule-on-green: "#3A6B54"
  error: "#A63414"
  on-error: "#F6EEDC"

typography:
  name:
    fontFamily: "'Young Serif', Georgia, 'Palatino Linotype', serif"
    fontSize: 84px
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: -0.02em
  heading:
    fontFamily: "'Young Serif', Georgia, 'Palatino Linotype', serif"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.015em
  dish:
    fontFamily: "'Young Serif', Georgia, 'Palatino Linotype', serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: 0em
  body:
    fontFamily: "Karla, 'Helvetica Neue', Helvetica, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  price:
    fontFamily: "Karla, 'Helvetica Neue', Helvetica, sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0em
  small:
    fontFamily: "Karla, 'Helvetica Neue', Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em

rounded:
  card: 4px
  control: 4px
  shape: 999px

spacing:
  base: 8px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  card-pad: 40px
  space-8: 64px
  space-9: 88px
  section: 120px
  gutter: 32px
  grid-gap: 24px

layout:
  page-max: 1200px
  columns: 12
  header-height: 68px
  measure: 58ch
  tilt-card: -1.1deg
  tilt-back: 1.5deg
  target-min: 44px
  control-height: 48px
  breakpoint-tablet: 1080px
  breakpoint-mobile: 720px
  breakpoint-small: 420px

motion:
  fast: 150ms
  shift: 240ms
  drift: 11s
  drift-mid: 12s
  drift-slow: 13s
  drift-long: 14s
  ease-paper: "cubic-bezier(0.22, 1, 0.36, 1)"

components:
  button-persimmon:
    backgroundColor: "{colors.persimmon}"
    textColor: "{colors.on-persimmon}"
    typography: "{typography.body}"
    fontWeight: 700
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.space-5}"
  button-persimmon-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.body}"
    fontWeight: 700
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.space-5}"
  button-ink-hover:
    backgroundColor: "{colors.green}"
    textColor: "{colors.on-green}"
  button-outline-paper:
    backgroundColor: transparent
    borderColor: "{colors.ink}"
    textColor: "{colors.on-paper}"
    hoverBackground: "{colors.ink}"
    hoverText: "{colors.on-ink}"
  button-outline-green:
    backgroundColor: transparent
    borderColor: "{colors.paper}"
    textColor: "{colors.on-green}"
    hoverBackground: "{colors.paper}"
    hoverText: "{colors.on-paper}"
  menu-card:
    backgroundColor: "{colors.paper}"
    backingColor: "{colors.bone}"
    textColor: "{colors.on-paper}"
    mutedColor: "{colors.muted-on-paper}"
    dividerColor: "{colors.rule-on-paper}"
    rounded: "{rounded.card}"
    paddingInline: "{spacing.card-pad}"
    rotate: "{layout.tilt-card}"
  menu-tab:
    borderColor: "{colors.field-border}"
    textColor: "{colors.on-paper}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: "{layout.target-min}"
  dish-row:
    nameTypography: "{typography.dish}"
    priceTypography: "{typography.price}"
    dividerColor: "{colors.rule-on-paper}"
    paddingBlock: "{spacing.space-2}"
  party-stepper:
    backgroundColor: "{colors.paper}"
    borderColor: "{colors.ink}"
    textColor: "{colors.on-paper}"
    disabledBackground: "{colors.bone}"
    buttonSize: "{layout.target-min}"
    rounded: "{rounded.control}"
  day-tile:
    backgroundColor: "{colors.paper}"
    borderColor: "{colors.field-border}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    closedBackground: "{colors.bone}"
    closedBorderStyle: dashed
    rounded: "{rounded.control}"
    minHeight: 82px
  time-slot:
    backgroundColor: "{colors.paper}"
    borderColor: "{colors.field-border}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    fullBackground: "{colors.bone}"
    fullBorderStyle: dashed
    rounded: "{rounded.control}"
    minHeight: 50px
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    borderColor: "{colors.field-border}"
    errorBorderColor: "{colors.error}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
  reservation-slip:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.on-bone}"
    mutedColor: "{colors.muted-on-paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.space-5}"
  hours-row-today:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    badgeBackground: "{colors.persimmon}"
    badgeText: "{colors.on-persimmon}"
    rounded: "{rounded.card}"
  groups-strip:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.on-bone}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  focus-ring:
    colorOnGreen: "{colors.paper}"
    colorOnLight: "{colors.ink}"
    width: 2px
    offset: 2px
---

# design.md: Restaurant Site / Persimmon Hall

> This file is the source of truth for the theme. YAML tokens are normative and match the `:root` custom properties in `index.html`. The prose explains why each decision exists so an agent rebuilding Persimmon Hall in React, Vue or another stack preserves the character and not only the hex codes.

## Overview and intent

Persimmon Hall is a 28-seat neighbourhood dining room by Chef Inés Aldecoa (twenty seats at six oak tables, eight stools at the counter, which are kept for walk-ins), cooking vegetables and fish over oak and applewood. Open Thursday to Monday for dinner from 17:30, and Saturday and Sunday for lunch from 12:00. Closed Tuesday and Wednesday.

Most restaurant websites bury the menu behind three clicks and lead with a darkened mood photograph. Persimmon Hall turns that around: **tonight's menu is the hero**, printed on a cream paper card and pinned straight onto a deep green wall. There are no photographs anywhere on the page. Every visual element is flat cut paper: an orange persimmon with its four-leaf calyx, a whole wood-roasted fish, a cut lemon half, a leek with fanned green blades and a stoneware bowl, rotated a few degrees and overlapped like a studio collage.

**Personality**: warm, tactile, unfussy, seasonal. Like a printed dinner card handed across an oak counter, never a luxury hotel brochure.

### What must survive a rebuild

1. **Zero photography.** Food, place and atmosphere are carried by flat cut-paper SVG shapes in the theme's four paper colours (`persimmon`, `leaf`, `paper`, `bone`) with crisp `ink` details and zero drop shadows or gradients.
2. **Tonight's menu is pinned in the first viewport.** A guest landing at 1440x900 sees the restaurant name, today's opening status, the "Book a table" button, and the complete Dinner menu card with overlapping cut-paper persimmon and lemon shapes without scrolling.
3. **One real booking flow with honest constraints.** Party size 1 to 8, seven days starting Thursday 3 December 2026 with Tuesday 8 and Wednesday 9 closed and unselectable, lunch slots appearing only on Saturday and Sunday, realistic full dinner/lunch times, inline validation, and a confirmation card with an edit path that preserves every choice.
4. **Right-aligned tabular prices without dotted leaders.** Dish names sit in Young Serif with one-line Karla descriptions left; prices align cleanly in a right-hand column with `tabular-nums`. Dotted leaders belong to another theme in the collection and are intentionally absent here.
5. **Cut-paper depth, never CSS shadows.** Layering comes from flat colour planes, a bone backing sheet peeking askew behind cream cards, and gentle angles.

### Page order

1. Quiet 68px header (cut-paper persimmon mark + wordmark left, five section links right).
2. Hero on deep green: name, tagline, tonight's opening status, "Book a table" button and hearth note in 5 columns; tonight's pinned menu card with Dinner, Lunch and Drinks tabs and overlapping cut-paper shapes in 7 columns.
3. Booking sheet on cream paper: party size stepper, 7-day strip, dynamic time grids, guest details, live bone summary slip, and confirmation view.
4. The room: three short paragraphs and three plain facts beside a large five-piece cut-paper still life directly on the green field.
5. Hours and Find us: weekly hours table with Thursday marked as today in a cream cut-paper strip, beside the address and a cut-paper street plan of Old Harbour.
6. Larger groups: a bone paper strip describing the 9 to 14 shared table supper with a direct email action.
7. Footer on deep green.

## Colour

Every text and control-border pair is measured against WCAG 2.1 AA (4.5:1 normal text, 3:1 large text and UI boundaries).

| Token | Hex | Role | Measured contrast |
|---|---|---|---|
| `green` | `#1F4A36` | Page field ground | Base surface |
| `on-green` | `#F6EEDC` | Primary text and focus rings on green | 8.7:1 on `green` |
| `muted-on-green` | `#C8D1BE` | Secondary copy, captions and closed hours on green | 6.4:1 on `green` |
| `green-deep` | `#163627` | Collage paper mat, harbour basin water, mobile nav panel | `on-green` 11.4:1, `muted-on-green` 8.4:1 |
| `paper` | `#F6EEDC` | Pinned menu card, booking sheet, today's hours strip, map blocks | Base light surface |
| `on-paper` / `ink` | `#1B1A14` | Primary text on paper/bone, selected controls, stem/grill details | 15.1:1 on `paper`, 13.1:1 on `bone` |
| `on-ink` | `#F6EEDC` | Text on dark ink buttons, active tabs and selected booking tiles | 15.1:1 on `ink` |
| `bone` | `#E9DFC6` | Backing paper sheets, reservation slip, disabled tiles, groups strip, bowl and fish | `on-bone` (`#1B1A14`) 13.1:1 |
| `muted-on-paper` | `#5F5A48` | Dish descriptions, hints, disabled labels on paper and bone | 6.0:1 on `paper`, 5.2:1 on `bone` |
| `persimmon` | `#F2762E` | Primary hero CTA fill, persimmon fruit paper, pin, Today tag | `on-persimmon` (`#1B1A14`) 6.1:1; 3.5:1 on `green` |
| `leaf` | `#8DB36B` | Four-leaf calyx, leek blades, fish fins, park patch, status rule | `on-leaf` (`#1B1A14`) 7.3:1; 4.2:1 on `green` |
| `field-border` | `#7F7864` | Control outlines on paper and bone | 3.8:1 on `paper`, 3.3:1 on `bone` |
| `rule-on-paper` | `#D4CAB0` | Decorative dish row dividers on paper | Decorative only |
| `rule-on-green` | `#3A6B54` | Decorative section, table and footer hairlines on green | Decorative only |
| `error` | `#A63414` | Inline validation text and invalid field borders on paper/bone | 5.8:1 on `paper`, 5.1:1 on `bone` |

How colour is spent:

- **Persimmon orange is a paper fill, never small text.** Against `green` it measures 3.5:1 and against `paper` 2.45:1, so it is never used for small body text. Text sitting on `persimmon` is always `ink` (`#1B1A14`, 6.1:1).
- **Validation red stays in the persimmon hue.** `error` (`#A63414`) is a darkened burnt persimmon rather than a cold system red, reaching 5.8:1 on `paper` and 5.1:1 on `bone`.
- **Two light papers do distinct jobs.** `paper` (`#F6EEDC`) holds active content (tonight's menu, the booking form, today's row). `bone` (`#E9DFC6`) holds backing sheets, read-only summaries, closed/full slots, and the secondary groups strip.

## Typography

Two Google Fonts loaded in a single stylesheet request with `display=swap`:

`https://fonts.googleapis.com/css2?family=Karla:ital,wght@0,400..700;1,400..700&family=Young+Serif&display=swap`

- **Young Serif** (weight 400 only; never request additional weights from Google Fonts) carries the restaurant name, section headings, menu date, dish names, day numbers and confirmation sentence. Its soft, heavy ball terminals and rounded wedge serifs echo hand-cut paper curves.
- **Karla** (weights 400, 600, 700) carries dish descriptions, prices, form controls, hours, map labels and body paragraphs. Clean humanist proportions keep dense menus and form controls effortless to scan.
- **Tabular numerals (`font-variant-numeric: tabular-nums`)** are applied strictly where digits stack vertically or align in grids: menu prices, booking day numbers, booking time slots, the hours table and phone/reference figures. Standalone display figures such as "28 seats" stay proportional.
- **No uppercase tracked eyebrow labels.** Headings stand on their own in sentence case; dates and short notes sit beside or beneath them in Karla.
- **Measure**: running prose never exceeds 58 characters per line (`--measure: 58ch`).

## Layout and grid

- **Container**: 12-column CSS Grid capped at `1200px`, `24px` column gaps, `32px` side gutters on desktop (`24px` at 1080px, `16px` at 720px and below).
- **Vertical rhythm**: 8px base unit (`--space-base: 8px`), `40px` card horizontal padding (`--space-card-pad`), `120px` between major sections (`--space-section`).
- **Hero proportion**: 5 columns left on deep green, 7 columns right for the pinned menu card. Calibrated vertical spacing (`68px` header, `24px` hero top padding, `44px` menu tabs, `8px` dish vertical padding, single-line card footer) keeps the top header hairline clear of the persimmon stem and pin while ensuring all nine Dinner dishes, the card footer, the bone backing sheet, and both overlapping cut-paper corner shapes sit completely inside a 1440x900 viewport with balanced green margin above and below.
- **Overflow guard**: `overflow-x: clip` on `body` and `.hero` prevents tilted cards and overlapping cut-paper SVGs from ever producing horizontal scrollbars while preserving normal scroll behaviour.

## Elevation and borders

There are **zero box-shadows, zero blurs and zero gradients**. Depth is constructed with physical paper logic:

1. **Flat paper on colour**: cream (`#F6EEDC`) and bone (`#E9DFC6`) surfaces lift cleanly off the `#1F4A36` field through luminance contrast alone.
2. **Stacked backing sheets**: a `bone` pseudo-element tucked slightly askew (`1.5deg` behind the menu card, `0.7deg` behind the booking sheet) signals stacked printed stock.
3. **Corner overlap**: cut-paper SVG shapes sit at a higher `z-index` than the cards so they physically cross the paper boundary into the green wall, with dedicated header/footer padding keeping text clear of the overlap.
4. **Crisp rules**: `2px` ink rules divide major card headers (under menu tabs and booking header); `1px` `rule-on-paper` hairlines separate dishes; `1.5px` `field-border` outlines define interactive controls.

## Shape

- **Cards and strips (`4px`)**: subtle corner softening that reads as trimmed heavy card stock, never puffy or rounded.
- **Controls (`4px`)**: buttons, menu tabs, day tiles, time slots, inputs and the Today badge all share `4px` so every interactive control belongs to one family.
- **Pins and dots (`999px`)**: full circles are reserved for the menu pin fastener and tiny organic cut-paper details (fish eye, seeds).
- **Cut-paper SVGs**: built from unstroked flat polygons and gently asymmetrical Bezier silhouettes (the only strokes are the street plan's north arrow and two water lines). The hero persimmon, lemon half, booking leek, room still life (persimmon, whole fish, lemon half, leek, stoneware bowl) and Old Harbour street plan are all original inline SVGs reading CSS custom properties directly (`fill="var(--persimmon)"`), so re-theming `:root` recolours the artwork automatically.

## Motion

Motion is restrained to the physics of pinned paper:

- **Ambient drift**: the overlapping hero persimmon, hero lemon, booking leek and two pieces in the room still life perform a slow, 11 to 14 second micro-drift of `2px` to `3px` and `~1deg`. They start at `0` so the page arrives finished at load and in the 600ms thumbnail capture.
- **Control feedback**: colour and border transitions run at `150ms` (`--dur-fast`) on `cubic-bezier(0.22, 1, 0.36, 1)`. Buttons depress `1px` on `:active`.
- **Menu panel swap**: a brief `150ms` opacity settle (`0.4` to `1`).
- **Reduced motion (`prefers-reduced-motion: reduce`)**: all drift animations stop, smooth scrolling disables, and every transition snaps instantaneously.

## Components

### Header and mobile navigation

68px tall, separated from the hero by a `1px` `rule-on-green` hairline. Left holds the 24px cut-paper persimmon mark and Young Serif wordmark. Right holds five in-page links (`Tonight's menu`, `Book a table`, `The room`, `Hours & place`, `Larger groups`) with a `2px` persimmon underline on hover and `aria-current="location"` updated on navigation. Below 720px the links fold into a `Menu` / `Close` toggle button opening a full-width `green-deep` panel that dismisses on link click, outside click or `Escape`.

### Pinned menu card and tabs

Cream `paper` card tilted `-1.1deg` over a `+1.5deg` `bone` backing sheet, pinned at top centre (`50%`) by a persimmon circle with an ink dot, and overlapped at top-right by the cut-paper persimmon and bottom-left by the lemon half on a leek blade with dedicated header and footer clearance at every breakpoint. Switching to the `Lunch` tab updates the card heading to `Sat 5 & Sun 6 December` so the date stays truthful to weekend lunch service.

- **Tabs**: WAI-ARIA `role="tablist"` (`Dinner`, `Lunch`, `Drinks`) with `44px` minimum height at every viewport, roving `tabindex` and `ArrowLeft`, `ArrowRight`, `Home`, `End` keyboard support.
  - Default: transparent, `1.5px` `field-border`, ink text.
  - Hover: `bone` fill, `ink` border.
  - Selected (`aria-selected="true"`): solid `ink` fill, `on-ink` text.
  - Focus: `2px` solid `ink` ring, `2px` offset.
- **Dish rows**: two-column grid (`minmax(0, 1fr) auto`), Young Serif dish name over muted one-line description left, bold tabular price right, `8px` vertical padding and `1px` `rule-on-paper` bottom divider. No dotted leaders.

### Booking form, summary slip and confirmation card

Single-state vanilla JS flow on a `paper` sheet:

1. **Party size stepper (`1` to `8`)**: `44x44px` minus and plus buttons flanking a tabular readout (`2 guests`, singular `1 guest`). Boundary buttons disable with `bone` background and muted text. At 7 or 8 guests the helper line notes seating at joined oak tables by the hearth.
2. **7-day strip**: `role="radiogroup"` starting Thursday 3 December 2026 through Wednesday 9 December.
   - Open days: `paper` fill, `field-border` outline; selected flips to `ink` fill with `on-ink` text.
   - Closed days (Tuesday 8 and Wednesday 9): `disabled`, `bone` fill, dashed `field-border`, explicitly labelled `Closed`, skipped by arrow keys.
3. **Time grid**: Lunch (`12:00` to `14:30`, 6 slots in a 6-column desktop / 3-column mobile grid) mounts **only** when Saturday 5 or Sunday 6 December is active; Dinner (`17:30` to `21:30`, 9 slots) renders on every open day. Both grids link `#err-time` via `aria-describedby` and frame `.time-groups` in a `2px` `error` border if submitted with no time selected.
   - Open slot: `paper` fill, tabular time.
   - Selected slot: `ink` fill, `on-ink` text.
   - Full slot: `disabled`, `bone` fill, dashed border, explicit `Full` sub-label, skipped by arrow keys.
   - Switching from a weekend lunch time to a weekday (or to a day where the chosen time is full) clears the time selection and announces why in a polite live region.
4. **Guest details and validation**: `Name` (required, minimum 2 characters), `Phone number` (required, digits/spaces/plus/hyphens, minimum 7 digits), `Allergies or seating preference` (optional). Submitting invalid fields displays a `role="alert"` error banner, marks invalid fields with `aria-invalid="true"` and `2px` `error` borders, prints inline messages linked via `aria-describedby`, and focuses the first invalid control.
5. **Live reservation slip**: sticky `bone` sidebar on desktop (`position: sticky; top: 24px`, static below 1080px) continuously repeating the live sentence (`Table for 2, Thursday 3 December, 20:00`), service facts, hold policy and walk-in counter note.
6. **Confirmation card**: replaces the form on valid submit, focuses its Young Serif heading (`Table for 2, Saturday 5 December, 19:30`), prints a deterministic reference code (`PH-0512-1930`) beside a cut-paper persimmon seal, lists booked details, and offers **Edit reservation** (returns to the form with every choice intact) and **Book another table** (resets to defaults).

### Hours table and cut-paper street plan

- **Hours table**: semantic `<table>` using `border-collapse: separate; border-spacing: 0` so Thursday's highlighted `paper` row renders crisp `4px` outer corners. Thursday carries `aria-current="date"` and a `persimmon` `Today` badge. No em dashes: closed services read `No lunch` or `Closed`.
- **Street plan**: inline SVG on `green` and `green-deep` showing cut-paper `bone` and `paper` harbour blocks, `Orchard Yard` in `leaf`, `Timber Bridge`, `Harbour Stn (5 min walk)`, and a cut-paper persimmon pin at `18 Rope Walk` with an `ink` label tag.

### Larger groups strip

Full-width `bone` cut-paper band (`40px` padding) with one concise paragraph on the 9 to 14 guest shared supper, a primary `ink` `mailto:` button (`groups@persimmonhall.example`), and a compact cut-paper bowl and persimmon motif on the right.

## Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| `1081px` to `1440px` | 12-column hero (5 copy + hearth note stacked on the left, 7 tilted menu card spanning both rows on the right), 8+4 booking grid with sticky reservation slip and 6-column lunch grid, 5+7 room and collage split, 6+6 hours and street plan, 8+4 groups strip. |
| `721px` to `1080px` | Purposeful tablet composition with `24px` gutters: compact horizontal header nav, 2-column hero header band (title and tagline left, opening status and actions right) pulling the `-0.9deg` menu card higher with `76px` bottom-left lemon clearance, 2-column hearth note below the card, 7-column day strip, 6-column lunch grid, static reservation slip, 3-column room facts capped to `50ch`, left-aligned collage caption, 8+4 groups strip and 3-column footer. |
| `421px` to `720px` | Header nav folds into a `Menu` toggle button; hearth note sits below the menu card so tonight's menu starts inside the mobile viewport; menu card straightens to `0deg` with the persimmon (`90px`) and lemon (`80px`) clear of card text; day strip uses 4 columns with Thursday spanning 2 columns (zero orphans) and time grids use 3 columns; form inputs, confirmation summary, room facts, groups strip (with centred `156px` bowl motif) and footer stack to 1 column; footer links expand to `44px` touch targets. |
| `360px` to `420px` | Day strip places Thursday full width horizontally above a 2x3 grid of the remaining six days (zero orphans); hours table tightens padding and stacks the `Today` tag under `Thursday`; zero horizontal overflow at `360px`. |

## Accessibility

- **Landmarks and headings**: one `<header>`, `<nav>`, `<main>`, `<footer>`, skip link to `#main-content`, and exactly one `<h1>` (`Persimmon Hall`).
- **Keyboard operation**: every control works with keyboard alone. Menu tabs, the 7-day strip and both time grids implement arrow-key navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) with one tab stop each, and skip disabled closed/full options. Each menu tab panel carries `tabindex="0"` (it holds no focusable content), so Tab moves from the tablist into the dishes, as the WAI-ARIA tabs pattern asks.
- **Focus rings**: `2px solid` with `2px` offset everywhere (`paper` on green surfaces at 8.7:1, `ink` on paper and bone at 15.1:1 and 13.1:1). The persimmon button and the skip link sit on green, so their ring is `paper` and reads against the green in the 2px gap. Headings that only receive programmatic focus (the booking title after Edit, the confirmation sentence) draw no ring.
- **Non-colour status cues**: closed days explicitly state `Closed` with dashed borders; full times explicitly state `Full` with dashed borders; today's row explicitly carries the `Today` tag; form errors combine `2px` burnt-persimmon borders with explicit text messages.
- **Assistive announcements**: polite `aria-live` regions announce menu tab switches (`#menu-live`) and booking updates (`#booking-live`, without duplicating speech on `#guests-value`); form validation summary uses `role="alert"`. Decorative SVGs carry `aria-hidden="true"`, while the room collage and street plan carry `role="img"` with `<title>` and `<desc>`.
- **Touch targets**: primary controls, buttons, menu tabs, inputs, day tiles and time slots meet or exceed `44px` height across desktop, tablet and mobile (footer links also expand to `44px` at `720px` and below).

## Do and don't

- **Do** keep the hero focused on tonight's menu card, rotated slightly with overlapping cut-paper food shapes visible on both desktop and mobile.
- **Do** build all food and place imagery from flat, unshaded cut-paper SVG polygons using the `:root` palette tokens.
- **Do** show Lunch times in the booking flow only when Saturday or Sunday is selected, and keep Tuesday and Wednesday marked closed and unselectable.
- **Do** use tabular numerals on prices, booking times and the hours table, and proportional numerals on display text.
- **Do** preserve every user choice when clicking "Edit reservation" from the confirmation card.
- **Don't** add photographs, stock food imagery, page-wide paper grain textures, gradients or CSS `box-shadow` elevation.
- **Don't** add dotted leaders between dish names and prices; right-hand tabular alignment and hairline dividers carry the menu rhythm.
- **Don't** use `persimmon` (`#F2762E`) for small text on `green` or `paper`; reserve it for paper fills, buttons with `ink` text, and large decorative shapes.
- **Don't** add tiny uppercase tracked eyebrow labels above section headings or use em dashes in visible copy.
- **Don't** import external icon sets; the theme uses zero external icons, relying strictly on its own cut-paper shapes and typographic marks.
