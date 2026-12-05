---
version: alpha
name: "Developer Portfolio / Đỗ Quỳnh Chi"
description: "Personal page of an invented software engineer, Đỗ Quỳnh Chi of Da Nang, with her own Vietnamese diacritic-folding library xoadau running live at the top of the page. Pure white ground, Be Vietnam Pro for prose and display, Google Sans Code strictly for years, counts, code and readout, vermilion rationed to link underlines, link hover, marked letters and the focus ring, and a second essay view on a hash route."

colors:
  ground: "#FFFFFF"
  on-ground: "#1D1A17"
  ink: "#1D1A17"
  muted: "#6A625A"
  vermilion: "#C2371C"
  accent: "#C2371C"
  mark: "#F8D3C5"
  on-mark: "#1D1A17"
  soft: "#F6F4F1"
  on-soft: "#1D1A17"
  hair: "#E4E0DB"
  field-edge: "#857D74"

fonts:
  font-sans: '"Be Vietnam Pro", system-ui, "Segoe UI", Roboto, sans-serif'
  font-mono: '"Google Sans Code", ui-monospace, "SF Mono", Menlo, Consolas, monospace'

fontSizes:
  text-name: "clamp(44px, 7.2vw, 104px)"
  text-essay-title: "clamp(32px, 4.4vw, 56px)"
  text-intro: 21px
  text-intro-mobile: 18px
  text-dish: 19px
  text-field: 18px
  text-body: 18px
  text-row-title: 17px
  text-row-line: 16px
  text-section: 15px
  text-small: 14px
  text-mono: 13px
  text-code: 12px

typography:
  name:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-name}"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: -0.03em
  essay-title:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-essay-title}"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  intro:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-intro}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  section:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-section}"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  row-title:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-row-title}"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
  row-line:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-row-line}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  dish:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-dish}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  field:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-field}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  essay-body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-small}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  code:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-code}"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em

rounded:
  radius-control: 6px
  radius-mark: 2px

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

layout:
  shell: 1296px
  column: 680px
  gutter: 120px
  gutter-tablet: 96px
  gutter-mobile: 0px
  gap: 32px
  gap-tablet: 24px
  gap-mobile: 0px
  pad: "max(48px, (100vw - 1296px) / 2)"
  pad-tablet: 40px
  pad-mobile: 20px
  focus-width: 2px
  focus-offset: 3px
  underline-width: 1px
  underline-offset: 3px

components:
  header:
    backgroundColor: "{colors.ground}"
    domainFont: "{fonts.font-mono}"
    linkColor: "{colors.ink}"
    hoverColor: "{colors.vermilion}"
  search-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    placeholderColor: "{colors.muted}"
    borderColor: "{colors.field-edge}"
    hoverBorderColor: "{colors.ink}"
    rounded: "{rounded.radius-control}"
  dish-mark:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.on-mark}"
    underlineColor: "{colors.vermilion}"
    rounded: "{rounded.radius-mark}"
  code-panel:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.on-soft}"
    commentColor: "{colors.muted}"
    fontFamily: "{fonts.font-mono}"
    rounded: "{rounded.radius-control}"
  list-row:
    gutterWidth: "{layout.gutter}"
    gutterColor: "{colors.muted}"
    titleColor: "{colors.ink}"
    titleHoverColor: "{colors.vermilion}"
    underlineColor: "{colors.vermilion}"
    lineColor: "{colors.muted}"
    dividerColor: "{colors.hair}"
  essay-table:
    headerBackground: "{colors.soft}"
    borderColor: "{colors.hair}"
    markBackground: "{colors.mark}"
    markUnderline: "{colors.vermilion}"
  focus-ring:
    color: "{colors.vermilion}"
    width: "{layout.focus-width}"
    offset: "{layout.focus-offset}"
---

# design.md: Developer Portfolio / Đỗ Quỳnh Chi

## Overview and intent

This theme is the personal page of **Đỗ Quỳnh Chi** (`doquynhchi.example`), an invented software engineer in Da Nang who works on search at Halvern and maintains `xoadau` (from "xoá dấu", erase the marks), a small JavaScript library that finds Vietnamese text when the marks are left out. Her family name is Đỗ and her given name, which comes last in Vietnamese order, is **Chi**. All employers, projects and conference venues are invented (Halvern, Tamarind Row, Pellam Works, Foldline Conf, Han River Dev Night, Lantern Talks), and every link uses a `.example` domain.

The reader is an engineering manager working through a shortlist, or a conference organiser choosing speakers, with one minute to spare. She has one question: **what has this engineer built that I can try?** The moment of the sample site is Saturday 5 December 2026 ("Updated 5 December 2026").

The anatomy stays deliberately calm and plain: a pure white page, no photographs, no avatar, no icons, no emoji, no dark mode, no card grid, no badges and no terminal chrome. What makes the page distinct is its one idea (her library running live at the top of the page, with its own running source code beside it) and one quiet structural decision (a 120px left gutter of years in monospace beside a 680px column).

## Colour

The ground is pure white (`--ground`, `#FFFFFF`). Primary text uses a warm near-black (`--ink`, `#1D1A17`), paired with `--muted` (`#6A625A`) for years, row descriptions, placeholders, status lines, code comments and colophon text. A soft stone surface (`--soft`, `#F6F4F1`) holds only the code panel, essay code blocks and the essay table header. Hairlines (`--hair`, `#E4E0DB`) appear only as decorative 1px dividers above each section heading and above the footer; interactive edges use `--field-edge` (`#857D74`), which clears WCAG non-text contrast at `4.05:1`.

**Vermilion (`--vermilion`, `#C2371C`) is strictly rationed.** It appears in only four places:

1. `1px` link underlines (at `3px` offset)
2. Link hover text colour
3. The `2px` inset bottom underline of matched letters (paired with `--mark`, `#F8D3C5`, so colour tint is never the sole cue)
4. The `2px` keyboard focus ring

Vermilion is never used as a button fill, badge fill, banner or skip-link fill. Because the accent never occupies a surface wider than a 2px underline and a marked letter tint, the page reads on a shelf of thumbnails as crisp white with black type.

### Measured WCAG 2 contrast pairs

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `ink` (`#1D1A17`) | `ground` (`#FFFFFF`) | 17.32:1 | Headings, titles, primary link text, essay prose |
| `muted` (`#6A625A`) | `ground` (`#FFFFFF`) | 5.99:1 | Years, row descriptions, placeholder, status, colophon |
| `vermilion` (`#C2371C`) | `ground` (`#FFFFFF`) | 5.44:1 | Link hover text, focus ring against the page |
| `ink` (`#1D1A17`) | `mark` (`#F8D3C5`) | 12.47:1 | Matched letters in demo results and essay table |
| `ink` (`#1D1A17`) | `soft` (`#F6F4F1`) | 15.78:1 | Code panel, essay code blocks, table headers |
| `muted` (`#6A625A`) | `soft` (`#F6F4F1`) | 5.45:1 | Code comments inside the code panel |
| `vermilion` (`#C2371C`) | `soft` (`#F6F4F1`) | 4.96:1 | Focus and underline contrast against soft surfaces |
| `field-edge` (`#857D74`) | `ground` (`#FFFFFF`) | 4.05:1 | Search field border (exceeds 3:1 non-text requirement) |
| `vermilion` (`#C2371C`) | `mark` (`#F8D3C5`) | 3.92:1 | 2px bottom underline under the mark tint (non-text, never text) |
| `hair` (`#E4E0DB`) | `ground` (`#FFFFFF`) | 1.31:1 | Decorative section hairlines only (carries no meaning) |

## Typography

Fonts load through a single Google Fonts `<link>`:

`https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Google+Sans+Code:wght@400;500&display=swap`

Fallback stacks:

- `--font-sans`: `"Be Vietnam Pro", system-ui, "Segoe UI", Roboto, sans-serif`
- `--font-mono`: `"Google Sans Code", ui-monospace, "SF Mono", Menlo, Consolas, monospace`

### Why Be Vietnam Pro and Google Sans Code

**Be Vietnam Pro** was designed in Vietnam with Vietnamese diacritics drawn natively rather than bolted onto Latin outlines: stacked marks such as `ỗ`, `ậ`, `ế` and `ở` sit cleanly without colliding with neighbouring letters or ascenders, and the `600` weight gives the engineer's name display authority while keeping every mark legible.

**Google Sans Code** handles every year, version, count, reading time, code block and live readout. Both families were measured before build:

- **Subset coverage** (`fontranges.mjs`): both families ship with the `vietnamese` subset covering `đ`, `Đ`, `ă`, `â`, `ê`, `ô`, `ơ`, `ư` and `U+1EA0` through `U+1EF9` at weights `400` and `600` (`400` and `500` in the mono).
- **Tabular figures** (`tabular-figures.mjs`): Google Sans Code has tabular, aligned digits of identical width across weights, whereas Be Vietnam Pro uses proportional digits whose bold figures widen. Therefore every year, count and aligned number is set in Google Sans Code with `font-variant-numeric: tabular-nums`, and Be Vietnam Pro never sets figures that need to line up.

### Vietnamese headroom

Vietnamese double-diacritic letters need vertical clearance above the cap height. No `overflow: hidden` is placed near the name (`h1`), the essay title, dish results or the essay table's letter column. Minimum line heights are `1.14` on the display name, `1.15` on the essay title, `1.4` in the search field and `1.5` on dish results. The name uses `-0.03em` tracking at display size (tightened only to `-0.02em` if `ỗ` and `ỳ` marks touch neighbours at `104px`).

### Type scale

| Role | Face, weight | Size / line height | Tracking |
|---|---|---|---|
| Name (`h1`) | Be Vietnam Pro 600 | `clamp(44px, 7.2vw, 104px)` / 1.14 | -0.03em |
| Essay title (`h1`) | Be Vietnam Pro 600 | `clamp(32px, 4.4vw, 56px)` / 1.15 | -0.02em |
| Introduction | Be Vietnam Pro 400 | 21px / 1.55 (18px / 1.6 under 700px) | 0 |
| Dish in results | Be Vietnam Pro 400 | 19px / 1.5 | 0 |
| Search field | Be Vietnam Pro 400 | 18px / 1.4 | 0 |
| Essay body | Be Vietnam Pro 400 | 18px / 1.75 | 0 |
| Row title | Be Vietnam Pro 600 | 17px / 1.4 | 0 |
| Row line | Be Vietnam Pro 400 (muted) | 16px / 1.55 | 0 |
| Section `h2` | Be Vietnam Pro 600 | 15px / 1.3 | 0 |
| Nav, label, examples, note, colophon | Be Vietnam Pro 400 | 14px / 1.5 | 0 |
| Years, domain, counts, readout, table cells | Google Sans Code 400 (domain 500) | 13px / 1.5 | 0 |
| Code panel and essay code blocks | Google Sans Code 400 | 12px / 1.6 | 0 |

## Layout

One `680px` content column hangs from the left of a `1296px` shell (`--shell`), preceded by a `120px` monospace gutter (`--gutter`) and followed on wide screens by a flexible right margin (`minmax(400px, 1fr)`) holding the code panel, readout and explanatory sentence.

### Grid at every width

| Viewport | Columns | `--gutter` | `--gap` | `--pad` (padding-inline) |
|---|---|---|---|---|
| 1366px and up | `var(--gutter) minmax(0, 680px) minmax(400px, 1fr)` | 120px | 32px | `max(48px, (100vw - 1296px) / 2)` (48px at 1366, 72px at 1440) |
| 700 to 1365px | `var(--gutter) minmax(0, 680px)` (margin cell sits under demo, static) | 96px | 24px | 40px |
| Under 700px | `minmax(0, 1fr)` (no gutter; year sits on its own line above title) | 0px | 0px | 20px |

At `1366px`, the right margin is `406px` (`1366 - 96 - 120 - 680 - 64`) and expands to `432px` at `1440px`. The 51-character code panel needs 400px, so the margin cell has a floor of `400px` and the three-column layout starts at `1366px`: below that the panel would hide part of its source, so it drops under the demo instead. In the three-column layout, the margin cell spans both the demo section and the Open source section and carries `position: sticky; top: 24px`, keeping the running code beside the first list as the reader scrolls. Below `1366px`, sticky positioning turns off and the margin cell drops into the `680px` column directly beneath the demo. The essay view uses the same gutter and `680px` column with no right margin cell.

### Shape, elevation and motion

- **Shape**: `6px` (`--radius-control`) on the search field, code panels and top corners of the essay table header; `2px` (`--radius-mark`) on `<mark>` spans and list row focus frames. No pills, no cards.
- **Elevation**: none. Zero drop shadows and zero gradients anywhere on the page. Structure relies on whitespace, typography and `1px` `--hair` dividers across the gutter and column above each list section and above the footer.
- **Motion**: nothing animates. There are no CSS transitions, no hover lifts, no typing animations and no entrance effects. Smooth scrolling (`scroll-behavior: smooth`) is disabled (`scroll-behavior: auto`) under `@media (prefers-reduced-motion: reduce)`.

## The demo and its rule

Query and text go to NFC and lowercase, then are compared **one code point at a time**: the bare letters (`base`: decompose via NFD, take the first piece, and map `đ` to `d` by hand) must be equal, and a letter the visitor typed **with** a mark has to match the text's letter exactly. So `da` finds `đá`, `đa` and `đậu`; `đa` finds only words with `đ`; `bún` does not find `bùn`; `bun` finds both. Because every NFC Vietnamese letter is one code point and folds to exactly one bare letter, a hit is a range of whole letters and a mark is never split from its letter. A typed subset of marks does not match (`bô` does not find `bố`, because the visitor asked for `ô`), and a blank query shows all 23 dishes without marks.

### Interactive details

- **Initial state**: `#q` ships with `value="da"` directly in HTML and no `autofocus`, so the first viewport displays 4 matched dishes with marked letters and `#status` reading `"4 of 23 dishes"` without flashing.
- **IME composition**: `compositionstart` pauses updates and `compositionend` resumes them (alongside `event.isComposing`), so Telex sequences like `a` + `s` -> `á` do not flash `"Nothing matches"` mid-letter.
- **Code-point slicing**: matched ranges slice `[...dish]` by code points, never UTF-16 indices, building text nodes and `<mark>` elements without `innerHTML`.
- **Example buttons**: rendered from `MODEL.demo.examples` (`banh da`, `bun`, `đậu`, `pho`, `pizza`) as `<button type="button">` styled like links; clicking one populates `#q`, updates the demo and keeps focus in `#q`.
- **Keyboard shortcuts**: `Escape` clears `#q` when non-empty; `/` focuses `#q` when on the home view outside text inputs.
- **Live code panel and readout**: `#code` prints `const <name> = <fn.toString()>` for each function in `SHOWN` (`chars`, `base`, `fold`, `same`, `find`) separated by blank lines (21 lines, longest 51 characters), muting `//` comments with `<span class="code-comment">` while preserving `textContent` verbatim. Below it, `#readout` updates three monospace lines live: `typed` (as typed), `folded` (`fold(query)`) and `marks` (typed letters carrying a mark, joined by spaces, or `"none"`).

## The second view

The essay opens on `#/writing/d-is-not-a-d` inside the same file. `#home` and `#essay` are sibling `<div>` containers inside `<main>`. A small `hashchange` router toggles the `hidden` attribute, updates `document.title` (`"Đỗ Quỳnh Chi: software engineer"` on home, `"Why đ is not a d with a mark: Đỗ Quỳnh Chi"` on the essay), updates the skip link target, scrolls to the top and moves focus to the view's `<h1>` (`tabindex="-1"`). Any other hash shows `#home` and, when it matches a section id (`#open-source`, `#work`, `#talks`, `#writing`, `#elsewhere`), scrolls that section into view (`scroll-margin-top: 24px`). The browser Back button works naturally.

The essay view renders:

- `"← Back to Writing"` link (`href="#writing"`) above and below the essay in the `680px` column.
- Date `"17 Oct 2025"` formatted from `MODEL.essay.date` in the monospace gutter.
- Essay `<h1>` (`MODEL.essay.title`) and computed reading time `"2 min read"` (`Math.max(1, Math.round(words / 200))`) in Google Sans Code.
- Prose blocks built strictly with DOM nodes (`textNode`, `<span lang="vi">`, `<code>`) at `18px / 1.75`, `<pre><code>` blocks on `--soft`, and the 7-letter comparison table (`Letter`, `NFD`, `Usual fix`, `fold`) inside a horizontally scrollable, focusable wrapper. In the `đ` and `Đ` rows, the `"Usual fix"` cell uses `<mark lang="vi">` to highlight where NFD mark-stripping fails.

## The model and its invariants

The block between `/* MODEL:START */` and `/* MODEL:END */` in `<script>` is the page's single source of truth and is plain JavaScript with no imports: the five functions of `xoadau` (`chars`, `base`, `fold`, `same`, `find`, collected in `SHOWN`) and the `MODEL` object. Every dish, list entry, year range, release number, download count, repository count, intro sentence, code snippet and essay paragraph is rendered from `MODEL` and `SHOWN`, so nothing on the page can drift out of sync. The block ends with a semicolon on purpose: the next statement starts with a parenthesis, and without it the two would be parsed as one call.

The checks below were run against this page when it was built (a script that loads the block, a Playwright script that drives the real field, and a mutation run). Those scripts lived outside the shipped files; a rebuild that keeps the model should recreate checks of the same kind. 64 invariants held, including:

- 23 NFC dishes sorted according to `Intl.Collator('vi')`, with `fold` preserving length.
- All 89 lowercase Vietnamese letters folding to `a` through `z`, with `naive` handling 88 and missing only `đ`.
- Zero discrepancies between `find` and an independent regular-expression oracle across 24,932 query-dish pairs, and 1,624 highlight ranges all landing on `Intl.Segmenter('vi')` grapheme boundaries.
- Cross-section date consistency across releases, jobs, talks, writing, feed start date, résumé year, Node 22.20.0 release date and Sunday download week ending.
- Distinct first-screen numbers (`2,140` downloads, `31` dependents, `23` dishes, `89` letters), `.example` domains only, and zero em dashes.

A mutation run broke the model twelve ways (the rule for đ removed, a typed mark no longer required, a dish stored decomposed, an essay dated before the Node version it cites, a repeated number, and others) and the invariants caught all twelve. A second script typed 14 queries into the real field and compared the results, the marks, the status and the readout with the model, then opened the essay route and compared its text, table and code blocks (70 checks, in Chromium only).

## Components

- **Header**: `doquynhchi.example` in Google Sans Code `500` on the left (linking to `#`), and five anchor links (`Open source`, `Work`, `Talks`, `Writing`, `Elsewhere`) on the right. Plain ink text at rest; vermilion text with a `1px` vermilion underline on hover.
- **Search demo**: literal `<h2>` `"Try xoadau"`, monospace version (`v1.3.1`) in the gutter, label `"Search 23 dishes"`, full-width text field (`46px+` tall), single-row status (`role="status"`, `aria-live="polite"`) and example link-buttons, and a 2-column dish grid (1 column under `600px`).
- **Code panel and readout**: focusable `<pre id="code" tabindex="0">` on `--soft`, three-row `<dl id="readout">` (`typed`, `folded`, `marks`) and the muted rule sentence beneath.
- **Stretched list rows**: each `<li>` uses `position: relative` with `MODEL.gutter(row)` in column 1, a bold linked title and muted description in column 2, and `a::after { content: ""; position: absolute; inset: 0; }` so clicking anywhere on the row follows the link while keeping one link for screen readers. Hover turns the title vermilion with no background fill; keyboard focus outlines the whole row via `li:has(a:focus-visible)` (`2px` vermilion, `4px` offset). Rows are separated by whitespace rather than rules.
- **Footer**: a `1px` `--hair` rule across gutter and column, followed in the column by `"Updated 5 December 2026"` in monospace and `"Set in Be Vietnam Pro and Google Sans Code."` in muted sans.

## Responsive behaviour

Zero page-level horizontal overflow, measured at 15 widths from `320px` to `2560px` on the home view and on the essay route:

- **1366px and up**: 3-column shell (`120px` gutter, `680px` column, a sticky right margin of `406px` at 1366px growing to `432px`). The 51-character code panel shows all of its source in the margin cell at every width from `1366px`; the header nav ends on the right edge of the margin cell.
- **700px to 1365px (checked at 768, 1024, 1280 and 1365)**: 2-column layout (`96px` gutter, `24px` gap, `40px` horizontal padding). The header is as wide as the content columns, so the nav ends on the right edge of the text column; the code panel, readout and note sit beneath the demo at column width and are not sticky.
- **360px**: single column with `20px` horizontal padding and no gutter. The domain sits above the nav links, which share one line (an `8px` gap, checked at 360, 375, 390 and 414px), each with a `44px` touch height. The display name fits on one line at 360px and may wrap onto two at narrower widths (never `nowrap`). Every list row places the monospace year on its own line above the title and remains well over `44px` tall. Example buttons carry vertical padding for `44px+` touch targets. Dish results collapse to one column under `600px`. Both `#code` and the essay table scroll horizontally inside their own containers.

## Accessibility

- `lang="en"` on `<html>`, with `lang="vi"` on the engineer's name, the search field, every dish result, Vietnamese example buttons, Vietnamese prose spans and the essay table's letter and marked cells.
- Descriptive `<title>` per view and `<meta name="description">`.
- Semantic landmarks: `<header>`, `<nav aria-label="Sections">`, `<main id="main">`, `<aside aria-label="Running source code for xoadau">` and `<footer>`.
- Skip link (`"Skip to the demo"` on home, `"Skip to the essay"` on the essay) as the first Tab stop, rendered in ink on white with a `2px` vermilion focus ring (never a vermilion fill).
- Exactly one visible `<h1>` per view; programmatic view switches move focus to the active view's `<h1>`.
- Every interactive control (links, buttons, input, scrollable `<pre>` and table wrapper) carries a visible `2px` vermilion focus ring (`3px` offset; `4px` around stretched list rows).
- All text and non-text pairs meet WCAG 2 AA; all touch targets on phone viewports are at least `44px` high.
- `<noscript>` note explains that JavaScript runs the demo and renders the lists and essay.

## Tells table

| What the generic version has | What this theme has instead |
|---|---|
| Dark navy ground, fixed left sidebar, teal pills | Pure white ground, one column, the name scrolls away with the page |
| A terminal window, prompt before the name, typing animation | A plain search field and the live running code in a quiet soft panel, no prompt |
| "Hi, I'm Chi" and a cartoon avatar | The full name with every mark on it, two direct sentences, no greeting, no face |
| Contribution graph, skill bars, row of tool logos | Tools named in plain text, years hung in a monospace gutter |
| Grid of project cards with screenshots | Plain rows: linked title and one sentence |
| Accent colour on buttons, tags and badges | Vermilion only on link underlines, link hover, marked letters and the focus ring |
| Name set in ASCII without diacritics | Full name with every mark; the header domain carries the folded ASCII form |
| Inflated vanity metrics on badges | Small plausible counts in prose (`2,140` weekly downloads, `31` repositories), no badges |

## Do and don't

- **Do** keep the engineer's name (`Đỗ Quỳnh Chi`) large and always set with every diacritic mark.
- **Do** render every list, count, dish, code panel and essay block from `MODEL` and `SHOWN` without duplicating strings into HTML.
- **Do** set every year, count, version, reading time and code line in Google Sans Code with `tabular-nums`.
- **Do** keep vermilion strictly on link underlines, link hover, marked letters and focus rings.
- **Do** preserve `lang="vi"` and generous line heights (with no `overflow: hidden`) wherever Vietnamese diacritics appear.
- **Don't** add dark mode, a sidebar, terminal chrome, a prompt, a typing animation, an avatar, photographs, icons, emoji, cards, pills, gradients or drop shadows.
- **Don't** use em dashes anywhere in copy or documentation, or introduce real companies, people or non-`.example` links.
- **Don't** fire search updates mid-composition during IME input.

## Not verified and known gaps

- **Not verified by a Vietnamese speaker**: all 23 dish spellings (checked only as Vietnamese Wikipedia page titles; four exist as regional redirects: Chả giò to Nem rán, Bún riêu to Bún riêu cua, Đậu hũ to Đậu phụ, keeping central and southern forms), the gloss of "xoá dấu" as "erase the marks" (and the spelling "xoá" rather than the more common "xóa"), Vietnamese name order and calling her "Chi", and the surrounding English phrasing.
- **Measured in Node 22.20.0 with ICU 77.1 only**: that `Intl.Collator('en', { sensitivity: 'base' })` treats `đ` and `d` as equal while `'vi'` does not. Safari and Firefox ICU behaviour was not verified.
- **Not tested on physical devices or assistive tech**: real phones, screen readers, Safari, Firefox and physical mobile Telex keyboards have not been tested. Composition handling follows standard `compositionstart`/`compositionend` events and synthetic tests only. **Unikey and EVKey on Windows** replace letters by sending backspace without composition events, so the intermediate `"bas"` case does not occur there and is not claimed for them.
- **Known open issue (stated in the essay)**: tone placement conventions (`hòa` vs `hoà`). Because a typed mark must match, `hòa` does not match `hoà`. None of the 23 dishes contains `oa`, `oe` or `uy`, so the demo cannot demonstrate this limitation.
- **Client-rendered lists (MVP shortcut)**: without JavaScript, the page displays the name, section headings, search input and `<noscript>` line, but no populated list rows or essay body. A production rebuild should server-render the lists and essay from the same model.
- **Invented figures**: weekly downloads (`2,140`), dependent repositories (`31`), release dates and job history are invented and kept deliberately modest.
