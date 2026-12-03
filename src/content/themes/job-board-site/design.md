---
version: alpha
name: Job Board / Benchwork
description: A job board for people who build hardware, laid out as a filing drawer. Discipline folder tabs sit on a pistachio ground, and every row of the list starts with the salary range in the largest type on the page after the headline.

colors:
  pistachio: "#E2ECC6"
  on-pistachio: "#14281B"
  folder: "#FAFCF2"
  on-folder: "#14281B"
  tab-back: "#D5E2B0"
  on-tab-back: "#14281B"
  ink: "#14281B"
  on-ink: "#FAFCF2"
  muted: "#4F6152"
  rule: "#B9C79B"
  field-border: "#6F8166"
  row-hover: "#EEF3DC"
  mark: "#2A3FD4"
  on-mark: "#FAFCF2"
  saved: "#F2C230"
  on-saved: "#14281B"
  scrim: "rgb(20 40 27 / 0.42)"

typography:
  headline:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 76px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.028em
  heading:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 46px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.025em
  salary:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  job-title:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  body:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  meta:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  label:
    fontFamily: "\"Familjen Grotesk\", \"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0em

rounded:
  tab: 6px
  control: 6px
  sheet: 0px
  knob: 3px

spacing:
  row: 72px
  gutter: 24px
  section: 96px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px

layout:
  page-max: 1200px
  measure: 34em
  header-height: 72px
  control-height: 44px
  search-height: 60px
  col-pay: 248px
  col-mode: 132px
  col-age: 88px
  col-star: 64px
  sheet-width: 600px
  hair: 1px
  edge: 3px
  focus-width: 2px
  focus-offset: 2px
  breakpoint-rows-stack: 900px
  breakpoint-filters-fold: 560px

motion:
  dur-sheet: 220ms
  dur-quick: 120ms
  dur-pop: 200ms
  ease-out: "cubic-bezier(0.2, 0.7, 0.2, 1)"

components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.mark}"
    hoverText: "{colors.on-mark}"
    typography: "{typography.meta}"
    fontWeight: 500
    rounded: "{rounded.control}"
    height: 44px
  button-line:
    backgroundColor: "{colors.folder}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field-border}"
    hoverBackground: "{colors.row-hover}"
    hoverBorder: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 44px
  search-field:
    backgroundColor: "{colors.folder}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field-border}"
    placeholderColor: "{colors.muted}"
    fontSize: 19px
    rounded: "{rounded.control}"
    height: 60px
  folder-tab:
    backgroundColor: "{colors.tab-back}"
    textColor: "{colors.on-tab-back}"
    borderColor: "{colors.rule}"
    countColor: "{colors.muted}"
    rounded: "{rounded.tab}"
    height: 44px
  folder-tab-selected:
    backgroundColor: "{colors.folder}"
    topEdge: "3px {colors.mark}"
    fontWeight: 700
  folder:
    backgroundColor: "{colors.folder}"
    textColor: "{colors.on-folder}"
    borderColor: "{colors.rule}"
    rounded: "0 {rounded.tab} 0 0"
  mode-toggle:
    backgroundColor: "{colors.folder}"
    textColor: "{colors.muted}"
    borderColor: "{colors.field-border}"
    checkedBackground: "{colors.tab-back}"
    checkedText: "{colors.ink}"
    checkedBorder: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 44px
  pay-fader:
    trackColor: "{colors.field-border}"
    fillColor: "{colors.ink}"
    thumbColor: "{colors.ink}"
    thumbSize: "14px x 26px"
    thumbRounded: 3px
  sort-segment:
    borderColor: "{colors.field-border}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    rounded: "{rounded.control}"
  job-row:
    backgroundColor: "{colors.folder}"
    hoverBackground: "{colors.row-hover}"
    dividerColor: "{colors.rule}"
    minHeight: "{spacing.row}"
    salary: "{typography.salary}"
    title: "{typography.job-title}"
    meta: "{typography.meta}"
  star:
    iconColor: "{colors.muted}"
    savedFill: "{colors.saved}"
    savedOutline: "{colors.ink}"
    size: 24px
  sheet:
    backgroundColor: "{colors.folder}"
    barBackground: "{colors.pistachio}"
    backdrop: "{colors.scrim}"
    rounded: "{rounded.sheet}"
    width: 600px
    salarySize: 44px
  focus-ring:
    color: "{colors.mark}"
    width: 2px
    offset: 2px
---

# design.md: Job Board / Benchwork

> Tokens above are normative and equal the custom properties on `:root` in `index.html` (`pistachio` is `--pistachio`, `rounded.tab` is `--rounded-tab`, `spacing.row` is `--spacing-row`, `motion.dur-sheet` is `--dur-sheet`). The prose explains why the values are what they are, so a rebuild in any stack keeps the idea and not only the numbers.

## Overview

Benchwork is a job board for people who build hardware: electrical, mechanical, firmware, test and manufacturing roles at small and mid-sized engineering companies. It has one rule, and the rule is printed on the page: **no salary range, no listing.**

The design follows from that rule. A job list is usually a title first, then a company, then, if you are lucky, a grey "Competitive" at the end of the line. Benchwork turns that order around. **The salary is the first column and the largest type in every row.** Title and company follow it. A reader scanning down the list reads money first, which is what most of them were looking for anyway, and an employer who sees the list understands the rule without being told.

The second idea is the container. The list lives in a **filing drawer**: the disciplines are folder tabs along the top edge of one cream folder, the selected tab joins the folder and carries a blue top edge, and the employers section is a second folder with its own tab. There are no cards, no shadows and no bento grids. Structure comes from tabs, ruled rows and one border colour.

**Personality**: plain-spoken, exact, a little workshop. It should feel like a well-kept office in a small engineering firm, not a recruiting agency.

### What must survive a rebuild

1. Salary first, in every row, at 28px bold with tabular figures, and in the sheet at 44px. Never move it after the title, never shrink it below the title, never replace it with "Competitive".
2. Disciplines as folder tabs with live counts, attached to the folder they control. Not pills, not a sidebar, not a dropdown.
3. Ruled rows on a cream surface, separated by one `rule` line. No cards per job.
4. The house rule visible in the first viewport, next to the headline.
5. One data array drives the list, the tab counts, the result count, the empty state and the sheet. Counts always equal what is shown.

### Page order

1. Header: wordmark (a folder outline with two ruled lines), four links (Jobs is `aria-current`; Companies and Salary guide are screens not built; For employers jumps down), and "Post a job", which jumps to the employers section.
2. Hero: the H1 "Hardware jobs with the salary on the first line." set on ruled lines like a form, the house rule beside it, and the search field across the full width.
3. The drawer: folder tabs (All 16, Electrical 4, Mechanical 4, Firmware 3, Test 2, Manufacturing 3, and Saved at the far right), then the folder: a toolbar with the result count, work mode, minimum pay and sort; column heads; sixteen rows; an empty state; a footnote on what the ranges mean.
4. For employers: a second folder with the tab "For employers". "€190 for 30 days. A salary range is required.", the call to action, a specimen of how the first line of a listing reads, and four plain rules.
5. Footer.

### Content rules

- "Today" is Thursday 3 December 2026. Rows show age ("Today", "1 day", "23 days"); the sheet shows the weekday and date, computed from the same number, and a closing date 30 days after posting.
- Ranges are base pay, gross per year, in euros, written "€68k to €82k". They are uneven numbers, never round to ten, and the top is at most 30 percent above the bottom (rule 2 on the page). The median spread quoted in the employers section is computed from the data.
- Company names are invented (Quillon Robotics, Ashlar Audio, Tamber Instruments, Fenwright Motors, Lumen & Lathe, Corvid Avionics, Sedge Medical, Brackwater Marine). Addresses use `.example` domains.

## Colors

The palette is an office palette: pale green card stock, cream folders, dark green-black ink, one blue for things you act on, one yellow for things you kept.

- **pistachio** `#E2ECC6` (text `on-pistachio` `#14281B`, 12.6:1): the ground. Tinted, not white, so the cream folders read as objects placed on it.
- **folder** `#FAFCF2` (text `on-folder` `#14281B`, 15.0:1): the list surface, the selected tab, the sheet. Everything you read in detail sits on folder.
- **tab-back** `#D5E2B0` (text `on-tab-back` `#14281B`, 11.4:1; `muted` on it 4.85:1): tabs that sit behind the selected one, and the checked state of the work-mode toggles. A shade darker than the ground, as folders further back in a drawer look.
- **ink** `#14281B` (text `on-ink` `#FAFCF2`, 15.0:1): text, salary figures, filled buttons, the selected sort segment, the fader.
- **muted** `#4F6152`: secondary text. 5.39:1 on pistachio, 6.41:1 on folder, 5.84:1 on row-hover.
- **rule** `#B9C79B`: row rules, tab and folder edges. 1.7:1 on folder, so it is decoration only. It never outlines a control.
- **field-border** `#6F8166`: the edge of every control (search, toggles, sort, line buttons, the unfilled fader track). 4.05:1 on folder and 3.40:1 on pistachio, so it passes the 3:1 rule for component boundaries on both grounds.
- **row-hover** `#EEF3DC`: a row under the pointer, the hover of line buttons, the employer specimen row.
- **mark** `#2A3FD4` (text `on-mark` `#FAFCF2`, 7.34:1): links, the selected tab's 3px top edge, the hover of ink buttons, and the focus ring. 6.18:1 on pistachio and 7.34:1 on folder.
- **saved** `#F2C230` (text `on-saved` `#14281B`, 9.29:1): the fill of a saved star. It is always drawn with the ink outline on top, because yellow alone on cream is 1.6:1 and would not pass as an icon.
- **scrim** `rgb(20 40 27 / 0.42)`: the backdrop behind the job sheet, ink at 42 percent.

There is no status colour set, no success green and no error red. The page has no states that need them: an empty result is a message, not an error.

## Typography

One family: **Familjen Grotesk**, a humanist grotesk with a little warmth in the joins, loaded in 400, 500 and 700 with one Google Fonts link and `display=swap`. Fallback stack: "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif. The layout does not depend on its metrics; with fonts blocked the page still reads in Avenir Next or Segoe UI.

| Token | Size | Weight | Use |
|---|---|---|---|
| `headline` | 76px (`clamp(40px, 5.3vw, 76px)`) | 700, line-height 1.06, tracking -0.028em | the H1 only |
| `heading` | 46px (`clamp(30px, 3.4vw, 46px)`) | 700 | section headings (employers) |
| `salary` | 28px | 700, tabular figures | the pay in every row, the result count, rule numerals |
| `job-title` | 19px | 500 | job titles, rules list heading |
| `body` | 17px | 400 | running text, the word "to" between salary figures |
| `meta` | 15px | 400 | company and place, work mode, age, buttons, footnotes |
| `label` | 14px | 400 | control labels, column heads, captions |

Three fixed sizes sit between these, each a custom property: `--size-brand` 22px (the wordmark and the house rule's sentence), `--size-sheet-title` 28px (the job title in the sheet), `--size-empty` 24px (the empty-state heading).

The hierarchy inside a row is deliberate: salary 28px bold, title 19px medium, meta 15px regular in muted. The title is not bold, so that it cannot compete with the pay. The word "to" between the two figures is 17px regular in muted, on the same baseline, so the eye reads two numbers and a quiet joint.

Tabular figures are used where digits stack in a column: salaries, tab counts, ages, durations in the hiring process, rule numbers. The headline and the price in the employers heading stay proportional.

No uppercase labels anywhere. Column heads and control labels are sentence case, 14px, muted.

## Layout and grid

- Page width `page-max` 1200px, gutter 24px (16px under 560px). Running text stops at `measure` 34em.
- The hero is two columns at desktop: the headline (max 14em) and the house rule (300px) aligned to the headline's last line. Under 900px they stack.
- The headline is ruled: a 1px `rule` line under every line box, drawn with a background gradient sized to `1lh`. It ties the H1 to the ruled rows below and to the "first line" in its own words.
- The list row is a grid: `col-pay` 248px, title flexible, `col-mode` 132px, `col-age` 88px, then the star in `col-star` 64px. Column heads use the same grid. Rows are at least `row` 72px tall.
- Under 900px the row stacks: salary, title, company line, then work mode and age on one line; the star stays top right next to the salary.
- Under 560px the filter controls fold behind a "Filters" button (with a count of filters set), so the first rows appear in the first screen on a phone.
- Section spacing is `section` 96px.

## Elevation and borders

Flat. There are no shadows anywhere on the page, and the only overlay is the job sheet with its scrim. Depth comes from the drawer metaphor alone: tabs in `tab-back` sit "behind", the selected tab in `folder` sits "in front" and overlaps the folder's top border by 1px so the two read as one sheet of card.

Borders are 1px in `rule` for structure (folders, rows, tab edges) and 1px in `field-border` for controls. The two are never swapped. Two heavier marks exist: the 3px top edge of the selected tab in `mark`, and the 3px ink edge of the static "For employers" tab and the house rule's left bar.

## Shapes

- `tab` 6px: the top corners of every folder tab, and the top right corner of the folder.
- `control` 6px: search, buttons, toggles, the sort segment, the filter count badge.
- `sheet` 0px: the job sheet is a straight-edged page pulled from the drawer.
- `knob` 3px: the fader thumb, its track and the inner sort segments, small parts that sit inside a 6px control.
- The fader thumb is a 14 by 26px block with `knob` corners, like a mixing desk fader: the audience builds hardware.
- Nothing is a pill and nothing is a circle.

## Motion

Almost none, because this is a tool for reading. Only the sheet moves: it slides 48px in from the right and fades in over `dur-sheet` 220ms with `ease-out`, while the scrim fades. Hover colour changes take `dur-quick` 120ms. Saving a star gives the icon one `dur-pop` 200ms bump.

Filtering, sorting and tab changes are instant: the list is replaced, not animated, so the reader's eye stays on the salary column.

With `prefers-reduced-motion: reduce` every animation and transition is off: the sheet appears in place, the star does not bump, hovers switch instantly.

## Components

### Buttons
- **Ink** (`btn-ink`): ink fill, on-ink text, 44px tall, 6px corners, 15px medium. Hover turns it `mark` blue. Used for "Post a job" and "Apply by email".
- **Line** (`btn-line`): folder fill, `field-border` edge, ink text. Hover: `row-hover` fill and ink edge. Used for "Clear filters", "Filters".
- Active state nudges 1px down. The page never shows a disabled button, because no action is ever unavailable; for rebuilds that need one, disabled is `tab-back` fill with `muted` text (4.85:1), no hover and no nudge.

### Search field
60px tall, full width, folder fill, field-border edge, a Phosphor magnifying glass at the left and a `/` key hint at the right (hidden on focus, on input and under 560px). Pressing `/` anywhere outside a field focuses it. Matching is by word start, accent-insensitive, across title, company, place and discipline: "turin" finds Turin and not manufacturing, "gdansk" finds Gdańsk.

### Folder tabs (the signature)
A `role="tablist"` of buttons. Each tab is the discipline name and a count in muted tabular figures. Unselected tabs: `tab-back` fill, rule edges, no bottom edge, 4px lower than the selected one. Selected: `folder` fill, a 3px `mark` top edge, bold name, ink count, and it overlaps the folder's top border by 1px. Saved sits at the far right with a star. Counts reflect every filter except the tab itself, so a tab always tells you how many rows you would see if you clicked it. Arrow keys move and select, Home and End jump, the strip scrolls sideways on small screens and keeps the selected tab in view.

### Toolbar
The result count at the left (number in `salary` style, word in muted) is an `aria-live` region. Then three controls, each with a 14px label above:
- **Work mode**: three checkbox toggles (On site, Hybrid, Remote), all on by default. Off: folder fill, muted text, mode icon. On: `tab-back` fill, ink edge and text, a check icon replaces the mode icon.
- **Pays at least**: a native range from €40k to €130k in €1k steps, drawn as a fader with an ink fill to the thumb. At the minimum the output reads "Any". A job passes if the top of its range reaches the value.
- **Sort**: two joined radios, Newest and Highest pay. Selected: ink fill. Newest sorts by age then pay; Highest pay by the top of the range then the bottom.

### Job row
A list item holding two buttons: the row button (salary, title, company line with place and discipline, work mode with icon, age) that opens the sheet, and the star button. Hover tints the whole row `row-hover`. Ages of two days or less are ink and medium; older ones are muted. The star is a toggle button (`aria-pressed`) named "Save <title> at <company>"; saved, it is filled `saved` with an ink outline.

### Empty state
Inside the folder, left aligned: a folder-open icon, a 24px heading, a sentence that names what is filtering ("No listing is remote and has a range that reaches €110k."), and a line button. On an empty Saved tab it says "Nothing saved yet" and the button reads "Show all jobs".

### Job sheet
A modal `<dialog>` docked to the right, 600px wide, full width on phones. Bar in `pistachio` with the discipline, a Save toggle and Close. Body: the salary at 44px, "Base pay, gross per year", the title as the dialog's heading, the company line, a two-column fact list (place, work mode with on-site days, team, contract, posted, closes), "About the role", "What you will build" as ruled lines with a short ink dash, and "Hiring process" as numbered steps in 28px ink-outlined squares with durations right-aligned in tabular figures. A footer holds "Apply by email" (a `mailto:` to the company's `.example` address with the job title as subject) and the address in plain text.

### Employers folder and specimen row
A static tab "For employers" with a 3px ink top edge, a folder with the heading, copy, call to action, and a specimen of a listing's first line on `row-hover` between two rules. The four rules are a numbered list with 28px numerals and a heavier ink rule under the list heading.

## Responsive behaviour

- 1440 to 901px: hero in two columns, rows as a five-column grid with column heads.
- 900px and under: hero stacks, column heads hide, rows stack with the salary still on the first line.
- 860px and under: the nav wraps under the wordmark; the result count takes its own line above the controls.
- 560px and under: gutter 16px, filters fold behind the Filters button, toggles share the width equally, the sheet goes full width, the footer stacks.
- The folder tabs never wrap and never hide: they scroll sideways in their own strip, so the signature is present at 360px.

## Accessibility

- Every text pair passes AA (ratios in Colors). Control edges use `field-border`, never `rule`.
- One focus ring: 2px `mark`, offset 2px (drawn inset on tabs, rows and stars so it is not clipped by the folder). The fader thumb gets a ring through a box-shadow, since a range cannot take an outline on its thumb.
- Landmarks: header, nav (main and two footer navs), main, search form, footer. One H1. The list section has a visually hidden H2; the sheet's job title is its H2 and labels the dialog.
- Tabs follow the ARIA tabs pattern with a roving tabindex; the folder is the `tabpanel` and is relabelled by the selected tab.
- The sheet is opened with `showModal()`, so the page behind is inert; Tab and Shift+Tab cycle inside it, Escape and a click on the backdrop close it, and focus returns to the row button that opened it. Unstarring a row on the Saved tab moves focus to the next row's star, or to the Saved tab when the list empties.
- The fader announces "Range reaches at least €90k" through `aria-valuetext`. Ages are read as "Posted 5 days ago".
- Saved jobs live in `localStorage` under `benchwork-saved`; if storage is blocked the page keeps them in memory without an error.

## Icons

Phosphor Icons, regular weight (plus the fill weight of the star), inlined as SVG symbols. Copyright (c) 2023 Phosphor Icons, MIT licence. Used: magnifying-glass, star, star-fill, x, factory (on site), arrows-left-right (hybrid), house-line (remote), envelope-simple, folder-open, check, sliders-horizontal. Icons are 16 to 24px, `currentColor`, and always sit next to a word except the star and the close button, which have accessible names.

## Do and don't

**Do**
- Put the salary first and largest in every place a job appears, including any new view (company page, email digest, saved list).
- Keep tab counts and the result count computed from the same data that draws the rows.
- Use `rule` for structure and `field-border` for controls.
- Keep the drawer metaphor in new sections: a new area is a folder with a tab, not a card.
- Write ranges as "€68k to €82k" with uneven numbers that respect the 30 percent rule.

**Don't**
- Don't show a job without a range, and don't write "Competitive", "DOE" or "Up to".
- Don't add cards, shadows, gradients or a second accent colour. Blue means "act here", yellow means "you kept this", and nothing else.
- Don't turn the folder tabs into pills or a select menu on mobile; let them scroll.
- Don't put uppercase tracked labels above headings.
- Don't animate the list when filters change.
