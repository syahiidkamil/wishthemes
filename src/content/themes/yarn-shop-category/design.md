---
version: alpha
name: "Yarn Shop Category / Hnykill"
description: "Category page for Hnykill, an invented hand-dye yarn studio and shop in Reykjavik. Warm pale ground, near-black ink, one geometric sans (Jost 400 and 500), borderless square yarn photographs, a sticky filter rail with live counts and green reserved for the chosen state only."

colors:
  ground: "#FAF8F3"
  on-ground: "#1C2019"
  ink: "#1C2019"
  on-ink: "#FAF8F3"
  muted: "#5F665A"
  dim: "#6A7165"
  green: "#3A6B2E"
  on-green: "#FFFFFF"
  green-hover: "#2F5A25"
  tint: "#EEF2E8"
  on-tint: "#1C2019"
  control: "#7A8272"
  line: "#DAD7CC"
  photo-ground: "#2A2420"
  scrim: "rgb(28 32 25 / 0.45)"

typography:
  h1:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  wordmark:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.015em
  h2:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em
  rail-head:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em
  body:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  card-name:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  price:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  legend:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  meta:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  count:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  credit:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  none: 0px
  control: 4px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 20px
  s-6: 24px
  s-7: 32px
  s-8: 40px
  s-9: 48px
  s-10: 64px
  page-pad: 48px
  page-pad-mobile: 24px
  rail-gap: 40px
  grid-gap-x: 24px
  grid-gap-y: 40px

layout:
  content-max: 1344px
  header-height: 64px
  rail-width: 272px
  breakpoint-rail: 1180px
  breakpoint-4col: 1360px
  breakpoint-2col: 760px
  columns-wide: 4
  columns-medium: 3
  columns-phone: 2
  photo-ratio: "1 / 1"

elevation:
  shadow-none: none

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  sheet-duration: 220ms
  photo-grade: none

components:
  header-search:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.control}"
    placeholderColor: "{colors.muted}"
    rounded: "{rounded.control}"
    height: 40px
    heightMobile: 44px
    widthDesktop: 240px
  facet-group:
    borderColor: "{colors.line}"
    legendTypography: "{typography.legend}"
    defaultState: open
  value-row:
    textColor: "{colors.ink}"
    countColor: "{colors.muted}"
    dimColor: "{colors.dim}"
    checkboxBorder: "{colors.control}"
    checkboxCheckedFill: "{colors.green}"
    checkboxCheckColor: "{colors.on-green}"
    checkboxRounded: "{rounded.control}"
  needle-chip:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.control}"
    checkedBackground: "{colors.tint}"
    checkedBorder: "{colors.green}"
    dimColor: "{colors.dim}"
    rounded: "{rounded.control}"
    columns: 3
  colour-row:
    swatchSize: 14px
    swatchRadius: 2px
    textColor: "{colors.ink}"
    dimColor: "{colors.dim}"
  chip:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-tint}"
    borderColor: "{colors.green}"
    rounded: "{rounded.control}"
    minHeight: 34px
    minHeightMobile: 44px
  sort-select:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.control}"
    rounded: "{rounded.control}"
    height: 40px
    heightMobile: 44px
  count-line:
    textColor: "{colors.muted}"
    typography: "{typography.count}"
    liveRegion: polite
  product-card:
    photoRatio: "{layout.photo-ratio}"
    photoBackground: "{colors.photo-ground}"
    photoRounded: "{rounded.none}"
    shadow: "{elevation.shadow-none}"
    nameTypography: "{typography.card-name}"
    metaTypography: "{typography.meta}"
    priceTypography: "{typography.price}"
    soldOutPhotoOpacity: 0.72
    soldOutPhotoGrayscale: 0.7
    soldOutTextColor: "{colors.muted}"
  empty-state:
    borderColor: "{colors.line}"
    headingTypography: "{typography.h2}"
    actionBackground: "{colors.green}"
    actionHover: "{colors.green-hover}"
    actionText: "{colors.on-green}"
  filter-sheet:
    backgroundColor: "{colors.ground}"
    footBackground: "{colors.tint}"
    borderColor: "{colors.line}"
    backdrop: "{colors.scrim}"
    rounded: "{rounded.none}"
    duration: "{motion.sheet-duration}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# Yarn Shop Category / Hnykill

## Overview and intent

A category page for **Hnykill** (`hnykill.example`), an invented small hand-dye yarn studio and shop in Reykjavik selling yarn in skeins and mini sets, plus unspun wool fibre for spinning. The shop is open Thursday to Saturday, 12 to 6, with enquiries to `hello@hnykill.example` and no street address or phone number on the page.

The visitor is a knitter with a pattern open ("DK, 225 m to 100 g, 4 mm needles") who wants to see what exists in that weight, what it costs in Icelandic krona (ISK) and which colourways are in stock. A second reader is a store owner judging a category template: they inspect the live counts beside each filter, the active chips, the empty-state recovery and the phone filter sheet.

The page uses calm, conventional ecommerce category anatomy: header with search and bag link, breadcrumb, category title with one line of description, sticky left filter rail on desktop (bottom sheet on smaller screens), results bar with count and sort, active chips, a square-photograph grid with fixed column counts, one short "Before you buy" prose block, and a quiet footer with the photograph credit. No hero banner, no star ratings, no coloured badges, no quick view, no shadows.

The one quiet design decision: **green (`#3A6B2E`) means chosen, and nothing else.** Checked checkboxes, active chip borders, the selected needle chip edge, the phone sheet primary button and link underlines are green; nothing is decorated with it. The 24 yarn photographs carry the colour of the page.

## Colour

Every colour is a token on `:root` and matches the YAML front matter above.

- **Ground (`--ground: #FAF8F3`)** is a warm pale cream that lets the dark-edged yarn photographs sit cleanly without card borders or shadows.
- **Ink (`--ink: #1C2019`)** is near-black with a subtle green-olive cast, used for headings, primary labels, product names, prices, the wordmark and the focus ring.
- **Muted (`--muted: #5F665A`)** carries secondary metadata: base names, `p.spec` lines, captions, counts, nav links and all text on sold-out cards.
- **Dim (`--dim: #6A7165`)** marks filter values whose live count is `0`. Never apply CSS `opacity` to text to dim it; use `--dim` directly so contrast remains WCAG AA readable.
- **Green (`--green: #3A6B2E`, hover `--green-hover: #2F5A25`, text `--on-green: #FFFFFF`)** is reserved for the chosen state and primary filter actions.
- **Tint (`--tint: #EEF2E8`, text `--on-tint: #1C2019`)** fills active filter chips, selected needle chips, the active mobile Filter button and the pinned foot of the phone filter sheet.
- **Control (`--control: #7A8272`)** draws every interactive border (checkboxes, needle chips, search field, sort select, mobile Filter button) at 3.76:1 against `--ground`, above WCAG 2.1 non-text 3:1.
- **Line (`--line: #DAD7CC`)** is strictly for decorative hairlines and section dividers (1.36:1); it is never the sole border of an interactive control.
- **Photo ground (`--photo-ground: #2A2420`)** sits behind every photograph until it loads, matching the dark edges of the yarn series.
- **Scrim (`--scrim: rgb(28 32 25 / 0.45)`)** dims the page behind the phone filter sheet.

### Measured contrast table (WCAG 2.x)

| Pair | Foreground | Background | Measured ratio | Notes |
|---|---|---|---|---|
| Ink on ground | `#1C2019` | `#FAF8F3` | 15.58:1 | Headings, body, prices, focus ring |
| Ink on tint | `#1C2019` | `#EEF2E8` | 14.57:1 | Chips, selected needle chips, sheet foot |
| Muted on ground | `#5F665A` | `#FAF8F3` | 5.60:1 | Meta lines, counts, sold-out card text |
| Muted on tint | `#5F665A` | `#EEF2E8` | 5.23:1 | Chip group labels |
| Dim on ground | `#6A7165` | `#FAF8F3` | 4.75:1 | Zero-count filter values (AA pass, never opacity) |
| Green on ground | `#3A6B2E` | `#FAF8F3` | 5.96:1 | Links, "Clear all" |
| Green on tint | `#3A6B2E` | `#EEF2E8` | 5.57:1 | "Clear all" in sheet foot |
| White on green | `#FFFFFF` | `#3A6B2E` | 6.32:1 | Checkmark, primary sheet and empty-state buttons |
| White on green-hover | `#FFFFFF` | `#2F5A25` | 8.05:1 | Primary button hover and active |
| Control on ground | `#7A8272` | `#FAF8F3` | 3.76:1 | Non-text control edges (passes 3:1) |
| Line on ground | `#DAD7CC` | `#FAF8F3` | 1.36:1 | Decorative hairlines only |

On sold-out cards, text opacity is never reduced: the photograph dims to `0.72` opacity and is greyed to 70% (`grayscale(0.7)`), and every line of card text stays at full opacity in `--muted` (`#5F665A`, 5.60:1). Dimmed alone read as a missing image; greyed it reads as a photograph of something that is not for sale.

## Typography

One geometric sans family through one Google Fonts `<link>`:

`https://fonts.googleapis.com/css2?family=Jost:wght@400;500&display=swap`

Fallback stack: `"Jost", "Futura", "Century Gothic", system-ui, sans-serif`. Only weights `400` and `500` are loaded or used anywhere in the CSS.

### Tabular figures and the one-weight rule

Measurement via `tabular-figures.mjs` showed that Jost defaults to proportional figures (a 15-unit width spread at a 100 px font size), that `tabular-nums` makes all ten digits the same width (spread 0, money strings of equal length measure equal), and that a digit at weight 600 or above is 3.4 units wider than at 400. Two strict rules enforce vertical alignment in counts, specs and prices:

1. `font-variant-numeric: tabular-nums lining-nums` is set on `body` and reinforced on `.num` (every price, count, spec and numeric chip).
2. **Figures are set in weight 400 only.** Names, headings, facet legends and text labels use weight `500`. Prices (`3.790 kr.`), counts (`9`), needle sizes (`4.5 mm`), price-band labels (`2.500 to 3.499 kr.`), specs (`100 g · 225 m · DK`) and numeric runs inside dynamic buttons (`Show 9 yarns`, `Filter (1)`) are rendered in weight `400`.

### Scale and conventions

- H1: `44px` / `1.05` / `500` (`32px` / `1.08` on phones below `760px`), tracking `-0.02em`.
- Wordmark: `26px` / `1` / `500`, tracking `-0.015em` (`22px` below `480px`), paired with a `22px` yarn-ball mark.
- Section headings ("Before you buy", "Nothing to show"): `22px` / `1.25` / `500`.
- Rail and sheet heading ("Filters"): `18px` / `1.25` / `500`.
- Legend and nav links: `15px` / `1.3` / `500`.
- Body copy and inputs: `16px` / `1.5` / `400` (all inputs and `<select>` stay at `16px` so mobile Safari never auto-zooms on focus).
- Card name: `16px` / `1.3` / `500`.
- Card base and `p.spec`: `14px` / `1.4` / `400`.
- Price: `16px` / `1.4` / `400`, with `white-space: nowrap` so the figure and `kr.` never break across lines.
- Counts and results line: `14px` / `1.4` / `400`.
- Photograph credit: `13px` / `1.4` / `400`.

Sentence case is used everywhere. Because the catalog is in English, needle sizes use a decimal dot (`3.5 mm`); an Icelandic localisation would write `3,5 mm`.

## Layout

- **Content column**: `max-width: 1344px` (`--content-max`), with `48px` horizontal page padding from `760px` up and `24px` below `760px`.
- **Two-column desktop workspace (`>= 1180px`)**: a `272px` sticky filter rail (`--rail-width`), a `40px` gap (`--rail-gap`, summing to `312px`), and the fluid results column (`minmax(0, 1fr)`).
- **Sticky self-scrolling rail**: `position: sticky; top: 24px; max-height: calc(100vh - 48px); overflow-y: auto; overscroll-behavior: contain;`. Scrolling through the six facet groups never moves the page or reflows grid columns.
- **Fixed product grid columns** (never `auto-fill`, so look-alike neighbour checks hold at every width):
  - `1360px` and wider: 4 columns (`24px` across, `40px` down). At `1440px`, the grid is `1032px` (four `240px` cards); at `1360px`, it is `952px` (four `220px` cards).
  - `760px` to `1359px`: 3 columns. At `1180px`, the grid is `772px` (three `241px` cards).
  - Below `760px`: 2 columns.
- **"Before you buy"** aligns with the same `272px` / `40px` split at `1180px` and wider: heading in the left column, three short prose paragraphs (`max-width: 64ch`) in the right column.

## Elevation and borders

The theme is completely flat (`--shadow-none: none`). Separation comes from generous whitespace and `1px solid var(--line)` hairlines (below the header, below the category title, between facet groups, above the empty state, above "Before you buy" and above the footer). Every interactive control uses `1px` or `1.5px` `--control` (or `--green` when chosen). The phone bottom sheet floats above the page using only `--scrim` and a `1px solid var(--line)` top edge.

## Shape

- **Zero radius (`--r-none: 0px`)**: photographs, product cards, the filter rail and the bottom sheet.
- **Control radius (`--r-control: 4px`)**: checkboxes, needle chips, active filter chips, search input, sort select, primary buttons and focusable icon buttons. Colour swatches use `2px` radius so they read as tiny yarn samples rather than round status dots.

## Motion

Motion is restrained: the phone filter sheet slides up and down in `220ms` (`--dur-sheet`) using `cubic-bezier(0.2, 0.7, 0.2, 1)` (`--ease`), while the scrim fades in the same duration. Nothing else moves on hover or click: cards do not lift, photographs do not zoom.

Scroll reveal on "Before you buy" is gated strictly behind a `.js-reveal` class that JavaScript adds to `<html>` only when `prefers-reduced-motion: no-preference` matches. Under `prefers-reduced-motion: reduce`, all transition and animation durations collapse to `0.01ms` and `.reveal` stays fully visible.

## Imagery

### Photography direction

All 24 product photographs are close square crops (`640 x 640`, WebP quality 74, largest 49.7 KB, 763 KB in all) from 16 originals in one Wikimedia Commons series ("Yarn Reference", one lighting session by `claralieu`). Every frame shows hand-dyed wool or spinning fibre in warm low light on a dark ground, with no brand labels and no faces. Because all 24 share one lighting session, `--photo-grade` is `none`.

The first 8 photographs in the initial view load with `loading="eager"`; the remaining 16 load with `loading="lazy"`. Every `<img>` carries explicit `width="640" height="640"`, `decoding="async"`, a descriptive `alt` from `p.look`, and `--photo-ground` (`#2A2420`) behind it until painted.

### Credit line

Every page copy, `PHOTOS.md` and `design.md` carries:

> Photographs: claralieu, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons, cropped.

On the page, the footer prints that sentence literally with "CC BY 2.0" linked to `https://creativecommons.org/licenses/by/2.0/`, followed by a link "Sources for each photograph" to `PHOTOS.md`.

### Shot list (24 products)

| File | Colourway | Base | Description (`alt` / `look`) |
|---|---|---|---|
| `photo-barley-and-soot.webp` | Barley and soot | Superwash merino DK | A cream skein flecked with dark brown |
| `photo-slate-and-blackcurrant.webp` | Slate with a little blackcurrant | Superwash merino DK | A grey skein speckled with navy and berry pink |
| `photo-milk-and-verdigris.webp` | Milk and verdigris | Merino with silk DK | A cream skein with a few green-blue flecks |
| `photo-meltwater.webp` | Meltwater | Superwash merino sport | A cream skein streaked and speckled in blue |
| `photo-rosehip-tea.webp` | Rosehip tea | Superwash merino DK | A pile of dusty salmon-pink skeins |
| `photo-lupine-july.webp` | Lupine, July | Superwash merino DK | Magenta-purple skeins in a heap |
| `photo-cranesbill.webp` | Cranesbill | Superwash merino DK | Lilac skeins in a heap |
| `photo-thrift-pale.webp` | Thrift, pale | Merino super chunky | A pale pink super chunky braided skein |
| `photo-low-sun-february.webp` | Low sun, February | Superwash merino DK | A hand-painted skein in orange and cream, with a maroon skein behind |
| `photo-crowberry.webp` | Crowberry | Superwash merino DK | A deep maroon skein with a green tie |
| `photo-tin-roof.webp` | Tin roof | Single-ply merino | Rust-orange single-ply balls |
| `photo-yellow-lichen.webp` | Yellow lichen | Single-ply merino | Mustard-yellow single-ply balls |
| `photo-low-sun-february-silk.webp` | Low sun, February | Merino with silk DK | Two peach and amber speckled hanks |
| `photo-moorit-undyed.webp` | Moorit, undyed | Icelandic wool worsted | A caramel-brown skein of natural wool with a tie |
| `photo-wet-moss.webp` | Wet moss | Merino top | Lime-green wool top in a soft coil |
| `photo-brick-dust.webp` | Brick dust | Merino top | Brick-red wool top, folded |
| `photo-copper-pipe.webp` | Copper pipe | Merino chunky | A copper-orange chunky skein, close up |
| `photo-salmon-run.webp` | Salmon run | Mohair with silk lace | A coral skein of brushed mohair with silk |
| `photo-bilberry-october.webp` | Bilberry, October | Mohair with silk lace | A crimson skein of brushed mohair with silk |
| `photo-snowdrift-spilled-paint.webp` | Snowdrift, spilled paint | Merino super chunky | A cream super chunky skein flecked orange and navy |
| `photo-ember.webp` | Ember | Superwash merino 4-ply | A heap of small hanks in oranges, reds and gold |
| `photo-peat.webp` | Peat | Superwash merino 4-ply | A heap of small hanks graded from rust to dark brown |
| `photo-dry-hay.webp` | Dry hay | Corriedale top | Thick golden-tan wool top |
| `photo-dusk.webp` | Dusk | Merino top | Orange wool top in a swirl |

### Replacing a photograph

Export square WebP files at `640 x 640` (quality 74 to 80, under 220 KB), matching close-range overhead or angled daylight on a dark surface so the skeins fill the square edge to edge without white studio cutouts. Keep the `photo-<id>.webp` file name or update the `id` in `MODEL.COLOURWAYS`, update `look` for accurate `alt` text, and update `PHOTOS.md`. If a replacement batch differs slightly in warmth or contrast, adjust `--photo-grade` globally rather than per card.

## Components

- **Wordmark and icons**: "Hnykill" in Jost `500` at `26px` beside a `22px` inline SVG yarn-ball mark (one circle and three arcs, single stroke in `currentColor`). UI icons come from Lucide (ISC licence, `stroke-width: 1.75`): `search`, `shopping-bag`, `x`, `chevron-down`, `sliders-horizontal`, `check`, `menu`.
- **Header search**: inline `240px` field on viewports `>= 1024px`, collapsible full-width bar below `1024px` (automatically open when `?q=` is present). Filters live as you type across colourway name, base, weight, fibre, form and colour (all words ANDed); `Escape` or the clear button resets the query.
- **Facet group**: native `<details open>` with a `<summary>` (group label + chevron) wrapping a `<fieldset>` with a visually hidden `<legend>`. Six groups in fixed order: Weight, Needle size, Colour, Fibre, Form, Price.
- **Value row** (Weight, Fibre, Form, Price): native checkbox inside a `18px` styled box, label, and right-aligned tabular count. Three states:
  - *Default*: `--control` box edge, `--ink` label (weight `400`), `--muted` count.
  - *Checked*: `--green` box fill with white check, `--ink` label (weight `500`, except price bands which stay `400` because they hold figures).
  - *Dimmed (`0` count, unchecked)*: `--dim` label and count (`4.75:1`), checkbox remains enabled, focusable and choosable so visitors can reach and test the empty state.
- **Needle chip**: `3 x 3` CSS Grid of 9 sizes (`2.5 mm` to `10 mm`). Each chip displays the size over its count. Default uses `--ground` and `--control` border; checked switches to `--tint` ground, `1.5px` `--green` border and a `12px` green checkmark beside the size; dimmed uses `--dim` text while remaining choosable.
- **Colour row**: same anatomy as a value row, with a `14px x 14px` swatch (`MODEL.COLOURS[].swatch`, `1px` dark hairline so Cream `#EDE3CF` stays visible against `#FAF8F3`) between the checkbox and colour name.
- **Chip and "Clear all"**: one removable button per active filter (`Group: Value` + `x` icon) styled with `--tint` ground and `--green` border, followed by a green underlined "Clear all" button. Hidden when no filter or search is active.
- **Sort**: native `<select>` labelled "Sort by" with the four options from `MODEL.SORTS` (Newest, Price low to high, Price high to low, Name). Sold-out products always sort last.
- **Count line**: `<p aria-live="polite" aria-atomic="true">` rendering `MODEL.showing(state).text` (for example `Showing 24 of 24` or `Showing 9 of 24`).
- **Product card**: an `<a>` block with a borderless square photograph (`aspect-ratio: 1 / 1`), colourway name (`16px` `500`, green underline on hover), base name (`14px` `400` muted), `p.spec` rendered verbatim (`14px` `400` muted tabular-nums), and `MODEL.isk(p.price)` (`16px` `400` ink, `white-space: nowrap`). Five tested variations:
  - *Default*: full-opacity photograph, ink name and price.
  - *Sold out*: photograph at `0.72` opacity and 70% greyscale, all text at full opacity in `--muted`, and plain text `Sold out` beside the price; sorted last in every sort.
  - *Long name*: "Slate with a little blackcurrant" (31 characters) wraps cleanly without disturbing card grid rows.
  - *Mini set*: `p.spec` prints `5 × 20 g · 400 m · Fingering` with the multiplication sign and middle dots verbatim.
  - *Unspun fibre*: `p.spec` prints `100 g · unspun`; carries no weight, needle or length.
- **Empty state**: static `<h2>` ("Nothing to show", `tabindex="-1"`, takes focus when a filter change leaves zero results outside active typing/sheet; its ring shows after a keyboard action only, never after a mouse click), the model's `noResults(state).text` sentence (values of one facet are joined with "or", facets with "and", and one full stop ends it: "Nothing matches DK and 2.5 mm or 10 mm."), a primary green button carrying `noResults(state).action` (for example `Remove Green to see 9 yarns`), and a secondary "Clear all" action.
- **Filter sheet** (`< 1180px`): bottom sheet dialog (`role="dialog" aria-modal="true"`) opened by the mobile `Filter` / `Filter (N)` button. Hosts the exact same `#facets-form` DOM node reparented from the rail, with a sticky header ("Filters" + Close button), scrollable facet list and a pinned `--tint` foot containing "Clear all" and the primary green button carrying `MODEL.showing(state).button` (`Show 9 yarns`, `Show 4 fibres`, `Show 6 products`). The grid behind updates live as checkboxes change.

## The data model

`index.html` inlines `model.js` verbatim between `/* MODEL:BEGIN` and `/* MODEL:END */`. No price, count, spec, product card or dynamic sentence is hardcoded in markup; every view reads from `MODEL`.

### Exported API

- Constants: `PATTERN_LINK` (`"?weight=dk"`), `WEIGHTS`, `NEEDLES`, `FIBRES`, `FORMS`, `COLOURS`, `PRICE_BANDS`, `BASES`, `PRODUCTS` (24 derived records), `TOTAL` (`24`), `FACETS` (6 definitions in rail order), `SORTS` (4 options), `SHOP`.
- `emptyState()` / `cloneState(s)`: returns a clean or cloned state `{ weight, needle, colour, fibre, form, price, q, sort }`.
- `facet(id)`: returns a facet definition by id.
- `matches(p, s, skip)`: boolean match under facet semantics and word-ANDed search, optionally omitting one facet `skip` for count computation.
- `results(s)`: matching `PRODUCTS` sorted by `s.sort` with `soldOut: true` always last. Newest-first dates are arranged so crops from the same original photograph never touch orthogonally in the whole shop at 4, 3 and 2 columns, or in the DK link at 4 and 2 columns, and so row 1 of either view holds each original once (two heaps of one photograph four cards apart still read as one photograph).
- `counts(s)`: nested map `counts[facetId][valueId]` giving the exact number of products that would match if that value were the sole choice in its facet while all other facets and search stayed as chosen.
- `chips(s)`: ordered list of `{ facet, value, label, group }` for active facet values in rail order (whatever order they were chosen in, so the chips, the empty-state sentence and the address agree), followed by the trimmed search query if present.
- `without(s, chip)` / `toggled(s, facetId, value)`: pure state transitions.
- `nounFor(list)`: returns `"fibre"` / `"fibres"` when all items are unspun fibre, `"product"` / `"products"` when fibre and yarn are mixed, and `"yarn"` / `"yarns"` when all items are yarn (or empty).
- `showing(s)`: returns `{ shown, total, text, button }` (`"Showing 9 of 24"` and `"Show 9 yarns"`).
- `noResults(s)`: returns `null` when there are no active chips, otherwise `{ chip, count, text, action }` identifying the single chip whose removal restores the most products (ties broken toward the last chip).
- `toQuery(s)` / `fromQuery(search)`: serialises state to a query string and parses a query string while dropping unknown values or sorts, folding repeats and putting values in rail order.
- `isk(n)`: formats integer krona using `Intl.NumberFormat(['is-IS', 'de-DE'], { maximumFractionDigits: 0 })` plus `' kr.'` (using `de-DE` dot grouping when Chromium lacks `is-IS` locale data).

### Facet semantics

- **OR inside a facet, AND across facets.** Choosing DK and Fingering shows both; choosing DK and Orange shows only DK yarns carrying Orange.
- **Count definition:** each value's count answers "what would I see if I chose only this value in this facet, keeping my other facets?" Because a product can carry multiple colours and a range of needle sizes, counts in Colour and Needle size sum to more than `24`; counts in Weight sum to `20` because 4 products are unspun fibre with `weight: null`.
- **Absent attributes:** unspun fibre has `weight: null`, `needle: null`, `metres: null`. Selecting any weight or needle size excludes unspun fibre rather than treating it as zero.

### Weight standard and metres per 100 g

Weights and needle ranges follow the **Craft Yarn Council's Standard Yarn Weight System** (table read on the Council's own site, 5 December 2026). The metres per 100 g bands come from **Wikipedia's "Yarn weight" table** (secondary source, as the CYC table does not specify yardage; the page therefore names the Craft Yarn Council for weights and needle sizes only).

| Weight | CYC | CYC needle range (mm) | Metres per 100 g (secondary) | Notes |
|---|---|---|---|---|
| Lace | 0 | 1.5 to 2.25 | 600 and up | CYC footnote: lace is usually knitted on larger needles; Hnykill's mohair with silk lace sits at 3 to 4.5 mm |
| Fingering | 1 | 2.25 to 3.25 | 350 to 600 | Super Fine |
| Sport | 2 | 3.25 to 3.75 | 250 to 350 | Fine |
| DK | 3 | 3.75 to 4.5 | 200 to 250 | Light |
| Worsted | 4 | 4.5 to 5.5 | 120 to 200 | Medium |
| Bulky | 5 | 5.5 to 8 | 100 to 130 | Chunky |
| Super bulky | 6 | 8 to 12.75 | under 100 | Super chunky |

### The 11 bases

| Base | Form | Fibre | Weight | Per piece | Needle (mm) | Price | Colourways |
|---|---|---|---|---|---|---|---|
| Superwash merino 4-ply | Mini set | Superwash merino | Fingering | 5 x 20 g, 400 m total | 2.5 to 3.25 | 4.290 kr. | Ember, Peat |
| Mohair with silk lace | Skein | Mohair with silk | Lace | 25 g, 210 m | 3 to 4.5 | 2.690 kr. | Salmon run, "Bilberry, October" (sold out) |
| Superwash merino sport | Skein | Superwash merino | Sport | 100 g, 300 m | 3.25 to 3.75 | 3.690 kr. | Meltwater |
| Superwash merino DK | Skein | Superwash merino | DK | 100 g, 225 m | 3.75 to 4.5 | 3.790 kr. | 7 colourways, including "Low sun, February" |
| Merino with silk DK | Skein | Merino with silk | DK | 100 g, 220 m | 3.75 to 4.5 | 4.690 kr. | Milk and verdigris (sold out), "Low sun, February" |
| Icelandic wool worsted | Skein | Icelandic wool | Worsted | 100 g, 170 m | 4.5 to 5.5 | 2.490 kr. | "Moorit, undyed" |
| Merino chunky | Skein | Merino | Bulky | 100 g, 120 m | 5.5 to 6.5 | 3.490 kr. | Copper pipe |
| Single-ply merino | Skein | Merino | Bulky | 100 g, 110 m | 6 to 8 | 3.990 kr. | Tin roof, Yellow lichen (sold out) |
| Merino super chunky | Skein | Merino | Super bulky | 200 g, 140 m | 8 to 12 | 6.490 kr. | "Thrift, pale", "Snowdrift, spilled paint" |
| Merino top | Unspun fibre | Merino | None | 100 g | None | 1.890 kr. | Wet moss, Brick dust, Dusk |
| Corriedale top | Unspun fibre | Corriedale | None | 100 g | None | 1.590 kr. | Dry hay |

### Known gaps (`notIncluded`) and unverified facts

Not included in this single category template: product detail pages, shopping bag and checkout flows, customer accounts, working policy pages (Shipping, Returns, Privacy, Patterns, Studio and Workshops are placeholder links), multi-page site search, and variant pickers on mini-set or fibre cards.

Facts marked **not verified**:
1. **Meaning of Hnykill**: an Old Norse dictionary extract (Cleasby-Vigfusson) gives "a ball of yarn" as the first sense; modern Icelandic usage was not checked in a modern dictionary.
2. **24% VAT on yarn**: 24% is the standard Icelandic VAT rate per Skatturinn and OECD extracts; classifying yarn under the standard rate rather than the 11% reduced list (foodstuffs, books, etc.) is a reading of the Icelandic government's public guidance, not a tax ruling.
3. **Invented prices**: all 11 ISK base prices are invented and not calibrated to real Icelandic hand-dyers.
4. **Metres per 100 g bands**: taken from Wikipedia's secondary table rather than the CYC primary standard.
5. **Colourway names**: invented and not checked individually against existing indie dyer lists.

## The address

- **Default arrival (no query)**: opens the whole shop (`Showing 24 of 24`, no chips, no dimmed values).
- **DK pattern link (`?weight=dk`, `MODEL.PATTERN_LINK`)**: opens the DK subset (`Showing 9 of 24`, chip `Weight: DK`, 18 zero-count dimmed values across needle, colour, fibre, form and price). The catalog thumbnail is not taken here: it is the first `1440 x 900` viewport of the bare `index.html`, the whole shop.
- **Legacy `?show=all`**: accepted by `MODEL.fromQuery` as the whole shop, and never written back.
- **Updating the address**: on load the page compares the address with the state it parsed and, only when they differ (a link with repeats, unknown values or stray parameters), rewrites it once with `history.replaceState` to the tidy address, so `?weight=dk,dk,bogus&colour=__proto__&foo=1` becomes `?weight=dk`; a clean address is left alone. On any user interaction, it calls `history.replaceState(null, '', location.pathname + query + location.hash)`, writing the bare path when everything is cleared so the Back button exits the page rather than stepping through filter clicks. `popstate` re-reads `location.search` and re-renders.
- **Sanitisation**: unknown facet keys, unknown values and invalid sort IDs in shared links are dropped silently.

## Responsive behaviour

- **1360px and up**: full header with inline search, `272px` sticky left rail, 4-column grid, `48px` page padding (content capped at `1344px`). No horizontal overflow at 360, 390, 768, 1024, 1280, 1440, 1920 and 2560 px; above `1440px` the content column stays 1344 px wide.
- **1180px to 1359px**: full header, `272px` sticky left rail, 3-column grid, `48px` page padding. Note: on the DK link at 3 columns, two neighbours from the same original heap can touch (known and accepted; 9 DK cards across three heaps have no 3-column separation order).
- **1024px to 1179px**: full header with inline search; rail collapses into the `Filter` button and bottom sheet; 3-column grid.
- **760px to 1023px**: compact header (wordmark, search icon disclosure, `Bag (0)`, menu button); `Filter` + `Sort by` row above the count line; bottom sheet; 3-column grid; `48px` page padding.
- **360px to 759px**: compact header (tightened below `480px` to prevent overflow at `360px`), `32px` H1, `Filter` + `Sort by` row, 2-column grid, `24px` page padding, `44px` minimum touch targets on all interactive controls, `16px` input text.

## Accessibility

- **Landmarks and document**: `lang="en"`, `<title>`, meta description, skip link (`Skip to yarn and fibre`), `<header>`, primary `<nav>`, breadcrumb `<nav>`, `<main id="main">`, `<aside aria-label="Filters">`, `<footer>`, and exactly one `<h1>`.
- **Focus ring**: `2px solid var(--ink)` with `2px` offset on every focusable element via `:focus-visible`, including native checkboxes and needle chips whose visible box renders the ring.
- **Facet semantics**: six `<details open>` groups each wrapping `<fieldset>` and `<legend>` with real `<input type="checkbox">` controls (Space toggles, Tab navigates).
- **Live feedback**: `#results-count` is `aria-live="polite" aria-atomic="true"`. When a filter change outside active search typing leaves zero products, `#empty-heading` (`tabindex="-1"`) receives focus. Removing a chip shifts focus to the next remaining chip or to `#sort-select`.
- **Phone sheet**: `role="dialog" aria-modal="true" aria-labelledby="sheet-title"`, `#page-shell` set to `inert` while open, Tab / Shift+Tab focus trap recalculated live as `<details>` toggle, `Escape` and scrim click close the sheet, and focus returns to `#open-sheet-btn`.
- **Touch targets and contrast**: controls are at least `44px` tall on phones; inputs are `16px`; zero-count values stay readable via `--dim` (`4.75:1`), never via text opacity.

## Do and don't

- **Do** reserve `--green` (`#3A6B2E`) strictly for chosen states, primary filter actions and link underlines.
- **Do** render every count, card, chip, price and message from `MODEL` so figures never drift out of sync.
- **Do** keep `white-space: nowrap` on every price so the number and `kr.` never separate across lines.
- **Do** keep zero-count filter values visible and choosable in `--dim` so visitors can explore and recover from empty states.
- **Don't** add a hero banner, rounded card frames, drop shadows, star ratings, sale tags, "Quick view" buttons or colour-coded status badges.
- **Don't** set prices, counts or specs in weight `500` or proportional figures.
- **Don't** use `auto-fill` on the product grid or reorder cards outside `MODEL.results(state)`.
- **Don't** use em dashes anywhere in visible copy or documentation, and don't credit the Craft Yarn Council for metre lengths.

## Tells table

| The generated version would have | This theme has instead, and why |
|---|---|
| A hero banner with a knitted texture behind it and "Handmade with love" | No hero; a title and the grid, because the knitter came with a pattern |
| Rounded cards with soft shadows and a "Quick view" | Square borderless photographs; the card is a link; no quick view |
| A price slider with two handles | Four bands with counts, matching real yarn shop anatomy |
| Counts that never change, or no counts | Every value's count is recomputed for the current selection and verified against an independent oracle in 956 states; look-alike crops never touch, and never share row 1, in the default view |
| Filters that hide what is empty | Dimmed in `--dim` (`4.75:1`), kept in place and still choosable so the empty state can be reached and explained |
| "No results found" and a clear button | A sentence naming the filter to remove and what it restores ("Remove Green to see 9 yarns") |
| Star ratings and "Bestseller" badges | None |
| "Merino wool, 100g" and a made-up needle size | Weight, length and needle size agree with a published table, per base, in a checked model |
| Prices as "$38.00" or "ISK 3,790" | "3.790 kr." through a formatter that does not depend on Chromium shipping Icelandic locale data |
| Coloured chips and a green "Sale" tag | Green only for "chosen" |
| Real colourway names copied from a dyer | Invented colourways, none copied from a real shop's list |
| The same photograph cropped five ways, side by side | 24 non-overlapping crops from 16 originals, with newest-first order keeping crops of one heap apart at 4, 3 and 2 columns |
