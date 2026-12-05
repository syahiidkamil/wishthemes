---
version: alpha
name: "Cheese Shop Checkout / Brine & Bloom"
description: "Cart drawer, one-page checkout and order confirmation for Brine & Bloom, an invented cheesemonger in Thornbury, Melbourne. Warm cream ground, white surfaces, tinted straw summary column, deep ink, one wax red accent, Bitter slab headings and prices paired with Alegreya Sans."

colors:
  ground: "#FAF6EE"
  on-ground: "#231A14"
  surface: "#FFFFFF"
  on-surface: "#231A14"
  surface-2: "#F2ECDF"
  on-surface-2: "#231A14"
  straw: "#EFE3C8"
  on-straw: "#231A14"
  ink: "#231A14"
  on-ink: "#FAF6EE"
  ink-2: "#4B4036"
  ink-3: "#6A5F55"
  line: "#E3DACB"
  line-strong: "#8C8174"
  accent: "#8E2B26"
  wax: "#8E2B26"
  wax-hover: "#772320"
  on-wax: "#FFFFFF"
  scrim: "rgba(35, 26, 20, 0.5)"

typography:
  counter:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "clamp(32px, 4vw, 44px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  h1:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  h1-desktop:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  statement:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "clamp(28px, 3.2vw, 40px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  total:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  drawer:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  section:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.015em
  line:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  body:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  label:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0em
  caption:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  button:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0em

rounded:
  none: 0px
  control: 6px
  card: 10px
  full: 999px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 20px
  s-6: 24px
  s-8: 32px
  s-10: 40px
  s-12: 48px
  s-16: 64px
  gutter: "clamp(16px, 4vw, 48px)"

layout:
  bar-h: 36px
  header-h: 72px
  checkout-header-h: 64px
  drawer-w: 460px
  col-left: 600px
  col-right: 400px
  counter-max: 1200px
  breakpoint-stack: 959px
  breakpoint-tablet: 767px
  breakpoint-phone: 640px
  breakpoint-drawer-full: 480px

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  dur-drawer: 240ms
  dur-scrim: 200ms
  dur-fast: 150ms
  dur-submit: 600ms
  photo-grade: "saturate(0.92) contrast(1.03)"

shadow:
  drawer: "-24px 0 48px -24px rgba(35, 26, 20, 0.35)"

components:
  announcement-bar:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    height: "{layout.bar-h}"
    typography: "{typography.caption}"
  header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    height: "{layout.header-h}"
  checkout-header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    height: "{layout.checkout-header-h}"
  button-primary:
    backgroundColor: "{colors.wax}"
    textColor: "{colors.on-wax}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.wax-hover}"
  button-place:
    backgroundColor: "{colors.wax}"
    textColor: "{colors.on-wax}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: 56px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.control}"
    height: 44px
  text-link:
    textColor: "{colors.wax}"
    hoverColor: "{colors.wax-hover}"
    typography: "{typography.label}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    focusBorderColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 48px
  radio-card:
    backgroundColor: "{colors.surface}"
    selectedBackgroundColor: "{colors.straw}"
    borderColor: "{colors.line-strong}"
    selectedBorderColor: "{colors.ink}"
    rounded: "{rounded.card}"
  cut-pill:
    backgroundColor: "{colors.surface}"
    selectedBackgroundColor: "{colors.straw}"
    borderColor: "{colors.line-strong}"
    selectedBorderColor: "{colors.ink}"
    rounded: "{rounded.control}"
  stepper:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.control}"
    height: 32px
    mobileHeight: 44px
  day-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    minHeight: 92px
  day-card-selected:
    backgroundColor: "{colors.straw}"
    borderColor: "{colors.ink}"
    textColor: "{colors.ink}"
  day-card-refused:
    backgroundColor: "transparent"
    borderColor: "{colors.line-strong}"
    borderStyle: dashed
    textColor: "{colors.ink-3}"
  error-summary:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    ruleColor: "{colors.wax}"
    ruleWidth: 3px
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  error-message:
    ruleColor: "{colors.wax}"
    ruleWidth: 3px
    textColor: "{colors.ink}"
  drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    width: "{layout.drawer-w}"
    rounded: "{rounded.none}"
    shadow: "{shadow.drawer}"
    backdrop: "{colors.scrim}"
  summary-column:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.on-surface-2}"
    borderColor: "{colors.line}"
    contentWidth: "{layout.col-right}"
  summary-list-row:
    borderColor: "{colors.line}"
    keyColor: "{colors.ink}"
    valueColor: "{colors.ink-2}"
    actionColor: "{colors.wax}"
  totals-block:
    borderColor: "{colors.line}"
    totalTypography: "{typography.total}"
    audTagColor: "{colors.ink-3}"
  code-field:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.control}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# Cheese Shop Checkout / Brine & Bloom

## Overview and intent

Brine & Bloom (`brineandbloom.example`) is an invented cheesemonger in Thornbury, Melbourne, selling cheese by the cut alongside boards, knives and emailed gift cards, and delivering chilled across Victoria. The theme covers the complete purchase flow in a single self-contained HTML file with three hash routes (`#cart`, `#checkout`, `#confirmation`), all reading from one shared cart and one rules model (`MODEL`).

The customer moment is Wednesday 9 December 2026 at 18:40 AEDT, hosting guests on Saturday 12 December. The questions the interface answers, in order: will it arrive cold, will it be here before Saturday, what is the total, and why does GST apply to only two of five lines.

The visual register is plain and calm: conventional checkout anatomy grounded in real stores, differentiated by specific trade rules rather than decoration. On load (`#cart`), the cart drawer opens over a typographic cheese counter price board with no hero photograph. Checkout stays on one page with four open sections (Contact, Delivery, Payment, Check your order) beside a full-height tinted straw summary column. Confirmation states the arrival day as the page's single large line and lists what happens next with computed dates.

## Colour

The palette pairs a warm cream ground (`#FAF6EE`) with crisp white surfaces (`#FFFFFF`), a pale straw tint (`#F2ECDF`) for the announcement bar, delivery block and summary column, and a slightly deeper straw (`#EFE3C8`) for selected cards. All body and interface text sits in warm brown-black ink (`#231A14`, `#4B4036`, `#6A5F55`).

**Wax red (`#8E2B26`) restraint rule.** Wax red is the colour of a cheese's wax dip and a cheesemonger's price tag. `accent` in the front matter is the same value under the name tools look for; the page itself uses `--wax`. Because red also competes with form error colours, this theme restricts `--wax` to four roles only: the primary button (`--wax` fill, `--wax-hover` `#772320`, `--on-wax` `#FFFFFF`), inline text links, the wordmark, and the 3px left rule beside an error message or error summary. Red is never a text colour for errors and never a background fill except on the main submit or checkout button. Errors are set in `--ink` with an ink warning icon, a 2px ink field edge, and the 3px wax rule.

**Control edges vs decorative lines.** `--line` (`#E3DACB`) is decorative only (hairlines between rows, header bottom borders, column dividers). Interactive controls (inputs, selects, day cards, radio cards, steppers, size pills, secondary buttons) always use `--line-strong` (`#8C8174`), which meets the 3:1 WCAG non-text contrast floor on every ground.

### Measured contrast table (WCAG 2.x)

| Pair | Ratio | Notes |
|---|---|---|
| `--ink` (`#231A14`) on `--ground` (`#FAF6EE`) | 15.85:1 | Page headings, primary copy, focus ring |
| `--ink` (`#231A14`) on `--surface` (`#FFFFFF`) | 17.08:1 | Drawer, inputs, cards, error text |
| `--ink` (`#231A14`) on `--surface-2` (`#F2ECDF`) | 14.51:1 | Announcement bar, summary column, delivery block |
| `--ink` (`#231A14`) on `--straw` (`#EFE3C8`) | 13.42:1 | Selected day card, selected radio card |
| `--ink-2` (`#4B4036`) on `--ground` (`#FAF6EE`) | 9.34:1 | Secondary text |
| `--ink-2` (`#4B4036`) on `--surface-2` (`#F2ECDF`) | 8.55:1 | Summary metadata, delivery estimate |
| `--ink-3` (`#6A5F55`) on `--ground` (`#FAF6EE`) | 5.76:1 | Labels, captions, refused-day reasons |
| `--ink-3` (`#6A5F55`) on `--surface` (`#FFFFFF`) | 6.21:1 | Captions inside drawer and inputs |
| `--ink-3` (`#6A5F55`) on `--surface-2` (`#F2ECDF`) | 5.28:1 | Captions in summary and bank details |
| `--ink-3` (`#6A5F55`) on `--straw` (`#EFE3C8`) | 4.88:1 | Subtle captions on straw |
| `--wax` (`#8E2B26`) on `--ground` (`#FAF6EE`) | 7.72:1 | Wordmark, links on ground |
| `--wax` (`#8E2B26`) on `--surface` (`#FFFFFF`) | 8.32:1 | Links in drawer |
| `--wax` (`#8E2B26`) on `--surface-2` (`#F2ECDF`) | 7.07:1 | Links in summary column |
| `--wax` (`#8E2B26`) on `--straw` (`#EFE3C8`) | 6.53:1 | Links on straw |
| `--on-wax` (`#FFFFFF`) on `--wax` (`#8E2B26`) | 8.32:1 | Primary Checkout and Place order buttons |
| `--on-wax` (`#FFFFFF`) on `--wax-hover` (`#772320`) | 10.27:1 | Primary button hover state |
| `--ground` (`#FAF6EE`) on `--ink` (`#231A14`) | 15.85:1 | Skip link, checkbox tick |
| `--line-strong` (`#8C8174`) on `--ground` (`#FAF6EE`) | 3.54:1 | Control edges (non-text floor 3:1) |
| `--line-strong` (`#8C8174`) on `--surface` (`#FFFFFF`) | 3.81:1 | Control edges in drawer and inputs |
| `--line-strong` (`#8C8174`) on `--surface-2` (`#F2ECDF`) | 3.24:1 | Control edges in summary and delivery block |

## Typography

Two families loaded through a single Google Fonts `<link>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700&family=Bitter:wght@400;600;700&display=swap" rel="stylesheet">
```

- **Bitter** (`Bitter, Georgia, serif`): slab serif for headings, the wordmark (700), product names, prices (600) and order totals (400). Setting totals at regular weight 400 keeps the larger 28px digits visually aligned with the rows above instead of shouting.
- **Alegreya Sans** (`"Alegreya Sans", ui-sans-serif, system-ui, sans-serif`): humanist sans-serif for body copy (17px/1.5/400), form inputs (17px), labels (16px/500), captions (14px/1.4) and primary buttons (17px/700).

**Tabular figures requirement.** Both Bitter and Alegreya Sans ship with proportional figures by default (Bitter's default digit spread is 23.5 units at a 100px size). Both families support aligned tabular lining numerals across regular and bold weights when requested. Always set `font-variant-numeric: tabular-nums lining-nums` on `body`, as well as on inputs, tables, prices, totals and the day grid, so currency columns, weights and dates never jitter.

The custom properties are `--font-display` (Bitter) and `--font-body` (Alegreya Sans) and the sizes `--t-counter`, `--t-h1`, `--t-statement`, `--t-total`, `--t-section`, `--t-wordmark`, `--t-line`, `--t-body`, `--t-label` and `--t-caption`, which are the `typography` entries above.

All headings and labels use sentence case. Dates format as `Fri 11 Dec` (short) and `Friday 11 December` (long); times as `1 pm`, `5 pm`; currency as `$1,234.50`, with the currency said once in the line under the order total (`Prices in AUD. Includes GST of $6.61`) and no tag beside the figure.

## Layout

- **View 1 (`#cart`):** A 36px straw announcement bar (`--surface-2`, ink text, 1px `--line` below) sits above a 72px header with the wordmark, four section jump links (`Cheese`, `Boards and knives`, `Gift cards`, `Visit`) and a bordered `Cart (5)` button. Behind the open 460px right drawer sits the typographic cheese counter (max content column 780px inside a 1200px container, left-aligned so it remains legible beside the drawer at 1440px).
- **View 2 (`#checkout`):** Distraction-free 64px header with the wordmark left (returns to counter) and `Back to cart` right (reopens drawer). No main navigation, search or cart icon. Below the header, a two-column split runs full viewport height: the left form column sits on `--ground` with 600px max content width aligned toward the centre, and the right summary column fills `--surface-2` to the right viewport edge with a 1px `--line` divider and a `position: sticky; top: 0` inner panel (400px content width).
- **View 3 (`#confirmation`):** Reuses the 64px header (wordmark left, `Back to the counter` right) and the two-column grid. Left shows `Thank you, Wren.` with no check mark (an unpaid order is not done), the order number and what happens to the receipt, the large 40px arrival statement, the dated `What happens next` list, cheese care note and delivery recap. Right shows the read-only straw summary column built from the order snapshot.

## Elevation and borders

The interface is flat. Surfaces separate by tint (`--ground`, `--surface`, `--surface-2`, `--straw`) and hairline borders (`1px solid var(--line)`). Interactive edges use `1px solid var(--line-strong)` and step up to a 2px `--ink` border (implemented with `border-color: var(--ink)` plus `box-shadow: inset 0 0 0 1px var(--ink)` to avoid layout shift) when selected, focused or invalid.

There is **one shadow** in the entire system, on the cart drawer only:

```css
--shadow-drawer: -24px 0 48px -24px rgba(35, 26, 20, 0.35);
```

## Shape

- **0px (`--r-none`):** The cart drawer panel is flush and square-cornered against the viewport edge.
- **6px (`--r-control`):** Inputs, selects, buttons, thumbnails (88px and 64px), cut pills, steppers, the discount code field and the error summary box.
- **10px (`--r-card`):** Day cards, delivery and payment radio cards, collection and bank transfer panels, care note.
- **999px (`--r-full`):** Radio indicator dots only.

## Motion

Motion is quiet and functional:

- **Drawer:** Slides horizontally over `240ms` (`--dur-drawer`) with `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`.
- **Scrim:** Fades opacity over `200ms` (`--dur-scrim`).
- **Instant state updates:** Selecting a day card shows its check icon with no animation. Updating totals, switching postcodes, changing cuts and updating the live promise line happen immediately with no counting or fade transitions.
- **Order submission:** The Place order button enters a `Placing order` busy state (`aria-busy="true"`) for `600ms` (`--dur-submit`) before routing to `#confirmation`.
- **No scroll reveals:** the price list is the page, so every counter group is in the document from the start and nothing fades in on scroll. Nothing loops.
- **Reduced motion:** Under `@media (prefers-reduced-motion: reduce)`, all animations and transitions drop to `0.01ms`.

## Imagery

Five prepared CC0 photographs (480x480 WebP) live flat in the theme folder; full credits are in `PHOTOS.md`. No other `<img>` elements, no CSS `background-image` rules and no external images are used. Photographs never appear in the counter list, and each view renders its own list exclusively so no photograph appears twice in any view.

### Shot list

| Slot | File | Native size | Rendered sizes | Subject |
|---|---|---|---|---|
| Snowgum (bloomy rind) | `photo-bloomy.webp` | 480x480 | 88px drawer, 64px summary and confirmation | White bloomy-rind round on a worn wooden slab |
| Ochre Vein (blue) | `photo-blue.webp` | 480x480 | 88px drawer, 64px summary and confirmation | Blue-veined wedge stacked on a natural-rind blue wheel |
| Old Tallow (hard natural rind) | `photo-tomme.webp` | 480x480 | 88px drawer, 64px summary and confirmation | Two natural-rind hard rounds, one cut, on pale stone |
| Bamboo board | `photo-board.webp` | 480x480 | 88px drawer, 64px summary and confirmation | Bamboo board with a handle slot on dark wood |
| Hard-cheese knife | `photo-knife.webp` | 480x480 | 88px drawer, 64px summary and confirmation | Short-bladed hard-cheese knife on a cheese block |

### Photography direction and replacement guide

- **Direction:** Daylight at working distance on warm wood or pale stone, one subject per square frame, no styling props beyond a board, no legible labels, no faces.
- **Shared grade:** Every `<img>` applies `filter: var(--photo-grade)` (`saturate(0.92) contrast(1.03)`) over a `--surface-2` background so photos from different shoots sit calmly on cream.
- **Loading:** Drawer thumbnails load eagerly (`loading` omitted) because the drawer is open on load; checkout summary and confirmation thumbnails use `loading="lazy"`. Every `<img>` declares explicit `width`, `height` and descriptive `alt` text.
- **Items without photographs:** Pale Sorrel, Brinewood and the Gift card have `photo: null` in `MODEL.PRODUCTS`. When added to the cart they render a plain `--ground` tile with a hairline edge and the product's own words in small Alegreya Sans 600 (`MODEL.PRODUCTS[].tile`: `Goat's log`, `Washed rind`, `Gift card`), never a letter and never an illustration.
- **How to replace:** Crop replacements to 1:1 (480x480 WebP, quality ~78), keep the subject centred and fill the frame, save with the same filename or update `photo` in `MODEL.PRODUCTS` and `PHOTO_ALT` in `index.html`, and update `PHOTOS.md` with licence and credit details.

## Components

### Wordmark and icons

`Brine & Bloom` in Bitter 700 (`--wax`), paired with a 24px inline SVG wheel mark (two flat shapes in `currentColor`: a circular wheel with one wedge cut out and the separated wedge). UI icons are inline Lucide SVGs (ISC licence) in a single symbol sprite: `x`, `check`, `plus`, `minus`, `snowflake`, `map-pin`, `triangle-alert`, `arrow-left`, `chevron-down`. No emoji and no other illustrations.

### Drawer

Fixed right panel (`460px` on desktop, `100%` at `<= 480px`), square corners, `--surface` ground, `--shadow-drawer`, over a 50% ink scrim (`--scrim`). Pinned 56px header (`Your cart`, live item count, close button). Opening the drawer puts focus on the panel itself (`tabindex="-1"`, no ring), so the first view carries no focus ring; the first Tab lands on the close button, and Tab and Shift+Tab stay inside the panel, scrollable line list, pinned `--surface-2` delivery estimate block (4-digit postcode input synced with checkout, live `MODEL.estimate` line), and pinned footer (Subtotal, delivery/GST note, full-width 52px wax `Checkout` button, and a centered `Keep browsing` text link). When all items are removed, displays the empty state (`Your cart is empty. The counter is behind this panel.` with a `Back to the counter` button).

### Cart line

About 108px tall, two-column grid (`88px` thumbnail + fluid info column), so five lines fit a 900px drawer. Top row aligns product name (Bitter 17/600) with line price (Bitter 17/600); second row aligns the style line (`--ink-3`, 14px; the maker appears on the counter, not here) with the per-kg price (`$76.00/kg`) or `Includes GST` / `No GST`. Beneath, one row holds the size pills (when applicable), the quantity stepper (`-`, qty, `+`) and the underlined `Remove` button; on a phone the row wraps and every control is 44px.

### Size selector

Rendered inside drawer cart lines for cheeses sold in more than one cut (`cuts.length > 1`). A horizontal group of radio pills (`125 g`, `250 g`, `500 g`) whose accessible name carries `MODEL.PRODUCTS[].sold` (`Whole round`, `Cut to order`, `Whole log`); the counter shows the same words in plain text. Unselected pills are `--surface` with `1px solid var(--line-strong)`; checked pills fill `--straw` with a 2px `--ink` border and bold text. Single-size cheeses (`Brinewood`, 200 g) render their size as plain text with no selector.

### Day card

Eight cards in a `role="radiogroup"` (4 columns on desktop, 2 columns at `<= 640px`), generated from `MODEL.days(rule)`.

- **Offered:** White `--surface`, `1px solid var(--line-strong)`, 10px radius, Bitter 15/600 short date (`Fri 11 Dec`) and arrival/collection window (`Arrives by 5 pm`). Hover darkens border to `--ink`.
- **Selected:** `--straw` background, 2px `--ink` border, crisp Lucide `check` icon top-right (appears instantly). No day is preselected on load; the shopper chooses.
- **Refused:** Transparent ground, dashed `1px solid var(--line-strong)`, `--ink-3` text, `aria-disabled="true"`, `tabindex="-1"`, and the exact refusal reason from `MODEL` always visible (`Past the 1 pm cut-off for this day`, `No delivery on Sundays`, `Courier runs Wed to Fri`, `Public holiday`, `Too long in the box over the holiday`). Arrow keys skip refused cards.

### Error summary and inline errors

Validation runs on `blur` and on `submit`, never while typing. Invalid fields take a 2px `--ink` border and display an inline `.err-msg` (ink text, Lucide `triangle-alert` icon in ink, 3px `--wax` left rule). On failed submit, all entered values are preserved and an `#err-summary` box (`role="alert"`, `tabindex="-1"`) appears at the top of the form on white `--surface` with `1px solid var(--line-strong)` and a 3px `--wax` left rule, reading `There are N things to fix` with ink links that scroll to and focus each offending field or the day grid.

### Summary list row (Check your order)

Follows the GOV.UK check-answers pattern: a `<dl>` with `1px solid var(--line)` row dividers, bold key at left (`Contact`, `Deliver to` or `Collect from`, `Delivery day`, `Payment`), live entered value in the middle (or `Not entered yet` / `Not chosen yet` in `--ink-3`), and a right-aligned wax `Change` (or `Add`) button with visually hidden context that focuses the matching form control.

### Totals block

Sits inside the `--surface-2` summary column. Lists `Subtotal`, `Discount` (when a code is applied), `Delivery` (live zone charge and zone name from the first moment, `Enter a postcode` while incomplete, `Not served` with an inline `Collect instead` button for PO boxes or interstate postcodes, or `Free` for collection), a hairline rule, `Total` with the Bitter 28/400 figure alone, `Prices in AUD. Includes GST of $6.61` below, and a native `<details>` disclosure whose wording follows what is in the cart (it names cheese only when there is cheese, says a gift card carries no GST when it is sold, and says a gift card takes no share of the delivery charge).

### Code field

Optional discount code input (`44px` desktop, `48px` phone) paired with a secondary `Apply` button. Valid codes (e.g. `WELCOME10`) render an applied chip (`WELCOME10, applies to cheese only` with a `Remove` link) and add a `Discount` row. Invalid or inapplicable codes (unknown code, gift-card-only cart, board/knife-only cart) show `MODEL.applyCode`'s exact reason in the inline ink-and-wax-rule error style.

## The data model

All product data, pricing, GST calculations, zones, delivery day schedules, closed dates, sample data and dynamic copy live inside a single self-contained `MODEL` IIFE delimited by `MODEL:BEGIN` and `MODEL:END` markers in `index.html`. Nothing is typed twice into the HTML markup; only static section headings and labels live as literal HTML text.

### Rules that are always true

- **Clock:** Fixed at `MODEL.NOW` (`2026-12-09`, `18:40` AEDT). The script never calls `Date.now()` or `new Date()` for "today", including for card expiry checks.
- **Money:** Integer cents everywhere; formatted via `MODEL.money` in `en-AU` currency format.
- **Sizes and pricing:** Cheeses are priced per kilogram (`Math.round((perKg * grams) / 1000)`) and offered only in the sizes listed in `cuts`. Tools and gift cards carry fixed unit prices.
- **Zones (`MODEL.zoneFor`):** Postcodes are trimmed before reading. State must be `VIC` (select holds two/three-letter state codes from `MODEL.STATES`, VIC first). `3000` to `3207` is `Metro zone` (`$12.00`, Tue to Sat, next day after packing, by 5 pm). `3208` to `3999` is `Rest of Victoria` (`$18.00`, Wed to Fri, two days after packing, by 6 pm). `8000` to `8999` are Victorian PO boxes (refused, collection offered). All other postcodes or states are not served (collection offered).
- **Packing and cut-off:** The shop cuts and packs Monday to Friday (excluding closed dates). Orders before `13:00` (`1 pm`) pack that day; at or after `13:00` pack the next working pack day. The pack day follows the customer's chosen delivery day via `MODEL.plan(rule, chosen)`, never blindly the earliest pack day.
- **Cold-chain rule:** `MODEL.BOX.claim` promises 72 hours cold from the 3 pm courier collection on the pack day (`MODEL.hoursInBox`). Any candidate day whose transit would exceed 72 hours (for example across a multi-day public holiday stretch) is refused with `Too long in the box over the holiday`. A day whose transit has a closed date between packing and arrival is refused too, even when it is under 72 hours (`MODEL.closedInTransit`): packed Thursday 31 December for Saturday 2 January is not offered, and the card reads `The courier does not run on Fri 1 Jan`.
- **Closed dates (`MODEL.CLOSED`):** `2026-12-25`, `2026-12-26`, `2026-12-28` and `2027-01-01` are marked `Public holiday` for packing, courier delivery and shop collection (Boxing Day 2026 observed Monday 28 December is noted as not verified against the state list).
- **Discount code (`WELCOME10`):** Takes 10% off cheese lines only; never touches boards, knives, gift cards or delivery.
- **Bank transfer hold:** `MODEL.bankNote(rule, chosen)` holds the order until `1 pm` on the pack day (`MODEL.bankDeadline`, from `packDayFor`), which is also the condition for keeping the chosen day, and the dated first row of the confirmation list reads `Thursday 10 December, by 1 pm`. A gift card, which is not packed, is held for a fixed 24 hours (`MODEL.bankNoteGift`). The marked sample account details (`MODEL.BANK`) carry reference `BB-10428`. An unpaid order reads `Order BB-10428 is placed; we confirm it when your transfer arrives`, never `confirmed`.
- **Gift-card-only carts (`!MODEL.needsDelivery`):** Skip delivery options, address fields and the day grid; drop Deliver-to and Delivery-day rows from Check your order; carry `$0.00` GST; refuse `WELCOME10` with `This code cannot be used on gift cards.`.

### GST assumption

Cheese and gift cards carry no GST at sale; boards and knives carry GST at one eleventh of their price. For a mixed order of taxable and GST-free goods with delivery, this theme uses **delivery GST split by value, one reasonable method; confirm with your accountant**. The split runs over the goods that are delivered: an emailed gift card takes no share of the delivery charge, so a knife and a gift card with metro delivery carries GST of (2900 + 1200) / 11 = `$3.73`. This follows the Australian Taxation Office's rulings **GSTD 2002/3** (apportioning delivery on a mixed supply) and **GSTR 2001/8** (mixed supply taxed item by item), as found in search results and not read in full.

### Known gaps (not included)

This is a static front-end theme and intentionally fakes or omits:

- No mobile phone number field for courier day-of SMS notifications.
- No separate billing address form (`Billing address is the same as your delivery address` is stated once).
- No real payment processing, backend order creation or email dispatch.
- Footer links in checkout (`Shipping`, `Returns`, `Privacy`) are placeholder links.
- Bank transfer details (`BSB 000-000`, `Account 0000 0000`, `pay@brineandbloom.example`) and the demo card (`9999 0000 0000 0004`) are invented sample values marked clearly as demo details.

## Responsive behaviour

Designed for 360px, 390px, 768px, 1024px and 1440px with zero horizontal overflow in every route and with the drawer open.

- **1440px to 960px:** Checkout splits into left form (600px max content) and right full-height sticky straw summary column (400px max content). Day grid runs 4 columns x 2 rows. Counter sits left-aligned beside the 460px drawer.
- **959px and below:** Checkout collapses to a single column. The summary column moves to the top as a collapsible bar (`Your order, 5 items` in Bitter, a chevron and the live total; the state is carried by `aria-expanded`, not by Show and Hide words) that expands in place so thumbnails are never duplicated in the DOM. Confirmation places the order summary below the next-steps column.
- **767px and below:** Shop header hides jump links so wordmark and `Cart (5)` sit cleanly on one 64px row. Counter rows stack price, cut select and Add button beneath product details. Address row wraps Suburb full-width above State and Postcode side by side.
- **640px and below (phone):** Day grid switches to 2 columns x 4 rows. Radio cards and card expiry/CVC stack cleanly. Every input stays 48px tall at 17px font size (avoiding iOS focus zoom), and cut pills, steppers, Remove buttons and code controls expand to at least 44px touch height. Place order sits naturally at the bottom of the form (never sticky over the mobile keyboard).
- **480px and below:** The cart drawer spans 100% viewport width. The header and the footer stay pinned; the lines and the delivery estimate scroll together between them, so a 390 x 844 phone shows three whole lines instead of two.

## Accessibility

- **Document structure:** `lang="en-AU"`, descriptive `<title>` and meta description, `<header>`, `<nav>`, `<main>`, `<aside>` and `<footer>` landmarks, a skip link targeting the active route's `<main>`, and exactly one visible `<h1>` per route (`The cheese counter`, `Checkout`, `Thank you...`).
- **Focus management:** Universal `2px solid var(--ink)` focus ring with `2px` offset (`:focus-visible`).
- **Cart drawer:** `role="dialog" aria-modal="true" aria-labelledby="drawer-title"`. When open, `#cart-page-shell` behind it carries the `inert` attribute, initial focus lands on the close button, Tab and Shift+Tab trap inside the drawer, and Escape or clicking the scrim closes it and returns focus to the triggering control. Removing a line moves focus to the Remove button now in its place (the last one when the last line went, the empty state's button when none is left).
- **Day grid:** `role="radiogroup"` with `role="radio"` buttons, roving `tabindex`, Arrow/Home/End navigation skipping `aria-disabled="true"` refused cards, and Space/Enter selection. Refused reasons are always visible text inside each card, never hidden in tooltips.
- **Form feedback:** Blur and submit validation only; error summary (`role="alert"`, `tabindex="-1"`) receives focus on failed submit with jump links to each field; polite live region (`aria-live="polite"`) announces cart updates, sample-detail fills, discount results and day changes.
- **Contrast and motion:** All text pairs meet WCAG AA (4.88:1 to 17.08:1), control borders meet 3.24:1 to 3.81:1, and `prefers-reduced-motion: reduce` disables all motion.

## Do and don't

- **Do** keep `MODEL` as the single source of truth for every price, total, GST figure, date, weekday, delivery zone and refusal reason.
- **Do** keep `font-variant-numeric: tabular-nums lining-nums` on `body` and every numeric surface.
- **Do** restrict `--wax` (`#8E2B26`) to the primary button, links, the wordmark and the 3px error rule.
- **Do** explain every refused day directly on the card in plain words.
- **Do** use `--line-strong` for every interactive control border and `--line` for decorative hairlines only.
- **Don't** use red for error text, pink alert fills, or a second accent colour.
- **Don't** add payment scheme logos, wallet buttons, padlock badges, trust seals, countdowns, "people are looking" notices, upsell carousels, numbered decorative stepper circles or a free-delivery progress bar.
- **Don't** add a hero photograph, photographs inside the counter list, illustrations (beyond the 24px wheel mark), emoji, gradients, glows or CSS `background-image` rules.
- **Don't** validate fields while the user is typing or wipe entered values on submit error.
- **Don't** use em dashes anywhere in visible copy or documentation.

## Tells table

| The generated version of this theme would have | This theme has instead, and why |
|---|---|
| A date picker that offers Christmas Day, or a cold box on a five-day trip | A closed-dates list and a 72-hour box rule in `MODEL`; moving the clock to 24 December offers Wed 30 Dec first |
| A cart page with a free-delivery progress bar and a "You may also like" carousel | A drawer with a live postcode delivery line that names the earliest day; no upsell carousel in checkout |
| A stepper of numbered circles across the top | Four plain section headings on one page and a live GOV.UK-style `Check your order` summary list |
| Trust seals, padlock badges and card logos | None: a plain card form and bank transfer details in text |
| A countdown ("order in 14 min") and "12 people are looking at this" | A factual cut-off in a straw bar (`Order by 1 pm Monday to Friday`) that the day grid actually obeys |
| A date picker for any day | Eight day cards with every refused day explained directly on the card (Thursday cut-off, Sunday, Monday, public holiday) |
| "Free shipping" everywhere | A `$12.00` metro and `$18.00` regional charge, PO box and interstate refusals, and Thornbury shop collection as the way out |
| "Tax $11.35" as a single mystery row | `Includes GST of $6.61` with a plain disclosure explaining why only two lines carry GST |
| Red for errors, red for the button | Red only for the main button, links, the wordmark and the 3px rule beside an error; errors themselves are ink with an icon |
| Cheese named after a real protected cheese, a stock hero of a smiling couple | Invented cheeses by invented Victorian makers, described by style; five plain product photographs, no faces |
| A hero photograph of a cheeseboard | A typographic counter price board and an open cart drawer; the photographs do their work as 88px and 64px thumbnails |
| Totals that nearly add up | One `MODEL` block tested by 90 automated invariants covering GST, codes, zones, cut-offs, holidays, cold-chain hours and exact sentences |
