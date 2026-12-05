---
version: alpha
name: "Local News Site / The Dunvarra Dispatch"
description: "A reader-funded local news site for The Dunvarra Dispatch, a five-person newsroom covering an invented town on the Irish west coast. Pure white ground, calm Roboto Serif headlines and tabular figures, Libre Franklin for kickers, bylines and navigation, disciplined crimson marks, a 6+3+3 photograph-led front-page package with an unboxed Latest rail, varied lower section blocks, and every quoted figure printed as a computed table inside its story."

colors:
  ground: "#FFFFFF"
  on-ground: "#121416"
  ink: "#121416"
  ink-2: "#3D434A"
  ink-3: "#5B626B"
  surface: "#F3F4F5"
  on-surface: "#121416"
  line: "#E1E4E8"
  line-strong: "#8B939C"
  crimson: "#B4182D"
  accent: "#B4182D"
  crimson-deep: "#8F1224"
  on-crimson: "#FFFFFF"

fonts:
  font-serif: '"Roboto Serif", Georgia, "Times New Roman", serif'
  font-sans: '"Libre Franklin", "Helvetica Neue", Arial, sans-serif'

fontSizes:
  text-reader-h1: 44px
  text-reader-h1-mobile: 32px
  text-lead-h1: 42px
  text-lead-h1-mobile: 30px
  text-wordmark: 38px
  text-wordmark-mobile: 27px
  text-section-h1: 36px
  text-section-h1-mobile: 28px
  text-row-h: 26px
  text-row-h-mobile: 22px
  text-secondary-h: 24px
  text-secondary-h-mobile: 22px
  text-h2: 24px
  text-h2-mobile: 21px
  text-reader-standfirst: 22px
  text-reader-standfirst-mobile: 19px
  text-quote: 22px
  text-quote-mobile: 19px
  text-feature-h: 20px
  text-lead-standfirst: 19px
  text-lead-standfirst-mobile: 18px
  text-body: 19px
  text-body-mobile: 18px
  text-brief-h: 18px
  text-row-standfirst: 17px
  text-rail-h: 16px
  text-table: 15px
  text-byline: 14px
  text-caption: 13px
  text-kicker: 12px

typography:
  reader-h1:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-reader-h1}"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  lead-h1:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-lead-h1}"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-wordmark}"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.015em
  section-h1:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-section-h1}"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0em
  row-headline:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-row-h}"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0em
  secondary-headline:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-secondary-h}"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0em
  reader-h2:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0em
  reader-standfirst:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-reader-standfirst}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  pull-quote:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-quote}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  feature-headline:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-feature-h}"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: 0em
  lead-standfirst:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-lead-standfirst}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  body:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  brief-headline:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-brief-h}"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0em
  row-standfirst:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-row-standfirst}"
    fontWeight: 400
    lineHeight: 1.48
    letterSpacing: 0em
  rail-headline:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-rail-h}"
    fontWeight: 600
    lineHeight: 1.32
    letterSpacing: 0em
  table-cell:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-table}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  byline:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-byline}"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  caption:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-caption}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  kicker:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-kicker}"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.08em
  edition-line:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-kicker}"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.06em

rounded:
  radius: 2px
  radius-pill: 999px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 40px
  space-8: 56px
  space-9: 72px
  space-10: 96px

layout:
  page-max: 1280px
  page-pad: 32px
  page-pad-mobile: 20px
  gutter: 32px
  measure: 66ch
  lead-photo-max: 620px
  reader-photo-max: 700px
  border-thin: 1px
  rule-heavy: 2px
  rule-quote: 3px
  focus-width: 2px
  focus-offset: 2px
  photo-grade: "saturate(0.9)"

motion:
  dur: 160ms
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"

components:
  masthead:
    backgroundColor: "{colors.ground}"
    borderBottom: "{colors.line}"
    wordmarkColor: "{colors.ink}"
    editionColor: "{colors.ink-3}"
    memberButtonBorder: "{colors.crimson}"
    memberButtonText: "{colors.crimson}"
    memberButtonHoverBg: "{colors.crimson-deep}"
    memberButtonHoverText: "{colors.on-crimson}"
  section-nav:
    borderBottom: "{colors.ink}"
    borderBottomWidth: "{layout.rule-heavy}"
    linkColor: "{colors.ink-2}"
    activeColor: "{colors.ink}"
    countColor: "{colors.ink-3}"
  lead-package:
    gutter: "{layout.gutter}"
    dividerColor: "{colors.line}"
    leadPhotoMaxWidth: "{layout.lead-photo-max}"
    kickerColor: "{colors.crimson}"
  latest-rail:
    backgroundColor: "{colors.ground}"
    dividerColor: "{colors.line}"
    liveDotColor: "{colors.crimson}"
    timeColor: "{colors.ink-3}"
    headlineColor: "{colors.ink}"
  section-block:
    topRuleColor: "{colors.ink}"
    topRuleWidth: "{layout.rule-heavy}"
    dividerColor: "{colors.line}"
  data-table:
    headerBackground: "{colors.surface}"
    borderColor: "{colors.line}"
    totalRuleColor: "{colors.ink}"
    totalRuleWidth: "{layout.rule-heavy}"
  correction-note:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius}"
    labelColor: "{colors.ink}"
    timeColor: "{colors.ink-3}"
  member-band:
    backgroundColor: "{colors.surface}"
    topRuleColor: "{colors.ink}"
    progressTrackColor: "{colors.line}"
    progressFillColor: "{colors.crimson}"
    rounded: "{rounded.radius}"
  newsroom-block:
    topRuleColor: "{colors.ink}"
    portraitRounded: "{rounded.radius-pill}"
    roleColor: "{colors.ink-2}"
    beatColor: "{colors.ink-3}"
  reader-view:
    measure: "{layout.measure}"
    photoMaxWidth: "{layout.reader-photo-max}"
    quoteRuleColor: "{colors.ink}"
    quoteRuleWidth: "{layout.rule-quote}"
    dividerColor: "{colors.line}"
  focus-ring:
    color: "{colors.crimson}"
    width: "{layout.focus-width}"
    offset: "{layout.focus-offset}"
---

# design.md: Local News Site / The Dunvarra Dispatch

## Overview and intent

**The Dunvarra Dispatch** (`dunvarradispatch.example`) is a reader-funded local newspaper produced by a five-person newsroom for an invented town on the Irish west coast. The county is never named, the local authority is referred to only as "the council", and every person, club and street is invented. (The five staff names and six football club names were invented without checking against real individuals or clubs; any coincidence with a real person or club is unintended.)

The fixed moment of the edition is **Thursday 10 December 2026, 07:40**, the morning after the council voted 14 to 7 to adopt a three-year capital programme for 2027 to 2029, of which the first year, 2027, is an €18.4 million spending plan. Readers are people living in or from the town, checking the front page on a phone on the 7.55 bus or on a laptop at a desk. The stories are practical local reporting: a capital programme, a harbour slipway closure, a Status Yellow wind warning and tides, third-quarter rents, a Route 417 bus timetable, a Coastal League Division 2 football table, winter lights on the quay and a solstice walk.

The layout follows conventional digital newspaper anatomy: a left-aligned masthead with edition line and membership statement, a single-line section navigation bar with computed counts over a 2px ink rule, a three-column lead package (lead story, two secondaries, unboxed Latest rail), three rows of unequal section blocks below, a membership funding band, a five-person newsroom block and a plain three-column footer.

### The one quiet decision: the paper prints its working

Every figure a story quotes is also printed as a table inside that story (the 2027 spending plan, the three-day tide table, new-let rents, the six resurfacing roads, November planning applications, marina berth fees, the Route 417 timetable and the Division 2 league table). Every figure in both prose and tables is computed from one data object in the page so totals are always true sums and no two stories can contradict each other. Alongside this, the masthead and the member band print the exact computed member count and remaining goal (`2,412` of `3,000`, `588` to go) to show readers who pays for the room to be covered, with no advertising slots and no breaking-news ticker.

## Colour

The ground is pure white (`ground`, `#FFFFFF`). A single cool grey surface (`surface`, `#F3F4F5`) serves three functional roles: table header rows, the correction note box and the member band. Text uses three neutral ink steps: `ink` (`#121416`) for headlines, body prose and heavy 2px rules, `ink-2` (`#3D434A`) for standfirsts, secondary copy and table captions, and `ink-3` (`#5B626B`) for times, captions, credits, byline metadata and section counts.

Crimson (`crimson`, `#B4182D`; aliased as `accent` for catalog tooling) is strictly rationed to five uses:

1. Story kickers (all-caps labels above headlines).
2. The static live dot beside the word "Latest" in the front-page rail.
3. The resting border and label of the "Become a member" outline buttons (which fill with `crimson-deep` `#8F1224` and `on-crimson` `#FFFFFF` text on hover and press).
4. The fill of the membership progress bar.
5. The 2px keyboard focus ring (`outline-offset: 2px`), plus `crimson-deep` on link hover states.

Nothing else on the page carries colour; the photographs provide the only other colour. Body links are `ink` with a 1px underline (offset 3px); headlines are `ink` and underline on hover and focus. There is no dark mode, no background gradient and no tinted section chip.

### Measured WCAG 2 contrast pairs

| Token | Hex | Use | Measured contrast |
|---|---|---|---|
| `--ground` | `#FFFFFF` | Page background | |
| `--ink` | `#121416` | Headlines, body prose, heavy rules | 18.46:1 on ground, 16.77:1 on surface |
| `--ink-2` | `#3D434A` | Standfirsts, secondary text, table captions | 10.00:1 on ground |
| `--ink-3` | `#5B626B` | Times, captions, credits, byline metadata, counts | 6.17:1 on ground, 5.60:1 on surface |
| `--surface` | `#F3F4F5` | Correction note, table header row, member band | `--ink` 16.77:1 on it |
| `--line` | `#E1E4E8` | Decorative 1px hairlines only (never carries text) | 1.28:1 |
| `--line-strong` | `#8B939C` | Control edges on white ground | 3.11:1 on ground |
| `--crimson` | `#B4182D` | Kickers, static live dot, member button outline/text, progress fill, focus ring | 6.75:1 on ground, 6.13:1 on surface |
| `--crimson-deep` | `#8F1224` | Member button hover/pressed fill, link hover | 9.21:1 on ground |
| `--on-crimson` | `#FFFFFF` | Text on crimson or crimson-deep fill | 6.75:1 on crimson, 9.21:1 on deep |

Radio option containers inside the `--surface` member band use `--ink-3` (`#5B626B`, 5.60:1 on surface) for their outer borders so interactive boundaries remain well above WCAG 1.4.11 non-text contrast on the grey band.

## Typography

One Google Fonts `<link>` loads both families:

`https://fonts.googleapis.com/css2?family=Roboto+Serif:ital,opsz,wght@0,8..144,400;0,8..144,500;0,8..144,600;0,8..144,700;0,8..144,800;1,8..144,400&family=Libre+Franklin:wght@500;600;700&display=swap`

Fallbacks are `Georgia, "Times New Roman", serif` for Roboto Serif and `"Helvetica Neue", Arial, sans-serif` for Libre Franklin.

### Why Roboto Serif and Libre Franklin

**Roboto Serif** is a variable optical-size text and display serif (`opsz` 8 to 144, `font-optical-sizing: auto`). At 38px to 44px it draws sharper display contrast for the wordmark and lead headlines; at 15px to 19px it opens up for sustained reading and compact rail headlines. **Libre Franklin** (500, 600, 700) is a sturdy grotesque kept strictly for structural metadata: kickers, bylines, navigation links, the edition line, table column headers, pull-quote attributions and button labels.

Uppercase is restricted to kickers, the edition line, the table header row, the Latest rail section label, pull-quote attributions and the "Correction" label. Section headings, nav links, headlines and buttons remain in sentence case.

### Tabular-figures measurement

Measured prior to build:

- **Roboto Serif** renders aligned tabular numerals by default and keeps identical advance widths between regular and bold weights (`400` and `700`).
- **Libre Franklin** uses proportional figures that drift in columns.

Therefore **no number ever sits in a table or a column in Libre Franklin**. Every data table, every relative and absolute time, every navigation count, every member figure and every figure line uses Roboto Serif with `font-variant-numeric: tabular-nums lining-nums`.

### Type scale (1440px / 360px)

- Reader `h1`: `44px` / `32px`, Roboto Serif 700, line-height `1.1`, tracking `-0.01em`.
- Front-page lead `h1`: `42px` / `30px`, Roboto Serif 700, line-height `1.08`, tracking `-0.01em`.
- Masthead wordmark: `38px` / `27px`, Roboto Serif 800, line-height `1.05`, tracking `-0.015em` (`-0.02em` at 360px), one line, left-aligned.
- Section and Latest view `h1`: `36px` / `28px`, Roboto Serif 700, line-height `1.15`.
- Section view row headline and member band heading: `26px` / `22px`, Roboto Serif 700, line-height `1.2`.
- Secondary story headline and opinion headline: `24px` / `22px`, Roboto Serif 700, line-height `1.2`.
- Reader subheading (`h2`): `24px` / `21px`, Roboto Serif 700, line-height `1.25`.
- Reader standfirst and pull quote: `22px` / `19px`, Roboto Serif 400 (italic for quotes), line-height `1.4`.
- Block feature headline: `20px`, Roboto Serif 700, line-height `1.22`.
- Lead standfirst: `19px` / `18px`, Roboto Serif 400, line-height `1.45`.
- Body prose: `19px` / `18px`, Roboto Serif 400, line-height `1.6`, measure `66ch`.
- Brief headline: `18px`, Roboto Serif 700, line-height `1.25`.
- Section row standfirst: `17px`, Roboto Serif 400, line-height `1.48`.
- Latest rail headline: `16px`, Roboto Serif 600, line-height `1.32`.
- Table body text and housing figure line: `15px` (`14px` compact, `12px` mobile league table), Roboto Serif 400, `tabular-nums`.
- Bylines, nav links and edition support line: `14px`, Libre Franklin 600 (Roboto Serif for member count).
- Captions, credits and relative times: `13px`, Roboto Serif 400.
- Kickers, edition line and table header cells: `12px`, Libre Franklin 500 or 700, uppercase.

## Layout

- **1440px desktop**: `1280px` (`--page-max`) centred container leaving `80px` margins on each side, divided into 12 equal columns with `32px` (`--gutter`) gutters.
- **Lead package**: 6 columns (lead story, `624px` wide with photograph capped at `620px`) + 3 columns (two secondaries, `296px`) + 3 columns (unboxed Latest rail, `296px`). All three columns share a balanced vertical rhythm so the entire lead story, both secondaries and the 8-item rail sit together in the opening viewport.
- **Lower front page**: three asymmetric rows driven directly by `BLOCKS` in the data script (`4 + 8`, `3 + 5 + 4`, `5 + 4 + 3`), ensuring varied editorial rhythm rather than a uniform card grid. Stories already in `PACKAGE` (`s01`, `s02`, `s03`) never repeat in the lower blocks.
- **Reader view**: single centred column (`max-width: 840px` outer wrapper, `max-width: 700px` and `66ch` inner reading measure) with masthead and section navigation preserved above so readers can move to any section at any point.

## Borders (no elevation)

There is **no elevation** anywhere in this theme: zero box shadows, zero glowing effects, zero floating cards. Hierarchy relies on typography, whitespace and three line weights:

- `--border-thin` (`1px`, `--line` `#E1E4E8`): vertical hairlines centred in the 32px gutters between package columns and between blocks in a row, horizontal hairlines between rows, rail items, briefs and table rows, and the box border of the correction note. No column rules appear inside running text.
- `--rule-heavy` (`2px`, `--ink` `#121416`): the bar beneath the section navigation, the top rule above every section block heading, the top rule of the member band, newsroom block and footer, the total rule of data tables, and the active section nav indicator.
- `--rule-quote` (`3px`, `--ink` `#121416`): left border on reader pull quotes only.

## Shape

Two radius tokens keep geometry crisp and editorial:

- `--radius` (`2px`): story photographs, outline buttons, radio option frames, the correction note box, the progress bar track and the member band container.
- `--radius-pill` (`999px`): strictly reserved for the five circular newsroom portraits (in the newsroom block, the opinion column and the reader byline row) and the 7px static live dot.

## Motion

Motion is restrained to `--dur: 160ms` with `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`:

- Hover colour transitions on links and outline buttons.
- A subtle 160ms opacity fade-in when opening the article reader.
- The crimson live dot beside "Latest" is completely static (a newspaper live marker is a state, not an animation).
- There are no scroll-reveal animations, no parallax effects, no hover card lifts and no animated number counters.
- Under `prefers-reduced-motion: reduce`, all transitions, animations and smooth scrolling collapse immediately.

## Imagery

All 14 prepared WebP files live flat in `src/content/themes/local-news-site/`: nine story photographs (eight CC BY 2.0, one CC0 1.0) and five staff portraits (all CC0 1.0). No external images, CSS background images or placeholder graphics are used.

### Photography direction: one light, one season

Story photographs show places and objects only (a harbour entrance, a headland, a jetty in fog, a marina, a sea wall ladder, two bus shelters and a quay at dusk) with zero people's faces. The set is chosen for overcast Irish west-coast December light: wet stone, flat grey water, low winter sun and dusk. A single mild CSS grade (`--photo-grade: saturate(0.9)`) pulls the greener frames gently toward the grey December palette. The five stock staff portraits are cropped crown-to-chin at their native size (`300` to `400` px square, never enlarged) and unified with `filter: grayscale(1)` inside circular frames so five separate stock shoots read as one newsroom set.

### Captions, credits and the 1024px resolution limit

Every caption describes only what is physically visible in the frame and never names a real place or claims that the photograph depicts the invented town of Dunvarra. Because eight of the nine story photographs are CC BY 2.0 (the ninth is CC0 1.0 and credited anyway), **every displayed story photograph prints its credit line** directly underneath (`{caption} Photo: {credit}, {licence}`, or `Photo: {credit}, {licence}` under compact section-view thumbnails).

The source story photographs are `1024px` on the long edge (and `600 x 483` for `shelterTimber`, cropped to remove a transport brand mark). Nothing is ever enlarged beyond its natural width or displayed wider than `700 CSS px`:

- Front-page lead photograph: capped at `620px` (`--lead-photo-max`) in a `16:9` frame (`object-fit: cover`).
- Reader photograph: capped at `700px` (`--reader-photo-max`) at its natural aspect ratio, narrowed further to `600px` for `shelterTimber` and `480px` for the portrait-format `seaWall` (`768 x 1024`).
- Section view thumbnails: `240px` wide in `16:9` (`object-position: top` on `seaWall` so the top of the sea wall and iron ladder remain framed).

### Front-page selection and known weak frames

Each front-page block shows at most one photograph, and all five photographs on the front page are distinct files: `harbourEntrance` (lead `s01`), `headland` (weather secondary `s02`), `marina` (Harbour block `s07`), `shelterTimber` (Transport block `s12`) and `quayDusk` (Culture block `s13`). The remaining four photographs (`jettyFog`, `seaWall`, `shelterStone`, `harbourMouth`) appear only in the section view and reader. Keeping `jettyFog` off the front page leaves the lead's calm harbour as the only grey-water frame above the fold; keeping `shelterStone` (brighter summer grass) off the front page preserves the grey December one-season rule.

### Shot list

| Key and file | Pixels | Story | Where shown |
|---|---|---|---|
| `harbourEntrance` / `photo-harbour-entrance.webp` | 1024 x 576 | `s01` spending plan (lead) | Front page lead (max 620px, 16:9, eager), section, reader (max 700px) |
| `headland` / `photo-headland.webp` | 1024 x 576 | `s02` wind warning | Front page secondary (4:3, eager), section, reader (max 700px) |
| `jettyFog` / `photo-jetty-fog.webp` | 1024 x 576 | `s06` slipway closure | Section thumbnail, reader (max 700px) |
| `marina` / `photo-marina.webp` | 1024 x 624 | `s07` marina fees | Harbour block feature, section, reader (max 700px) |
| `seaWall` / `photo-sea-wall.webp` | 768 x 1024 | `s08` sea wall | Section thumbnail (16:9 from top), reader (max 480px) |
| `shelterStone` / `photo-shelter-stone.webp` | 1024 x 683 | `s11` bus shelters | Section thumbnail, reader (max 700px) |
| `shelterTimber` / `photo-shelter-timber.webp` | 600 x 483 | `s12` timetable | Transport block feature, section, reader (max 600px) |
| `harbourMouth` / `photo-harbour-mouth.webp` | 1024 x 768 | `s14` solstice walk | Section thumbnail, reader (max 700px) |
| `quayDusk` / `photo-quay-dusk.webp` | 1024 x 576 | `s13` winter lights | Culture block feature, section, reader (max 700px) |
| `photo-byline-{roache,denvir,marrinan,treacy,brogan}.webp` | 300 to 400 square (roache 300, treacy 330, the rest 400) | Five staff | Newsroom (88px circle), Opinion (64px circle), Reader byline (48px circle), grayscale |

All five portraits were checked against the catalog portrait sheet on 5 December 2026 with no repeated faces (small hand details remain at the circle edge of Roache and Marrinan).

### Replacing a photograph

Choose overcast natural-light photographs of places or infrastructure with no visible logos or identifiable private individuals. Export as WebP (quality 78 to 80, under 220 KB, up to 1600px wide for production 2x screens). Update the matching entry in `PHOTOS` with exact `src`, `width`, `height`, factual `alt`, factual `caption`, `credit` and `licence`, and update `PHOTOS.md` with the source URL and licence terms.

## Components

### Masthead

Full-width container with `1px` bottom hairline. Left side holds the large left-aligned wordmark (`38px` / `27px` mobile, Roboto Serif 800, `-0.015em` tracking, one line) linking to `#/`. Right side holds the computed member line (`2,412 members. No advertising.`) in Roboto Serif tabular-nums and the outline "Become a member" button (`1.5px` crimson border and text, fills `crimson-deep` with white text on hover). Directly underneath sits the computed uppercase edition line (`THURSDAY 10 DECEMBER 2026 · MORNING EDITION · UPDATED 07:40`).

### Section nav

Horizontal `<nav aria-label="Sections">` separated from the front page by a `2px` `--ink` bottom rule. Lists `Front page` (`#/`) followed by all eight entries from `SECTIONS` (`#/section/<id>`), each displaying its computed story count in Roboto Serif tabular-nums. The active route carries `aria-current="page"` with `--ink` text and a `2px` `--ink` bottom border.

### Lead package

Twelve-column grid (`6 + 3 + 3`) separated by `1px` vertical hairlines in the 32px gutters:

- **Lead (cols 1 to 6)**: `16:9` photograph (max `620px`), caption and credit, crimson caps kicker, `42px` `<h1>` headline, `19px` standfirst, `By Cathal Denvir`, relative time with `updated 06:52` and computed `1 min read`.
- **Secondaries (cols 7 to 9)**: `s02` (4:3 photograph, caption and credit, kicker, `24px` `<h2>` headline, byline and relative time) over a `1px` hairline, followed by `s03` (text only, kicker, `24px` `<h2>` headline, standfirst, byline and relative time).
- **Latest rail (cols 10 to 12)**: `<aside aria-label="Latest stories">`.

### Latest rail

Deliberately unboxed: pure white background, no card border, no tinted panel and no crimson vertical markers beside items. Header displays a static 7px crimson dot beside `Latest` and `Updated 07:40`. Lists the 8 newest stories by `published`, separated only by `1px` hairlines. Each item shows relative time (Roboto Serif 13px `ink-3`), section name (Libre Franklin 12px caps `ink-3`) and headline (Roboto Serif 600, 16px). Footer link `"All 16 stories, newest first"` opens `#/latest`.

### Section block

Each lower front-page block opens with a `2px` `--ink` top rule, sentence-case section heading linking to `#/section/<id>`, and computed story count. Blocks vary in anatomy by editorial role:

- **Council (4 cols)**: two text-only briefs (`s05`, `s10`).
- **Harbour (8 cols)**: internal two-column split with `s07` feature (photograph, headline, standfirst, byline) on the left and `s06`, `s08` briefs stacked on the right behind a vertical hairline.
- **Housing (3 cols)**: `s09` brief followed under a hairline by the computed figure line (`62 serviced sites, about €85,000 a site, offered from March`) in Roboto Serif 15px.
- **Weather and tides (5 cols)**: compact three-day tide table computed from `TABLES.tides` (highest tide bolded) and the link `"Status Yellow wind warning from Friday afternoon"` to `#/story/s02`.
- **Transport (4 cols)**: `s12` feature (timber shelter photograph) over `s11` brief.
- **Sport (5 cols)**: `s04` headline and standfirst, full 6-club Division 2 league table (Dunvarra Town bolded), and `s16` brief beneath.
- **Culture (4 cols)**: `s13` feature (quay at dusk photograph) over `s14` brief.
- **Opinion (3 cols)**: Declan Roache's 64px circular B&W portrait, name and role, `s15` kicker, headline and standfirst.

### Story row (section view)

Used on `#/section/<id>`. Rows with photographs render a `240px` `16:9` thumbnail on the left with credit below and text on the right; rows without photographs omit the thumbnail column entirely so text aligns flush left (never an empty placeholder box). Displays crimson kicker, `26px` headline, `17px` standfirst, byline and relative time. Single-story sections append `"That is everything in this section this week."`

### Table

Every data table (`programme`, `tides`, `rents`, `roads`, `planning`, `fees`, `timetable`, `league`) sits inside a keyboard-focusable horizontal scroll wrapper (`role="region"`, `tabindex="0"`, `aria-label` matching the table caption). Caption sits above in Roboto Serif 600 `13px`; `<thead>` uses `--surface` background and Libre Franklin 700 `12px` caps; `<tbody>` and `<tfoot>` use Roboto Serif `15px` (`14px` compact, `12px` mobile league) with `tabular-nums lining-nums` and right-aligned numeric columns. Totals use a `2px` `--ink` top rule. In the spending plan table, the harbour line's two parts appear indented beneath it.

### Correction note

Appended at the foot of the story body when `{ correction }` is present (`s01`). Sits on `--surface` (`#F3F4F5`) with a `1px` `--line` border and `2px` radius, headed by uppercase `CORRECTION` in Libre Franklin 700 `12px`, followed by the expanded correction prose and the computed update timestamp from `story.updated`.

### Member band

Sits below the lower blocks on `--surface` with a `2px` `--ink` top rule. Displays `"No advertisers. 2,412 members pay for this."`, a 6px progress bar (`--line` track, `--crimson` fill at computed `80.4%`, `role="img"`, `aria-label="2,412 of 3,000 members, 80 per cent"`), the computed goal sentence (`588 to go. At 3,000 the Dispatch can pay for ...`), three native amount radios (`€5`, `€10`, `€20` a month) and the outline button. Pressing the button updates an inline polite live region (`aria-live="polite"`) with `"Thank you. This is a demo page, so nothing was sent."` Pressing the masthead button navigates to `#/` if needed, scrolls to the band and focuses its heading.

### Newsroom block

Anchored by a `2px` `--ink` top rule with `"The newsroom"` heading and corrections `mailto:` line. Displays all five entries from `STAFF` in a five-column grid at desktop: `88px` circular B&W portrait, name (Roboto Serif 700), role (Libre Franklin 600) and beat (Roboto Serif 400).

### Reader and Latest views

- **Reader (`#/story/<id>`)**: breadcrumb (`Front page / Section`), crimson kicker, focused `44px` `<h1>`, `22px` standfirst, byline row (48px circular B&W portrait, `By Name, role`, full publication date, update time if present, computed reading time), optional photograph (max 700px / 600px / 480px) with caption and credit, `66ch` body (paragraphs, `24px` `<h2>`, `3px` ink-ruled italic pull quotes, full-width computed tables, correction note), `"More in {Section}"` list and `"Back to the front page"` link. Pressing `Escape` or browser Back restores the prior list scroll position.
- **Latest (`#/latest`)**: breadcrumb, focused `36px` `<h1>` `"Latest"`, computed summary (`"16 stories since Monday 7 December"`), and all 16 stories grouped by day heading with a `120px` relative-time column on the left and kicker, section name and headline on the right, with no photographs.

### Routes and focus

| Hash | View | Document title | Focus on arrival |
|---|---|---|---|
| `#/` or unknown | Front page | `The Dunvarra Dispatch` | Restores saved scroll when returning from reader |
| `#/section/<id>` | Section view | `{Section} · The Dunvarra Dispatch` | Focused dynamic `<h1>` |
| `#/story/<id>` | Reader view | `{Headline} · The Dunvarra Dispatch` | Focused dynamic `<h1>`, scroll top |
| `#/latest` | Latest view | `Latest · The Dunvarra Dispatch` | Focused dynamic `<h1>`, scroll top |

## The data model

All content and figures are driven by the verbatim data block between `/* @stories-start */` and `/* @stories-end */`: `SITE`, `SECTIONS`, `STAFF`, `PROGRAMME`, `TABLES`, `PHOTOS`, `STORIES`, `PACKAGE`, `BLOCKS`, the computed `FIG` dictionary and the formatting helpers (`eur`, `pct`, `pctText`, `pm`, `expand`, `wordCount`, `minutes`, `relative`, `weekday`, `hhmm`, `NOW`). Every story string passes through `expand()` before entering the DOM so no raw `{{token}}` can ever appear.

### Invariants that are always true

1. **Section counts sum to the total**: `Council (3) + Harbour (3) + Housing (2) + Transport (2) + Weather and tides (1) + Sport (2) + Culture (2) + Opinion (1) === 16`.
2. **Spending plan lines sum to the total**: the seven `PROGRAMME.lines` amounts sum to `€18,400,000` (`PROGRAMME.total`), and the harbour line's two parts (`€1,700,000 + €400,000`) sum to `€2,100,000`.
3. **Tides are 12 h 25 min apart**: every consecutive predicted high water in `TABLES.tides` advances by 12 hours and 25 minutes (`04:12`, `16:37`, `05:02`, `17:27`, `05:52`, `18:17`), and the maximum height (`5.0 m` on Saturday at `17:27`) is computed directly from the rows.
4. **League table arithmetic reconciles**: for every club in `TABLES.league`, `P === W + D + L` and `Pts === 3 * W + D`.
5. **Relative times and dates come only from `SITE.now`**: the page never calls `Date.now()` or `new Date()` without an ISO argument; all timestamps are fixed against `2026-12-10T07:40:00Z`.
6. **Chronology respects the vote**: stories published before Wednesday 9 December 21:05 (`PROGRAMME.vote.at`) speak of the spending plan as going to the council rather than already passed.
7. **Member count and goal are identical everywhere**: masthead, Opinion column (`s15`), member band heading, progress bar, goal sentence and footer all derive from `SITE.members` (`2,412`) and `SITE.goal` (`3,000`).

## Responsive behaviour

Zero page-level horizontal overflow across all widths from `360px` to `1920px`:

- **1440px desktop**: `1280px` centred container, `6 + 3 + 3` lead package with vertical hairlines, three asymmetric block rows (`4 + 8`, `3 + 5 + 4`, `5 + 4 + 3`), five-column newsroom.
- **1024px (`<= 1120px`)**: lead package shifts to `7 + 5` (lead alongside stacked secondaries) with the Latest rail spanning full width below as a two-column list; lower blocks shift to a two-column grid (third block in three-block rows spans full width); newsroom shifts to three columns.
- **768px (`<= 860px`)**: lead package stacks to full-width lead, two secondaries side by side with a vertical hairline, and a single-column Latest rail below; lower blocks become one column; section nav scrolls horizontally inside its own bar with an alpha right-edge fade; newsroom uses two columns.
- **360px (`<= 640px`)**: one column with `20px` side padding (`320px` measure); wordmark steps to `27px` on one line, edition line wraps cleanly, member count and button drop underneath; nav links expand to `44px` touch height; lead photograph fills the `320px` column and headline drops to `30px`; tables scroll horizontally inside their own `role="region"` wrapper with a right-edge fade while the league table keeps all columns legible at `12px`; newsroom items use a compact horizontal `72px` portrait row.

## Accessibility

- `lang="en-GB"`, descriptive `<title>` updated per route, `<meta name="description">`.
- Semantic landmarks: `<header>`, `<nav aria-label="Sections">`, `<main id="main">`, `<aside aria-label="Latest stories">` and `<footer>`.
- First focusable element is `"Skip to main content"` linking to `#main`, revealed on focus in `on-crimson` white on `crimson` (`6.75:1`).
- **Single visible `<h1>` strategy**: the wordmark is an `<a>`, never an `<h1>`. The static HTML contains exactly one `<h1>` inside `#lead-slot`, which renders the front-page lead story headline (`42px` / `30px`). When navigating to Section, Reader or Latest views, `#view-front` receives `hidden` and the active view renders and focuses its own dynamic `<h1>` (`tabindex="-1"`, with no synthetic focus ring on the heading target).
- All interactive links, buttons, radio controls and scrollable table regions display a visible `2px` crimson focus ring (`outline-offset: 2px`).
- All `<time>` elements carry ISO `datetime` attributes and full absolute-time `title` tooltips.
- Inline Lucide arrow SVGs carry `aria-hidden="true"` beside visible link text.
- Member amount choices use native radio inputs inside a `<fieldset>` with a visually hidden `<legend>`, paired with a polite live region (`aria-live="polite"`) for the demo submission message.

## Do and don't

- **Do** keep pure white ground, cool grey structural hairlines and rationed crimson strictly to kickers, the static live dot, member button borders, the progress fill and focus rings.
- **Do** set every figure, table, count and timestamp in Roboto Serif with `font-variant-numeric: tabular-nums lining-nums`.
- **Do** compute every count, sum, share, relative time, reading time and member figure from the single data block and pass every string through `expand()`.
- **Do** print the credit line (photographer and licence) under every story photograph and keep captions strictly descriptive of what is in the frame.
- **Do** keep the Latest rail unboxed and render lower blocks strictly from `BLOCKS` without repeating `PACKAGE` stories.
- **Don't** add a hero photograph, full-bleed image, gradient, glow, drop shadow, breaking-news ticker, advert slot or weather emoji.
- **Don't** enlarge photographs past their source width or display any photograph wider than `700 CSS px` (`620px` for the front-page lead).
- **Don't** use coloured section chips, a uniform tile grid of equal cards, broadsheet column rules inside text, em dashes, en dashes, exclamation marks or real people, companies or counties.

## Tells table

| The generated version | This page |
|---|---|
| A centred blackletter or Playfair masthead, a red BREAKING ticker, a tile wall of twelve equal cards | A left wordmark, one lead, two secondaries and an unboxed Latest rail; blocks of different shapes (a list, a table, a feature); no ticker |
| Ad slots and a "Sponsored" band | No advertising, stated in the masthead; reader funding is a computed count and a thin progress bar |
| A weather widget with an emoji | A tide table: high water time and height for three days, 12 h 25 min apart, the highest marked |
| Real politicians, parties, a wire service, a named club | The council is "the council"; councillors quoted on policy only; clubs, streets and people invented; no wire |
| Stock-photo faces under invented headlines | Story photographs show places and objects only; faces appear only as five grayscale newsroom bylines |
| "5 min read" typed by hand, "just now" for everything | Reading time and relative times computed from the fixed moment `SITE.now`, paired with absolute timestamps |
| A broadsheet drawn with column rules everywhere | Digital-native news layout: single 1px hairlines between columns and blocks, 2px ink rules only under nav and above section headings |
| Everything is a card with a shadow | Text directly on white; one cool grey surface reserved for table headers, correction notes and the member band |
| An invented town with a real county | The county is never named; the council is "the council" |
| A sunny Mediterranean harbour | Grey December light, wet stone and dusk: photographs chosen for one light and one season, graded gently with `saturate(0.9)` |

## Known gaps

- **The date is the paper's own.** The masthead says Thursday 10 December 2026, 07:40. That is deliberate: it is the edition date inside the theme's invented world (the morning after the council vote), a few days after the day the theme was written. The page never reads the real clock, so every relative time ("38 min ago") is computed from `SITE.now` and is the same on every visit. To run it live, set `SITE.now` to the current time and the stories' `published` times to times before it; the invariants (newest first, no story after the moment) then still have to hold.
- **Photograph resolution.** The nine story photographs are 1024px on the long edge, below the 1200px and 1800px a lead usually wants, and nothing is enlarged. The theme is designed around that: no full-bleed photograph, the lead is 620px wide on the front page and 700px at most in the reader. They are a little soft on a 2x screen. Replace them with 2000px originals of your own town for production.
- **One light, mostly.** Two frames break the grey December rule a little: the stone bus shelter in a green summer scene (kept off the front page) and the headland, which has bright sun on the water. The sea wall photograph has a patch of blue sky.
- **Recognisable places.** Several photographs show real, recognisable harbours. Their captions never name them and the stories they illustrate are about spending, a closure and a walk, not about a person or a failure. Keep it that way when you swap in your own copy.
- **Portraits.** Five stock models stand for five invented staff. Two circles still show a fingertip or a raised hand at the edge; the editor's photograph is a man looking down, not at the camera. Two portraits were swapped late after a face audit found a repeat in another theme, so check any replacement against your own set.
- **Data, not a feed.** Every story, table and figure is one object in the page. The member button sends nothing, the corrections address is an invented `.example` address, and the page never reads the real clock.
- **Names unchecked.** The town, the paper and the staff, clubs, streets and councillors are invented. A web search found no town called Dunvarra and no paper of that name, but trademark registers and domain registries were not checked, and the surnames are Irish ones that a real person may share.
- **Civic details are unverified.** The council procedure in the stories was written from general knowledge of Irish local government and was not checked against the Local Government Act 2001 or any council's standing orders. That covers: a 22-seat council voting 14 to 7 with one absence; a three-year capital programme adopted by a vote in December with its first year (2027) itemised as the "spending plan"; the running budget set at a separate budget meeting; a planning-application comment window of five weeks; and quarterly spending reports. Real councils differ in when they adopt a programme and who votes on what. Check each against your own council's documents before you reuse the wording.
- **Not verified.** Safari, Firefox, a real phone and a screen reader were not used. The page was checked in Chromium at 1440, 1024, 768, 390 and 360 wide.
