---
version: alpha
name: Pricing Page / Sundry
description: A pricing page for shop software where the price is not a grid of cards but a till receipt that prints your quote as you choose. Golden yellow ground, a fat Clarendon headline, a white receipt in thin monospace, one red stamp.

colors:
  ground: "#F5C63C"
  on-ground: "#17140C"
  on-ground-muted: "#4D4212"
  ground-lift: "#F9DA7F"
  paper: "#FFFEFA"
  on-paper: "#17140C"
  on-paper-muted: "#5F5A4C"
  ink: "#17140C"
  on-ink: "#FFFEFA"
  on-ink-muted: "#DDD6C2"
  hairline: "#DDD6C2"
  control-border: "#8A836F"
  stamp: "#C3311F"
  good: "#1F6B3A"

typography:
  display:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(40px, 5.6vw, 84px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: -0.01em
  headline:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.2
  quotation:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(26px, 3.3vw, 44px)"
    fontWeight: 400
    lineHeight: 1.18
  body:
    fontFamily: "Figtree, 'Segoe UI', sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
  table:
    fontFamily: "Figtree, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Figtree, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
  receipt:
    fontFamily: "'Martian Mono', ui-monospace, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  receipt-total:
    fontFamily: "'Martian Mono', ui-monospace, monospace"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  receipt-brand:
    fontFamily: "'Martian Mono', ui-monospace, monospace"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.14em
  stamp:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: 26px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: 0.02em

rounded:
  none: 0px
  knob: 2px
  control: 4px
  round: 50%

spacing:
  base: 4px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 96px
  space-10: 128px
  grid-gap: 24px
  page-gutter: 32px
  page-gutter-mobile: 20px

layout:
  page-max: 1200px
  columns: 12
  header-height: 80px
  header-height-mobile: 64px
  receipt-max: 420px
  receipt-tilt: 1.5deg
  stamp-tilt: -8deg
  measure: 29em
  outline: 2px
  hair: 1px
  tooth: 12px
  perf: 16px
  perf-hole: 5px
  control-height: 52px
  control-height-small: 40px
  target-min: 44px
  breakpoint-desktop: 1080px
  breakpoint-mobile: 720px
  breakpoint-small: 400px

motion:
  step: 80ms
  roll: 300ms
  fade: 150ms
  stamp: 160ms
  ease-roll: "cubic-bezier(0.2, 0.8, 0.2, 1)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    typography: "{typography.body}"
    fontWeight: 600
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
    paddingInline: "{spacing.space-5}"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  button-small:
    typography: "{typography.label}"
    height: "{layout.control-height-small}"
    paddingInline: "{spacing.space-4}"
  plan-row:
    backgroundColor: transparent
    textColor: "{colors.on-ground}"
    mutedColor: "{colors.on-ground-muted}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    minHeight: 64px
    nameTypography: "{typography.title}"
  plan-row-hover:
    backgroundColor: "{colors.ground-lift}"
  plan-row-selected:
    backgroundColor: "{colors.paper}"
    mutedColor: "{colors.on-paper-muted}"
  stepper-button:
    size: "{layout.target-min}"
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
  slider:
    trackHeight: "{layout.outline}"
    trackColor: "{colors.ink}"
    trackExtent: first tick to last tick
    thumbWidth: 20px
    thumbHeight: 30px
    thumbColor: "{colors.paper}"
    thumbBorder: "{colors.ink}"
    rounded: "{rounded.control}"
    ticks: 10
  switch:
    trackWidth: 44px
    trackHeight: 26px
    knobSize: 16px
    rounded: "{rounded.control}"
    knobRounded: "{rounded.knob}"
    onBackground: "{colors.ink}"
    onKnob: "{colors.on-ink}"
    offKnob: "{colors.ink}"
  checkbox:
    size: 22px
    borderColor: "{colors.ink}"
    borderWidth: "{layout.outline}"
    rounded: "{rounded.control}"
    checkedBackground: "{colors.ink}"
    checkedMark: "{colors.on-ink}"
  control-disabled:
    borderStyle: dashed
    borderColor: "{colors.on-ground-muted}"
    textColor: "{colors.on-ground-muted}"
  receipt:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    typography: "{typography.receipt}"
    fontStretch: 80%
    textTransform: uppercase
    maxWidth: "{layout.receipt-max}"
    rotate: "{layout.receipt-tilt}"
    rounded: "{rounded.none}"
    edge: zigzag mask, top and bottom
    leaderColor: "{colors.hairline}"
    ruleColor: "{colors.ink}"
    savingColor: "{colors.good}"
    noteColor: "{colors.on-paper-muted}"
  stamp:
    textColor: "{colors.stamp}"
    borderColor: "{colors.stamp}"
    borderWidth: 3px
    typography: "{typography.stamp}"
    rotate: "{layout.stamp-tilt}"
    rounded: "{rounded.control}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    rounded: "{rounded.none}"
    padding: "{spacing.space-7}"
    edge: perforation mask, top and bottom
  comparison-table:
    typography: "{typography.table}"
    rowDivider: "{colors.hairline}"
    groupRule: "{colors.ink}"
    notIncludedText: "{colors.on-paper-muted}"
    notIncludedIcon: "{colors.control-border}"
  comparison-column-chosen:
    outlineColor: "{colors.ink}"
    outlineWidth: "{layout.outline}"
    cellWeight: 600
  ruled-list:
    ruleColor: "{colors.ink}"
    ruleWidth: "{layout.outline}"
    leader: 2px dotted ink
  faq-item:
    ruleColor: "{colors.ink}"
    minHeight: 60px
    questionSize: 18px
    questionWeight: 600
  closing-strip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    headlineColor: "{colors.ground}"
    mutedColor: "{colors.on-ink-muted}"
  kept-stub:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    noteColor: "{colors.on-paper-muted}"
    typography: "{typography.receipt}"
    textTransform: uppercase
    rounded: "{rounded.none}"
    maxWidth: "{layout.measure}"
  total-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    position: fixed bottom, below 720px only
    hiddenWhile: receipt total or closing strip on screen
  focus-ring:
    color: "{colors.ink}"
    colorOnInk: "{colors.on-ink}"
    width: 2px
    offset: 2px
---

# design.md: Pricing Page / Sundry

> This file is the source of truth for the theme. The tokens are normative. The prose explains why each value exists, so that a rebuild in another stack keeps the idea and not only the numbers. `index.html` is the reference render; every token above is a CSS custom property on `:root` there, under the same name with a prefix (`--color-ground`, `--space-5`, `--dur-step`).

## Overview

Sundry sells point of sale and stock software to independent shops: record shops, bottle shops, market stalls. Its buyers are owners who do their own books and distrust a price they cannot add up themselves. So the pricing page does the one thing they do all day: it prints a receipt.

**The quote is the page.** There is no row of plan cards. The reader picks a plan, a number of registers, a billing period and add-ons on the left, and a white till receipt on the right itemises the choice, takes off the yearly saving and prints the total. Everything below the hero (the comparison table, the hardware list, the FAQ, the closing strip) follows the same quote.

**Personality**: plain-spoken, exact, a little loud. A shopkeeper's confidence, not a software company's.

**The gesture**: loud next to exact. A fat slab headline on a saturated ground, beside thin, tabular monospace on white paper. The headline makes the promise, the receipt keeps it.

### What must survive a rebuild

1. The receipt is the hero and the price display. If a rebuild shows prices in cards and adds a receipt as decoration, it has lost the theme.
2. The receipt recalculates on every change and its arithmetic is exact (see "The quote, as rules").
3. One state drives everything: the plan radios, the table's marked column, the plan switch on small screens, the closing sentence and the bottom bar all read the same quote.
4. Yellow is the ground. Depth comes from paper on colour and from 2px ink outlines. There are no shadows anywhere.
5. The stamp appears once, and only while it is true.

### Page order

Header (wordmark, Features, Pricing, Hardware, Ask us). Hero: headline and quote controls in 7 of 12 columns, the receipt in 5. "What each plan includes": a grouped comparison table on a white sheet. Hardware: a short ruled list on the yellow. One owner's line as a plain quotation. "Questions we get at the counter" on a second sheet. A closing strip on ink with the two actions, then the footer on the same ink.

### The quote, as rules

All prices are whole cents, so nothing drifts.

| Plan | Price | Card rate | Limits |
|---|---|---|---|
| Stall | $0 | 2.9% + 9c | 1 register, up to 100 products, no extra location |
| Shop | $39 per register a month | 2.5% + 9c | 1 to 9 registers, 1 location |
| Market | $79 per register a month | 2.3% + 9c | 1 to 9 registers, 3 locations |
| Chain | custom | by agreement | 10 registers or more, every add-on included |

Add-ons a month: Online store $19, Loyalty $12, Extra location $29.

- `subtotal = plan price x registers + chosen add-ons`.
- Yearly billing pays for 10 months: `billed yearly = subtotal x 10`, `total per month = round(billed yearly / 12)`, and the saving line is `total per month - subtotal`, printed as a negative amount in green.
- The default quote, which the thumbnail shows: Shop, 2 registers, Online store, yearly. 78.00 + 19.00 = 97.00; 970.00 a year; 80.83 a month; saving 16.17.
- Monthly billing drops the saving line, prints "Billed monthly" and adds a muted line that says what yearly would save (`subtotal x 2` a year).
- A subtotal of zero (Stall with no add-ons) prints "Billed: nothing" and no saving line.
- Stall fixes the registers at 1 and disables Extra location. Chain fixes the slider at 10, prints "Custom", "Included" and "Total: by quote", and locks the add-ons and the yearly switch. In both cases the reader's own register count and add-ons are remembered and come back when they return to Shop or Market.
- At 10 registers on Shop or Market the receipt adds "10 registers? Ask us about Chain" and the hint under the slider offers a "Switch to Chain" button.

## Colors

Nine roles, all measured with the WCAG 2 formula.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `ground` | `#F5C63C` | The page. A saturated golden yellow. | |
| `on-ground` / `ink` | `#17140C` | Text, every 2px outline and rule, filled buttons. A warm black, so it sits in the yellow instead of on top of it. | 11.4:1 on ground, 18.2:1 on paper |
| `on-ground-muted` | `#4D4212` | Secondary text and disabled controls on the yellow. | 6.2:1 on ground |
| `ground-lift` | `#F9DA7F` | Hover wash on an unselected plan row. The only tint of the ground. | ink on it 13.5:1 |
| `paper` | `#FFFEFA` | The receipt, the two sheets, a selected plan row, the slider thumb. | |
| `on-paper-muted` | `#5F5A4C` | Secondary text on paper. | 6.8:1 |
| `hairline` | `#DDD6C2` | Decorative only: dotted leaders on the receipt, row rules in the table. | not for text |
| `control-border` | `#8A836F` | Quiet icons and control borders on paper. | 3.7:1 on paper |
| `stamp` | `#C3311F` | The stamp and nothing else. | 5.5:1 on paper |
| `good` | `#1F6B3A` | The saving line on the receipt. | 6.5:1 on paper |
| `on-ink` | `#FFFEFA` | Text on the ink strip. | 18.2:1 |
| `on-ink-muted` | `#DDD6C2` | Footer text on ink. | 12.7:1 |

How the colour is spent:

- **Yellow is the ground, never a fill for small things.** No yellow buttons, badges or highlights. The one exception that proves the rule is the closing headline, which is yellow type on ink: there the page inverts, so the ground colour becomes the figure.
- **Paper means "on the receipt".** White is not a neutral card colour here. The receipt is white, the sheets that hold facts are white, and the selected plan row turns white because that plan is now on the receipt. Unselected controls stay transparent on the yellow.
- **Red is spent once**, on the stamp. On the yellow it only reaches 3.5:1, so it never leaves the paper as small text.
- **Green appears on one kind of line**, a saving, and only on paper.
- On the yellow, controls are outlined in ink. `control-border` is for paper only.

## Typography

Three families, one Google Fonts request, each with a fallback that keeps the page readable when the fonts are blocked.

`family=Besley:ital,wght@0,400..900;1,400..900&family=Figtree:wght@400..700&family=Martian+Mono:wdth,wght@75..112.5,300..700&display=swap`

- **Besley** (a Clarendon slab) is the voice: the headline at weight 800, section headings at 700, plan names, hardware names, the stamp, and the owner's line in italic 400. A Clarendon is what shop fronts, wanted posters and price tickets were set in, and at 84px its ball terminals do the work an illustration would do elsewhere. Tight leading (0.98) and slight negative tracking make the three headline lines one block.
- **Figtree** carries everything that must be read fast or compared: body copy at 17/1.5, the table at 15/1.4, labels at 14/1.2 in 600. It has tabular figures; Besley's were not verified, so **no stacked figures are ever set in Besley**. Plan prices, add-on prices, table values and hardware prices are Figtree with `font-variant-numeric: tabular-nums`.
- **Martian Mono at width 80** is the receipt and only the receipt: 13/1.6, capitals, tabular. The total is 22px at 600 and the brand line 26px at 700 with wide tracking. Narrowing the width axis to 80% is what lets a 38-character line fit a 420px slip at a readable size. Outside the receipt nothing is monospaced, so the mono always means "this is the printed quote".

Rules: sentence case everywhere except the receipt and the stamp. No tiny uppercase tracked labels above headings. Running text never exceeds 70 characters a line (`measure: 29em`). Standalone figures stay proportional; only figures that stack get tabular numerals.

## Layout and grid

A 12 column grid, 1200px at most, 24px gaps, 32px page gutters (20px under 720px). Spacing is a 4px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Sections are separated by 96px of plain yellow (64px on small screens); nothing else divides them.

- **Header**: 80px tall and quiet, because a catalog card crops to this band first. Wordmark left, three plain links and an outlined "Ask us" right. Every link lands somewhere real: Features goes to the comparison sheet, Hardware to the ruled list, "Ask us" is the same mailto as the FAQ. A one-page theme has no sign-in or terms pages to point at, so it does not pretend to; a rebuild with those pages adds the links back. The current page has a 2px ink underline.
- **Hero**: two rows on the left (headline and one sentence, then the quote form) and the receipt spanning both on the right, aligned to the top of the headline. The form itself is two columns: the plan list with the yearly switch under it, then registers, add-ons and two plan facts (card rate, locations). At 1440 by 900 the whole of it, including both buttons and the bottom of the receipt, is inside the first screen.
- **Sheets** span all 12 columns. The table keeps the feature names in a 30% column and gives each plan an equal share of the rest.
- **Hardware and FAQ** use a 4 and 7 column split with one empty column between: heading and a sentence on the left, the list on the right.
- **Closing strip**: full bleed ink, headline left in 7 columns, the two buttons bottom right.

## Elevation and borders

There is no elevation. No `box-shadow`, no blur, no gradient. Three devices do the work instead:

1. **Paper on colour.** A white shape on the yellow needs nothing else to read as a layer.
2. **The 2px ink outline.** Every control is drawn with it, and every structural rule is the same weight: the plan list, checkbox rows, hardware rows, FAQ rows, the table's header and group rules, the chosen column.
3. **The 1px line**, for things that are printed rather than built: dashed ink rules on the receipt, hairline row dividers in the table.

A double rule (3px `double`) marks a sum: above the receipt total and above "All three" in the hardware list.

## Shapes

- **Controls: 4px.** Buttons, the plan list's outer corners, checkboxes, stepper buttons, the slider thumb, the switch track. The switch is squared off on purpose (4px track, 2px knob) so it belongs to the same family; a pill switch would be the only round thing on the page.
- **Paper: 0px**, with a cut edge instead of a corner.
  - The receipt has a **zigzag** top and bottom, the edge a till's serrated cutter leaves. It is a CSS mask: two `conic-gradient` layers, one per edge, 12px a tooth, with `mask-repeat: round` so the teeth always divide the width evenly.
  - The sheets have a **perforation**: a row of 5px half holes every 16px along the top and bottom, made with two `radial-gradient` mask layers. Sheets are ledger pages torn from a pad, so their edge is different from the receipt's.
  - The ink closing strip takes the zigzag along its top edge, inverted, so the page ends with the same cut it began with.
- **Round** is used for the radio dot only.
- The receipt is rotated 1.5 degrees and the stamp -8 degrees against it. Nothing else on the page is rotated. On small screens and in print the receipt is straight.

## Motion

The character is a till: things print in steps and counters roll. Nothing eases in softly, nothing moves on scroll, nothing loops, and nothing animates on load. The page arrives in its finished state and only moves when the reader changes the quote.

- **Lines print.** When the quote changes, only the receipt lines whose text changed are reprinted, top to bottom, one every 80ms. Each line is revealed from its top edge in two hard steps (`steps(2)`, a `clip-path` inset plus a small downward slide), which reads as a print head, not a fade.
- **The total rolls.** Each digit of the total is a column of 0 to 9 in a one-line window; the column slides to the new digit in 300ms on `cubic-bezier(0.2, 0.8, 0.2, 1)`. Digits are matched from the right, so cents stay under cents when the number gains a digit. The currency sign, comma and point do not move.
- **The stamp lands.** When the stamp comes back it scales from 1.35 to 1 and fades in over 160ms.
- **Controls** change colour over 150ms. Buttons drop 1px while pressed.
- **Reduced motion**: with `prefers-reduced-motion: reduce` no class that animates is added, transitions are off, smooth scrolling is off, and every value swaps at once.

## Components

### Buttons

52px tall, 2px ink outline, 4px radius, Figtree 600 at 17px, 24px inline padding. Primary is filled ink with paper text; secondary is transparent with ink text and may carry a 20px icon on the left. Hover inverts each one (primary becomes paper with ink text, secondary fills with ink), only on devices that hover. Active moves down 1px. Focus shows the ring. The small size is 40px tall at 14px. On the ink strip the same two buttons are drawn in paper.

The primary action is "Open the till". In the hero and on the total bar it goes to the closing strip, where the quote is settled. On Chain it reads "Ask for a Chain quote", because there is no price to sign up to yet.

### Plan radio list

A real radio group in a `fieldset`. Four joined rows share their 2px borders; only the outer corners are rounded. Each row: a 20px radio dot, the plan name in Besley 700 at 20px with the price right-aligned on the same line in Figtree 700, and under it one line saying who the plan is for.

- Default: transparent on the yellow, muted second line.
- Hover: `ground-lift`.
- Selected: paper fill, dot filled, muted text switches to `on-paper-muted`.
- Focus: the ring around the row, raised above its neighbours.
- Arrow keys move the choice, as in any radio group.

### Registers: stepper and slider

A native `input type="range"` from 1 to 10 between a minus and a plus button (44px squares). The track is a 2px ink line with ten ticks, one per register, so the thumb always sits on a tick. The line is drawn with the ticks in the wrapper's `::before` and the native track is transparent, because the native track runs half a thumb past the first and last positions; the line must stop exactly at 1 and 10. The thumb is a 20 by 30px paper tab with an ink outline. The current value is printed at the right of the label ("2 registers"), and a hint line under the control explains the price or the limit. The hint reserves two lines so the layout never jumps.

- At 1 the minus button is disabled; at 10 the plus button is.
- Disabled (Stall and Chain): dashed outlines in `on-ground-muted`, thumb filled with the ground, and the hint says why.

### Yearly switch

A checkbox with `role="switch"`. Track 44 by 26px with a 4px radius; knob 16px with a 2px radius. Off: transparent track, ink knob at the left. On: ink track, paper knob at the right. The label is two lines: "Bill yearly" and the saving in plain words, "2 months free, save 17%". Disabled on Chain, with the second line replaced by the reason.

### Add-on checkboxes

Three rows separated by 2px ink rules: a 22px box, the name in 600, the monthly price right-aligned in tabular figures. Checked: the box fills with ink and shows a paper check. Disabled: dashed box, muted text, and a one-line reason under the name ("Stall is one location"); on Chain the price reads "Included".

### Plan facts

Under the add-ons, two 14px lines with a 20px icon each state what the plan fixes and the reader cannot change: "Card rate on Shop: 2.5% + 9c" and "Locations on Shop: 1". They are text, not controls, and follow the chosen plan. Ticking "Extra location" changes the second to "2 (1 extra)", because the receipt now charges for a second location and the fact under the checkbox must agree with it.

### The receipt

White, 420px at most, 0px radius, zigzag top and bottom, rotated 1.5 degrees, no outline and no shadow. Padding 32px at the sides and 48px top and bottom, because a real slip has a long blank lead.

Top to bottom:

1. Brand line "SUNDRY" (26px, 700, tracked), "POINT OF SALE AND STOCK", then quote number left and date right: "QUOTE 0412" and "THU 3 DEC 2026".
2. A dashed rule.
3. Item lines. A line is label, dotted leader, optional quantity ("2 x $39.00"), amount. Amounts are right-aligned in a column 8 characters wide, so the leaders all end at the same place.
4. A dashed rule, then "SUBTOTAL" and the saving line in green.
5. A double rule, then "TOTAL PER MONTH" at 22px in 600 with the rolling digits, and under it "BILLED YEARLY" with the yearly amount, any muted notes, and "PRICES IN USD, BEFORE TAX".
6. A dashed rule, then a foot with the card rate for the plan stacked on the left ("CARD RATE", "2.5% + 9C", "ON EVERY SALE") and the stamp on the right.
7. A barcode drawn in inline SVG whose bars are generated from the digits printed under it (quote number, date, total in cents), so it changes with the quote.
8. "NO CONTRACT. CANCEL ANY TIME."

Text is written in sentence case in the markup and uppercased in CSS, so a screen reader does not spell it out. The receipt is a labelled region ("Your quote"). Inside it a visually hidden `role="status"` element with `aria-live="polite"` announces the new quote and total about half a second after the last change; the delay keeps a slider drag from producing ten announcements. The rolling digits are `aria-hidden` and a hidden text node carries the real total.

### The stamp

A rectangle with a 3px red border and a 1px inner line, 4px radius, rotated -8 degrees, set in Besley capitals: "OUR PICK" at 26px in 800 over "FOR ONE SHOP" at 13px in 700, tracked. It is blended with `multiply` and passed through a small SVG filter (turbulence displacement and a few dropped specks) so the ink looks uneven. That filter is the only texture in the theme.

It marks the recommended plan with an honest reason, so it is shown only while the reason holds: the plan is Shop and no extra location is added. Choose Market, or add a second location, and it leaves the receipt. It is used nowhere else: not in the table, not on the plan list.

### Sheets

White, full width, 0px radius, perforated top and bottom, 48px padding (64px plus the perforation at top and bottom). A sheet starts with its heading in Besley 700 at 36px.

### Comparison table

A real `table` with a caption, column headers and row headers.

- **Header row**, pinned with `position: sticky` while the table scrolls: plan name (Besley 700, 22px), price (Figtree 700, 28px), the unit on its own line in muted 14px, and a small button. The button reads "Choose Shop" and sets the quote; on the chosen plan it is filled and reads "On your receipt" (`aria-pressed="true"`).
- **Groups**: Selling, Stock, Staff, Locations and add-ons, Help. A group heading is Besley 700 at 18px over a 2px ink rule.
- **Rows**: 15px text, 12px cell padding, a 1px hairline under each.
- **Cells say something.** Numbers and words where there is a difference ("Up to 100", "By email and text", "$29 each a month"); a check icon with the word "Included" or an x icon with "Not included" otherwise. "Not included" is muted with a `control-border` icon. Lists are not padded to equal length: Stall has eight "Not included" cells and says so.
- **The chosen column** has a 2px ink line down each side, closed at the top of the header and under the last row, and its cells are set in 600. It is an outline, not a tint and not a raised card. The line runs unbroken through the group headings: a heading cell spans all five columns, so it draws the two lines itself with a hard-stop gradient placed at the same offsets (`--feat` for the feature column, then four equal plan columns, `--col` set from `data-plan`). Keep the feature column width in that one custom property so the two never drift apart.

### Hardware list

Rows between 2px ink rules. Each row: the name in Besley 700 at 24px, a 2px dotted ink leader, the price in Figtree 700 at 24px, and one muted sentence under it. The last row is the sum of the three under a double rule: 49 + 179 + 89 = 317.

### Owner's line

A plain quotation: Besley italic 400 at 26 to 44px, at most 22em wide, with the opening quotation mark hung in the margin. Under it the name in 600 and the shop and plan in muted text. No portrait, no card, no stars.

### FAQ

`details` and `summary`, so it works without script. Each item sits between 2px ink rules; the question is 18px in 600 with a chevron at the right that turns over when open; the answer is body text at the reading measure. Answers are written in the first person plural and each contains a number or a rule. The first item is open by default.

### Closing strip and footer

Full-bleed ink with the zigzag along the top. The headline is the display style in yellow. One sentence restates the live quote ("Your quote stands at $80.83 a month: Shop, 2 registers, Online store, billed yearly."). Two buttons in paper: "Keep this quote" and "Print this quote" (on Chain the first becomes "Ask for a Chain quote", a mailto). The footer is one row under a 1px rule: copyright and the tax note left, four links right (Plans, Hardware, Questions, the email address).

**The end state is honest.** There is no sign-up behind this page, so "Keep this quote" does what it says: it stores the quote in `localStorage` and tears off a stub under the sentence, paper on the ink in the receipt's type: "QUOTE 0412 KEPT ON THIS DEVICE", the total and billing line, and "Come back to this page and the receipt is as you left it" with a "Forget it" link. On the next visit the stored quote is read back (every field is checked against what the form could produce; anything else is ignored), the receipt shows it and the stub says "as you kept it". Changing the quote after keeping retires the stub, since it would no longer describe the receipt. A rebuild with a real account swaps the storage call for a request and keeps the stub.

### Total bar (small screens)

Under 720px a bar is fixed to the bottom of the screen: ink, the plan and register count in 13px muted text over the total in 20px 700, and a small primary button. It slides away while the receipt's own total line or the closing strip is on screen, so the total is never shown twice and the footer is never covered, and returns in between.

## Responsive behaviour

- **1080px and up**: the layout described above.
- **720 to 1079px**: the headline spans the page; under it the controls take the left half in a single column and the receipt the right half, still tilted and sticky while the controls scroll. The table keeps its five columns with tighter padding, and the header buttons may wrap to two lines. Between 720 and 859px a plan column is too narrow for "Not included" on one line, so those cells show the x icon and a short "No"; the full words stay in the markup for screen readers (the short word is CSS generated content with empty alt text). Split sections stack.
- **Under 720px**: one column, in this order: headline, sentence, **receipt (straight, full width)**, controls, actions. The receipt is never hidden or shrunk into a summary; it is the first thing under the headline. Because it now sits above the controls, adding a line would push the controls down under the reader's finger, so the script scrolls the page by the same amount and the control stays where it was. The navigation folds into a "Menu" button. Sheets run to the screen edges. The comparison table shows the feature column and **one plan**, chosen with a four-part switch pinned to the top of the screen. Each part carries the plan's price under its name ("Market / $79"), and the sheet's intro adds "Shop and Market are priced per register, a month", so the table's own header row is no longer needed on screen: its cells collapse and their text stays for screen readers. The switch is the same state as the plan radios, so flicking through plans in the table also reprices the bar at the bottom. The total bar appears.
- **Under 1080px** the receipt is narrower, so its total is set at 19px instead of 22px and its side padding is 20px.
- **Under 400px**: the receipt text drops to 12.5px and the stamp to 19px, so "TOTAL PER MONTH" and a seven-character total still share a line.
- **Print**: "Print this quote" calls the print dialog. The print stylesheet removes everything but the receipt, straightens it, drops the mask and adds a dashed cut line above and below.

## Accessibility

- Every text pair in the colour table meets WCAG AA; the stamp's red is kept on paper where it reaches 5.5:1.
- All controls are native elements (`input type="radio"`, `range`, `checkbox`, `button`, `details`), so keyboard behaviour is the platform's: Tab between groups, arrows inside the radio group and on the slider, Space on checkboxes and the switch, Enter on buttons and summaries.
- One focus ring: 2px solid ink, offset 2px (11.4:1 on the yellow, 18.2:1 on paper); paper on the ink strip. Custom-drawn controls show it on their visible face.
- Pointer targets are at least 44px, except small buttons at 40px.
- Changes to the quote are announced through the polite status region described under the receipt. The slider exposes "2 registers" as its value text.
- Icons are decorative and hidden from assistive technology; meaning is always in words ("Included", "Not included", button labels).
- Disabled controls say why in adjacent text; they are never just greyed out.
- A skip link goes straight to the quote form.
- Keeping and forgetting the quote are announced through the same status region; "Forget it" returns focus to "Keep this quote".
- Motion respects `prefers-reduced-motion` as described under Motion.

## Icons

Tabler Icons (MIT), outline style at stroke 2 to match the 2px outlines, inline as an SVG sprite: check, x, minus, plus, printer, chevron down, credit card and building store. The wordmark's slip glyph and the barcode are drawn for this theme.

## Do and don't

- Do let the receipt be the only place a total appears in the hero. The controls show unit prices; the receipt shows the sum.
- Do keep the arithmetic true in every state, in whole cents, and show the saving as its own line.
- Do print "Not included" where a plan lacks something. A shorter column is information.
- Do keep every outline and rule at 2px ink, and every printed line at 1px.
- Do keep the mono for the receipt alone and the slab for headings alone.
- Do put the receipt directly under the headline on small screens, untilted.
- Do write copy the way a shopkeeper talks: short, first person plural, with the number in the sentence.
- Don't lay the plans out as three or four cards, raise the middle one, or add a "Most popular" ribbon. The recommendation is the stamp, with its reason.
- Don't use yellow as a fill for buttons, badges or highlights.
- Don't add shadows of any kind, including hard offset ones, or gradients, or a paper texture. The stamp's ink filter is the single exception to "no texture" and stays on the stamp.
- Don't use a handwriting font for the stamp or the quotation.
- Don't use the stamp a second time, and don't show it when Shop is not the pick for the quote on the receipt.
- Don't animate on load or on scroll. The page moves only when the quote changes.
- Don't draw a printer, a till, a device or a shop. The imagery is the receipt, the stamp and the barcode.
- Don't set stacked figures in Besley.
