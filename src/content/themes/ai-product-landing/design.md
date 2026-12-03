---
version: alpha
name: Ibid
description: "A landing page for a research reading assistant, built as an annotated page: warm paper, an old-style serif, three highlighter markers and rubric-red notes in the margin. The page cites its own claims the way the product cites its answers."

colors:
  paper: "#F4EEE1"
  on-paper: "#1B1814"
  sheet: "#FFFDF7"
  on-sheet: "#1B1814"
  ink: "#1B1814"
  on-ink: "#FFFDF7"
  muted: "#665E52"
  hairline: "#CFC4AE"
  field-border: "#8C8271"
  rubric: "#A82A1B"
  on-rubric: "#FFFDF7"
  marker-claim: "#FFE14D"
  on-marker-claim: "#1B1814"
  marker-method: "#B5DBFF"
  on-marker-method: "#1B1814"
  marker-caveat: "#FFBDCB"
  on-marker-caveat: "#1B1814"

typography:
  display:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 84px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.02em
  heading:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.015em
  subheading:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  answer:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 23px
    fontWeight: 400
    lineHeight: 1.42
    letterSpacing: -0.005em
  body:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  sheet-text:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  margin-note:
    fontFamily: 'Newsreader, "Iowan Old Style", Georgia, serif'
    fontSize: 15px
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.45
    letterSpacing: 0em
  button:
    fontFamily: '"Instrument Sans", "Helvetica Neue", sans-serif'
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  label:
    fontFamily: '"Instrument Sans", "Helvetica Neue", sans-serif'
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em

rounded:
  sheet: 2px
  control: 2px

spacing:
  base: 8px
  tight: 16px
  gutter: 24px
  block: 32px
  loose: 40px
  wide: 48px
  start-pad: 64px
  references-top: 96px
  section: 112px
  page-pad: 40px

layout:
  page-max: 1120px
  columns: 12
  column-gap: 24px
  text-columns: "2 to 8"
  margin-columns: "9 to 12"
  measure: 31em
  control-height: 48px
  viewer-height: 600px
  breakpoint-mid: "960px to 1199px"
  breakpoint-fold: 959px
  breakpoint-phone: 599px

motion:
  stroke-duration: 500ms
  stroke-stagger: 120ms
  stroke-easing: "cubic-bezier(0.3, 0.7, 0.2, 1)"
  fade: 150ms
  typing-speed: "30 characters a second"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: 48px
    paddingInline: "{spacing.gutter}"
  button-primary-hover:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.on-sheet}"
  button-primary-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
  button-primary-disabled:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.muted}"
  text-button:
    textColor: "{colors.rubric}"
    typography: "{typography.label}"
    textDecoration: underline
  link:
    textColor: "{colors.rubric}"
    textDecoration: "underline 1px, 2px on hover"
  highlight:
    backgroundColor: "{colors.marker-claim}"
    textColor: "{colors.on-marker-claim}"
    strokeHeight: 84%
    rounded: "{rounded.control}"
    linkedUnderline: "2px {colors.ink}, offset 0.2em"
    pinnedUnderline: "3px {colors.ink}, offset 0.2em"
  note-number:
    textColor: "{colors.rubric}"
    fontWeight: 600
    size: 0.62em
  margin-note:
    textColor: "{colors.muted}"
    linkedTextColor: "{colors.ink}"
    typography: "{typography.margin-note}"
    maxWidth: 21.5em
    foldedRule: "2px solid {colors.rubric}"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.on-sheet}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sheet}"
    shadow: "0 1px 0 rgba(27, 24, 20, 0.10), 0 22px 36px -28px rgba(27, 24, 20, 0.38)"
  evidence-row:
    dividerColor: "{colors.hairline}"
    headRuleColor: "{colors.ink}"
    linkedBackground: "the row's own marker colour"
    pinnedOutline: "2px solid {colors.ink}"
    columns: "92px 1fr 76px"
  citation-chip:
    backgroundColor: "{colors.marker-claim}"
    textColor: "{colors.on-marker-claim}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 22px
    minWidth: 22px
  question-row:
    backgroundColor: transparent
    selectedBackground: "{colors.sheet}"
    dividerColor: "{colors.hairline}"
    minHeight: 56px
  radio:
    size: 18px
    borderColor: "{colors.ink}"
    backgroundColor: "{colors.sheet}"
    dotColor: "{colors.ink}"
  input-field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.on-sheet}"
    borderColor: "{colors.field-border}"
    hoverBorderColor: "{colors.ink}"
    errorBorder: "2px solid {colors.rubric}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: 48px
  plans-table:
    headRuleColor: "{colors.ink}"
    dividerColor: "{colors.hairline}"
    headTypography: "{typography.label}"
  faq-item:
    dividerColor: "{colors.hairline}"
    markerColor: "{colors.rubric}"
    summarySize: 22px
  focus-ring:
    color: "{colors.rubric}"
    width: 2px
    offset: 2px
---

# design.md: Ibid

> The source of truth for this theme. The YAML above is normative and every value in it equals a CSS custom property in `index.html`. The prose explains why the values are what they are, so a rebuild in another stack keeps the idea and not only the numbers.

## Overview

Ibid is a research reading assistant. You give it papers, it answers in sentences that each point to a passage, and when no passage supports an answer it says "Not found in your sources." Its readers are graduate students, analysts and policy researchers: people who have been burned by confident summaries and now check everything.

So the landing page is built as an annotated page. It makes claims in running text, numbers them with rubric superscripts, and answers for them in the margin and in a closing list titled "References". The page behaves the way the product behaves. That one conceit drives every decision below: the serif, the paper, the margin, the markers, the absence of illustration.

The hero is not a screenshot and not a chat box. It is a sheet of a sample paper (Aldana and Whitcombe, 2024, an invented soil science trial) with three passages highlighted, one per marker, and an evidence table beside it. Each highlight and its table row are one linked pair. That pairing is the product in one glance: every statement is tied to a place on a page.

**Personality:** scholarly, plain-spoken, exact, a little dry. It sounds like a good footnote.

**Files:** `index.html` is the full landing page and the ground truth. `components.html` shows each component alone in every state. This file documents the tokens and the reasoning.

## Colour

The palette is ink on paper, plus three highlighter markers and one red. Every pair below was measured for WCAG 2.x contrast.

| Token | Hex | Role | Measured |
|---|---|---|---|
| `paper` | `#F4EEE1` | Page ground. Warm, unbleached. | `on-paper` 15.3:1 |
| `sheet` | `#FFFDF7` | Raised surfaces: the paper sheet, the viewer, inputs, a selected question. | `on-sheet` 17.4:1 |
| `ink` | `#1B1814` | All primary text, the primary button, structural rules (table heads, the start band). | `on-ink` 17.4:1 |
| `muted` | `#665E52` | Margin notes, folios, captions, table column heads. | 5.5:1 on paper, 6.3:1 on sheet |
| `hairline` | `#CFC4AE` | Decorative dividers only. Never a control border, never text. | 1.5:1, decorative |
| `field-border` | `#8C8271` | Input borders, the dashed page break in the viewer. | 3.3:1 on paper, 3.7:1 on sheet |
| `rubric` | `#A82A1B` | Links, note numbers, section numbers, errors, the focus ring. | 6.0:1 on paper, 6.9:1 on sheet |
| `marker-claim` | `#FFE14D` | Yellow. A result the paper states as its own. | ink on it 13.6:1 |
| `marker-method` | `#B5DBFF` | Blue. The design, the sample and the dates. | ink on it 12.3:1 |
| `marker-caveat` | `#FFBDCB` | Pink. Where the authors, or the data, say it may not hold. | ink on it 11.3:1 |

Rules that keep the palette honest:

- **The markers are the only bright colour, and each has one meaning.** Yellow is always a claim, blue always a method, pink always a caveat, on the hero sheet, in the legend, in the evidence table, in the citation chips and in the viewer. The H1's yellow stroke is the one decorative use, and it is still a claim ("show their work" is the promise). There is no fourth marker.
- **Text on a marker is always ink.** Muted text drops to 4.1:1 on pink and 4.4:1 on blue, so when an evidence row lights up its muted "Where" cell switches to ink.
- **Rubric is the book's red, not a brand accent.** It marks references (links, note numbers, section signs) and errors. It never fills a large area; `on-rubric` exists for the rare filled case, such as a tag in a rebuild.
- **Hairline is decoration.** Anything a person has to find (an input edge, a radio, a checkbox) uses `field-border` or `ink`, which clear 3:1.

Each `on-*` token is declared in CSS (`--on-paper`, `--on-marker-claim` and so on) and used by the component that sits on that colour, so a re-theme changes one pair at a time.

## Typography

Two families from Google Fonts, one `<link>` with `display=swap`:

- **Newsreader** (variable, optical size 6 to 72, weights 300 to 700, true italics) carries everything a person reads: the H1, headings, body, margin notes, the paper itself. Optical sizing is on (`font-optical-sizing: auto`), so the 84px H1 gets the display cut and the 15px notes get the text cut. This is what makes it read like a printed page rather than a web page in a serif.
- **Instrument Sans** 600 appears only on controls and table heads: the button label, form labels, the evidence and plans column heads, the citation chips. It marks "this is interface" against "this is text".

| Entry | Size / line | Weight | Tracking | Used for |
|---|---|---|---|---|
| `display` | clamp(44px, 6vw, 84px) / 1.02 | 400 | -0.02em | H1 only |
| `heading` | 40px / 1.1 | 400 | -0.015em | Section titles (H2) |
| `subheading` | 26px / 1.2 | 400 | -0.01em | "What it will not do" items, plan names, prices, reader quotes; the sheet and evidence titles use the same size at 500 |
| `answer` | 23px / 1.42 | 400 | -0.005em | The worked example's typed answer |
| `body` | 19px / 1.6 | 400 | 0 | Running text, measure 31em (about 62 characters) |
| `sheet-text` | 17px / 1.5 | 400 | 0 | Text inside the sample paper and the viewer, plan descriptions, references |
| `margin-note` | 15px / 1.45 | 400 italic | 0 | Margin notes, captions, hints |
| `button` | 15px / 1.2 | 600 sans | 0 | Primary button |
| `label` | 13px / 1.2 | 600 sans | 0 | Form labels, column heads, the text button, citation chips |

The gestures that matter more than the sizes:

- **Italic is used the way a book uses it:** journal titles (`<cite>`), the wordmark `ibid.`, margin notes, the "Ibid answers" label. Never a whole heading.
- **Superscript note numbers** are rubric, weight 600, 0.62em, lining figures. They are links (to the reference list) and they light their margin note on hover or focus.
- **Section numbers are section signs** (`§ 1` to `§ 6`) set in rubric at body size, hanging in the first column. This replaces the small uppercase label that generic landing pages put above every heading; there are no uppercase tracked labels anywhere.
- **Tabular figures only where digits stack:** folios (`p. 6, ¶ 2`), the viewer's paragraph numbers and page counter, the evidence table's "Where" column. Prices and running figures stay proportional.
- **Fallbacks:** `Newsreader, "Iowan Old Style", Georgia, serif` and `"Instrument Sans", "Helvetica Neue", sans-serif`. With web fonts blocked the page keeps its structure and still reads as a printed page (checked at 1440px, no overflow).

## Layout and grid

- **12 columns, 1120px max, 24px gutters**, 40px page padding. The grid is the page of a book with a wide outer margin:
  - column 1 is the folio gutter: section signs hang here, and in the hero sheet the page and paragraph numbers;
  - columns 2 to 8 hold the text, capped at a 31em measure;
  - columns 9 to 12 are the margin, where notes sit level with the line they annotate.
- **Notes align by baseline, in script.** `alignNotes()` measures the baseline of the anchor in the text and of the note, then pushes the note down by the difference. Re-run on resize, on font load and when an FAQ item toggles. If you rebuild this in a framework, keep that behaviour: a note floating at the top of its block, away from its sentence, breaks the conceit.
- **The hero artifact shares row tracks.** The sheet and the evidence table are one grid with four rows (intro and three pairs), using `subgrid`, so each highlighted passage sits on the same band as its row in the table. The pairing is visible before anyone hovers.
- **Vertical rhythm** is on an 8px base. Sections are 112px apart (88px below 960px, 72px below 600px).
- **Page order:** running head; hero (H1 left, deck and actions in the margin; then the sheet and evidence table); § 1 How it reads (one annotated paragraph whose margin is the legend of the three markers, not three cards); § 2 A worked example; § 3 What it will not do (a plain ruled list); § 4 Reader notes (two block quotations with citation-style credits); § 5 Plans (a ruled table); § 6 Questions; the start form between two ink rules; and a footer titled "References" that gathers the numbered notes, with back-links.

### Spacing tokens and their CSS names

| Token | Value | CSS property |
|---|---|---|
| `base` | 8px | `--space-1` |
| `tight` | 16px | `--space-2` |
| `gutter` | 24px | `--gutter` and `--space-3` |
| `block` | 32px | `--space-4` |
| `loose` | 40px | `--space-5` |
| `wide` | 48px | `--space-6` |
| `start-pad` | 64px | `--space-8` |
| `references-top` | 96px | `--space-12` |
| `section` | 112px | `--space-section` |
| `page-pad` | 40px | `--page-pad` |

A few fine paddings inside components (a 14px input inset, 18px row padding, 10px between a column head and its rule) are written as literal px in the rules that use them, because they belong to that one component.

## Elevation and borders

Almost everything is flat and separated by rules, the way a printed page is. There is exactly one shadow, `--shadow-sheet`, and it only appears under a sheet of paper (the hero sheet and the viewer): a 1px contact line plus a long, soft, negative-spread drop that reads as paper lying on a desk, not a floating card.

Rules come in two weights of meaning: `hairline` 1px for dividers between rows and items, `ink` 1px for the rule under a table head, above the question list, and around the start band. Margin notes, when folded under their text on narrow screens, gain a 2px rubric rule on the left (`--rule-note`).

## Shape

Near square. `rounded.sheet` and `rounded.control` are both 2px: enough to stop a corner looking cut, not enough to read as "rounded UI". Radios are circles because radios are circles. There are no pills and no cards.

## Motion

Motion character: a marker being drawn.

- **On load**, the four marker strokes (the H1 and the three hero passages) sweep left to right, `--dur-stroke` 500ms each, `--stagger` 120ms apart, eased with `cubic-bezier(0.3, 0.7, 0.2, 1)`, once. They animate `background-size` on a linear gradient, so they work on text that wraps (`box-decoration-break: clone`).
- **The worked example types** its answer at `--type-cps` 30 characters a second. Every text node is split into a typed part and a hidden part that keeps its space, so the lines never reflow while typing. Citation chips appear as the typing reaches them.
- **A citation opens its passage:** the viewer scrolls smoothly to the top of the passage's page (or to its paragraph, when the page is taller than the view), the passage gets an ink underline, and its marker is drawn once more.
- **State changes** (row backgrounds, button fills, note colour) fade over `--dur-fade` 150ms.

With `prefers-reduced-motion: reduce`: strokes are already drawn, answers appear whole, the viewer jumps instead of scrolling, the marker does not redraw, the radio dot does not scale, and "Type it again" is not shown, since there is nothing to replay. Colour fades of 150ms remain, which the collection allows. Nothing loops in either mode.

## Components

### Running head
Wordmark `ibid.` in lowercase Newsreader italic 500 with the full stop, links in ink with a 2px rubric underline on hover, "Sign in" in rubric. A hairline closes it. Below 600px the four section links fold into a "Contents" button (a disclosure, `aria-expanded`, a rubric plus that turns into a minus) beside "Sign in"; it opens the list under the head and moves the page down rather than covering it, and closes on a link, on Escape (focus returns to the button) or on a click elsewhere. Without script the links simply wrap.

### Primary button
Ink fill, `on-ink` label in Instrument Sans 600, 48px tall, 2px corners. Hover inverts to `sheet` with ink text (the border stays ink, so the shape holds); active drops to `paper`; disabled is `hairline` with `muted` text. There is one primary action per view and it says what happens: "Start reading, free".

### Links and the text button
Rubric, underlined at 1px, 2px on hover. The secondary hero action is a link with a down arrow, because it scrolls. "Type it again" is a real `<button>` styled as a small sans underlined label. A skip link ("Skip to content", ink fill, `on-ink` label) is the first stop for the keyboard and appears only when focused.

### Highlight (marker stroke)
A `<mark>` with the marker colour as a background image 84% of the line tall (66% in the H1, sitting low like a real stroke). States: default; linked (a 2px ink underline 0.2em under the text, when its pair is hovered or focused); pinned (the underline at 3px, `aria-pressed="true"`); current (the 2px underline, in the viewer, after a citation opens it); focus (2px rubric ring, 2px offset). The state marks are underlines rather than outlines so a passage that wraps reads as one continuous mark instead of a set of boxes. The interactive ones in the hero are `role="button"` with a visually hidden prefix ("Claim: ") so a screen reader hears what kind of passage it is.

### Evidence table (signature)
A three-column ARIA table: Marker (a pin toggle with a small square box and the marker word), Supports (a short paraphrase), Where (folio, tabular). The head sits on an ink rule, rows on hairlines. States per row: default; linked (the row fills with its own marker colour, the folio turns ink); pinned (marker fill, 2px ink outline, the pin box filled). Hovering or focusing either half of a pair lights both; click, Enter or Space pins or releases the pair. Pins are independent toggles, as their square boxes and `aria-pressed` say, so a reader can keep the claim and its caveat up side by side; Escape releases them all. A polite live region announces "Pinned the claim and its row, p. 6, ¶ 2.", "Released the claim." or "All pins released."

### Margin note and note number
Notes are 15px italic muted, hung on a rubric number, max 21.5em. A note number in the text is a link to the reference list; pointing at it or focusing it turns its note ink. The legend notes in § 1 replace the number with the marker word itself.

### Question list (radio rows)
A `fieldset` with a sans label, then rows 56px tall between hairlines under an ink rule. Custom 18px radios (ink ring, ink dot). The selected row fills with `sheet`. The focus ring goes on the whole row (`:has(input:focus-visible)`), which is easier to see than a ring around an 18px circle.

### Answer and citation chips
The answer is set at the `answer` size. Each sentence ends in a citation chip: a 22px square in the cited passage's marker colour with an ink numeral, which is a button labelled "Citation 1, a claim on page 6, paragraph 2". The chip and the word before it never part across a line. Hover or current adds a 1.5px ink outline; focus adds the rubric ring. A status line underneath counts sentences and passages, or, for the "not found" case, says how much was searched.

### Viewer
A `sheet` 600px tall that scrolls on its own (`tabindex="0"`, `role="region"`, labelled), with a sticky head carrying the paper's authors and a live page counter ("page 6 of 14") that names the page at the top of the view. A question whose answer is "Not found" returns the sheet to page 1, so no stale passage stays marked. Pages are separated by a dashed `field-border` rule; paragraphs hang their `¶` numbers in a 44px column.

### Plans table
A real `<table>` with a visually hidden caption. Plan names and prices at `subheading` size, descriptions at `sheet-text`, each row ending in a rubric link that carries its plan into the start form. Price notes are numbered and answered in the margin, not with asterisks. No highlighted middle plan, no ribbons, no check lists.

### FAQ
Native `details` and `summary`, 22px questions, a rubric plus that turns into a minus. Escape closes an open item and returns focus to its question.

### Start form
Email input (48px, `sheet`, `field-border`, ink on hover) beside the primary button, then a plan radio group, then a message line that is also a polite live region. States: default helper ("We send one sign-in link and nothing else."); error (2px rubric border, `aria-invalid`, rubric message, focus returns to the field); done (ink message with a 2px rubric rule, stating plainly that the demo sent nothing).

### References
An ordered list with rubric numerals and an upward arrow back-link per note, and the definition of *ibid.* in the margin. Then a colophon: wordmark, links, copyright 2026 and the typefaces.

## Responsive behaviour

| Width | What changes |
|---|---|
| 1200px and up | The full 12-column page as described. |
| 960 to 1199px | The hero sheet takes 7 columns and the evidence table 5, so the table's middle column stays readable; folios break after the page (`p. 6,` / `¶ 2`). |
| 600 to 959px | The grid folds to one column. The deck and actions follow the H1; the evidence table goes under the sheet with the highlights intact; every margin note sits under its paragraph with a 2px rubric rule; section signs sit above their headings; the viewer follows the question list at 480px tall. |
| below 600px | Tighter type (body 18px, heading 30px), 20px page padding, viewer 420px, the plans table becomes stacked rows, the plan picker stacks vertically, the running head folds its four section links into "Contents". |

The signature never disappears: at 360px the sheet still shows three coloured passages and the evidence table still pairs with them.

## Accessibility

- All text pairs pass WCAG AA (table above). Control borders and the focus ring clear 3:1.
- Focus ring: 2px rubric, 2px offset, on every interactive element, including the highlights, the question rows, the plan radios and the viewer.
- A skip link is the first tab stop and moves focus to `main`.
- Tab order follows reading order: skip link, head, hero actions, the three highlights, the three pins, the note numbers, the question group, "Type it again", the citations, the viewer, plans, FAQ, form, back-links.
- One `<h1>`; sections are `aria-labelledby` their H2; the footer is labelled "References". Section signs are `aria-hidden`.
- Live regions announce pins, answers and form results.
- With forced colours on, highlights fall back to a 2px underline so the three passages are still marked.
- No content appears over the page on load.

## Do and don't

- Do make every claim on the page answerable: a number, a margin note, a reference.
- Do keep the three markers to their three meanings everywhere, and keep ink on top of them.
- Do let the margin do the work that cards, badges and icons do on other landing pages.
- Do keep the arithmetic true. 47.4 to 29.4 kg is a 38% cut; $12 a month for a year at 20% off is $115.20; 2,227 of 2,310 is 96.4%.
- Don't add a fourth marker colour, a dark variant, a chat bubble or prompt box as the hero, or a sparkle.
- Don't turn it into a vintage skin: no parchment texture, no drop caps, no ornaments.
- Don't set whole headings in italic or add uppercase tracked labels above sections.
- Don't put the demo in a drawn browser window, and don't use illustrations: the sheet, the table and the notes are the imagery.
- Don't swap the sample paper for a real one. Aldana and Whitcombe (2024) and *Annals of Applied Soil Research* are invented on purpose.

---

**Last updated:** 2026-12-03

**How agents should read this:** the YAML tokens are normative and match `index.html` exactly. When prose and tokens disagree, the tokens win. When a requested change conflicts with the annotated-page idea, keep the idea and note the exception.
