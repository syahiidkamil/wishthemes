---
version: alpha
name: "Backup Tool Docs / Nagamochi"
description: "A light documentation site for Nagamochi, an invented open-source backup tool kept by a small group in Fukuoka, Japan (nagamochi.example). One white page of a top bar with a wide search field and four tabs (Learn, Guides, Reference, Concepts), a left tree, a 720px article and a right outline. Every name, flag, exit code and number is computed from one data block, a version switcher and system tabs change what the page says, and the one quiet idea is an exit-status footer under every transcript. Teal appears on links, the current item, the active tab and the focus ring only. M PLUS 2 for text and M PLUS 1 Code for code."

colors:
  bg: "#FFFFFF"
  on-bg: "#1A2024"
  ink: "#1A2024"
  muted: "#566370"
  accent: "#0A6B6E"
  on-accent: "#FFFFFF"
  code-bg: "#F3F6F6"
  on-code-bg: "#1A2024"
  out: "#3A4650"
  current-bg: "#E6F1F1"
  on-current-bg: "#0A6B6E"
  mark: "#CFE7E5"
  on-mark: "#1A2024"
  chip-bg: "#E7EDEE"
  on-chip-bg: "#566370"
  line: "#DDE4E6"
  line-strong: "#7C8A94"
  note-bg: "#E3F1F0"
  on-note-bg: "#0F4F51"
  note-bar: "#0A6B6E"
  warn-bg: "#FFF3D1"
  on-warn-bg: "#6B4A00"
  warn-bar: "#A66F00"
  danger-bg: "#FCE9E7"
  on-danger-bg: "#8F1D17"
  danger-bar: "#B3322A"

fonts:
  font-ui: '"M PLUS 2", system-ui, "Segoe UI", sans-serif'
  font-code: '"M PLUS 1 Code", ui-monospace, "SF Mono", Menlo, Consolas, monospace'

fontSizes:
  text-h1: 36px
  text-h1-command: 28px
  text-h1-phone: 28px
  text-lede: 18px
  text-h2: 24px
  text-h3: 18px
  text-body: 16px
  text-tab: 15px
  text-tree: 14px
  text-code: 13px
  text-label: 11.5px
  text-chip: 12px

typography:
  h1:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  h1-command:
    fontFamily: "{fonts.font-code}"
    fontSize: "{fontSizes.text-h1-command}"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em
  lede:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-lede}"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  h2:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  h3:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-h3}"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
  body:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  tab:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-tab}"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  tree-item:
    fontFamily: "{fonts.font-ui}"
    fontSize: "{fontSizes.text-tree}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  code:
    fontFamily: "{fonts.font-code}"
    fontSize: "{fontSizes.text-code}"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  group-label:
    fontFamily: "{fonts.font-code}"
    fontSize: "{fontSizes.text-label}"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.06em
  chip:
    fontFamily: "{fonts.font-code}"
    fontSize: "{fontSizes.text-chip}"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0em

rounded:
  radius-sm: 4px
  radius-panel: 6px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-7: 32px
  space-8: 48px
  page-pad: 48px
  page-pad-mobile: 20px

layout:
  bar-height: 60px
  bar-max: 1440px
  tree-width: 272px
  outline-width: 208px
  prose-width: 720px
  search-height: 38px
  border-width: 1px
  callout-bar-width: 3px
  focus-width: 2px
  focus-offset: 2px
  outline-breakpoint: 1280px
  drawer-breakpoint: 1024px
  phone-breakpoint: 640px
  step-container-breakpoint: 720px

elevation:
  shadow-dialog: "0 18px 44px rgba(26, 32, 36, 0.14), 0 2px 8px rgba(26, 32, 36, 0.06)"
  backdrop: "rgba(26, 32, 36, 0.34)"

motion:
  dur-fast: 120ms
  dur-med: 180ms
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"

components:
  top-bar:
    backgroundColor: "{colors.bg}"
    borderBottom: "1px solid {colors.line}"
    height: "{layout.bar-height}"
    position: sticky
  search-field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.muted}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.radius-panel}"
    height: "{layout.search-height}"
  tab:
    textColor: "{colors.muted}"
    activeTextColor: "{colors.ink}"
    activeUnderline: "2px solid {colors.accent}"
  tree-item:
    textColor: "{colors.ink}"
    hoverBackground: "{colors.code-bg}"
    currentBackground: "{colors.current-bg}"
    currentTextColor: "{colors.accent}"
    currentRule: "2px solid {colors.accent}"
    rounded: "{rounded.radius-sm}"
  code-panel:
    backgroundColor: "{colors.code-bg}"
    borderColor: "{colors.line}"
    commandColor: "{colors.ink}"
    outputColor: "{colors.out}"
    promptColor: "{colors.muted}"
    rounded: "{rounded.radius-panel}"
  exit-chip:
    success: "{colors.muted} on {colors.chip-bg}"
    skipped: "{colors.on-warn-bg} on {colors.warn-bg}"
    failure: "{colors.on-danger-bg} on {colors.danger-bg}"
    rounded: "{rounded.radius-sm}"
  callout:
    note: "{colors.on-note-bg} ink on {colors.note-bg}, bar {colors.note-bar}"
    warning: "{colors.on-warn-bg} ink on {colors.warn-bg}, bar {colors.warn-bar}"
    danger: "{colors.on-danger-bg} ink on {colors.danger-bg}, bar {colors.danger-bar}"
    rounded: "{rounded.radius-panel}"
  options-table:
    headerColor: "{colors.muted}"
    dividerColor: "{colors.line}"
    addedChip: "{colors.on-note-bg} on {colors.note-bg}"
    deprecatedChip: "{colors.on-warn-bg} on {colors.warn-bg}"
  learn-box:
    backgroundColor: "{colors.code-bg}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-panel}"
  os-tab:
    textColor: "{colors.muted}"
    activeTextColor: "{colors.ink}"
    activeUnderline: "2px solid {colors.accent}"
  version-banner:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.on-warn-bg}"
  search-dialog:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.line}"
    matchBackground: "{colors.mark}"
    shadow: "{elevation.shadow-dialog}"
    rounded: "{rounded.radius-panel}"
  pager-card:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.line}"
    hoverBackground: "{colors.code-bg}"
    rounded: "{rounded.radius-panel}"
---

# Backup Tool Docs / Nagamochi

## Overview and intent

Nagamochi (`nagamochi.example`) is an invented open-source command line tool for encrypted, deduplicated backups, kept by a small group in Fukuoka, Japan. The documentation is in English. The About line on the Overview page explains the name once, with its characters, and no other Japanese text appears anywhere. The reader is the person who looks after a small company's servers: at a terminal, with a job that has just exited with a code, who wants the flag, the exit code or the next command and then wants to leave.

The page is a small docs system rather than a marketing page. A sticky top bar holds the wordmark with a small chest mark (the name read as a long chest for belongings), a version button, a wide search field that opens a palette, and four tabs that follow the Diataxis split: **Learn** (tutorials), **Guides** (how to do one job), **Reference** (every command, option and code) and **Concepts** (explanation). Under it sit a left tree, a 720px article and, from 1280px, a right outline. There are 20 pages in the tree (19 in the latest version, 18 in the old one) and three designed surfaces: the docs home, the guide "Your first backup" (text on the left, code on the right) and the reference page for `nagamochi forget`. Every other page reuses one of five templates: guide, command, prose, global options and exit codes, plus a "what changed" table.

The one quiet decision is the **exit-status footer**. Under every transcript that carries an exit code, a strip names it ("Exit status 4, Finished with skipped files") and links to that code's heading in Exit codes. Zero is a neutral chip, 4 (finished, some files skipped) has a warning tint, every other code a danger tint. In this trade the exit code is the part scripts depend on, and most docs leave it in a footnote. Here each code is also a heading, so search finds it: typing `32` finds "32 Repository locked".

The second decision is that the page is data. Every name, flag, exit code, number and sentence lives in one JavaScript block (the model) between `/* MODEL START` and `/* MODEL END */` markers in `index.html`. The renderer builds the tree, the outline, the search index, every page and every terminal transcript from it, so nothing is typed twice and nothing can drift. Without JavaScript the page shows its static shell and a line saying so; that is the known cost of one file with no build, and the alternative (twenty hand-written pages in one file) cannot be proved consistent.

There are **no photographs and no faces** on this theme. A documentation page for a command line tool has none, and a stock photograph on one is the tell. The only drawn shape is the 22px chest mark.

## Colour

A white page, one near-black ink, one muted slate for labels, and one teal. Surfaces are white and a pale code ground (`code-bg` #F3F6F6). Hairlines divide; nothing is shadowed except the search palette.

- **Teal (`accent` #0A6B6E)** is used on links, the current tree item, the active tab and system-tab underline, and the focus ring. It is never on a heading, never a button fill and never a background. Primary actions in docs are links.
- **Three callouts only:** Note (teal tint), Warning (amber tint) and Danger (red tint). Each has a 3px bar, a small label in weight 600 and a line icon. There is no fourth colour and no emoji.
- **Exit chips** reuse the callout tints: neutral for 0, warning for 4, danger for the rest. Colour is never the only signal: the chip carries the number and the name.
- **Code is light.** Panels sit on `code-bg` with a hairline, typed commands in ink, output a step lighter (`out` #3A4650), prompts and comments in muted. There is no syntax highlighting.
- **The matched letters** in search results and the heading a link jumps to are marked with `mark` #CFE7E5 behind ink text.

Measured WCAG 2.x contrast ratios (the taste skill's `contrast.mjs`, 26 pairs, none below 3:1; every text pair is at least 5.2:1):

| Token | Hex | Use | Measured contrast |
|---|---|---|---|
| `--bg` | `#FFFFFF` | Page, bar, cards | Ground for the rows below |
| `--ink` | `#1A2024` | Text, h1 to h3, active tab text | 16.46:1 on white, 15.14:1 on code ground |
| `--muted` | `#566370` | Labels, breadcrumbs, table heads, prompts, comments | 6.15:1 on white, 5.66:1 on code ground |
| `--accent` | `#0A6B6E` | Links, current item, active underline, focus ring | 6.29:1 on white, 5.78:1 on code, 5.45:1 on current item, 5.42:1 on note, 5.68:1 on warning tint |
| `--code-bg` | `#F3F6F6` | Code panels, "You will learn" box, hover | Ground for `--ink` 15.14:1 |
| `--out` | `#3A4650` | Terminal output lines | 8.90:1 on code ground |
| `--current-bg` | `#E6F1F1` | Current tree item | 14.28:1 with ink |
| `--mark` | `#CFE7E5` | Matched letters, the highlighted row | 12.71:1 with ink |
| `--chip-bg` | `#E7EDEE` | Exit 0 chip, key hints | 5.20:1 with muted |
| `--line` | `#DDE4E6` | Hairlines that only divide | Decorative |
| `--line-strong` | `#7C8A94` | The search field's and the buttons' edges | 3.55:1 on white, 3.26:1 on code ground |
| `--note-bg` / `--note-ink` / `--note-bar` | `#E3F1F0` / `#0F4F51` / `#0A6B6E` | Note, "Added in" chip | 8.02:1 text, 6.29:1 bar |
| `--warn-bg` / `--warn-ink` / `--warn-bar` | `#FFF3D1` / `#6B4A00` / `#A66F00` | Warning, Deprecated chip, exit 4 chip, the old-version banner | 7.29:1 text, 4.29:1 bar |
| `--danger-bg` / `--danger-ink` / `--danger-bar` | `#FCE9E7` / `#8F1D17` / `#B3322A` | Danger, exit chips other than 0 and 4 | 7.62:1 text, 6.16:1 bar |

Focus is a 2px solid teal ring with a 2px offset on every interactive element.

Catalogue note (from the taste skill's `census.mjs`): the nearest accents on the shelf are the HR SaaS landing's teal (#0B5D6E, hue 190, same saturation and lightness) and the inventory admin's (#126C63, hue 174). This teal (#0A6B6E, hue 182) sits between them. The surfaces differ (a marketing page and an admin app against a document page where teal only marks links), but the hues are close. The accent lives in six custom properties (`--accent`, `--note-bar`, `--note-ink`, `--note-bg`, `--current-bg`, `--mark`), so changing it is a small edit followed by a new contrast run.

## Typography

Two families, one Google Fonts stylesheet: **M PLUS 2** for text and **M PLUS 1 Code** for code, command names, group labels and chips. They are listed side by side on Google Fonts under the same family name. How well the code face sits inside a sentence (stroke weight, x-height) was judged by eye in the screenshots and not measured. Not verified. Neither face is used by any other theme in the catalogue (checked with the taste skill's `census.mjs`).

Measured with the catalogue's tabular-figures check: M PLUS 2 digits are tabular and aligned, but its bold digit is 1.0 wider at 100px than the regular digit, so a bold number in a column would shift. M PLUS 1 Code has the same width in bold. Therefore every figure column (the exit-code index, the retention rule table, defaults, sizes) is set in weight 400 with `font-variant-numeric: tabular-nums lining-nums`, and a number inside a column is never bolded.

Scale, in px / line-height:
- **H1:** 36 / 1.2, weight 700, letter-spacing -0.01em (28 on a phone). On a command page the h1 is the command in the code face, 28 / 1.25, weight 500.
- **Lede:** 18 / 1.6.
- **H2:** 24 / 1.3, weight 600. **H3:** 18 / 1.4, weight 600.
- **Body:** 16 / 1.7, weight 400, in a 720px column.
- **Tabs:** 15, weight 500. **Tree items:** 14 / 1.4; command names in the tree are set in the code face at 13.
- **Code:** 13 / 1.65. Code inside a sentence is 0.9em on `code-bg` with a 4px radius.
- **Group labels and panel labels:** code face, 11.5, uppercase, 0.06em, muted.
- **Chips:** code face, 11.5 to 12, weight 500.

Weight never goes above 700. Sentences are always in the proportional face; the code face is for commands, flags, paths, codes and labels.

Runner-up pairing: a single variable sans for both, with the code face only inside panels. It lost because a flag in running text needs the same texture as a flag in a transcript.

## Layout

The shell is a sticky bar, then a grid of tree, article and outline.

- **Top bar:** 60px, white, 1px `line` underneath, content centred in a 1440px maximum with 24px side padding. Left to right: the chest mark and wordmark (700, 18px), the version button (`v2.4` with a small chevron), the search field (38px high, 1px `line-strong`, 6px radius, a magnifier, the words "Search the docs" and the key hints `/` and Ctrl or Cmd K), then the four tabs. The current tab is ink with a 2px teal underline.
- **Tree:** 272px, sticky under the bar, scrolls on its own. Groups are small code-face labels that fold (one small chevron at the right of the label). The current item is not a pill: a `current-bg` fill inset 8px from the tree edges, 4px radius, a 2px teal rule on its left edge and teal text at weight 600.
- **Article:** a 720px prose column with 48px side padding (20px on a phone). Headings carry `scroll-margin-top: 84px` so a jump never hides under the bar.
- **Outline:** 208px on the right, from 1280px, shown when a page has four or more h2 or six or more headings. The heading in view is marked. Below 1280px the same links are a collapsible list under the lede.
- **Guide step:** a numbered heading and text on the left and the panel on the right when the article is at least 720px wide (a container query on the article, not the window), stacked below.

Pages in order of design weight:
1. **Docs home:** a title, one sentence, an install line with the system tabs, a single real transcript (a nightly backup that finishes with exit 4 on a file server) and a short "often looked up" row, with the tree at its left like every other page. The two columns (text, transcript) need an article at least 880px wide so the transcript keeps about 400px; narrower, including every tablet, the transcript sits under the sections. A system that needs more than the one install command says so in a line under it (Linux: the package source, with a link to the first guide). No hero image, no gradient, no star count.
2. **Your first backup (guide):** a "You will learn" box, then steps, each with the command, the output computed from one dataset (1,204 files, then 1,206), and a callout where something can go wrong.
3. **`nagamochi forget` (command):** summary, usage, an options table (flag, argument, default, meaning), examples with the retention policy worked out, the exit status table and the pager.
4. **Exit codes, Global options, What changed in v2:** tables that the other pages link into.

## Elevation and borders

The page is flat. Hierarchy comes from white against the pale code ground and from 1px hairlines.
- `line` (#DDE4E6) divides: the bar, the tree edge, panels, table rows, the foot.
- `line-strong` (#7C8A94) is only on controls that must clear 3:1 as a non-text edge: the search field, the version button and the copy buttons.
- The one shadow belongs to the search palette (`0 18px 44px rgba(26,32,36,0.14)` and a small second layer) over a 34 percent ink backdrop.

## Shape

Two radii: 6px on panels, boxes, the search field and the palette; 4px on chips, buttons, the current tree item and inline code. No pills.

## Motion

Almost none. Hover fills and colour changes run over 120ms, the tree's chevrons turn over 120ms, the phone drawer slides in over 180ms, the version menu and the palette open without a transition, and a jump to a heading marks it with `mark` for two seconds. Nothing scrolls into view, nothing animates on load, nothing loops. Under `prefers-reduced-motion: reduce` every transition and animation drops to 0.01ms, smooth scrolling is off, and a heading a link jumped to stays marked instead of fading.

## Imagery

No photographs and no faces (`faces: 0`). The only graphic is the **chest mark**: a 24 by 14 rounded rectangle with a lid line at 40 percent of its height and a small latch, 22px, in teal beside the wordmark. UI glyphs (magnifier, chevron, copy, check, menu, close, and the three callout icons for information, warning and danger) are Lucide line icons, drawn with `currentColor`, with the ISC licence comment kept in `index.html`. There are no emoji and no illustrations.

## Components

- **Top bar:** described under Layout. Below 1024px the tabs and the tree move into a drawer opened by a menu button, and the search field stays.
- **Search palette:** one dialog with a combobox input and a listbox of results, grouped by page with the page's tab in small type; at most 8 pages and 5 headings each. A query is split on spaces and every word must appear in "page title and heading". Matched letters are marked. Arrow keys move through headings, Enter opens, Escape closes and focus returns to where it was. An empty query shows a "Common" group. Nothing found says `Nothing found for "..."` with the typed text escaped, and a link to the reference. The index is built from the page headings of the version being read, not typed.
- **Version switcher:** a button and a two-item menu (v2.4 latest, v1.9 fixes only). It re-renders the page, the tree, the outline and the search index and stores the choice (`?v=` in the address, `nagamochi-docs-version` in local storage). In v1.9 every page carries a one-line warning banner with a button to read the latest. A page that does not exist in the version read shows an absence page that says when it was added or removed and links the nearest page.
- **System tabs:** macOS, Linux, Windows, above every group of system-specific code and above the home's install line. The choice changes every block on the page at once and is stored (`nagamochi-docs-os`).
- **Code panel:** a header strip with the shell label and a copy button that stays put when the code scrolls sideways, then the code. Typed commands carry a muted prompt (`$` or `PS>`) that is not selected and not copied; `#` comments are muted and not copied; every other line is output. A file panel has its name as its label, no prompts and no exit strip, and copies whole.
- **Exit chip footer:** the strip under a transcript, as described under Overview. The accessible name is "Exit status N, Name".
- **Options table:** flag, argument, default, meaning. A deprecated flag is struck through, with its replacement and the version it leaves in. A flag added in 2.0 or later carries an "Added in" chip. At 390px each row becomes a small block.
- **Callouts:** Note, Warning, Danger. A 3px bar, a small label, a line icon, body text.
- **"You will learn" box:** a hairline box on the code ground with a small code-face label and a plain list at 15px. No heading-sized title and no icon.
- **Guide step:** number, heading and text on the left, panel on the right.
- **On this page (outline) and the foot:** previous and next cards that follow the tree, "Edit this page", the date of the last change and "Was this helpful?" with Yes and No buttons.

## The data model

All content is in the model block in `index.html`, and the page, the thumbnail and the checks see the same numbers: no `Math.random`, no `Date.now`, no imports, no DOM.

Grammar:
- **Page kinds:** `guide`, `command`, `prose`, `global`, `exits`, `changes`, plus the home. A page has an id, a tab, a group, a title, a kind, a date and optional `since`, `until` and `nearest`.
- **Block types:** `p`, `h2`, `h3`, `list`, `note`, `warn`, `danger`, `term` (a transcript), `file`, `os` (three arrays of blocks, one per system), `table` and `changes`. A block with `v: ['2.4']` shows only in that version.
- **Inline:** `` `code` ``, `**bold**`, links `[label](#/tab/page)` and `[label](#/tab/page#anchor)`, and tokens such as `{exit:N}` (a link to the code's heading), `{opt:CMD:--flag}` (a link to the option's row), `{cmd:NAME}`, `{def:CMD:--flag}` (a default as text), `{vm}` and `{vf}` (the version), `{rel:V}` (a release date), `{date:ISO}` (a date with its weekday computed), `{bytes:PATH}` and `{num:PATH}` (a number from the dataset) and `{ret:KEY}` (a number from the retention example).
- **Routes:** hash routing, `#/` for the home, `#/tab/page` and `#/tab/page#anchor`. On every change focus moves to the article, the title becomes "Page - Nagamochi documentation" and the scroll goes to the top.

Rules that always hold (eleven invariants proved by a script on the model, and twenty-three deliberate mutations that each make one of them fail):
1. **Versions:** the install line, the `--version` output and the repository format follow the version being read.
2. **Flags:** every command and flag shown exists in the version being read; a deprecated flag appears only where it is explained.
3. **Exit codes:** one meaning for each code on every page, script and chip. The set is 0, 1, 2, 4, 30 to 35 and 130 (130 is the shell's 128 plus signal 2).
4. **Tree and links:** previous and next are symmetric, `nearest` pages exist, every link and anchor resolves in each version.
5. **Tokens:** every token resolves, in the version where its block is shown.
6. **Tutorial numbers:** the first backup reads 3,256 MiB and stores 2,468 MiB (1,204 files); the second finds 2 new, 3 changed and 1,201 unchanged files (1,206 in all); the listing, the sizes and the ids add up.
7. **Retention:** 45 snapshots (42 from `files-01`, 3 from `files-02`) under `--keep-days 7 --keep-weeks 4 --keep-months 3 --keep-with-tag pre-upgrade` keep 14 and remove 31, counted by two independent methods and by hand.
8. **Dates:** releases fall on Tuesdays (2.4 on 17 Nov, its patch 2.4.1 on 1 Dec), weekdays are computed, and a page's "last changed" date is never earlier than the newest date it prints, including the release dates it names.
9. **Options:** deprecation, `since` and `until`, and the "what changed" table agree. The columns of `list` (Host, Tags, Source) and the values of `--scope` are named after the flags that filter them (`--host`, `--tag`, `--source`).
10. **Copy:** no em or en dash, no emoji, exactly one Japanese string, only `.example` hosts, no real product names.
11. **Copy and paste:** what a sysadmin copies works where it runs. The macOS script sets `PATH` before it calls the tool (launchd starts jobs with a short one), a scheduled PowerShell script starts with `-ExecutionPolicy Bypass`, `notepad` opens a file that was created first, `apt install` comes after the package source and key, and the passphrase file is not described as readable by "your account" when on Linux it belongs to root. Also, the values of `--scope` are named after the filter flags (`--host`, `--source`, `--tag`).

## Responsive behaviour

- **1280px and up:** tree, article and outline.
- **1024 to 1279px:** the outline disappears and its links fold into a list under the lede.
- **Below 1024px:** the tabs and the tree move into a drawer behind a menu button; the article takes the width; the search field shrinks to a 300px maximum. Guide steps stack when the article is narrower than 720px, and the home's two columns when it is narrower than 880px.
- **640px and below:** the search field becomes an icon (its text stays for assistive technology, its key hints are removed), side padding is 20px, the h1 is 28px, the options table turns each row into a block, and code panels scroll sideways inside their own area.

From 360px to 1440px there is no page-level horizontal overflow on the home and a guide (measured at 360, 390 and 768 on `index.html` and `components.html`).

## Accessibility

- `lang="en"`, one `h1` per page, landmarks (`header`, `nav`, `main`, `aside` for the outline, `footer`), a skip link.
- Every interactive element has a visible 2px teal focus ring with a 2px offset.
- The palette is a dialog with a combobox and a listbox using `aria-activedescendant`; the version menu, the system tabs and the tree groups are keyboard operable (arrows, Escape).
- The current tree item has `aria-current="page"`; the outline marks the heading in view with `aria-current="location"`.
- Copy announces "Copied" in a polite live region; the clipboard has a fallback.
- Colour is never alone: exit chips say the number and the name, callouts say Note, Warning or Danger.

## Do and don't

- Do compute every number, name and sentence from the model and keep invariants that fail when one drifts.
- Do keep teal to links, the current item, the active underline and the focus ring.
- Do set figure columns in weight 400 and never bold a number inside a column.
- Do keep one exit-status footer under every transcript that carries an exit code.
- Do say what a page's date means: it is never earlier than the newest thing on the page.
- Don't add an "Ask AI" button, a sparkle, a mascot, a gradient hero or a dark code panel on a light page.
- Don't add a star count, "used by" or the name of a cloud provider. Storage is "S3 compatible object storage" and "SFTP".
- Don't type terminal output by hand. It must add up.
- Don't use a real tool's flag names or exit codes with the nouns changed.

## What was not verified

Marked here so the theme never claims more than was checked.
- **The name:** the meanings of the name (long-lasting; a long chest for clothes and belongings) are the art director's dictionary reading, not checked with a native speaker. A web search, the npm registry, the PyPI registry and a GitHub repository search found no backup tool of this name. Trademark registers were not checked.
- **System commands:** none was run. `brew`, `apt` (the `pkg=2.4.*` form, the `/etc/apt/keyrings` folder and `signed-by`), `winget`, `launchctl bootstrap`, systemd units and `SuccessExitStatus`, `schtasks`, `icacls`, `New-Item` and PowerShell's `$LASTEXITCODE` are real package managers and tools used as text. The tool they install is invented.
- **Scheduler behaviour, from general knowledge and not tested here:** that launchd starts a job with a `PATH` of `/usr/bin:/bin:/usr/sbin:/sbin` (so a bare command exits 127); that a macOS job may need Full Disk Access granted to `/bin/sh` before it can read `~/Documents`; that the default PowerShell execution policy on Windows clients is Restricted; that Notepad offers to add `.txt` to a name with no extension.
- **Cryptography:** AES-256-GCM and scrypt are claims of an invented tool, not a verified design.
- **Office owner files:** that a file such as `~$name.xlsx` disappears when a document is closed is general knowledge, not looked up.
- **Browsers:** Chromium only. Safari, Firefox, a real phone and a screen reader were not tested.
- **The catalogue:** the claim that no documentation theme was on the shelf before this one was read from the theme list, not from a search of the catalogue site.
- **Real tools:** long flags were compared with the documented flags of 15 pages of three real backup tools; the final run found no overlap beyond the universal flags (`--help`, `--version`, `--quiet`, `--verbose`, `--json`, `--dry-run`, `--exclude`, `--no-color`, `--one-file-system`, `--compression`, `--tag`, `--host`). `--repo` is kept on purpose. Four verbs (`init`, `restore`, `forget`, `check`) are shared with real tools and were not renamed; the flags, exit codes, the 2.0 design in which `forget` frees the space itself, and the docs structure are this tool's own. Three flags (`--read-data`, `--read-subset`, `--latest`) were renamed from memory of a real tool, not from a fetched page.

## Tells

| The generic docs theme has | Nagamochi instead |
|---|---|
| A stock generator look: violet or indigo, a mascot, emoji on headings and callouts | Teal on links, the current item and focus only. No emoji, no mascot, three flat callouts |
| Dark code panels on a light page | Light panels with a label, a copy button and, under a command, an exit strip |
| An "Ask AI" button and a sparkle | A search field and nothing else in the bar |
| A gradient hero on the docs home | A title, a sentence, an install line, one real transcript |
| A star count, "used by", a cloud provider's name | None. Storage is "S3 compatible object storage" and "SFTP" |
| Terminal output typed by hand that never adds up | Every transcript is computed from one dataset (45 snapshots); retention is counted two ways |
| Exit codes as a footnote | An exit chip under every command's transcript; each code is a heading that search finds |
| A tree that reads Getting started, Installation, Configuration, FAQ | Four tabs that are the reader's question: Learn, Guides, Reference, Concepts |
| A version badge that does nothing | A switcher that changes the install line, the flags, the pages and the examples, and a banner on old docs |
| Options as a bullet list | A table of flag, argument, default and meaning, with struck-through deprecated rows and "Added in" chips |
| The command line of a real tool with the nouns changed | Its own flags, codes (30 to 35, 4) and a 2.0 design in which `forget` frees the space itself |
| "Last updated" that is a lie | Each page's date is not earlier than the newest release or date it prints, and every weekday is computed |
