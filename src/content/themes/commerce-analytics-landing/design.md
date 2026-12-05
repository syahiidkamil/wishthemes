---
version: alpha
name: "Commerce Analytics Landing / Byora"
description: "A landing page for Byora, an invented analytics product for online brands in India (Bengaluru, prices in rupees). Opens on a flat magenta field whose left-aligned headline sentence holds four interactive white pills; beneath it, an overlapping white card computes a one-table bar chart and the matching SQL from one embedded dataset."

colors:
  accent: "#A3195B"
  field: "#A3195B"
  field-hover: "#89144C"
  on-field: "#FFFFFF"
  on-field-soft: "#F8DCE8"
  surface: "#FFFFFF"
  on-surface: "#1E1A1C"
  ink: "#1E1A1C"
  muted: "#685F63"
  soft: "#FAF6F4"
  on-soft: "#1E1A1C"
  code: "#F3EEF0"
  on-code: "#1E1A1C"
  rule: "#E6DFE2"
  grey: "#8E858A"
  error: "#8F1240"
  scrim: "rgba(30, 26, 28, 0.44)"

fonts:
  font-sans: '"Anek Latin", ui-sans-serif, system-ui, sans-serif'
  font-mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'

fontSizes:
  text-sentence: "clamp(28px, 5vw, 64px)"
  text-h2: "clamp(28px, 3.2vw, 40px)"
  text-h3: 20px
  text-quote: 20px
  text-tint: 18px
  text-body: 17px
  text-table: 15px
  text-sm: 14px
  text-code: 13px
  text-wordmark: 22px
  text-price: 36px

typography:
  sentence:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sentence}"
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: -0.02em
  h2:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  h3:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h3}"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  quote:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-quote}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  tint:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-tint}"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: 0em
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  table:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-table}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  code:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-code}"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  wordmark:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-wordmark}"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.015em
  price:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-price}"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.02em

rounded:
  radius-pill: 999px
  radius-container: 12px
  radius-input: 8px
  radius-none: 0px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-16: 64px
  space-24: 96px
  gutter: 32px
  gutter-mobile: 20px
  section-pad: 96px
  section-pad-mobile: 64px

layout:
  content-max: 1200px
  header-height: 72px
  card-overlap: 120px
  card-overlap-mobile: 64px
  row-height: 36px
  border-width: 1px
  control-target: 44px
  option-height: 48px
  option-height-mobile: 52px
  icon-size: 16px
  icon-size-md: 20px
  focus-width: 2px
  focus-offset: 2px
  focus-field-width: 3px
  focus-field-offset: 3px

motion:
  dur-fast: 120ms
  dur: 200ms
  ease: "ease-out"

elevation:
  shadow-popover: "0 4px 12px rgba(30, 26, 28, 0.10), 0 16px 36px rgba(30, 26, 28, 0.12)"

components:
  header:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    height: "{layout.header-height}"
  sentence-pill:
    backgroundColor: "{colors.on-field}"
    hoverBackground: "{colors.on-field-soft}"
    textColor: "{colors.field}"
    rounded: "{rounded.radius-pill}"
    fontWeight: 600
  listbox:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    selectedTextColor: "{colors.field}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.radius-container}"
    shadow: "{elevation.shadow-popover}"
    optionHeight: "{layout.option-height}"
    optionHeightMobile: "{layout.option-height-mobile}"
  answer-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.radius-container}"
    overlapDesktop: "{layout.card-overlap}"
    overlapMobile: "{layout.card-overlap-mobile}"
    rowHeight: "{layout.row-height}"
    totalBackground: "{colors.soft}"
    totalTopRule: "{colors.ink}"
    barDefault: "{colors.grey}"
    barHighlight: "{colors.field}"
  sql-switch:
    trackBorder: "{colors.grey}"
    trackCheckedBackground: "{colors.field}"
    thumbDefault: "{colors.grey}"
    thumbChecked: "{colors.on-field}"
    rounded: "{rounded.radius-pill}"
    minHeight: "{layout.control-target}"
  sql-panel:
    backgroundColor: "{colors.code}"
    codeSurface: "{colors.surface}"
    borderColor: "{colors.rule}"
    keywordColor: "{colors.field}"
    commentColor: "{colors.muted}"
    typography: "{typography.code}"
  source-record:
    backgroundColor: "{colors.code}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius-none}"
    typography: "{typography.code}"
  definition-row:
    borderColor: "{colors.rule}"
    expressionBackground: "{colors.code}"
    expressionTypography: "{typography.code}"
  plan-column:
    borderColor: "{colors.rule}"
    fitTopRule: "{colors.field}"
    fitTextColor: "{colors.field}"
    priceTypography: "{typography.price}"
  quote-card:
    borderTopColor: "{colors.rule}"
    textColor: "{colors.ink}"
    metaColor: "{colors.muted}"
    typography: "{typography.quote}"
  form-input:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.grey}"
    invalidBorderColor: "{colors.error}"
    rounded: "{rounded.radius-input}"
    height: "{layout.control-target}"
  button-primary:
    backgroundColor: "{colors.field}"
    hoverBackground: "{colors.field-hover}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.radius-pill}"
    minHeight: "{layout.control-target}"
  button-on-field:
    backgroundColor: "{colors.on-field}"
    hoverBackground: "{colors.on-field-soft}"
    textColor: "{colors.field}"
    rounded: "{rounded.radius-pill}"
  button-outline:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.grey}"
    textColor: "{colors.ink}"
    hoverBackground: "{colors.soft}"
    rounded: "{rounded.radius-pill}"
    minHeight: "{layout.control-target}"
  focus-ring:
    colorOnLight: "{colors.ink}"
    widthOnLight: "{layout.focus-width}"
    offsetOnLight: "{layout.focus-offset}"
    colorOnField: "{colors.on-field}"
    widthOnField: "{layout.focus-field-width}"
    offsetOnField: "{layout.focus-field-offset}"
---

# design.md: Commerce Analytics Landing / Byora

## Overview and intent

Byora (`byora.example`, Byora Analytics Private Limited, Bengaluru, India) is an invented analytics product for online brands in India that sell from their own storefront, on marketplaces and through a social shop (2,000 to 60,000 orders a month). The visitor is a founder or head of growth or operations who already knows the terms RTO (return to origin), COD (cash on delivery), lakh and crore, and distrusts a dashboard figure they cannot trace back to its rows.

The name comes from the Hindi word for a detailed account ("Byora is Hindi for a detailed account.", stated once in the footer in English letters, with no Devanagari on the page because Anek Latin carries no Devanagari glyphs).

### The one quiet decision: the headline is the control

Instead of an AI claim above a framed screenshot or four KPI cards with green arrows, the first view opens on a flat magenta field (`#A3195B`) carrying one left-aligned `<h1>` sentence with four white capsule pills:

`Show [RTO rate] by [state] for [all orders] in [November].`

Each pill opens a listbox of choices (4 measures x 4 groups x 3 filters x 4 periods = 192 valid questions). Directly below the sentence, overlapping the lower edge of the magenta field by 120px, sits a crisp white answer card containing a real `<table>` whose bar column is the chart, alongside a `View SQL` switch that opens the exact SQL query for the chosen sentence right underneath the table.

The default view opens on the answer rather than the question: November orders rose 25.1% from October while net revenue rose only 3.9%, because cash on delivery orders surged in Uttar Pradesh (26.7% all-orders RTO) and Rajasthan (25.2%), creating an unmistakable step down to West Bengal (16.5%) and the rest of the country.

### Section order

1. **Header** on `--field`: 22px white outline capsule mark with dot + "Byora" wordmark, five nav links (Sources, Returns, Definitions, Pricing, Customers), Sign in text link, white capsule "Book a demo" button. Collapses to a 44px menu button and sheet below 900px.
2. **First view** on `--field` + overlapping white **Answer card**: interactive H1 sentence, a two-line soft-tint supporting text (what Byora does, then where the sample data comes from), overlapping card with reading line, View SQL switch, one-table bar chart, notes, collapsible SQL panel and polite live region.
3. **Sources** (`#sources`, white): "Three places, read as they are." Three plain source rows (storefront, marketplace reports, courier tracking), three invented example records in monospace on `--code`, and the two `orders_monthly` rows they are counted in.
4. **Returns by state** (`#returns`, `--soft`): "Cash on delivery comes back. Prepaid mostly does not." Computed story paragraph and November state table comparing cash on delivery share (Sep to Nov) with November shipped, cash on delivery RTO and prepaid RTO (the column heads say Nov), with late-returns and small-sample footnotes.
5. **Definitions** (`#definitions`, white): "How each number is made." All seven definitions rendered from `DATA.definitions` alongside the exact SQL expressions used in the SQL view.
6. **Pricing** (`#pricing`, `--soft`): "Priced by orders a month." Three hairline-divided columns from `DATA.plans` (Starter, Growth, Scale) in whole rupees per month plus GST (no rate stated), with a magenta top rule on the plan fitting the sample brand's November volume.
7. **Customers** (`#customers`, white): "What they check first." Four text-only customer quotes in a 2 by 2 grid, no portraits, no logos, no stars.
8. **Walkthrough form** (`#demo`, white with top hairline): "Bring one export from your store." Four validated fields (Your name, Work email, Brand or store name, Orders a month built from `DATA.plans`), confirming in ink text with a check glyph.
9. **Footer** (`--soft`): wordmark with magenta capsule mark, company name, invented Bengaluru address, `hello@byora.example`, nav and legal links, and the single name-meaning line.

## Colour

Magenta (`--accent`, `#A3195B`; `--field` is the same value under the name the CSS uses for the field and the primary button) fills the header and first-view field and nothing else that large. Below the fold it appears sparingly: links, the primary button (`--field`, hover `--field-hover` `#89144C`), the single highest-ranked bar in the chart, the rising November COD shares in Returns by state, the top rule and fit line on the matching pricing column, and SQL keywords on `--code`.

The lower page alternates pure white (`--surface`, `#FFFFFF`) and warm paper (`--soft`, `#FAF6F4`) separated by `--rule` (`#E6DFE2`). Code surfaces use `--code` (`#F3EEF0`).

### Colour rules

- **Ink on magenta is never used** (contrast is 2.3:1 and fails WCAG). Everything on `--field` is `--on-field` (`#FFFFFF`, 7.38:1) or `--on-field-soft` (`#F8DCE8`, 5.76:1).
- **No green and no red anywhere a number is judged.** Charts use only `--ink`, `--field` and two greys (`--grey` for marks and `--rule` for gridlines). RTO rate is neither good nor bad in isolation; it is read by comparison across rows.
- **No success green.** The walkthrough form confirmation uses `--ink` text with an `--ink` check icon on `--soft`.
- **`--grey` (`#8E858A`) is for marks and interactive edges only, never for text** (3.58:1 on white meets WCAG 1.4.11 non-text contrast for bars, outlined bars, input borders and switch tracks, but is below the 4.5:1 text floor).

### Measured WCAG 2 contrast pairs

| Token / Foreground | Background | Ratio | Use |
|---|---|---|---|
| `--on-field` (`#FFFFFF`) | `--field` (`#A3195B`) | 7.38:1 | Headline sentence, nav links, pill fills, primary button text |
| `--on-field-soft` (`#F8DCE8`) | `--field` (`#A3195B`) | 5.76:1 | Supporting tint line under the sentence |
| `--field` (`#A3195B`) | `--on-field` (`#FFFFFF`) | 7.38:1 | Pill text, header CTA text, inline links, highlighted plan fit line |
| `--field` (`#A3195B`) | `--on-field-soft` (`#F8DCE8`) | 5.76:1 | Pill hover state |
| `--field` (`#A3195B`) | `--code` (`#F3EEF0`) | 6.43:1 | SQL keywords on code surface |
| `--ink` (`#1E1A1C`) | `--surface` (`#FFFFFF`) | 17.22:1 | Headings, body copy, table figures, total row rule |
| `--ink` (`#1E1A1C`) | `--soft` (`#FAF6F4`) | 16.03:1 | Text on alternating bands, total row, footer |
| `--ink` (`#1E1A1C`) | `--code` (`#F3EEF0`) | 15.00:1 | Source records and definition SQL expressions |
| `--muted` (`#685F63`) | `--surface` (`#FFFFFF`) | 6.17:1 | Secondary copy, table headers, thin and empty rows, notes |
| `--muted` (`#685F63`) | `--soft` (`#FAF6F4`) | 5.74:1 | Footnotes, plan sub-labels, footer address |
| `--muted` (`#685F63`) | `--code` (`#F3EEF0`) | 5.37:1 | SQL comments and captions |
| `--grey` (`#8E858A`) | `--surface` (`#FFFFFF`) | 3.58:1 | Chart bars, thin-row bar outlines, input and switch edges (non-text only) |
| `--grey` (`#8E858A`) | `--soft` (`#FAF6F4`) | 3.33:1 | Interactive outlines on soft bands (non-text only) |
| `--error` (`#8F1240`) | `--surface` (`#FFFFFF`) | 9.02:1 | Form validation errors and invalid input borders |
| `--error` (`#8F1240`) | `--soft` (`#FAF6F4`) | 8.40:1 | Error text on soft ground |

## Typography

One Google Fonts `<link>` loads **Anek Latin** (weights 400, 500 and 600, no width axis):

`https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400;500;600&display=swap`

Fallback stack: `"Anek Latin", ui-sans-serif, system-ui, sans-serif`.

SQL queries, source records and definition expressions use the unlinked platform monospace stack: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`. A proportional typeface cannot align SQL cleanly.

### Measured font properties (Anek Latin)

- **Tabular figures only on request**: default digit widths in Anek Latin spread by 23 units; enabling `font-variant-numeric: tabular-nums lining-nums` brings spread to 0. Every numeric cell, bar end label, axis tick, total row, reading line, price and story sentence enables `tabular-nums lining-nums`.
- **Figures are never bold**: bold digits in Anek Latin widen by 2.9% compared with weight 400, which breaks vertical column alignment between data rows and a bold total row. Every figure on the page (table cells, axis ticks, total row, reading line, pricing amounts, Returns table and fit line) is set at **weight 400**. The total row is distinguished by its `1px solid var(--ink)` top rule and `--soft` ground instead of weight.
- **Rupee sign**: Anek Latin includes its own `₹` glyph, so Indian currency formats render cleanly in the primary typeface.
- **No uppercase tracking labels**: sentence case is used across every heading, column header, button and label.

### Type scale

- Sentence `<h1>`: `clamp(28px, 5vw, 64px)`, weight 500 (pills weight 600), line-height `1.16` (`1.62` on phone so 44px pill touch targets stay clean), letter-spacing `-0.02em`. The `28px` floor ensures the widest pill ("cash on delivery orders", measured 309px at 28px) fits inside a 320px content box on a 360px viewport without wrapping inside itself.
- Section `<h2>`: `clamp(28px, 3.2vw, 40px)`, weight 600, line-height `1.15`, letter-spacing `-0.015em`.
- Subsection `<h3>`: `20px`, weight 600, line-height `1.3`.
- Customer quotes: `20px` (`18px` on phone), weight 400, line-height `1.5`.
- Hero tint line: `18px` (`15px` on phone), weight 400, line-height `1.38`.
- Body: `17px`, weight 400, line-height `1.6`.
- Table cells and UI buttons: `15px`, weight 400 (buttons 600).
- Small labels, notes, table headers and ticks: `14px`.
- Monospace SQL, records and expressions: `13px`, line-height `1.65`.
- Plan prices: `36px`, weight 400, `tabular-nums lining-nums`, line-height `1.1`, letter-spacing `-0.02em`.

## Layout

- **Content column**: `1200px` (`--content-max`) with `32px` side gutters (`--gutter`) on desktop and `20px` on phone (`< 900px`).
- **Section padding**: `96px` vertical (`--section-pad`) on desktop, `64px` on phone.
- **Card overlap**: the white answer card overlaps the magenta field's lower edge by `120px` on desktop (`64px` on phone) via negative top margin (`margin-top: calc(var(--card-overlap) * -1)`), with zero CSS gradient.
- **Height reservation on desktop (`>= 900px`)**: to prevent the answer card from jumping vertically when the visitor switches between short and long sentences, a hidden clone (`.hero-height-clone`, outside the `<h1>`, `position: absolute`, `visibility: hidden`, `aria-hidden="true"`, carrying no `id` and no `data-inv`) renders the longest possible 94-character sentence ("Show average order value by payment mode for cash on delivery orders in the last three months.") plus the tint line. JavaScript measures its height on load, on `resize`, and on `document.fonts.ready`, and applies that height as `min-height` on `.hero-stage`. Short sentences leave calm magenta space below the tint line above the card; the card never shifts. Below 900px the reserve is cleared so phones stay compact.
- **First-view budget (`1440 x 900`)**: header (`72px`), reserved sentence stage, tint line, card head (`52px`), table header (`32px`) and at least eight of the eleven rows (`36px` each) sit inside the initial 900px viewport.

## Elevation and borders

- **Answer card**: `1px solid var(--rule)` border and **no shadow**. The flat border carries the card cleanly as it crosses from `--field` onto `--surface`.
- **One shadow token only**: `--shadow-popover` (`0 4px 12px rgba(30, 26, 28, 0.10), 0 16px 36px rgba(30, 26, 28, 0.12)`), applied exclusively to floating overlays (the open desktop listbox, the phone bottom sheet and the mobile navigation sheet).
- **Border roles**: `--rule` (`#E6DFE2`) for decorative hairlines, table rules, gridlines and section boundaries; `--grey` (`#8E858A`) for interactive control edges (inputs, selects, outline buttons, unchecked switch track); `--ink` (`#1E1A1C`) for the `1px` rule above the table total row.

## Shape

One strict shape grammar across the entire page:

- **Capsules (`999px`, `--radius-pill`)**: sentence pills, buttons, the View SQL switch track and thumb, mobile close button and skip link.
- **12px containers (`--radius-container`)**: answer card, open listbox, phone bottom sheet, mobile navigation sheet and form confirmation box.
- **8px controls (`--radius-input`)**: text inputs and the select control in the walkthrough form.
- **Square (`0px`, `--radius-none`)**: tables, chart bars, source record blocks, `orders_monthly` row cards, SQL `<pre>` and definition expression chips. Nothing else is rounded.

## Motion

- Tokens: `--dur-fast: 120ms`, `--dur: 200ms`, `--ease: ease-out`.
- Hover states, pill chevron rotation (`180deg`) and switch thumb slide run over `120ms ease-out`.
- Changing any pill animates bar widths from their prior width to their new width over `200ms ease-out` (initial page load renders final widths immediately without entry animation).
- Scroll reveals live strictly behind `.js-reveal .reveal`. JavaScript arms `.js-reveal` on the first scroll event, marking already-visible sections `.is-visible` immediately and observing elements below the fold with `IntersectionObserver`, so initial renders and full-page captures never hide sections.
- Under `prefers-reduced-motion: reduce`, all durations collapse to `0.01ms`, bar width updates happen immediately, and scroll reveals are never armed.

## Imagery

**None.** There are no photographs, no portraits, no background textures and no illustrations on the page. The live interactive sentence, one-table bar chart, SQL query and source records are the visual material.

The only graphics on the page are:

- The **capsule wordmark device**: a 22px by 14px inline SVG outline capsule holding a single dot (white on `--field`, magenta in the mobile sheet and footer).
- Six inline **Lucide** SVGs (ISC licence, attributed in a one-line comment): `chevron-down`, `check`, `info`, `copy`, `menu` and `close`. No emoji, no icon font and no sparkle icons.

## Components

### Sentence pill and listbox
Each of the four sentence slots (`measure`, `group`, `filter`, `period`) is a native `<button type="button">` inside the single `<h1>`, with `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls` and `aria-describedby`. Its accessible name comes solely from its visible label so the `<h1>` reads aloud as the complete sentence. Role instructions ("Measure. Press Down Arrow to choose.") sit in visually hidden spans outside the `<h1>`.

- **States**: default white fill with magenta text (weight 600); hover and open use `--on-field-soft` (`#F8DCE8`), with the chevron rotating 180 degrees when open; focus uses a 3px white outline with 3px offset.
- **Desktop listbox (`>= 900px`)**: anchored under its pill, white fill, 12px radius, `--shadow-popover`, 48px option rows, selected option in `--field` with a check glyph.
- **Phone bottom sheet (`< 900px`)**: fixed to the viewport bottom at 100% width with top 12px corners, a scrim (`--scrim`), a title bar naming the slot ("Measure", "Group", "Filter", "Period") plus a 44px close button, and 52px option rows.
- **Keyboard contract**: `Enter`, `Space`, `ArrowDown` (or `ArrowUp`) on a pill opens its listbox and moves focus to `<ul role="listbox" tabindex="-1">` with `aria-activedescendant` set to the selected option. Inside the listbox, `ArrowUp`, `ArrowDown`, `Home`, `End` and letter type-ahead move the active option; `Enter` or `Space` selects, recomputes the card and returns focus to the pill; `Escape` closes and returns focus to the pill; `Tab` closes naturally.

### Answer card and one-table chart
One semantic `<table>` (`role="table"` restated for responsive block layout) merges the chart and the numbers: `group label | bar column | measure figure columns`. Because bars live in the same `<tr>` as their label and figures, bars and rows can never drift apart under zoom, wraps or fallback fonts.

- **Axis header**: ticks from `result.axis.ticks`, formatted with `BYORA.axisLabel`, aligned to vertical `1px solid var(--rule)` gridlines across every row.
- **Ranked rows (`status="ok"`)**: `14px` square bars in `--grey`, with the single highest ranked row highlighted in `--field` (`data-highlight="true"`), end labels from `BYORA.barLabel`, and full figures from `BYORA.CELL` in right-aligned tabular weight-400 columns.
- **Too-small rows (`status="thin"`)**: when a rate or average has fewer than `DATA.thinBelow` (30) in its denominator, label and figures render in `--muted`, the bar is an unfilled `1px solid var(--grey)` outline, and the tag `"Too few to rank"` sits beside the bar. Thin rows sort after ranked rows and are never highlighted.
- **Empty rows (`status="empty"`)**: a `2px` `--grey` stub at zero with `"No orders"` or `"Nothing shipped"` in `--muted`; null numeric cells print `"n/a"` in `--muted`.
- **Total row**: rendered only when `result.total` is non-null (`rows.length > 1`). Single-row views omit `<tfoot>` so false labels such as "All payment modes" over one mode never appear. Styled with `1px solid var(--ink)` top border, `--soft` ground, weight 400.
- **Notes**: each entry of `result.notes` appears under the table in 14px `--muted` with an inline Lucide `info` icon (covering thin samples, empty cells, late November returns on RTO rate and net revenue, and single-row explanations).

### View SQL switch and SQL panel
Capsule `role="switch"` (`aria-checked`, 44px touch target) in the card header. Off by default. Turning it on opens `#sql-panel` under the table inside the card so the reader can compare the table and the SQL side by side. The `<pre data-inv="sql"><code>` contains `BYORA.sql(choice)` highlighted with a lightweight inline regex (keywords in `--field`, `--` comments in `--muted`, no external library) without altering `textContent`, paired with a `"Copy SQL"` ghost capsule button (Clipboard API with textarea fallback).

### Source records
Built from `BYORA.exampleRecords()`: three monospace record lines on `--code` (Storefront, Marketplace, Courier) each carrying `data-inv="source-record"` whose text matches `rec.line` verbatim, followed by two hairline-bordered `orders_monthly` row cards (`data-inv="source-row"`) showing every column of `DATA.columns` formatted through `BYORA.count` and `BYORA.inr`.

### Definition row
Seven rows rendered from `DATA.definitions` (`data-inv="definition"`): term in weight 600, plain-language explanation in body type, and the matching SQL expression in 13px monospace on `--code`.

### Plan column
Three hairline-divided columns rendered from `DATA.plans` (`data-inv="plan"`): plan name, order cap, monthly price via `BYORA.inr` at weight 400, `"plus GST"`, a capsule CTA, and below the columns one shared sentence saying what every plan includes (all three sources, the SQL view, CSV export and unlimited viewers). The column returned by `BYORA.planFor(story.ordersNov)` carries a `3px solid var(--field)` top rule, `data-fit="true"`, the primary magenta button, and `"Fits the sample brand: 7,461 orders in November"`.

### Quote
2 by 2 grid of hairline-topped text quotes (20px, weight 400) with customer name (weight 500) and role, brand, trade and city in `--muted`. Rupee amounts in Tarun Sethi's quote format through `BYORA.inr`.

### Walkthrough form
Four required fields with `1px solid var(--grey)` borders, `8px` radius and `44px` height, plus the `"Orders a month"` `<select>` populated from `DATA.plans`. Validates on `blur` and `submit`, re-validates on `input`/`change` once invalid, displays errors in `--error` with an inline `info` icon linked via `aria-describedby` and `aria-invalid`, moves focus to the first invalid field on failed submit, and replaces the form with a focusable ink confirmation naming the visitor's first name and email address.

## The data model

Two marked blocks from `model.js`, `/* DATA:start */ ... /* DATA:end */` and `/* LOGIC:start */ ... /* LOGIC:end */`, are pasted verbatim as top-level `const DATA` and `const BYORA` in the inline `<script>`. Every displayed figure, total, label, date, rupee amount and SQL query is produced by `DATA` or `BYORA`, never hand-typed or manually digit-grouped:

- `DATA`: 198 frozen rows (`orders_monthly`, 3 months x 11 states including Delhi and Goa x 3 channels x 2 payment modes, with explicit zero rows for the social shop in September), `asOf` (`"2026-12-05"`), `thinBelow` (`30`), `choices`, `defaultChoice`, `definitions`, `plans`, and `examples`.
- `BYORA`: `compute(choice)`, `sql(choice)`, `sqlTotal(choice)`, `sentence(choice)`, `story()`, `returnsByState()`, `exampleRecords()`, `lateReturnsNote(measure, months)`, `planFor(orders)`, `periodText()`, `asOfText()`, formatters (`inr`, `inrPaise`, `inrShort`, `count`, `pct`, `signed`, `barLabel`, `axisLabel`), and metadata (`MEASURES`, `COLUMN_LABELS`, `CELL`).

### Rules that are always true

1. Row figures reconcile internally (`shipped <= orders`, `returned <= shipped`, delivered values inside gross values).
2. Chart bars and table rows are the same rows in the same order; totals sum the rows, and total rates/averages recompute from sums rather than averaging row rates.
3. Single-row views have `result.total === null` and render no total row.
4. Rates and averages with denominator `< 30` (`DATA.thinBelow`) render as `thin` (muted, outlined bar, `"Too few to rank"`, listed after ranked rows, never highlighted). Sums have no small-sample rule.
5. Zero-order groups stay visible as `empty` rows (`2px` stub, `"No orders"` or `"Nothing shipped"`, `"n/a"` for null ratios).
6. Rows rank descending by value, then `thin`, then `empty` (ties by key), except `group === "month"`, which stays in chronological order.
7. The highlighted magenta bar is always the largest ranked (`ok`) row; `thin` and `empty` rows are never highlighted.
8. Views of `rto_rate` or `net_revenue` that include November carry `BYORA.lateReturnsNote`; `orders` and `aov` carry no late-returns note.
9. `BYORA.sql(choice)` executed against `orders_monthly` returns the exact rows in the exact order shown.
10. Tables use full `en-IN` rupee figures (`BYORA.inr`, `BYORA.inrPaise`); compact Indian notation (`BYORA.inrShort`, e.g. `₹86L`, `₹2.4Cr`) appears only on bar end labels and axis ticks.

### Verification hooks

| Attribute | Element | Purpose |
|---|---|---|
| `data-inv="sentence"` | `<h1>` | Exact text of `BYORA.sentence(choice)` |
| `data-inv="pill-measure\|pill-group\|pill-filter\|pill-period"` | Four sentence `<button>`s | Interactive slot triggers |
| `data-inv="option"` + `data-id` | `<li role="option">` | Each choice in the four listboxes |
| `data-inv="row"` + `data-key` + `data-status` | Answer table body `<tr>` | Ranked (`ok`), `thin` or `empty` row |
| `data-col="<alias>"` | Figure `<td>` cells | Exact cell string as written |
| `data-inv="bar"` + `data-key` + `data-value` (+ `data-highlight="true"`) | Bar element inside bar column | Drawn value and magenta highlight flag |
| `data-inv="total"` | Answer table footer `<tr>` | Total row with matching `data-col` cells (absent when single-row) |
| `data-inv="tick"` + `data-value` | Axis tick `<span>` | Formatted axis tick value |
| `data-inv="reading"` | Reading line `<p>` | `result.reading` |
| `data-inv="note"` | Each note `<p>` | `result.notes` items |
| `data-inv="sql-toggle"` | View SQL `<button role="switch">` | Switch control |
| `data-inv="sql"` | `<pre>` holding `<code>` | Exact `BYORA.sql(choice)` text |
| `data-inv="live"` | Polite live region `<p>` | `result.summary` |
| `data-inv="story"` | Story paragraph `<p>` | Computed October-to-November summary |
| `data-inv="returns-row"` + `data-state` + `data-col` | Returns table `<tr>` and `<td>` | State comparison cells |
| `data-inv="plan"` + `data-plan` (+ `data-fit="true"`) | Plan `<article>` | Plan column and sample-brand fit flag |
| `data-inv="definition"` + `data-id` | Definition row | Each of the seven definitions |
| `data-inv="source-record"` | Example record `<code>` | Exact `line` from `BYORA.exampleRecords()` |
| `data-inv="source-row"` + `data-order` | `orders_monthly` row card | Counted aggregate row per example order |

## Responsive behaviour

Designed from 360px to 1440px+ with zero page-level or card-level horizontal overflow:

- **1440px**: 1200px content column, 32px gutters, 96px section padding, 64px sentence with height reserve, 120px card overlap showing 8+ rows inside 1440 x 900, full multi-column one-table chart, 3-column pricing, 2 by 2 quotes, 2-column form and footer.
- **900px to 1099px**: desktop table and height reserve stay active with tightened column widths (`156px` group column, `96px` figure columns, `118px` bar-label reserve); Definitions moves the SQL expression under the prose column below 1024px.
- **Below 900px (including 360px phone)**:
  - Header collapses to the 44px menu button and navigation sheet.
  - Gutters narrow to 20px, section padding to 64px, card overlap to 64px, height reserve clears.
  - Sentence sits at `28px` floor (`line-height: 1.62`), pills stay `white-space: nowrap` with 44px touch height so even the worst-case 94-character sentence ("average order value", "payment mode", "cash on delivery orders", "the last three months") fits inside 360px without horizontal overflow.
  - Listboxes open as full-width bottom sheets with 52px options and a role title bar.
  - Answer table rows switch to block layout (group label left, main figure right, full-width proportional bar below, secondary figures on one muted line underneath via CSS `::after` labels so `td[data-col].textContent` stays exact); axis displays 0 and maximum ticks only.
  - Returns by state table rows stack into 2-column labelled blocks; Sources, Definitions, Pricing, Quotes, Form and Footer stack to single columns.

## Accessibility

- `lang="en-IN"`, descriptive `<title>` and `<meta name="description">`, semantic landmarks (`header`, `nav`, `main`, `footer`), exactly one `<h1>`, and a keyboard-reachable skip link first in the DOM.
- The `<h1>` holds strictly the sentence text and the four pill buttons; descriptions, listboxes and the height clone sit outside it.
- Plain `<button aria-haspopup="listbox">` controls preserve visible pill values as their accessible names while `aria-describedby` supplies the slot role and keyboard hint.
- Restated ARIA table roles (`role="table"`, `rowgroup`, `row`, `columnheader`, `rowheader`, `cell`) maintain screen-reader table navigation even when phone CSS changes row display modes.
- Polite live region (`aria-live="polite"`) announces every view change (`result.summary`).
- Visible focus rings everywhere (`3px solid #FFFFFF` with `3px` offset on `--field`; `2px solid #1E1A1C` with `2px` offset on white and `--soft`).
- Minimum 44px touch targets on phones (pills, menu button, sheet close button, switch, inputs, select, buttons, 52px sheet options).
- All text pairs exceed WCAG AA (4.5:1); non-text marks and control borders exceed 3:1.

## Do and don't

- **Do** paste `DATA` and `BYORA` verbatim with their start/end markers as top-level constants and generate every figure, date, rupee string and SQL statement from them.
- **Do** keep all digits at weight 400 with `font-variant-numeric: tabular-nums lining-nums`.
- **Do** keep magenta concentrated on the first-view field and small functional accents below it.
- **Do** treat small samples (`< 30`) and empty cells honestly with muted styling, outline bars, labels and notes.
- **Don't** put ink text or ink focus rings on the magenta field.
- **Don't** use green or red to judge chart bars or KPI numbers, and don't add green success banners.
- **Don't** hand-format rupee strings, call `toLocaleString`, state a GST percentage, name any festival, or name any real marketplace, courier, storefront builder, payment company or AI model vendor.
- **Don't** use em dashes, photographs, illustrations, gradients, glass cards, glow effects, emoji, KPI arrow cards, logo strips or AI claims.

## Tells table

| The generic tell | Byora instead |
|---|---|
| A claim about AI over a framed dashboard screenshot | A sentence the visitor edits and a chart-table that recomputes |
| Four KPI cards with green up arrows | No KPI cards; a total row that is a sum, and a plain sentence about orders and net revenue |
| A dark hero with a glowing chart | A flat magenta field and a white card |
| A rainbow chart, green good, red bad | Ink, magenta and two greys; RTO is judged by comparison, not by colour |
| Dollars, or rupees with Western grouping | `en-IN` grouping and `₹4.2Cr`, `₹86L` from `Intl`, never by hand |
| A logo wall, an integrations wall | Three rows of words saying what is read |
| Round totals ("10,000+ orders", "99.9%") | 7,461 orders, 33.3%, each worked out from rows |
| An "AI insight" card | "View SQL" and the Definitions |
| Saffron, white and green | Magenta |
| A sentence of more than four choices | Four |
