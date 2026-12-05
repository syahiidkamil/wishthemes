---
version: alpha
name: "App Changelog / Quietcar"
description: "The changelog of Quietcar, an invented podcast app for iPhone, Android and the web, made in Vancouver. A white page with a left rail of versions, an 'I'm on version' tool that answers what you have missed, and releases of very different sizes written the way mobile teams write them. Gabarito numerals and headings, Karla text, one green used only for New."

colors:
  ground: "#FFFFFF"
  on-ground: "#17201B"
  ground-soft: "#F4F6F3"
  on-ground-soft: "#17201B"
  hover: "#EDF1EE"
  on-hover: "#17201B"
  ink: "#17201B"
  on-ink: "#FFFFFF"
  ink-hover: "#2B372F"
  ink-muted: "#5A665F"
  green: "#1A7A4C"
  accent: "#1A7A4C"
  on-green: "#FFFFFF"
  line: "#E3E8E4"
  line-strong: "#7C8A82"

fonts:
  font-display: '"Gabarito", "Avenir Next", "Segoe UI", system-ui, sans-serif'
  font-text: '"Karla", "Helvetica Neue", Arial, system-ui, sans-serif'

fontSizes:
  text-h1: 52px
  text-h1-mobile: 38px
  text-version: 48px
  text-version-mobile: 40px
  text-point-version: 24px
  text-summary: 24px
  text-summary-mobile: 20px
  text-lede: 18px
  text-lede-mobile: 17px
  text-line: 17px
  text-line-mobile: 16px
  text-group: 15px
  text-date: 15px
  text-rail: 15px
  text-count: 14px
  text-chip: 13.5px
  text-small: 14px

typography:
  h1:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.015em
  release-version:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-version}"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.01em
  point-version:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-point-version}"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0em
  summary:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-summary}"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.005em
  group-head:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-group}"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  wordmark:
    fontFamily: "{fonts.font-display}"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.01em
  lede:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-lede}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  change-line:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-line}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  date:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-date}"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: 0em
  rail-row:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-rail}"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  label-caps:
    fontFamily: "{fonts.font-text}"
    fontSize: 12.5px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.07em
  chip:
    fontFamily: "{fonts.font-text}"
    fontSize: 14.5px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0em
  tag:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-chip}"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0em
  count:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-count}"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0em
  platform-tail:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-small}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em

rounded:
  radius-sm: 6px
  radius-md: 8px
  radius-lg: 12px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 72px

layout:
  container: 1120px
  container-pad: 24px
  container-pad-mobile: 20px
  rail-width: 232px
  column-gap: 72px
  column-gap-tablet: 48px
  measure: 760px
  lines-max: 44em
  header-height: 68px
  two-column-from: 900px
  focus-width: 2px
  focus-offset: 2px
  marker-size: 6px
  chip-height: 36px
  chip-height-mobile: 44px
  control-height: 44px

motion:
  duration-fast: 120ms
  reduced-motion: "no transitions, no smooth scroll"

components:
  site-header:
    backgroundColor: "{colors.ground}"
    borderBottom: "{colors.line}"
    height: "{layout.header-height}"
    currentLink: "{colors.ink}"
    currentUnderline: "{colors.ink}"
  controls-panel:
    backgroundColor: "{colors.ground-soft}"
    textColor: "{colors.on-ground-soft}"
    rounded: "{rounded.radius-lg}"
  version-select:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line-strong}"
    chosenBorderColor: "{colors.ink}"
    height: "{layout.control-height}"
    rounded: "{rounded.radius-md}"
  filter-chip:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line-strong}"
    pressedBackgroundColor: "{colors.ink}"
    pressedTextColor: "{colors.on-ink}"
    height: "{layout.chip-height}"
    rounded: "{rounded.radius-sm}"
  channel-switch:
    borderColor: "{colors.line-strong}"
    checkedBackgroundColor: "{colors.ink}"
    checkedTextColor: "{colors.on-ink}"
    rounded: "{rounded.radius-md}"
  rail-row:
    currentBackgroundColor: "{colors.hover}"
    dateColor: "{colors.ink-muted}"
    rounded: "{rounded.radius-sm}"
  release:
    ruleColor: "{colors.line}"
    versionColor: "{colors.ink}"
    spacing: "{spacing.space-8}"
  group-head:
    newLabelColor: "{colors.green}"
    otherLabelColor: "{colors.ink}"
    countColor: "{colors.ink-muted}"
  change-line:
    markerSize: "{layout.marker-size}"
    newMarkerColor: "{colors.green}"
    otherMarkerColor: "{colors.line-strong}"
    tailColor: "{colors.ink-muted}"
  tag-latest:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.radius-sm}"
  tag-beta:
    backgroundColor: "{colors.ground-soft}"
    textColor: "{colors.ink}"
  tag-pulled:
    borderColor: "{colors.ink}"
    textColor: "{colors.ink}"
  pulled-note:
    backgroundColor: "{colors.ground-soft}"
    borderLeftColor: "{colors.ink}"
    borderLeftWidth: 3px
  boundary-band:
    backgroundColor: "{colors.ground-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius-md}"
---

# App Changelog / Quietcar

## Overview and intent

Quietcar is an invented podcast app for iPhone, Android and the web, made by Quietcar Audio Ltd. in Vancouver. This is its changelog page, the place a listener lands after tapping "What's new" in Settings, or a beta tester arrives to check that a bug was fixed. They have one question: **what changed since the version I had.**

The page is built around that question. It is not a marketing page and it has no hero. It has a title, one line, an "I'm on version" select, and a stream of releases that can be cut at the version you name: choose 7.58 and the page says "4 releases and 37 changes since 7.58", hides 7.58 and everything older, and draws a "You are on 7.58" band under the last release shown. That is the one distinctive decision, and it is made quietly. Everything else is the anatomy that Zed, Obsidian and Sketch use for their release pages: a rail of versions, the version large and the date beside it, groups with counts, point releases folded into one row.

The moment is fixed: Saturday 5 December 2026. The newest Release build is 7.61 (Tue 1 Dec). 7.62 exists on the Beta channel only. The page never reads the visitor's clock, so every screenshot and test sees the same page.

## Colour

White ground, one ink, one muted ink, one green. Green `#1A7A4C` marks **New and nothing else**: the "New" group label and the 6px square before each New line. It is never a fill, a button, a link, a heading colour, a focus ring, a pressed chip (the New chip included), the Latest tag or the rail's active row. This limit is deliberate: the catalog already has three greens (Fanlight, Tolvan, Slow Sand) within 9 degrees of hue, and keeping this one to a label keeps the theme's identity out of colour. Pressed states are ink.

| Token | Value | Use |
|---|---|---|
| `--ground` | `#FFFFFF` | page, select and chip fill |
| `--ground-soft` | `#F4F6F3` | controls panel, boundary band, pulled note, Beta only tag, state blocks |
| `--hover` | `#EDF1EE` | hover and current rows in the rail, hover on chips |
| `--ink` | `#17201B` | text, primary button, pressed chips, Latest tag, focus ring |
| `--ink-hover` | `#2B372F` | hover on ink fills |
| `--ink-muted` | `#5A665F` | dates, hints, counts, platform tails, chip text in heads |
| `--green` | `#1A7A4C` | the New label and New markers only |
| `--accent` | `#1A7A4C` | an alias of `--green` under the name catalog tools read; same limit applies |
| `--on-green` | `#FFFFFF` | reserved; no green fill is used |
| `--line` | `#E3E8E4` | hairlines between releases and groups (decorative) |
| `--line-strong` | `#7C8A82` | edges of the select, chips, platform chips and change markers |

Measured with `contrast.mjs` (text floor 4.5, control edge floor 3):

| Pair | Ratio |
|---|---|
| ink on ground | 16.68 |
| ink on ground-soft | 15.35 |
| ink on hover | 14.63 |
| ink-muted on ground | 6.00 |
| ink-muted on ground-soft | 5.52 |
| ink-muted on hover | 5.26 |
| green on ground (the New label) | 5.34 |
| on-ink (white) on ink | 16.68 |
| white on ink-hover | 12.42 |
| line-strong on ground (control edges) | 3.61 |
| line-strong on ground-soft | 3.32 |

## Typography

Two families, loaded by one Google Fonts link: **Gabarito** (500 and 600) for the version numerals, headings, the summary sentence and the wordmark, **Karla** (400, 500, 600) for everything else.

Measured with `tabular-figures.mjs` as served: Karla is tabular, aligned and the same width in bold. Gabarito is tabular and aligned, but a bold digit is 1.4 percent wider than at 400, so Gabarito numerals are set at one weight only (500) and never stacked in a column with another weight; the rail's versions and every count are Karla. The `font` shorthand resets `font-variant-numeric`, so the stylesheet ends with one block that names every place a figure sits (versions, dates, counts, the summary, the rail) and sets `tabular-nums lining-nums`; the built page was measured (`1111`, `0000`, `7777` and `8888` are the same width in each of those elements).

Runner-up for the numerals: Karla 700. Lost because Gabarito's round numerals are the one expressive thing on the page and they measure tabular.

Scale (desktop, then below 640px): h1 52/38, release version 48/40, summary 24/20, lede 18/17, change line 17/16, group label 15, date and rail 15, counts 14, tags and platform chips 13.5, small caps labels 12.5 with 0.07em tracking. Point-release version 24. The phone sizes are `--text-*` overrides in one media query.

## Layout

A 1120px container with 24px side padding (20px on phones). The page head (title, one line, RSS and Email me releases) sits at the left edge of the container above both columns. Below it, two columns from 900px up: a 232px rail and a main column up to 760px, 72px apart (48px between 900 and 1119px). The rail is sticky 24px from the top.

The first 900px at 1440 wide holds the rail with the channel switch and its versions, the controls panel, the summary sentence and the head of 7.61 with its 48px numeral, date, platform chips and the start of its paragraph. If a change pushes any of these below the fold, tighten the page head first. This is what keeps the first view apart from a blog with a sidebar.

Releases are separated by a 1px `--line` rule and 40px of padding either side (72px of rhythm between consecutive open releases). There is no spine and no dot. Point releases are single rows with the same rule above.

Below 900px the rail becomes a block above the controls: the channel switch, then a "Jump to a version" button that opens the version list. Below 760px the site navigation folds behind a Menu button (Escape closes it). The version numeral drops to 40px and the date sits under it; point rows wrap to three short lines with the chevron at the top right; chips grow to 44px tall.

## Elevation, borders and shape

No shadows anywhere. Edges are 1px, radii are 6 (chips, tags), 8 (select, buttons, the channel switch, bands) and 12 (the controls panel and state blocks). A pulled release carries a note with a 3px ink left border on `--ground-soft`.

## Motion

Only hover colour changes (120ms) and the chevron turning on point rows. The focus ring does not animate. Smooth scrolling is on only when `prefers-reduced-motion` is not set; under reduced motion every transition is off.

## Imagery

None, on purpose. A changelog without real screenshots of a real product should not fake them, and the page is better as type: the version numeral is the picture. There are no photographs, no faces and no illustration, so there is no shot list and no PHOTOS.md of substance. If a real product is added, a screenshot belongs inside a release's paragraph, below the head, at the measure of the lines (44em) and never wider than the main column. Icons are four inline Lucide glyphs (link, check, chevron-down, x), ISC licence, in one sprite at the top of the body.

## Components

- **Site header**: wordmark in Gabarito 600, no icon. Nav Features, Plus, Help, Changelog (current: weight 600 and a 2px ink underline), then a Download button in ink. The links are `href="#"` placeholders.
- **Page head**: h1, one line (muted, max 38em), then RSS (a plain link to a placeholder feed, with a matching `rel="alternate"` link in the head) and Email me releases (a button styled as a link that opens a small panel).
- **Email panel**: soft ground, one field, validation on submit. Empty reads "Enter an email address."; a bad address reads "That does not look like an address. It needs an @ and a domain."; a good one is replaced by a confirmation. Nothing is sent. Escape or the close button dismisses it and returns focus to the link.
- **Controls panel**: soft ground, radius 12. Row one: the `I'm on version` label, a native select (44px tall, ink border once a version is chosen), a hint. Row two: Platform chips (iPhone, Android, Web) and Show chips (New, Improved, Fixed). A chip is a `button` with `aria-pressed`; pressed chips are ink with a check mark. None pressed means all.
- **Summary**: a polite live region. Without a version it reads "13 releases and 85 changes, Thu 3 Sep to Tue 1 Dec 2026". With one it reads "4 releases and 37 changes since 7.58". Active filters add a muted line ("iPhone and Android, New and Fixed") and a Clear filters link there, so the panel never changes height. When nothing is left to list (up to date, or no match) the sentence and that link step aside and the state card speaks once, with its own button; the muted filter line may stay.
- **Rail**: a Channel switch (two native radios in a fieldset, so arrow keys work), then Versions grouped by year (computed from the dates), each row a version and a short date. Point releases are indented. A pulled release shows "pulled" in place of its date. The release nearest the top has a soft fill and `aria-current="true"`. In the since state the rail lists the releases shown and, below them, the chosen version muted with "You are on" in place of its date; in the up to date state that is the only row.
- **Release (open)**: the version in Gabarito 500 48px, the date, "N days ago" and a copy-link button on the right, platform chips (only for platforms with a line in that release) and tags (Latest, Beta only, Pulled), an optional paragraph (two releases have one), then the groups New, Improved, Fixed. Each group head is a label and a computed count; an empty group is not drawn.
- **Change line**: a 6px square (green for New, `--line-strong` otherwise), the sentence, and, when the line is not on every platform of its release, a muted tail naming the platforms ("iPhone", "iPhone and Android").
- **Point release row**: version, short date, platform chips, a one line summary, "2 changes" and a chevron, all one `button` inside the heading with `aria-expanded`. Opening shows the date, the copy-link button and the lines in place. Deep links open it.
- **Tags**: Latest (ink fill) marks the newest Release build only, also on the Beta channel. Beta only (soft fill) marks a build that testers have and nobody else. Pulled (ink outline) marks a withdrawn release. Never coloured.
- **Pulled note**: "Pulled on Wed 18 Nov 2026 because of a crash on launch for libraries with more than 500 downloaded episodes. 7.60.1 replaces it and includes everything below." The version in it links to the reissue.
- **Boundary band**: under the last release shown, "You are on 7.58. Everything above is new to you."
- **States**: up to date ("You are on the newest release, 7.61, out Tue 1 Dec 2026." plus Show all releases, and on Release a pointer to the newer Beta build with Switch to Beta); no match ("No New changes on Web since 7.61." plus Clear filters); channel change that drops the chosen version (the summary says "7.62 is a beta build. Showing every release.").
- **Archive note**: "Releases before 7.54.3 are in the archive. Write to help@quietcar.example to have one sent." The version is the oldest in the data.
- **Footer**: wordmark, one sentence, three short link groups (Product, Help, Get the app as text links, no store badges), the company line.

## The data model

One block at the top of the script: `TODAY` and `RELEASES`, newest first. A release has `version`, `date` (ISO), `channel` (`release` or `beta`), `kind` (`minor` or `point`), `summary` (the one line on a point row), `intro` (an optional paragraph), `pulled` (`date`, `replacedBy`, `reason`) or `reissues`, and `lines`, each `[type, platforms, text]` with type `new`, `improved` or `fixed` and platforms a string of `I`, `A`, `W`. Nothing else on the page is typed: counts, chips, weekdays, "N days ago", the summary, the rail and the archive note are all computed.

Always true (checked by a script that loads the block, and re-run on the built page):

- The count in a group head is the number of lines under it; a release's count on a point row is its lines.
- A platform chip appears in a head only if a line of that platform is shown; a line carries a tail only when its platforms differ from the release's.
- Weekdays are derived from the ISO date at noon UTC. Minor releases ship on Tuesdays, two weeks apart; point releases on Thursdays (one Friday). Dates and versions descend together.
- "Since V" counts the releases newer than V and every change in them, once. V itself and everything older are hidden. Choosing the newest version shows the up to date state.
- A pulled release is reissued as the next patch version two days after its own date (7.60 on Tue 17 Nov, pulled Wed 18 Nov, 7.60.1 on Thu 19 Nov). The pulled release's lines count once.
- The Release channel never shows 7.62; the Beta channel shows everything.
- Relative age: 2 to 13 days "N days ago", 14 to 55 days whole weeks, 56 days and over rounded months (so 7.57.1 and 7.57 both read "2 months ago").

Variety is part of the data's honesty. Releases run from 1 to 14 changes; five are fixes only (7.60.1, 7.57.1, 7.56.1, 7.55.1 and 7.54.3); 7.56 has no New; the groups of one release are never all the same size. Lines start with a verb and name the symptom ("Fix downloads that finished showing 99 percent forever."), as real changelogs do.

## How the app should link here

Settings, What's new opens `/changelog?since=<installed version>`; the page then opens already cut at that version. `?channel=beta` opens the Beta channel. A release's id is `v` plus its version with the dots turned into hyphens (`#v7-61`, `#v7-60-1`); a deep link scrolls to the release, opens it if it is a collapsed point release, and outlines it for two seconds. A deep link to a Beta only build switches to Beta.

## Responsive behaviour

360, 390, 768, 1024 and 1440 were checked for page-level horizontal overflow: none. Below 900px the layout is one column; below 760px the navigation sits behind a Menu button; below 640px type steps down and controls grow to 44px. Long sentences wrap; platform tails never break across lines.

## Accessibility

One h1, landmarks (header, nav, main, aside, footer), a skip link, a polite live region for the summary and another for "Link copied". Every control is a native button, link, radio or select; focus is a 2px ink outline with a 2px offset, drawn on keyboard focus only. Chips and the channel switch announce their state. A point release is a button inside a heading with `aria-expanded` and `aria-controls`. Colour is never the only signal: pressed chips carry a check mark, New carries a word and a count. All text pairs are measured above. Under `prefers-reduced-motion` nothing animates.

## Do and don't

Do keep green for New. Do keep the numerals at one weight. Do write lines that start with a verb and name what a person would have noticed. Do vary release sizes. Do compute every count from the lines. Do keep the first 900px as described under Layout.

Don't add a hero, a gradient, a screenshot you cannot show honestly, or an emoji. Don't draw a timeline spine or dots. Don't colour tags by type: Improved and Fixed are ink. Don't add store badges or real platform feature names as brands. Don't turn a pressed chip, a link, a button or the rail's active row green. Don't write "bug fixes and performance improvements".

## What the generated version would contain, and what this one does instead

| The generated version | This page |
|---|---|
| A hero with "What's new" over a gradient and a phone mockup | A title and one line; the visitor came with a question |
| A timeline spine with dots | A hairline and a 48px numeral |
| Tag pills in five colours | Three words in ink and one green for New |
| Emoji in the sub-headings | Words and computed counts |
| Every release with three, three and three | Releases of 1 to 14 changes, fixes only releases, one without New |
| "Bug fixes and performance improvements" | Every line names a symptom |
| A screenshot per release | None; a paragraph where a layout moved |
| A newsletter banner | Two plain links in the head |
| Infinite scroll | One page and an archive note |
| Dark mode with violet | White, ink and a small green |

## Known gaps

All navigation, footer and download links are `href="#"` placeholders. The RSS address (`quietcar.example/changelog.xml`) is a placeholder and the feed does not exist. "Email me releases" validates the field and confirms, but sends nothing. The release list is drawn by a script, so without JavaScript the page shows a note instead of the list. There is no real screenshot, no search and no per-release page. The archive is a sentence, not a view.
