---
version: alpha
name: "Coding Bootcamp Site / Ensigo Code School"
description: "Site of Ensigo Code School, an invented software course in Kampala, fees in UGX. The first screen is a table of everyone who started the last measured cohort, one dot per person, with both denominators. Off-white ground, one humanist sans (Epunda Sans), one orange."

colors:
  ground: "#FAF9F7"
  on-ground: "#191613"
  ink: "#191613"
  on-ink: "#FFFFFF"
  muted: "#5B544D"
  panel: "#F3F0EB"
  on-panel: "#191613"
  surface: "#FFFFFF"
  on-surface: "#191613"
  accent: "#A4420C"
  on-accent: "#FFFFFF"
  accent-deep: "#83340A"
  accent-soft: "#F6DECF"
  line: "#E3DED7"
  edge: "#857C72"
  slot: "#EDE9E3"
  ok: "#2F6B3A"
  bad: "#A02419"

typography:
  h1:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.018em
  h1-mobile:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.018em
  h2:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  h3:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    fontVariantNumeric: "tabular-nums lining-nums"
  table-count:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  price:
    fontFamily: "Epunda Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 34px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.65

rounded:
  mark: 50%
  control: 6px
  card: 10px

spacing:
  section: 72px
  section-mobile: 52px
  gutter: 40px
  gutter-mobile: 16px

layout:
  content-width: 1216px
  heading-column: 280px
  mark-size: 15px
  mark-gap: 4px

components:
  button-primary:
    background: "{colors.accent}"
    color: "{colors.on-accent}"
    height: 40px
    radius: "{rounded.control}"
  cohort-switch:
    background: "{colors.panel}"
    selected-background: "{colors.ink}"
    selected-color: "{colors.on-ink}"
    radius: "{rounded.card}"
  person-mark:
    size: 15px
    radius: "{rounded.mark}"
    hired: "solid accent"
    internship: "accent-soft with a 2px accent border"
    looking: "solid ink"
    study: "solid edge, round"
    left: "1.5px edge border, hollow"
    enrolled: "2px ink border, hollow"
    empty-place: "slot, half size"
  highlight-row:
    background: "{colors.panel}"
  field:
    border: "1px {colors.edge}"
    height: 44px
    radius: "{rounded.control}"
---

# Coding Bootcamp Site

## Intent

A person with a job and a salary is deciding whether to stop working for six months and pay UGX
4,800,000. What they need first is not a promise. It is what happened to the last people who did
this, including the ones for whom it did not work. So the page opens with a table of all of them,
and everything else follows.

For a real school: replace the data array in `index.html` and keep the rules under "Counting".

## The one quiet decision

Each person has one column in the outcome table and keeps it in every row. "Started" fills all the
columns; "Left" and "Finished" split them; the four outcomes split "Finished" again. A reader can
see that the rows add up without doing the sum. Empty places are drawn as small faint dots so
the columns stay visible.

## Counting

- Every figure is computed from the cohort array. Nothing is typed twice.
- "Started" means the first instalment was paid. Leavers stay in the started total for good.
- Each outcome shows its count and its share of both those who started and those who finished.
- Outcomes are counted 180 days after the last day. A cohort still running shows counts only, with
  a dash and the date of its first count, never a zero and never a projection.
- A graduate who cannot be reached counts as still looking, and the table says how many.
- Shares are whole numbers. When the two rows of a split do not add to 100, the note under the
  table says so with the numbers.
- Pay is a median, with every salary drawn, the number of salaries stated, and who is left out.

## Colour

Off-white ground, warm near-black ink, warm greys, and one burnt orange. Orange means "hired in
software" in the marks and "do this next" on buttons, and nothing else. Internship is the same hue
as an outline, so the two paid results read as related but not the same. Green and red appear only
in the results of the first task.

Measured contrast:

| Text | On | Ratio |
|---|---|---|
| ink `#191613` | ground, panel, surface | 17.1, 15.9, 18.0 |
| muted `#5B544D` | ground, panel, surface | 7.1, 6.6, 7.5 |
| accent `#A4420C` | ground, panel | 5.9, 5.5 |
| white | accent, accent-deep, ink | 6.2, 8.5, 18.0 |
| ok `#2F6B3A` | ground | 6.1 |
| bad `#A02419` | ground, surface | 7.2, 7.6 |

`edge` `#857C72` is for control borders and mark outlines only (3.9 on ground), never text.

## Type

Epunda Sans for everything but code. Its figures are tabular and the same width in bold, so a bold
total lines up with the rows under it. Weights 400, 500 and 600. Headings are 500, not black. Code
uses the system monospace, only inside the first task.

## Layout

One 1216px column. The first screen is the headline on one line, the cohort switch and the full
table. Below it each section has its heading in a 280px left column and its content to the right,
separated by a hairline and 72px of space. No cards around sections; white surfaces are only for
things you type into or open.

## Elevation and shape

Flat. No shadows. Hairlines separate, a panel tint highlights one row (hired, the block the
running cohort is in, the cohort open for applications). Radius 3px on marks, 6px on controls,
10px on containers.

## Motion

None beyond smooth scrolling to anchors and the turn of the disclosure chevron. Both stop under
`prefers-reduced-motion`. The table does not animate when the cohort changes: the reader is
comparing figures.

## Imagery

No photographs. The dots are the picture: each one is a person, so they carry the weight a hero
photograph would carry on another school's site. If you add one, add it to "The 24 weeks" only: your
own room, hands at a shared keyboard, daylight, no posed graduation shot and no wall of employer
logos. The first screen stays the table.

## Components

- **Outcome table**: a real table with row headers. The dots are decoration for sighted readers
  (`aria-hidden`); the counts and shares carry the information.
- **Cohort switch**: radio buttons drawn as segments. The choice is kept in `?cohort=`.
- **Raw rows**: a disclosure under the method that lists every record behind the figures.
- **Dot strips**: one dot per salary or start day, stacked in bins, with the median as a dashed
  line and the same figure written in text.
- **Course blocks**: six blocks of four weeks. Each shows how many of the chosen cohort stopped in
  those weeks, and where a running cohort is now.
- **First task**: a textarea and three checks. The code runs in a Web Worker with a two second
  limit, so an endless loop ends with a message instead of a frozen page.
- **Application form**: validates in the page and says plainly that the demo sends nothing.

## Responsive behaviour

- Up to 1240px the dots shrink to 11px.
- Up to 960px the navigation becomes a Menu button and the two-column blocks stack.
- Up to 1000px each table row becomes label and count, both shares, then the dots across the
  full width. The dots still line up column for column at 360px.
- Up to 720px the dates and raw rows stack as records.

## Accessibility

Skip link, one `h1`, labelled sections, a status message when the cohort changes, visible focus,
44px fields, menu closes on Escape and returns focus. Marks differ by fill, outline and shape, not
by colour alone, and each row is named in words.

## Do and do not

- Do show the cohort that went badly next to the one that went well.
- Do keep both denominators. One of them alone is how outcome figures mislead.
- Do not show a salary without saying how many salaries it came from.
- Do not add a logo wall, a single giant figure, a guarantee, or a countdown timer.
