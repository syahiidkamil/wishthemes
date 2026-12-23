---
version: alpha
name: "Glassworks Corporate Site / Verrerie du Gharb"
description: "Five-page company site for Verrerie du Gharb, an invented container glass works near Kenitra. White ground, deep bottle green, Baskervville for headings and one large paragraph of plant facts, Sintony for text and figures, ruled tables, and bottle outlines drawn to one scale."

colors:
  ground: "#FFFFFF"
  on-ground: "#16201C"
  ink: "#16201C"
  on-ink: "#FFFFFF"
  muted: "#56615C"
  soft: "#EDF4F0"
  on-soft: "#16201C"
  accent: "#1E5B45"
  on-accent: "#FFFFFF"
  accent-deep: "#154232"
  line: "#DCE3E0"
  control: "#76827C"
  glass-green: "#6C7A27"
  glass-flint: "#A8CFC6"
  glass-amber: "#9A5A1C"

typography:
  facts:
    fontFamily: "Baskervville, Libre Baskerville, Georgia, serif"
    fontSize: "clamp(25px, 3vw, 42px)"
    fontWeight: 400
    lineHeight: 1.34
    letterSpacing: -0.006em
  h1:
    fontFamily: "Baskervville, Libre Baskerville, Georgia, serif"
    fontSize: "clamp(34px, 4.4vw, 56px)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: -0.012em
  h2:
    fontFamily: "Baskervville, Libre Baskerville, Georgia, serif"
    fontSize: "clamp(26px, 2.6vw, 34px)"
    fontWeight: 400
    lineHeight: 1.16
  h3:
    fontFamily: "Baskervville, Libre Baskerville, Georgia, serif"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Sintony, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
  table:
    fontFamily: "Sintony, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Sintony, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4

rounded:
  control: 4px
  dialog: 8px
  swatch: 50%

spacing:
  gutter: "clamp(20px, 5.5vw, 80px)"
  section: "clamp(40px, 5vw, 72px)"
  card-gap: 20px
  row: 22px

layout:
  wrap: 1280px
  header-height: 68px
  catalogue: "minmax(0, 1fr) 340px"
  catalogue-one-column-below: 1180px
  menu-below: 900px

components:
  button:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 42px
  button-line:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.control}"
  chip-pressed:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  mould-card:
    borderColor: "{colors.line}"
    drawingGround: "{colors.soft}"
  index-row:
    borderColor: "{colors.line}"
    topRule: "{colors.ink}"
---

# Verrerie du Gharb

## Intent

A company site for a works that sells to other businesses. A buyer arrives with a number (bottles, neck finish, date) and a job seeker arrives with a shift pattern. So the site leads with facts and gives both a direct way in. It has no slogan, no hero photograph with a headline on it, and no stat cards.

The home page is one large paragraph of plant facts with the figures set inside the sentence, three photographs of the range above the links to each family, and a ruled index of the other four pages, each with its newest item. The pages are Company, Bottles, News and Careers, all in one file and switched by the address hash.

The one quiet decision: the furnace melts one glass colour at a time. The home page, every mould card and the Colour runs table say which run is open and when orders close.

## Colour

One accent, a deep bottle green (`accent`), on white with a near-black ink. It marks links, the pressed filter chip, the primary button, the figures in the home paragraph and the current page. `soft` is the only tint: drawing grounds, the current colour run and the footer. The three `glass-*` colours describe glass and nothing else: swatches, dots, bottle outlines and the trailer plan.

| Text | Ground | Ratio |
|---|---|---|
| ink | ground | 16.7 |
| ink | soft | 14.9 |
| muted | ground | 6.4 |
| muted | soft | 5.7 |
| accent | ground | 8.0 |
| accent | soft | 7.1 |
| on-accent | accent | 8.0 |
| on-accent | accent-deep | 11.3 |
| control (input and chip borders, not text) | ground | 4.0 |

## Type

Baskervville (400) for the wordmark, headings, the home paragraph, mould names and the figures on an order line. Sintony (400, 700 not used for figures, since its bold digits are wider) for text, controls, tables and captions. Columns of figures use `tabular-nums lining-nums`. Sentence case everywhere.

## Layout

One column, 1280px wide at most. Sections open with a 1px ink rule and a heading; content inside is ruled tables and lists with 1px `line` borders, not cards. The only cards are moulds, which are objects a buyer compares. The catalogue has a 340px quote list beside it above 1180px and below it on smaller screens.

## Data

Every figure comes from the objects at the top of the script: `PLANT`, `PALLET`, `LINES`, `BATCH`, `RUNS`, `MOULDS`, `NEWS` and `JOBS`.

- Bottles per pallet: a 800 x 1,200 mm Euro pallet, square packing by the mould's width, `floor(1600 / (height + 5))` layers.
- An order rounds up to whole pallets and never goes below the mould's minimum.
- Trailers: the larger of `ceil(pallets / 33)` and `ceil(kg / 24000)`, with 30 kg for each pallet's own weight.
- Containers a day: the sum of the line speeds, times 1,440 minutes, times 0.9.
- The batch table is written for 1,000 kg of glass: the materials come to 1,124 kg and 124 kg leaves as gas.
- Closing dates count down from a fixed demo day, 17 December 2026 (`TODAY`).
- The quote form's "Needed by" date cannot be earlier than the latest ships date among the colour runs in the list, and starts one week after it.

## Elevation and shape

Flat. 4px radius on controls and cards, 8px on dialogs. The only shadows are under the dialogs and the floating quote button on narrow screens.

## Motion

Almost none: the index arrow moves 3px on hover and the toast fades. Reduced motion turns both off.

## Imagery

All photographs were generated for this theme with OpenAI's image tool through Codex on 23 December 2026. None shows a person, a real company or a real product, and none carries lettering or a logo. They stand in for two shoots, and each set follows one rule so that it reads as one.

- Product: one studio. A pale limestone ledge, a warm off-white wall, soft daylight from the left, the camera at bottle mid-height and at one distance, so the three family cards line up along one ledge.
- Works: one plant. Limewashed block walls, steel-framed windows, a grey concrete floor, overcast daylight and neutral white balance. The only strong colour is the glass, green or molten.

| Slot | File | What to put there |
|---|---|---|
| Home family cards, 5:3 | `photo-oil.webp`, `photo-water.webp`, `photo-jars.webp` | Each family of the range, shot on one set |
| Catalogue head, 3:2 | `photo-range.webp` | A group across the range and the glass colours, only shapes you make |
| Company, top, 21:9 (3:2 on narrow screens) | `photo-lehr.webp` | A wide view of a line |
| Company, batch | `photo-cullet.webp` | Your cullet bay |
| Company, under the process steps | `photo-hot.webp`, `photo-pallet.webp` | The forming machine, and a finished pallet of one mould |
| Company, services | `photo-mould.webp` | Your mould shop |
| News | `photo-lehr.webp` | One picture per story that has one |

Replace them with your own photographs under the same two rules. Keep a pallet to one mould and the glass to the colours you melt. `PHOTOS.md` records how each picture was made.

Bottle drawings are not photographs. They are technical drawings built in the page from each mould's height, width, neck diameter and shape, with a centre line and dimensions, at 0.8px to the millimetre on every card so two cards can be compared by eye.

## Components

Header with quote list count, large fact paragraph with linked figures, colour run line, family cards with photographs, page index rows, ruled fact tables, batch bar, numbered process steps, filter chips with live counts, mould card, quote list with trailer plan, colour runs table, news list, shift rota, job disclosure rows, two dialogs and a toast. All are on `components.html`.

## Responsive behaviour

Below 1180px the quote list moves under the catalogue and a floating button jumps to it once it has a line. Below 900px the pages move into a Menu button and two-column blocks stack. Below 560px the family cards stack, the colour runs table becomes stacked rows, the mould drawing narrows and filter labels sit above their chips. The crew rota and the lines table scroll inside their own regions.

## Accessibility

One `h1` in each view, moved to on navigation. A skip link, visible focus, native `details`, `select` and `dialog`. Filter state uses `aria-pressed`, the result count is a live region, the trailer plan and each outline have text alternatives, and the rota cells carry the shift name for screen readers.

## Do and don't

- Do state a figure once in the data and read it everywhere.
- Do put the date and the closing date beside anything that expires.
- Don't add a slogan, a globe, leaves, a timeline of dots or a carousel.
- Don't use the accent for decoration, or a glass colour for anything that is not glass.
- Don't name real customers.
