---
version: alpha
name: Developer Tool / API Landing
description: A landing page for a background job and cron API, written as its own manual page and printed on greenbar paper. One monospace typeface, one size and its whole multiples, one character grid.

colors:
  paper: "#F7F8F3"
  on-paper: "#101410"
  greenbar: "#CFE5CB"
  on-greenbar: "#101410"
  ink: "#101410"
  on-ink: "#F7F8F3"
  muted: "#566056"
  muted-on-greenbar: "#4A554A"
  rule: "#C9CEC4"
  feed-hole: "#8D968B"
  link: "#1A3FD0"
  ok: "#1B6E2D"
  ok-on-greenbar: "#176227"
  fail: "#B42318"
  fail-on-greenbar: "#A51F15"
  warn: "#8A5A00"
  warn-on-greenbar: "#7A4F00"

typography:
  name:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0px
  action:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0px
  text-strong:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0px
  text:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  code-keyword:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0px
  text-narrow:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px

rounded:
  none: 0

spacing:
  line: 24px
  half-line: 12px
  quarter-line: 6px
  paragraph-gap: 24px
  section-gap: 48px
  character: 1ch
  control-pad: 1ch
  inline-gap: 2ch
  page-pad: 2ch
  indent: 8ch
  indent-sub: 4ch
  indent-narrow: 2ch
  gutter: 4ch
  hole-margin: 2ch

layout:
  manual-column: 80ch
  side-column: 44ch
  gutter: 4ch
  measure: 70ch
  label-column: 17ch
  plan-column: 19ch
  time-column: 12ch
  event-column: 9ch
  # wide and one-line heights equal the three runs printed at load, so the top line starts a run
  strip-lines-wide: 30
  strip-lines-one-line-events: 15
  strip-lines-narrow: 18
  breakpoint-two-tracks: 82em
  breakpoint-one-line-events: 44em
  breakpoint-small-type: 30em
  breakpoint-wide-diagram: 46em
  breakpoint-name-3x: 38em

motion:
  step: 120ms
  feed-ticks: 3
  confirm: 1600ms
  easing: "steps(3, jump-none)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.text-strong}"
    rounded: "{rounded.none}"
    height: 48px
    paddingInline: "{spacing.control-pad}"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textDecoration: underline
  button-primary-active:
    backgroundColor: "{colors.greenbar}"
    textColor: "{colors.on-greenbar}"
  button-primary-large:
    typography: "{typography.action}"
    height: 72px
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.on-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: 48px
    paddingInline: "{spacing.control-pad}"
  button-secondary-hover:
    backgroundColor: "{colors.greenbar}"
  button-secondary-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  button-secondary-disabled:
    textColor: "{colors.muted}"
  button-tight:
    height: 36px
  tab:
    backgroundColor: transparent
    textColor: "{colors.on-paper}"
    typography: "{typography.text}"
    paddingInline: "{spacing.control-pad}"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.text-strong}"
  listing:
    headHeight: 48px
    headBorderColor: "{colors.on-paper}"
    footBorderColor: "{colors.rule}"
    commentColor: "{colors.muted}"
    paddingBlock: "{spacing.half-line}"
  table-row-band:
    backgroundColor: "{colors.greenbar}"
    textColor: "{colors.on-greenbar}"
  printout:
    width: "{layout.side-column}"
    borderColor: "{colors.rule}"
    holeColor: "{colors.feed-hole}"
    holeMargin: "{spacing.hole-margin}"
  printout-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    mutedColor: "{colors.muted}"
    height: 48px
  printout-row-band:
    backgroundColor: "{colors.greenbar}"
    textColor: "{colors.on-greenbar}"
    mutedColor: "{colors.muted-on-greenbar}"
  printout-panel:
    borderColor: "{colors.on-paper}"
    borderTopWidth: 2px
    height: 48px
  index-link:
    textColor: "{colors.link}"
    textDecoration: underline
  index-link-current:
    textColor: "{colors.on-paper}"
    typography: "{typography.text-strong}"
    marker: "->"
  link:
    textColor: "{colors.link}"
    textDecoration: underline
  focus-ring:
    color: "{colors.link}"
    width: 2px
    offset: 2px
---

# design.md: Developer Tool / API Landing (Platen)

> This file is the source of truth for the theme. Tokens are normative. The prose explains why the values exist, so a rebuild in another stack keeps the idea and not only the numbers.

## Overview

Platen is a fictional product: durable background jobs and cron over HTTP, for backend developers. Its landing page is its own manual page. The sections are the sections of a Unix manual (NAME, SYNOPSIS, DESCRIPTION, EXAMPLES, OPTIONS, LIMITS, PRICING, SEE ALSO, BUGS), in that order, headed `PLATEN(1)  Platen Manual  PLATEN(1)` and footed `Platen 2.4.0  2026-12-03  PLATEN(1)`. Beside the manual hangs a strip of greenbar printer paper that shows one job being run, retried and finished.

The reasoning: a developer who is choosing a job queue wants to know what it does, how to call it, what it costs and where it breaks. A manual page answers those four questions in a fixed order that the audience already knows by heart, so the page needs no navigation bar, no feature grid and no persuasion. The printout does the selling: it shows the product's one promise (a failed job is retried until it finishes) as evidence, in the form the product itself would produce.

Three things carry the identity. Keep all three in any rebuild.

1. **Structure is the signature.** Section names in capitals at the left edge, bodies indented 8 characters, everything on one character grid. Repaint the page in other fonts and colours and it is still recognisably this page.
2. **The hero artifact is the printout.** Alternating green bands, a column of feed holes down each side, paper that feeds up one line at a time. It appears in no other theme.
3. **One typeface, whole multiples only.** IBM Plex Mono at one size, with exactly two enlargements (2x and 3x). Hierarchy comes from weight, capitals, underline, reverse video and indentation.

`index.html` is the ground truth. It is one self-contained file with inline CSS and vanilla JavaScript.

### Token map

Every colour token has a CSS custom property of the same name in `index.html` (`greenbar` is `--greenbar`). The `on-` partners name the text colour measured for a ground: `on-paper` and `on-greenbar` are `--ink`, `on-ink` is `--paper`. The other tokens map like this:

| Front matter | CSS custom property | Value |
|---|---|---|
| `colors.paper`, `colors.on-ink` | `--paper` | `#F7F8F3` |
| `colors.ink`, `colors.on-paper`, `colors.on-greenbar` | `--ink` | `#101410` |
| `colors.greenbar` | `--greenbar` | `#CFE5CB` |
| `colors.muted`, `muted-on-greenbar` | `--muted`, `--muted-on-greenbar` | `#566056`, `#4A554A` |
| `colors.rule` | `--rule` | `#C9CEC4` |
| `colors.feed-hole` | `--feed-hole` | `#8D968B` |
| `colors.link` (also the focus ring) | `--link` | `#1A3FD0` |
| `colors.ok`, `ok-on-greenbar` | `--ok`, `--ok-on-greenbar` | `#1B6E2D`, `#176227` |
| `colors.fail`, `fail-on-greenbar` | `--fail`, `--fail-on-greenbar` | `#B42318`, `#A51F15` |
| `colors.warn`, `warn-on-greenbar` | `--warn`, `--warn-on-greenbar` | `#8A5A00`, `#7A4F00` |
| `typography.text.fontSize` | `--fs` | `1rem`, which is 16px (`0.875rem`, 14px, below 30em) |
| `spacing.line` | `--line` | `calc(var(--fs) * 1.5)`, which is 24px (21px below 30em) |
| `spacing.half-line`, `quarter-line` | `--half`, `--quarter` | 12px, 6px |
| `spacing.section-gap`, `paragraph-gap` | `--gap-section`, `--gap-para` | 2 lines, 1 line |
| `spacing.indent`, `indent-sub` | `--indent`, `--indent-sub` | `8ch`, `4ch` (`2ch`, `1ch` below 44em) |
| `spacing.page-pad`, `gutter` | `--page-pad`, `--gutter` | `2ch` (`1ch` below 30em), `4ch` |
| `spacing.control-pad`, `inline-gap` | `--pad-control`, `--gap-inline` | `1ch`, `2ch` |
| `spacing.hole-margin` | `--hole-margin` | `2ch` |
| `layout.manual-column`, `side-column`, `measure` | `--col-manual`, `--col-side`, `--measure` | `80ch`, `44ch`, `70ch` |
| `layout.time-column`, `event-column` | `--col-time`, `--col-event` | `12ch`, `9ch` |
| `layout.label-column`, `plan-column` | `--col-label`, `--col-plan` | `17ch`, `19ch` |
| `layout.strip-lines-*` | `--strip-lines` | 30, 15 or 18 by breakpoint |
| `rounded.none` | `--radius` | `0` |
| `motion.step`, `feed-ticks`, `confirm` | `--step`, `--feed-ticks`, `--confirm` | `120ms`, `3`, `1600ms` |
| `components.focus-ring` | `--focus-width`, `--focus-offset` | `2px`, `2px` |

## Colors

The palette is paper, ink and one printed band. It is a document, so colour is almost absent, and every colour that does appear has a job.

- **Paper** (`#F7F8F3`): the page ground. A cool, slightly green white, chosen so the band reads as printed on it and not as a tinted card.
- **Ink** (`#101410`): all text, all control borders, and the fill of reverse video. 17.4:1 on paper, 13.9:1 on the band.
- **Greenbar** (`#CFE5CB`): the band. It marks alternate records on the printout and alternate rows in tables, and it is the hover fill of secondary buttons. It is the only decoration on the page. It is set just deep enough (1.25:1 against the paper) that the banding still reads when the first viewport is shrunk to a 380px catalog card; every text colour that sits on it was measured again at this value.
- **Muted** (`#566056`, 6.1:1 on paper): timestamps, second lines of a record, file names, code comments, hints. On the band use `#4A554A` (5.9:1).
- **Rule** (`#C9CEC4`): decorative lines only: the edge of the paper, the perforation, the foot of a listing. Anything a person operates is bordered in ink.
- **Feed holes** (`#8D968B`): decorative.
- **Link** (`#1A3FD0`, 7.4:1 on paper): links and the focus ring. A link is always underlined. Blue is the one hue that belongs to the reader's actions, so it never appears on a status or a decoration.
- **Status** ok `#1B6E2D`, fail `#B42318`, warn `#8A5A00` on paper; on the band `#176227`, `#A51F15`, `#7A4F00`. Measured on paper at 5.9:1, 6.2:1 and 5.6:1; on the band at 5.6:1, 5.6:1 and 5.3:1.

Rules that keep it honest:

- Status colours tint the status word only (`200`, `503`, `retry`), in bold. They never fill a row, a background or a badge. The words carry the meaning; the colour is a second signal.
- Text on the band switches to the `-on-greenbar` variant of its colour. In CSS a banded row redefines `--c-muted`, `--c-ok`, `--c-fail` and `--c-warn`, so the content does not need to know which row it sits on.
- No gradients, no shadows, no tints of the link colour, no dark mode. A dark version would be a terminal, and this theme is deliberately a sheet of paper.

## Typography

IBM Plex Mono and nothing else: 400, 500, 700 and italic 400, loaded with one Google Fonts link (`family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,700;1,400&display=swap`). Fallback stack: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`. Because every measurement is in `ch` and lines, the page keeps its alignment in any monospace fallback.

- **One size.** The base is 16px on a 24px line (14px on 21px below 30em). Sizes are whole multiples of the base only: 1x for everything, 2x for the closing call to action, 3x for the NAME line. A whole multiple keeps every glyph on the character grid: three base characters sit under one 3x character.
- **The NAME line is the H1**: `platen - background jobs that finish`, bold, 3x. At 3x the 72 character body holds exactly 24 characters, which is exactly `platen - background jobs`. Below 38em it drops to 2x. Narrower than that, the 3x line cannot hold `platen - background` (19 characters: 57ch of body plus 2ch of indent and 4ch of padding is about 37.8em) and would break into three lines with `platen -` alone on the first.
- **Hierarchy without sizes.** Section names are bold capitals at the left edge. Subsection names are bold in sentence case, indented 4 characters. Function names and option names are bold. Arguments and types are underlined, as a manual page prints them. Labels and button text are medium (500).
- **Reverse video** (paper on ink) is the single loud gesture. It marks the one primary action and the selected tab, and nothing else at rest. Text selection uses it too, because selection is the same idea.
- **Code** is set like a listing in a printed book: keywords bold, comments italic and muted, everything else plain. There is no syntax colour, because colour here belongs to status and to links.
- **Figures** use `tabular-nums` in tables. Plex Mono digits are fixed width anyway; the property documents the intent.
- Ligatures are off (`font-variant-ligatures: none`) so `->` stays two characters wide.
- Running text is capped at 70 characters (`--measure`) and uses `text-wrap: pretty` to avoid one-word last lines.

## Layout

Horizontal space is counted in characters, vertical space in lines. There is no other unit.

- **Two tracks**: an 80ch manual column and a 44ch side column, 4ch apart, plus 2ch of page padding each side (about 1267px at 16px). The pair is centred. Below 82em the page is one column, at most 80ch wide.
- **The manual column** holds the masthead, the nine sections, the closing call to action and the colophon. A section name sits at the left edge. Its body is indented 8ch. Subsection names are indented 4ch.
- **The side column** holds the printout in the first viewport, starting at the very top edge of the page as if the paper ran on above the window. Below it is a sticky index of the section names.
- **Vertical rhythm**: one blank line between paragraphs, two before a section, three before the closing call to action and the colophon. Controls and listing heads are 2 lines tall. Nothing has a height that is not a whole number of lines, apart from 1px rules.
- **First viewport at 1440 by 900**: masthead, NAME, SYNOPSIS with the three actions, the three DESCRIPTION paragraphs, and the whole printout with its `[ Run a job ]` control. The top 80px stay quiet.
- **Tables** span the body width and extend 1ch to the left of it, so cell text lines up with the body text and the band has a margin.

How the printout gets into the side column: in the document it comes straight after SYNOPSIS, which is where it belongs in a single column. At 82em and wider it is positioned at the top right of the page container, and the index is pushed down by the height of the strip (`--strip-lines` plus the control). A rebuild can use a grid area instead, as long as the reading order stays NAME, SYNOPSIS, printout, DESCRIPTION.

## Elevation & Depth

There is none. No shadows, no layers, no overlays, nothing that floats over the page on load. Separation comes from four things only: indentation, a blank line, a 1px rule, and the band. The printout is not a card: it is the same paper as the page, marked off by its feed holes, its perforations and a 1px edge.

Two line weights exist. Decorative lines are 1px in the rule colour. Lines that belong to a control or carry structure are ink: 1px under a listing head and under a table head, 2px on the top of the printout's control panel, where the paper leaves the printer.

## Shapes

Every corner is square (`--radius: 0`). The only round things are the feed holes. Buttons have no drawn border: their square brackets are the border, typed as text, so a control is made of the same material as the document. Do not replace the brackets with a box, a pill or an icon.

Marks are ASCII: `->` for "you are here" and for scroll hints, `[x]` for included, `-` for not included. There are no icons and no SVG on the page. Diagrams use only `+`, `-`, `|`, `>` and letters, so they stay aligned in any fallback font.

## Motion

The motion character is a line printer. Things change in steps, never eased.

- **Printing a run**: each line appears whole, 120ms after the one before (`--step`). The paper moves up one line per step, in three hard ticks (`steps(3, jump-none)`), which gives the half-line stutter of a tractor feed. After a `retry` line the printer holds for four steps before the next attempt, so the backoff is felt.
- **Everything else is instant**: tab changes, hover, the copied label, the index marker. There are no transitions, no scroll effects and no load animation. The page is in its finished state on the first frame, and the printout starts with a finished run on it.
- **Reduced motion**: all lines of a run are added in one update, with no feed animation and no hold.

## Components

### Masthead and colophon

Three items on one line, spread to left, centre and right of the manual column: `PLATEN(1)  Platen Manual  PLATEN(1)` at the top and `Platen 2.4.0  2026-12-03  PLATEN(1)` at the bottom. Regular weight. They are the brand: there is no logo.

### Section

A name in bold capitals at the left edge (an `h2`), then a body indented by `--indent`. The NAME label is a plain paragraph, hidden from assistive technology, so that the H1 inside it is the first heading. Each section has an `id` that the index links to, with a scroll margin of one line.

### Bracket button

Text in square brackets with a space inside each bracket: `[ Get an API key ]`. 1ch of padding each side, half a line above and below, so it is 2 lines tall.

- **Primary**: reverse video, bold. Used for the one primary action, in SYNOPSIS and in the closing block (there at 2x, 3 lines tall). Every `[ Get an API key ]` goes to the closing block and prints a demo key there (see Demo key). Hover underlines the label. Active flips to ink on band.
- **Secondary**: ink on paper, medium weight. Hover fills with the band. Active flips to reverse video for the length of the press.
- **Tight**: a quarter line of padding above and below (1.5 lines tall), for buttons inside a head row or the panel.
- **Disabled** (`aria-disabled="true"`): muted text, no hover fill, default cursor. Used on `[ Run a job ]` while a run is printing. The button keeps focus.
- **Focus**: 2px link blue ring, 2px offset.

### Copy button

A tight secondary button labelled `[ copy ]` at the right end of every listing head and of the install command, plus `[ Copy setup prompt ]` among the hero actions, which copies a ready instruction for a coding agent. On success the label becomes `[ copied ]`, padded with spaces to the width of the original label so nothing moves, and the word "copied" is written to a polite live region. After 1600ms the label returns. If the clipboard refuses, the label reads `[ not copied ]`.

### Listing

A code block with a head row (2 lines tall: a muted file name or the tabs on the left, the copy button on the right, 1px ink rule beneath), the code with half a line of padding above and below, and a 1px rule in the rule colour at the foot. No background. Keywords bold, comments italic and muted. When the code is wider than the block it scrolls sideways inside itself, the head shows the hint `scroll ->`, and the block becomes focusable so it can be scrolled with the keyboard.

### Tabs

In the head row of the first listing: TypeScript, Python, Go, Ruby, cURL. A tab is plain text with 1ch of padding, the full height of the head. Hover underlines. The selected tab is reverse video and bold. The pattern is the standard one: `role="tablist"`, roving `tabindex`, Left and Right arrows move and select, Home and End jump to the ends, and the selection wraps. The copy button always copies the visible panel. Each panel opens with its install line as a comment (`// npm install platen`, `# pip install platen`, `// go get go.platen.example/platen`, `# gem install platen`, `# nothing to install` for cURL), so the selected language always shows how to get the client. Each panel is written the way that language is really written: the Go sample has a struct and a context, the cURL sample has headers and prints the response.

Below 44em the tabs take a row of their own, and the hint and copy button sit on a second row.

### Diagram

An ASCII drawing of the flow (your app, Platen, your endpoint, the retry loop) inside an element with `role="img"` and a sentence as its label. There are two drawings: a wide one of 64 columns and a narrow one of 25 columns that stands the same flow upright. The narrow one replaces the wide one below 46em: the wide one needs 64 columns plus the 8ch indent and 4ch of page padding, 76ch or about 45.6em, so it has to switch before the indent widens back to 8ch at 44em. Both are part of the content; do not swap them for an SVG.

### Options list

A definition list in manual form: the option name in bold followed by its type underlined, then the description on the next line, indented a further 8ch (2ch when narrow). One blank line between options.

### Table

Aligned text in a real `table`. Row labels are medium weight in a fixed 17ch column. Alternate body rows sit on the band, starting with the first. A table head is bold with a 1px ink rule under it. No vertical lines, no cell borders.

- **PRICING** has the plans as columns (Hobby, Team, Scale) and the facts as rows, so the same unit can be compared across a row. Below 44em it scrolls sideways. The hint sits above the table, right aligned, and names what is off screen: `scroll -> for Scale`. The columns drop their fixed widths for 1ch of right padding, so at 360px the Scale head already shows at the right edge.
- **LIMITS** has two columns. Below 44em each row stacks: the label, then the value indented.

### Printout

The hero artifact. Anatomy, from outside in:

- **Feed window**: a fixed number of lines tall (30 at two tracks, 15 with one-line records, 18 when narrow), `overflow: hidden`, with its content anchored to the bottom. The 30 and 15 are exactly the three runs printed at load, so the first visible line is the start of a run and never a stray retry line; change the runs at load and the height together. New lines arrive at the bottom and push the paper up and out of the top. A 1px rule on each side is the edge of the paper. At two tracks the window starts at the top edge of the page with no top border.
- **Paper**: a 2ch margin on each side holding one feed hole per line (a flat dot, radius one sixth of a line), then a dashed 1px perforation, then the print area. The bands cover the print area only, as on real stock.
- **Record**: one event. Four fields: time (12ch, muted), event name (9ch, medium), a first detail and a second detail. Records alternate band, plain, band, plain.
- **Blank band**: an empty record between runs. A run has an odd number of records (3 or 5) and the blank makes the count even, so every run starts on a green band and every blank falls on a plain one. Keep that parity if you trim old rows.
- **Control panel**: a box 2 lines tall under the paper, bordered in ink with a 2px top edge, holding `[ Run a job ]` on the left and the state word (`ready` or `printing`) on the right in muted text.

A record wraps to suit the width of the strip:

- Strip narrower than about 66 characters (the side column, and phones): two lines. Line one is time, event and the first detail. Line two is the second detail, muted, hanging under the event name. A record is then one 2-line band.
- Strip at least 66 characters wide (the single column from 44em to 82em): one line, `time  event  detail  detail`, and attempts put the request before the status, exactly as a log line reads.

`[ Run a job ]` prints a new run. Runs alternate between a clean success (3 records) and one retry (5 records). Each run has a new job id and its own timings, and the arithmetic is true: every timestamp is the previous one plus what happened, the backoff is 8 s, and the `done` record states the total. When the run is finished a sentence describing it goes to the live region. The strip keeps at most 64 rows and drops whole runs from the top.

### Index

In the side column, sticky two lines from the top: the word INDEX in bold, the nine section names as links, then a secondary `[ Get an API key ]` that goes to the closing block and prints the demo key. Links are link blue and underlined. The section being read is ink, bold, not underlined, and has `->` in the margin and `aria-current="location"`. A section becomes current when its name is four lines from the top of the window; the last short sections, which can never scroll that far, divide the remaining scroll distance between them, and a section chosen by a click stays marked until the reader scrolls on. The index is hidden below 82em, where the page is short enough to read straight through.

### Link

Link blue, always underlined, 1px, thickening to 2px on hover. Manual references (`platen-cron(5)`) are links with the name in bold, and each one goes to the part of this page that covers it (`platen-cron(5)` to the cron option, `platen-retries(7)` to the retries option, `platen-signatures(7)` to the endpoint example). A link always has a real target: a page that is not built (`platen-cli(1)`) or an `.example` address is plain ink text, bold for a manual name, never a link to its own section.

### Demo key

The honest end of `[ Get an API key ]`. There is no signup in a theme, so the closing block (`id="get-key"`) holds a hidden listing headed `.env` with a copy button. The first press of any `[ Get an API key ]` fills it with `PLATEN_API_KEY=pk_demo_` and 24 random Crockford base32 characters made in the browser (`crypto.getRandomValues`), shows it, and scrolls the closing block into view; later presses keep the same key. Under it, in the manual voice: "A demo key, made in your browser for this page. There is no account behind it, and the API will refuse it." The live region says "Printed a demo key under Get an API key. It is not a real key." A real product replaces this block with its signup or dashboard link.

## Do's and Don'ts

- **Do** keep every measurement in characters and lines. If a value is not a multiple of `1ch` or of a quarter line, it is probably wrong.
- **Do** keep the manual's section order and its capitals. The order is the information architecture.
- **Do** keep reverse video for the primary action and the selected tab only.
- **Do** keep the content true: sums add up, timestamps follow each other, the date is 2026-12-03, URLs end in `.example`.
- **Do** write each language sample in its own idiom, with a real import path, an environment variable and an error branch.
- **Don't** add a second typeface, a size that is not 1x, 2x or 3x, or letter spacing.
- **Don't** turn it into a terminal: no dark ground, no window dots, no neon green, no blinking cursor, no typing headline, no scanlines or pixel fonts. This is a plain printed document.
- **Don't** draw boxes around buttons, round any corner, or add a shadow.
- **Don't** colour a whole log line or give a status a background. Tint the word.
- **Don't** add icons, a logo strip, feature cards or testimonials. A manual has none, and the page is stronger without them.
- **Don't** ease any motion. If something moves, it moves in steps.
- **Don't** hide the printout on small screens. It is the signature.

## Responsive Behavior

| Width | Layout |
|---|---|
| 82em and up | Two tracks (80ch and 44ch). Printout at the top of the side column, 30 lines, two-line records. Sticky index below it. |
| 44em to 82em | One column, up to 80ch, centred. Printout under SYNOPSIS at full column width, 15 lines, one-line records. No index. Narrow diagram until 46em. |
| 30em to 44em | Body indent drops to 2ch, subsection indent to 1ch. Two-line records, 18 lines. Narrow diagram. Tabs on their own row. LIMITS rows stack. PRICING scrolls sideways. NAME line at 2x below 38em. |
| Below 30em | Base size 14px on a 21px line, page padding 1ch, about 40 characters a line at 360px. NAME line at 2x. Printout runs edge to edge with no side rules, and the gap between record fields drops to 1ch so a record still fits. |

At every width a `pre` or table that is wider than its column scrolls inside itself and says so with `scroll ->`. The page itself never scrolls sideways.

## Accessibility

- All text pairs meet WCAG AA. Measured: ink 17.4:1 on paper and 13.9:1 on band, muted 6.1:1 and 5.9:1, link 7.4:1 and 5.9:1, ok 5.9:1 and 5.6:1, fail 6.2:1 and 5.6:1, warn 5.6:1 and 5.3:1 (paper first, then band).
- Every control is reachable and operable with the keyboard, in reading order, and shows a 2px link blue focus ring with a 2px offset (7.4:1 against paper).
- Landmarks: `header`, `main`, `footer`, and a labelled `nav` for the index. One `h1` (the NAME line), `h2` for sections, `h3` for subsections.
- Bracket controls carry an `aria-label` without the brackets, so a screen reader says "Get an API key" and not "left bracket".
- Status never depends on colour: the words `200`, `503`, `retry` and `done` are the signal.
- Live regions: "copied" after a copy, and one sentence after a run ("Printed send-invoice job_...: done in 318 ms, 0 retries."). After a demo key is printed: "Printed a demo key under Get an API key. It is not a real key." The individual log lines are not announced.
- The diagram is exposed as one image with a sentence that describes the flow.
- Scrollable blocks become focusable regions with a label, so they can be scrolled with arrow keys.
- `prefers-reduced-motion: reduce` removes the feed animation and prints a run in one update.
- With web fonts blocked the page falls back to the system monospace and keeps its alignment.

## Adaptation boundaries

When rebuilding in a framework:

- Components map cleanly: `Masthead`, `Section`, `BracketButton`, `CopyButton`, `Listing`, `Tabs`, `Diagram`, `OptionList`, `BandTable`, `Printout`, `Index`, `DemoKey`. Keep them free of their own spacing; the page sets rhythm in lines.
- The printout's state is a list of runs. Derive the records, the timestamps and the totals from data, and render the banding from position, not from a stored flag.
- The breakpoints are in `em` because the grid is in characters. If the base font size changes, the breakpoints must change with it.
- You may change the product, the copy and the section bodies. You may not change the character grid, the single typeface, the section structure or the printout without making it a different theme.
