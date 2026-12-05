---
version: alpha
name: "Personal Blog / Slow Sand"
description: "A single-author personal blog for Aarne Vilppola, an invented controls engineer at a Finnish municipal waterworks writing about old technology that still works. Warm paper ground, calm Literata reading type, Sometype Mono strictly for dates, tags and code, one dated stream mixing essays, notes and links, and every count and reading time computed from a single entries array."

colors:
  ground: "#FAFAF7"
  on-ground: "#1A1C20"
  surface-2: "#F1F1EC"
  on-surface-2: "#1A1C20"
  ink: "#1A1C20"
  ink-2: "#45484F"
  ink-3: "#5E6169"
  line: "#E2E2DC"
  line-strong: "#8A8D93"
  link: "#1B6B50"
  accent: "#1B6B50"
  link-hover: "#13523D"
  visited: "#5A4A78"
  link-tint: "#E4EFE9"
  on-link-tint: "#1A1C20"
  offline: "#8A5300"
  offline-tint: "#FBF0DC"
  on-offline-tint: "#8A5300"
  on-link: "#FFFFFF"

fonts:
  font-serif: '"Literata", Georgia, "Times New Roman", serif'
  font-mono: '"Sometype Mono", ui-monospace, Menlo, monospace'

fontSizes:
  text-reading-h1: 44px
  text-reading-h1-mobile: 32px
  text-intro-h1: 32px
  text-intro-h1-mobile: 26px
  text-essay-title: 26px
  text-essay-title-mobile: 23px
  text-h2: 24px
  text-h2-mobile: 21px
  text-brand: 22px
  text-entry-title: 21px
  text-entry-title-mobile: 20px
  text-body: 19px
  text-body-mobile: 18px
  text-author-name: 18px
  text-month: 17px
  text-ui: 16px
  text-sm: 15px
  text-mono: 14px
  text-xs: 13px

typography:
  reading-h1:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-reading-h1}"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: 0em
  intro-h1:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-intro-h1}"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0em
  essay-title:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-essay-title}"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  h2:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  brand:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-brand}"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  note-title:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-entry-title}"
    fontWeight: 600
    lineHeight: 1.32
    letterSpacing: 0em
  link-title:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-entry-title}"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: 0em
  body:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  author-name:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-author-name}"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  month-heading:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-month}"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  ui:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-ui}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono-date:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono-tag:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  code:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  caption:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-mono}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  credit:
    fontFamily: "{fonts.font-serif}"
    fontSize: "{fontSizes.text-xs}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em

rounded:
  radius: 4px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 40px
  space-8: 56px
  space-9: 96px

layout:
  page-max: 1120px
  page-pad: 32px
  page-pad-mobile: 20px
  header-height: 88px
  gutter-col: 112px
  gutter-col-tablet: 96px
  gutter-gap: 8px
  body-col: 640px
  measure: 66ch
  sidebar-gap: 80px
  sidebar-col: 280px
  entry-gap: 40px
  portrait-size: 96px
  photo-max-h: 380px
  photo-portrait-w: 360px
  border-width: 1px
  rule-width: 2px
  focus-width: 2px
  focus-offset: 2px
  underline-offset: 3px
  icon-size: 16px

motion:
  dur: 160ms
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"

components:
  header:
    backgroundColor: "{colors.ground}"
    borderBottom: "{colors.line}"
    height: "{layout.header-height}"
    activeUnderline: "{colors.link}"
    activeUnderlineWidth: "{layout.rule-width}"
  filter-bar:
    borderTop: "{colors.line}"
    labelColor: "{colors.ink-3}"
    buttonColor: "{colors.ink-2}"
    countColor: "{colors.ink-3}"
    activeColor: "{colors.ink}"
    activeUnderline: "{colors.link}"
    activeHoverBackground: "{colors.link-tint}"
  entry-row:
    gutterWidth: "{layout.gutter-col}"
    bodyMaxWidth: "{layout.measure}"
    dividerColor: "{colors.line}"
    entryGap: "{layout.entry-gap}"
    dateColor: "{colors.ink-3}"
    kindColor: "{colors.ink-3}"
  offline-note:
    backgroundColor: "{colors.offline-tint}"
    ruleColor: "{colors.offline}"
    ruleWidth: "{layout.rule-width}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
  about-block:
    portraitSize: "{layout.portrait-size}"
    portraitRounded: "{rounded.radius}"
    dividerColor: "{colors.line}"
    sidebarWidth: "{layout.sidebar-col}"
  reading-view:
    bodyMaxWidth: "{layout.measure}"
    codeBackground: "{colors.surface-2}"
    codeRounded: "{rounded.radius}"
    dividerColor: "{colors.line}"
  archive-view:
    gutterWidth: "{layout.gutter-col}"
    rowHoverBackground: "{colors.surface-2}"
    dividerColor: "{colors.line}"
  focus-ring:
    color: "{colors.link}"
    width: "{layout.focus-width}"
    offset: "{layout.focus-offset}"
---

# design.md: Personal Blog / Slow Sand

## Overview and intent

Slow Sand (`slowsand.example`) is the personal blog of Aarne Vilppola, an invented controls engineer at a municipal waterworks in Finland, writing in British English about old technology that still works: telemetry over leased copper pairs, a relay pump controller from 1978, pencil logbooks, circular paper charts, engraved plastic labels and the slow sand filter itself.

The reader is an engineer, maintenance technician or curious reader who arrives from a shared essay link, reads to the end, then scrolls the stream to see what else the author writes about. The moment of the sample site is Saturday 5 December 2026; the newest entry is Thursday 3 December 2026 from the frozen hill reservoir hatch.

The page should feel like a well-kept notebook in a warm control room: calm serif text at a real reading measure, plain dates in their own gutter, a small square portrait in the right margin, and winter photographs only where a note or essay needs one. No hero photograph, no gradient banner, no round avatar hero, no card grid, no coloured tag pills, no dark mode toggle and no subscribe modal.

### The one quiet decision: the page is the ledger, not the shop window

One dated stream, newest first, carries essays, notes and links in the same reading column. Entries are told apart by typography and shape rather than by cards or thumbnails. Every count in the filter bar, every reading time and word count, the sidebar archive list, the archive view, the "Writing here since" note and the footer "Updated" date are computed from a single `SITE` and `ENTRIES` data structure so the blog never contradicts itself.

## Colour

The ground is `ground` (`#FAFAF7`), a warm paper off-white. `surface-2` (`#F1F1EC`) is reserved for code blocks, archive row hovers and image placeholders before decode. Text uses three quiet ink steps: `ink` (`#1A1C20`) for headings and prose, `ink-2` (`#45484F`) for secondary lines such as the intro subtitle, author role and month headings, and `ink-3` (`#5E6169`) for dates, kind labels, counts and photo captions.

Green (`link`, `#1B6B50`; `accent` is the same value under the name catalog tools look for) stays small and disciplined: links, the active filter button's 2px underline, the active nav underline and the focus ring. Visited external links and read essays shift to `visited` (`#5A4A78`). `link-tint` (`#E4EFE9`) appears only when hovering an already-active filter button. `offline` (`#8A5300`) and `offline-tint` (`#FBF0DC`) appear only on the offline link entry ("Modem tones, explained by ear"). Nothing else on the page carries colour; the photographs provide the only other colour.

Links are always underlined (`1px`, offset `3px`) so colour alone never marks a link. No dark mode is included in this theme.

### Measured WCAG 2 contrast pairs

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `ink` (`#1A1C20`) | `ground` (`#FAFAF7`) | 16.32:1 | Headings, body prose, active filter text |
| `ink-2` (`#45484F`) | `ground` (`#FAFAF7`) | 8.76:1 | Intro subline, author role, month headings, nav links |
| `ink-3` (`#5E6169`) | `ground` (`#FAFAF7`) | 5.92:1 | Dates, kind labels, counts, captions, footer credit |
| `ink-3` (`#5E6169`) | `surface-2` (`#F1F1EC`) | 5.47:1 | Muted text on code or archive hover surface |
| `ink` (`#1A1C20`) | `surface-2` (`#F1F1EC`) | 15.06:1 | Code blocks, archive row hover titles |
| `link` (`#1B6B50`) | `ground` (`#FAFAF7`) | 6.15:1 | Links, active underlines, focus ring |
| `link` (`#1B6B50`) | `surface-2` (`#F1F1EC`) | 5.68:1 | Links on archive hover surface |
| `link` (`#1B6B50`) | `link-tint` (`#E4EFE9`) | 5.46:1 | Active filter indicator on hover tint |
| `link-hover` (`#13523D`) | `ground` (`#FAFAF7`) | 8.72:1 | Link hover state |
| `visited` (`#5A4A78`) | `ground` (`#FAFAF7`) | 7.48:1 | Visited external links and read essays |
| `offline` (`#8A5300`) | `offline-tint` (`#FBF0DC`) | 5.61:1 | Offline aside rule and text accents |
| `offline` (`#8A5300`) | `ground` (`#FAFAF7`) | 6.05:1 | Offline word in source line |
| `on-link` (`#FFFFFF`) | `link` (`#1B6B50`) | 6.43:1 | Skip link text on link green |
| `line-strong` (`#8A8D93`) | `ground` (`#FAFAF7`) | 3.18:1 | Interactive control edges where needed (non-text) |

## Typography

One Google Fonts `<link>` loads **Literata** (optical size 7 to 72, weights 400, 500, 600 and 400 italic) and **Sometype Mono** (weights 400 and 500):

`https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;0,7..72,600;1,7..72,400&family=Sometype+Mono:wght@400;500&display=swap`

Fallbacks are `Georgia, "Times New Roman", serif` for Literata and `ui-monospace, Menlo, monospace` for Sometype Mono.

### Why Literata and Sometype Mono

Literata is designed for sustained long-form reading on screens: generous x-height, open counters, calm italics and an optical-size axis that tightens gently at display sizes (32px and 44px) while staying clear at 15px meta lines. Sometype Mono brings crisp, quiet numerals and punctuation without looking decorative.

To prevent terminal cosplay, Sometype Mono is restricted to exactly three roles:

1. **Dates** in the stream gutter ("3 Dec"), archive rows and the reading view date line ("Thursday 26 November 2026").
2. **Tag names with their counts** in the filter bar (`controls 3`) and tag buttons inside entries and essays (`telemetry`).
3. **Code** in `<pre><code>` configuration blocks.

Every other piece of text on the page, including kind labels ("Essay", "Note", "Link"), filter row labels ("Kind", "Tag"), kind filter buttons ("All 18"), source lines, reading time and word counts, month headings, captions, sidebar headings and footer dates, is set in Literata. There are no all-caps labels and no letter-spaced labels anywhere.

### Tabular-figures measurement

Prior to build, both families were measured for digit alignment:

- **Literata** has proportional digits by default (width spread of 17.2 units across 0 to 9), and switches to aligned tabular figures of identical width in regular and bold weights when `font-variant-numeric: tabular-nums` is declared.
- **Sometype Mono** is tabular by default.

Every count, date, reading time, word count and archive figure explicitly declares `font-variant-numeric: tabular-nums` so numbers stay aligned across live filter changes and fallback fonts.

### Type scale (1440px / 360px)

- Reading view `h1`: `44px` / `32px`, Literata 600, line-height `1.12`.
- Stream intro `h1`: `32px` / `26px`, Literata 400, line-height `1.3`.
- Essay title in stream: `26px` / `23px`, Literata 600, line-height `1.25`.
- Essay section `h2`: `24px` / `21px`, Literata 600, line-height `1.25`, `margin-top: 2em`.
- Brand wordmark: `22px`, Literata 600, line-height `1.2`.
- Note and link titles: `21px` / `20px`, Literata 600 (note) or 500 (link), line-height `1.32`.
- Body prose and essay excerpts: `19px` / `18px`, Literata 400, line-height `1.65`, measure `66ch`.
- Author name in sidebar: `18px`, Literata 600, line-height `1.3`.
- Month heading: `17px`, Literata 600, line-height `1.35`, `ink-2`.
- UI prose (nav links, kind filter buttons, sidebar about paragraphs): `16px`, Literata 400.
- Small labels and meta (kind labels italic, source lines italic, meta line, filter row labels italic, author role, code blocks): `15px`.
- Mono dates, tags, photo captions and sidebar "Writing here since" line: `14px`.
- Photo credit line and footer licence line: `13px`.

## Layout

- **1440px desktop**: `1120px` (`--page-max`) centred container. Header is `88px` tall (`--header-height`) with the brand left and primary nav right. Below the header, the page grid holds the primary column (`112px` date gutter, `8px` gutter gap, `640px` body column) beside a `280px` right sidebar separated by an `80px` gap (`112 + 8 + 640 + 80 + 280 = 1120px`).
- **Reading axis**: the intro (`h1` and subtitle) and filter bar align with the `640px` body column (starting after the `112px` date gutter and `8px` gap). Month headings span the stream width with a hairline below, anchoring the date column above each month's entries.
- **Vertical rhythm**: months are separated by `56px` (`--space-8`); entries within a month are separated by `40px` (`--entry-gap`) with a hairline centred between them.
- **Sticky sidebar**: on desktop (`> 1100px`), the sidebar begins aligned with the top of the filter bar in the stream view (or at the top of the reading/archive view when the intro is hidden). It switches to `position: sticky; top: 24px` only when its rendered height plus vertical margin fits within the viewport height; otherwise it stays static so the bottom of the sidebar is never trapped off screen.

## Borders and elevation

There is **no elevation** in this theme: zero drop shadows anywhere on the page, no floating cards and no raised panels. Structure relies on whitespace, typography and hairlines.

Two border tokens keep structural lines separate from interactive edges:

- `--line` (`#E2E2DC`): strictly decorative `1px` hairlines under the header, above the filter bar, under month headings, between entries, between sidebar sections and above the footer.
- `--line-strong` (`#8A8D93`): `3.18:1` on ground, reserved for any interactive control edge that needs a visible boundary.
- `--rule-width` (`2px`): used only for active underlines (`link`) and the left rule of the offline note aside (`offline`).

## Shape

One radius token, `--radius: 4px`, applies only to photographs, the author portrait, code blocks and the outer corners of the offline note aside. Buttons and tags have no boxes, borders or pill backgrounds; they read as plain text controls underlined on active state.

## Motion

Motion is restrained to one duration and one curve:

- `--dur: 160ms`
- `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`

Used strictly for link and filter colour transitions and the reading view fading in. There are no scroll reveals, no parallax, no hover lifts and no animated counters. Under `prefers-reduced-motion: reduce`, all transitions and animations collapse to `0.01ms`.

## Imagery

All eight prepared photographs live flat in `src/content/themes/personal-blog/` as WebP files. Every entry photograph shows places or objects in northern winter light (low sun, snow, cold blues and dim plant rooms) with no people, so the stream reads as one person's year. The portrait is a square crop of a stock model; the invented author has no connection to the person pictured. No colour filters, tints or overlays are applied, and text never sits on top of a photograph.

### Shot list

| Key / file | Pixels | Where shown | Display sizing |
|---|---|---|---|
| `ridge` / `photo-ridge.webp` | 1024 x 575 | Note "Minus 24 at the reservoir hatch" (stream, first viewport) | Full body column (640px), max-height 380px, eager load |
| `mast` / `photo-mast.webp` | 960 x 640 | Essay "Telemetry over a copper pair" (reading view only) | Full reading column, natural 3:2 ratio, lazy |
| `plantroom` / `photo-plantroom.webp` | 960 x 646 | Essay "The pump controller from 1978" (reading view only) | Full reading column, natural ratio, lazy |
| `frost` / `photo-frost.webp` | 1280 x 960 | Essay "Slow sand" (reading view only) | Full reading column, natural 4:3 ratio, lazy |
| `panel` / `photo-panel.webp` | 585 x 636 | Note "Circular charts" (stream) | Portrait: `360px` wide (`--photo-portrait-w`), max-height 380px, lazy |
| `logbook` / `photo-logbook.webp` | 960 x 640 | Essay "A logbook with a pencil tied to it" (reading view only) | Full reading column, natural 3:2 ratio, lazy |
| `valve` / `photo-valve.webp` | 1024 x 683 | Note "Engraved labels" (stream) | Full body column, max-height 380px, lazy |
| `photo-portrait.webp` | 350 x 350 | Sidebar about block | `96 x 96` square, `4px` radius, eager load |

### Captions and credits

Captions always state what is physically in the frame and never claim where or when the photograph was taken (for example, "A ploughed road through snow-laden pines under a low sun."). Under every entry photograph, the caption renders `photo.alt` at `14px` in `ink-3`, followed by `Photo: {credit}` at `13px` in `ink-3`. All eight files are CC0 1.0 (details in `PHOTOS.md`); the theme credits them under each picture and in the footer anyway.

### Replacing a photograph

Choose natural-light photographs of objects, equipment or winter landscapes without visible maker logos. Export as WebP at quality 76 to 78, keeping files under 220 KB and up to 1280px wide. Update the matching entry in `SITE.photos` (or `SITE.author.portrait`) with the new `src`, exact pixel `width` and `height`, factual `alt` text and `credit`. Portrait images (`height > width`) automatically render at `360px` wide in the stream. Update `PHOTOS.md` with the new licence and source URL.

## Components

### Header and primary nav

Full-width `1120px` container, `88px` tall, `1px` `line` hairline below. Brand "Slow Sand" (`Literata` 600, `22px`) links to `#/` on the left. Four links sit on the right: `Stream` (`#/`), `Archive` (`#/archive`), `About` (`#about`) and `Feed` (`https://slowsand.example/feed.xml` with Lucide `rss` icon). The current view carries `aria-current="page"` and a `2px` `link` underline.

### Filter bar and status line

Two rows of plain text buttons aligned with the body column, separated from the intro by a `1px` top hairline:

- Row 1: `Kind` label (Literata italic 15px `ink-3`), followed by `All`, `Essays`, `Notes`, `Links` in Literata 16px with tabular counts in `ink-3`.
- Row 2: `Tag` label (Literata italic 15px `ink-3`), followed by the six tags from `SITE.tags` in Sometype Mono 14px with tabular counts.

Active buttons use `aria-pressed="true"`, `ink` text and a `2px` `link` underline; hovering an active button adds `link-tint` (`#E4EFE9`). Kind and tag combine with logical AND, counts are faceted (each row reflects the other active filter), and clicking an active tag clears it.

Buttons are built once and updated in place, so keyboard focus stays on the button just pressed. A button whose count drops to zero stays focusable but dims to `ink-3` (`is-zero`).

Directly underneath sits a status line. Its text is a polite live region (`aria-live="polite"`, `aria-atomic="true"`): `"Showing 18 of 18 entries."` with no filter, `"Showing 2 of 18: notes tagged winter."` with one. A `"Clear filters"` text button follows the text, outside the live region so it is not announced, and appears only while a filter is active.

### Stream entry rows (essay, note, link)

Each entry is an `<article>` laid out as a two-column grid (`112px` date gutter in Sometype Mono 14px `ink-3` with `<time datetime>`, beside the `640px` body column):

- **Essay**: italic kind label `"Essay"`, title link (`Literata` 600, `26px`, underlined, visited shifts to `visited`), one-paragraph excerpt (`19px / 1.65`), and meta line with computed `"N min read, X words"` (`tabular-nums`), a mono tag button that filters the stream, and `"Read the essay"` with Lucide `arrow-right`. Essays show no photograph in the stream.
- **Note**: italic kind label `"Note"`, plain non-link title (`Literata` 600, `21px`), full body paragraphs, optional photograph with caption and credit (`360px` wide if portrait, otherwise full column with `max-height: 380px`), and meta line with mono tag button.
- **Link**: italic kind label `"Link"`, external link title (`Literata` 500, `21px`, underlined, Lucide `arrow-up-right` 16px after it, same-tab navigation), italic source line (`"The Well Yard · wellyard.example"`), commentary paragraphs and mono tag button.

### Offline link entry

For link entries carrying an `offline` field ("Modem tones, explained by ear"), the entry keeps its chronological place and counts as a link:

- Title renders as plain text in `ink`, not an anchor.
- Source line appends `· offline` with the word `offline` in `--offline` (`#8A5300`).
- Below the commentary, a quiet aside sits on `--offline-tint` (`#FBF0DC`) with a `2px` left rule in `--offline`, displaying `entry.offline` followed by a `"Write to me"` mailto link.

### Empty state

When an active kind and tag combination matches zero entries (for example, Essays + `tools`), the stream renders a plain message naming the combination (`"No essays tagged tools yet."`) and two text buttons: `"Show all tools entries"` (clears kind) and `"Show all essays"` (clears tag).

### Sidebar about block, archive mini list and feed

`280px` right column containing:

1. **About block** (`id="about"`): `96 x 96` square portrait (`4px` radius), name (`Literata` 600, `18px`), role (`15px` `ink-2`), both paragraphs from `SITE.author.about` (`16px`), and `"Write to me"` mailto with Lucide `mail` icon.
2. **Archive mini list**: hairline above, `"Archive"` heading, computed year totals (`2026 · 14 entries`, `2025 · 4 entries`, `tabular-nums`); the year is the link (`#/archive/2026`) and opens the archive view scrolled to that year, the count stays plain text in `ink-3`.
3. **Feed**: hairline above, `"Feed"` heading, one quiet sentence and the `slowsand.example/feed.xml` link with Lucide `rss` icon.
4. **Since line**: `"Writing here since October 2025"`, computed from the oldest entry's date, in `14px` `ink-3`.

### Reading view (`#/essay/<id>`)

When an essay opens, the stream intro, filter bar and stream list receive the `hidden` attribute while the sidebar remains visible on desktop. Built into `<article id="reading-view">` inside `<main>`:

- `"Back to the stream"` link with Lucide `arrow-left` restoring filter state and scroll position.
- Kicker `"Essay"` (Literata italic `ink-3`) followed by the tag in Sometype Mono.
- Dynamic `<h1>` title (`44px / 1.12` at 1440px, `32px` at 360px, Literata 600) receiving focus on open; `document.title` updates to `"{title} · Slow Sand"` and restores on close.
- Date line: full date (`"Thursday 26 November 2026"`) in Sometype Mono 14px followed by computed `"N min read, X words"` in Literata 15px `ink-3`.
- Essay photograph at full reading column width in its natural aspect ratio, with caption and credit.
- Body prose at `19px / 1.65`, `66ch` measure, `{ h }` blocks as `<h2>` (`24px`, Literata 600, `margin-top: 2em`), `{ code }` blocks as `<pre><code>` in Sometype Mono `15px` on `surface-2` (`4px` radius, internal horizontal scroll only).
- End matter: hairline, `"Filed under {tag}"` button returning to the filtered stream, `"Reply by email"` mailto (`subject=Re: {title}`), and previous/next essay links (older left, newer right, showing titles).

### Archive view (`#/archive`)

Built into `<section id="archive-view">` inside `<main>` with a dynamic `<h1>` `"Archive"` and a computed lead line (`"18 entries since October 2025."`). Entries are grouped by year (`<h2>` year with computed `"N entries"` in Literata `ink-3`) and month subheads (Literata 600 `15px` `ink-2`). Each row is a three-column grid (`72px` mono date, title link, kind word on the right). Where the title goes:

- Essays open the reading view (`#/essay/<id>`).
- Live links open their URL.
- Notes and the offline link go to `#/entry/<id>`: the stream comes back, the filters clear if they would hide that entry, and the entry scrolls into view and takes focus (`tabindex="-1"`).

Hovering a row tints it with `surface-2`. `#/archive/2025` opens the same view scrolled to that year. No tag cloud and no calendar grid.

### Routes and focus

| Hash | View | Focus on arrival |
|---|---|---|
| `#/` or anything unknown | Stream | Unchanged; the stream scroll position saved on leaving is restored |
| `#/essay/<id>` | Reading view | The reading `h1` |
| `#/archive`, `#/archive/<year>` | Archive view | The archive `h1` |
| `#/entry/<id>` | Stream, scrolled to the entry | The entry `article` |

A tag pressed inside the reading view returns to the stream with that tag active and focus on the matching filter button. `#main` (skip link) and `#about` are in-page anchors and never change the view or the hash route.

## The data model

All rendered content and figures derive from `SITE` and `ENTRIES` inside the inline `<script>` between `/* @entries-start */` and `/* @entries-end */`:

- `SITE`: `name`, `domain`, `today`, `wordsPerMinute` (`230`), `tags` (6 strings), `author` (`name`, `role`, `email`, `portrait`, `about` paragraphs) and `photos` (map of 7 entry photographs with `src`, `width`, `height`, `alt`, `credit`).
- `ENTRIES`: 18 objects ordered newest first (`2026-12-03` down to `2025-10-15`), each with `id`, `kind` (`"essay" | "note" | "link"`), `date` (ISO `YYYY-MM-DD`), `tag`, `title` and `body` (array of paragraph strings, `{ h }` subheadings or `{ code }` lines). Essays include `excerpt` and `photo`; links include `url`, `source` and optional `offline`; notes may include `photo`.

### Invariants that are always true

1. **Kind counts sum to the total**: `essays + notes + links === ENTRIES.length` (`4 + 8 + 6 = 18`).
2. **Tag counts sum to the total**: the sum of counts across `SITE.tags` equals `ENTRIES.length` (`3 + 3 + 3 + 3 + 3 + 3 = 18`).
3. **Year counts sum to the total**: the sum of per-year archive counts equals `ENTRIES.length` (`14 + 4 = 18`).
4. **Reading time is computed from body words**: `words` counts whitespace-separated tokens across every string, `{ h }` and `{ code }` block in `entry.body`; reading time is `Math.max(1, Math.round(words / 230))` (for example, `757` words yields `3 min read`, `1,005` words yields `4 min read`).
5. **Every entry has exactly one tag** drawn from `SITE.tags`.
6. **Entries are ordered newest first**: `ENTRIES[0]` supplies the footer `"Updated"` date (parsed at `T12:00:00Z` to avoid timezone shifts) and `ENTRIES[ENTRIES.length - 1]` supplies `"Writing here since October 2025"`.

## Responsive behaviour

Zero page-level horizontal overflow from `360px` to `1920px`:

- **1440px**: `1120px` centred container, `112px` date gutter, `8px` gutter gap, `640px` body column, `80px` sidebar gap, `280px` sidebar (sticky from the filter bar down when its height fits the viewport).
- **1100px and below (tablet, checked at 768px)**: one column; the sidebar drops below the stream behind a hairline and becomes a two-column grid (`3fr` / `2fr`). The about block takes the left column (portrait in its own column, name, role, bio and mail link beside it); Archive, Feed and the since line stack on the right. The date gutter narrows to `96px` (`--gutter-col-tablet`). The sidebar is never sticky here.
- **640px and below (phone, checked at 360px)**: `20px` container padding (`--page-pad-mobile`); the brand sits above the nav, and nav links get a `44px` touch height. Body size drops to `18px`, intro `h1` to `26px`, reading `h1` to `32px`, essay stream title to `23px`, note and link titles to `20px`. The date gutter is hidden and the date moves into the kind line (`3 Dec  Note`, date in mono `ink-3`). Each filter row puts its label above its buttons. The sidebar stacks in one column. Archive rows become two columns (`64px` date, then the title with the kind word under it). Only `<pre><code>` blocks scroll horizontally, inside their own box.

## Accessibility

- `lang="en-GB"`, descriptive `<title>` and `<meta name="description">`.
- Top-level semantic landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<aside aria-label="About the author">` and `<footer>`.
- Skip link (`"Skip to main content"`) as the first focusable element, revealed on focus in `on-link` white on `link` green (`6.43:1`).
- Exactly one visible `<h1>` at a time: static in the stream intro, replaced by a focused dynamic `<h1>` in the reading view and archive view when the intro is hidden.
- All links and buttons carry a visible `2px` focus ring in `link` green (`offset: 2px`).
- Filter controls use native `<button type="button">` with `aria-pressed`, paired with a polite live region (`aria-live="polite"`) announcing filter changes. Tag buttons inside entries carry `aria-label="Show entries tagged {tag}"`, since the visible word alone does not say what pressing it does.
- Focus follows the view: the new `h1` on the reading and archive views, the entry on `#/entry/<id>`, the filter button after a tag pressed in the reading view. Focused headings show no ring (`h1[tabindex="-1"]:focus`), because they are targets, not controls. `document.title` names the open essay or "Archive".
- All icons are inline Lucide SVGs marked `aria-hidden="true"` beside visible text labels.
- Every text pair meets WCAG AA (most exceed AAA), and all links remain underlined.

## Do and don't

- **Do** keep one chronological stream mixing essays, notes and links distinguished by type rather than cards.
- **Do** restrict Sometype Mono strictly to dates, tag names with their counts, and code blocks.
- **Do** compute every count, reading time, word count, weekday, archive figure and footer date directly from `SITE` and `ENTRIES`.
- **Do** write photo captions that state only what is in the frame, never claiming a real location or date.
- **Do** keep `font-variant-numeric: tabular-nums` on every count and date.
- **Don't** add a hero photograph, gradient banner, round avatar, drop shadows, coloured tag pills, card grids or reading progress bars.
- **Don't** use em dashes, en dashes, exclamation marks, emoji, all-caps labels or terminal styling.
- **Don't** add a newsletter modal, dark mode toggle or real company and product names.

## Tells table

| Tell | What we do instead |
|---|---|
| Gradient greeting with a round avatar hero | A one-sentence intro in plain serif; a small square portrait in the sidebar |
| Three post cards with thumbnails | One dated stream; essays show no thumbnail |
| Six-colour tag pills | Tags as plain text buttons with counts, one colour |
| Hand-typed "5 min read" | Computed from words / 230, word count beside it |
| Listicle titles | The titles in entries.js, unchanged |
| Terminal or typewriter cosplay | Serif for reading and labels; mono only for dates, tags and code |
| "Subscribe" modal or newsletter banner | One feed link in the sidebar and footer |
| Dark mode toggle, theme switcher, reading progress bar | None |
| Emoji, sparkles, social icons row | None |
