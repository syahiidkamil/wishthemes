---
version: alpha
name: "Newsletter Pricing Page / Pennypost"
description: "The pricing page of Pennypost, an invented newsletter platform for independent writers, run from Lisbon and priced in euros by audience size. Near-white paper, one flat ink violet, Young Serif headings with Work Sans text and figures, nine audience stops and a monthly or yearly toggle that recompute every price, a computed sentence, three contiguous plan columns, the whole price list and a matrix of only what differs."

colors:
  paper: "#FBF8F3"
  on-paper: "#1F1B2E"
  paper-2: "#F3EEE6"
  on-paper-2: "#1F1B2E"
  tint-soft: "#F4EFFA"
  on-tint-soft: "#1F1B2E"
  tint: "#EFE8F8"
  on-tint: "#5A2E9E"
  ink: "#1F1B2E"
  ink-2: "#625C73"
  violet: "#5A2E9E"
  violet-hover: "#48237F"
  on-violet: "#FFFFFF"
  accent: "#5A2E9E"
  on-accent: "#FFFFFF"
  line: "#E3DCCF"
  line-strong: "#8A8397"

fonts:
  font-display: '"Young Serif", Georgia, "Times New Roman", serif'
  font-text: '"Work Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'

fontSizes:
  text-h1: "clamp(36px, 5vw, 64px)"
  text-h2: "clamp(28px, 3vw, 40px)"
  text-plan: 28px
  text-group: 18px
  text-wordmark: 22px
  text-body: 17px
  text-ui: 15px
  text-sm: 14px
  text-xs: 13px
  text-price: "clamp(40px, 4vw, 48px)"
  text-sentence: "clamp(19px, 2vw, 24px)"
  text-quote: 20px

typography:
  h1:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.01em
  h2:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  plan-name:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-plan}"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  group-title:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-group}"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-wordmark}"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.01em
  body:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  sentence:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-sentence}"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  price:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-price}"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.01em
  quote:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-quote}"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0em
  ui:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-ui}"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  marker:
    fontFamily: "{fonts.font-text}"
    fontSize: "{fontSizes.text-xs}"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0em

rounded:
  radius-sm: 6px
  radius-md: 8px
  radius-round: 50%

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
  space-10: 128px
  section-space: 96px
  section-space-mobile: 64px
  gutter: 32px
  gutter-mobile: 20px

layout:
  page-max: 1200px
  header-h: 64px
  control-h: 44px
  marker-h: 32px
  row-h: 40px
  border: 1px
  rule-width: 3px
  focus-w: 2px
  focus-offset: 2px
  breakpoint-tablet: 1120px
  breakpoint-stack: 899px
  breakpoint-phone: 699px

motion:
  dur-fast: 120ms
  ease: ease-out

elevation:
  none: "no shadow anywhere"

components:
  button-primary:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.on-violet}"
    hoverBackground: "{colors.violet-hover}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-h}"
    fontSize: "{fontSizes.text-ui}"
    fontWeight: 500
  button-outline:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    hoverBorderColor: "{colors.ink}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-h}"
  stop-ruler:
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-h}"
    selectedBackground: "{colors.violet}"
    selectedTextColor: "{colors.on-violet}"
    hoverBackground: "{colors.tint-soft}"
  billing-toggle:
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-h}"
    selectedBackground: "{colors.violet}"
  plan-column:
    backgroundColor: "{colors.paper}"
    recommendedBackground: "{colors.tint-soft}"
    recommendedTopRule: "{colors.violet}"
    tooSmallBackground: "{colors.paper-2}"
    tooSmallTextColor: "{colors.ink-2}"
    dividerColor: "{colors.line}"
    topRuleColor: "{colors.line-strong}"
  marker:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.violet}"
    rounded: "{rounded.radius-sm}"
    height: 28px
    slotHeight: "{layout.marker-h}"
  price-list-row:
    chosenBackground: "{colors.tint-soft}"
    chosenBar: "{colors.violet}"
    cheapestFontWeight: 600
    startsHereTextColor: "{colors.violet}"
  matrix-head:
    backgroundColor: "{colors.paper}"
    recommendedBackground: "{colors.tint-soft}"
    recommendedTopRule: "{colors.violet}"
    sticky: true
  example-block:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.radius-md}"
  quote:
    ruleColor: "{colors.violet}"
    ruleWidth: "{layout.rule-width}"
  qa-item:
    topRuleColor: "{colors.line-strong}"
    dividerColor: "{colors.line}"
    toggleColor: "{colors.violet}"
  site-footer:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-2}"
---

# design.md: Newsletter Pricing Page / Pennypost

## Overview and intent

Pennypost is an invented newsletter platform for independent writers, run from Lisbon, priced in euros, and priced by the size of the audience. This is its pricing page, and the page is the whole product: there is no hero image, no product panel and no photograph. The first view is a headline, one sentence, a control and the plans that answer it.

The reader is a writer with about 3,800 subscribers on another platform, comparing costs before she moves. She asks two questions: what will I pay at my size, and where does it jump. The page answers the first in a sentence written from the price book and the second in a table of every price at every size. Her quieter worry is a platform that is cheap at 500 and expensive at 5,000, or one that takes a slice of her paid readers. The page answers that in a paragraph and a worked example with her own numbers.

Four decisions carry the design and each has a reason.

1. **The audience is a ruler of nine stops, not a slider.** A slider implies in-between values and hides where the price steps. Nine visible stops, a sentence that names the next one and a table of every row show the steps. Real newsletter platforms use sliders that snap to stops or show marks; this shows all nine at once. It is a native radio group, so the arrow keys and screen readers come free.
2. **The recommended plan is computed.** The lowest plan whose limit covers the audience carries the marker "Fits 5,000 subscribers" and the solid button. A larger plan that also fits gets an outline button. A plan under the audience is dimmed, never removed, and says why. There is no "Most popular" badge anywhere.
3. **Plans are contiguous columns on one hairline, with no cards.** One established newsletter platform sets its plans this way and tints the best fit. Contiguous columns read as one price list, which is what the page is. The recommended column is tinted and has a 3px violet rule, and the other columns do nothing.
4. **The matrix lists only what differs.** One platform's comparison runs to about forty rows and most are the same tick in every column. Here thirteen rows in four groups carry numbers and short words, and what every plan shares is one line.

The one distinctive decision, made quietly, is the staircase: in the price list the cheapest fitting plan of each row is bold, so the cheapest price at every size reads as a diagonal, and the two rows where the cheapest plan changes say "Edition starts here" and "Press starts here".

## Colour

Near-white paper, one deep ink, and one flat violet that does a few small jobs. Violet is never a gradient, a glow or a shadow, and it is never a background field larger than a button, a marker or a selected stop. There are no status colours: this page has nothing to report as success or failure, and the too-small state is told in words and a change of ground.

| Token | Hex | Used for |
|---|---|---|
| `--paper` | `#FBF8F3` | Page ground. Three steps from white, so it is not read as beige |
| `--paper-2` | `#F3EEE6` | Too-small plan, example block, footer |
| `--tint-soft` | `#F4EFFA` | Recommended plan column, chosen price row, recommended matrix column, hover on a stop |
| `--tint` | `#EFE8F8` | Marker pill ground, notice strip under the no-JavaScript line |
| `--ink` | `#1F1B2E` | Text |
| `--ink-2` | `#625C73` | Secondary text, labels, units, the dimmed plan |
| `--violet` | `#5A2E9E` | Links, selected stop and billing option, main button, marker text, 3px top rule, chosen-row bar, saving text, quote rule, focus ring |
| `--violet-hover` | `#48237F` | Main button on hover |
| `--line` | `#E3DCCF` | Hairlines between rows and columns (decorative only) |
| `--line-strong` | `#8A8397` | Edges of the stops, the toggle and outline buttons; the rule across the top of the plans |

`--accent` in the front matter is the same value as `--violet` and exists only because the project's census script looks for a colour with that name.

Measured with the project's `contrast.mjs`, every pairing the page really uses:

| Pair | Ratio |
|---|---|
| ink on paper, on paper-2, on tint-soft | 15.80, 14.49, 14.81 |
| ink-2 on paper, on paper-2, on tint-soft, on tint | 6.01, 5.51, 5.63, 5.33 |
| violet on paper, on paper-2, on tint-soft, on tint | 8.55, 7.84, 8.01, 7.57 |
| white on violet, white on violet-hover | 9.05, 11.52 |
| paper on violet (the p in the penny) | 8.55 |
| line-strong on paper, on tint-soft, on paper-2 (control edges, floor 3) | 3.43, 3.22, 3.15 |
| violet focus ring on paper, on tint-soft | 8.55, 8.01 |
| `--line` on paper | 1.29, a hairline that only divides, never a text or control colour |

The dimmed plan keeps full-opacity text in ink-2 on paper-2 (5.51). It is never dimmed with `opacity`, because that would take its measured contrast away.

## Typography

Two families, one link, `https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600&family=Young+Serif&display=swap`.

- **Young Serif** for the wordmark, H1, H2, plan names, group titles in the matrix and the plan names in the matrix head. It has one weight, a heavy soft serif unlike the light serifs elsewhere in the catalog. Never set it bold and never let the browser fake bold: the page sets `font-synthesis: none`. It is a voice for headings only.
- **Work Sans** for everything else: text, the sentence, prices, tables, controls. Prices are weight 600 at 40 to 48px, the sentence 500, labels 500.

Both families were measured as Google Fonts serves them with `tabular-figures.mjs`: Work Sans TABULAR, ALIGNED, same digit width at 400 and 600 (60.4 at a 100px size); Young Serif TABULAR, ALIGNED (65). The body also sets `font-variant-numeric: tabular-nums lining-nums`, so a price in a bold cell lines up with the regular ones above it.

Scale: H1 clamp(36px, 5vw, 64px) at 1.08; H2 clamp(28px, 3vw, 40px) at 1.15; plan name 28px; body 17px at 1.6; small 14px; label 15px at 500; price clamp(40px, 4vw, 48px); sentence clamp(19px, 2vw, 24px). Sentence case everywhere, no uppercase labels, no em dashes or en dashes in any text.

## Layout

A single column of sections, `max-width: 1200px`, 32px gutters (20px on a phone), 96px between sections (64px on a phone). Everything is left aligned: the headline, the controls and the columns share one left edge.

The shell is "controls then plans":

```
header 64px
  H1, one sentence
  ----------------------------------------------------------------
  Subscribers, up to                                   Billing
  [500|1,000|2,500|5,000|10,000|25,000|50,000|100,000|More]   (Monthly|Yearly 2 months free)
  ----------------------------------------------------------------
  At 5,000 subscribers you pay EUR 35 a month on Edition. At 10,000 it is EUR 58 a month.
  ---------------------+--------[violet 3px]--------+---------------
  Letter (dimmed)      | Edition  [Fits 5,000 ...]  | Press
  ...                  | EUR 35 a month             | EUR 59 a month
  spec rows (40px)     | spec rows                  | spec rows
                       | [Start with Edition]       | [Start with Press]
  ---------------------+----------------------------+---------------
  quiet row: more than 100,000 ... write to us        prices exclude VAT
price list | compare | what we take | discount | questions | footer
```

At 1440 by 900 the header, headline, controls, the computed sentence and all three plan columns with their buttons fit without scrolling. The plan columns are a CSS grid with `subgrid` rows (marker slot, head, price area, spec, action), so name, price, spec rows and buttons line up across the three columns even when a dimmed column's explanation runs to more lines. Below 900px the columns stack and become flex columns.

Every column keeps the 32px marker slot, filled only on the recommended plan, so nothing steps when the marker moves from one column to another.

## Elevation and borders

None. There are no shadows. Structure comes from 1px hairlines (`--line`), a heavier 1px rule across the top of the plans (`--line-strong`), the 3px violet rule on the recommended column, tinted grounds, and the 3px violet bar on the chosen price row. Control edges use `--line-strong` so they meet 3:1.

## Shape

`--radius-sm` 6px on buttons, stops, the toggle and the marker. `--radius-md` 8px on the example block. The plan columns, the tables and the details list have no radius. The penny in the wordmark is a true circle. No pills larger than the 28px marker.

## Motion

One transition: the stop and billing buttons change colour in 120ms (`--dur-fast`, ease-out), and only when `prefers-reduced-motion: no-preference`. Numbers change at once: no count-up, no fade, no slide. No scroll reveals. Under reduced motion nothing moves.

## Imagery

None, on purpose. A pricing page in this trade has no photograph (the three newsletter platforms studied for this theme have none), and the first view's visual is the working control and the plans. There are no faces, no portraits, no illustration and no emoji. The two quotes are text with a flat violet rule. The only drawn object is the penny in the wordmark: a 22px violet circle with a lowercase p in Young Serif. The favicon is the same circle as an inline data URI.

## Components

Anatomy and states, in the order they appear. `components.html` shows each one rendered from the same data.

- **Header.** 64px on paper with a hairline. Wordmark left, in-page anchors (Plans, Price list, Compare, Questions), then "Sign in" and the small primary button "Start your 30-day trial". At 899px and below the panel folds behind a 44px menu button (a Lucide menu icon, ISC); the button sets `aria-expanded`, Escape closes the panel and returns focus to the button.
- **Stop ruler.** A `fieldset` with the legend "Subscribers, up to" and nine radio inputs in one joined frame: 500, 1,000, 2,500, 5,000, 10,000, 25,000, 50,000, 100,000, and More (accessible name "More than 100,000"). The inputs are clipped with the visually-hidden pattern, never `display: none`, so they stay in the accessibility tree. Selected is solid violet with white text; hover is `--tint-soft`; keyboard focus draws a 2px violet ring on the label through `input:focus-visible + label`. Below 700px the nine become a 3 by 3 grid of separate 44px buttons. Between 700px and 1120px the billing group wraps under the ruler; the stops never wrap as seven and two.
- **Billing toggle.** Two radios, Monthly and Yearly, the second labelled "2 months free" from `yearlyMonthsFree`.
- **The sentence.** A paragraph with `aria-live="polite"`, written by `sentence(stop, billing)`: "At 5,000 subscribers you pay €35 a month on Edition. At 10,000 it is €58 a month." It names the next stop, and when the plan changes it says so: "At 5,000 you move up to Edition, €35 a month."
- **Plan column.** Marker slot, name and blurb, price area, four label and value spec rows, the action. States: `recommended` (marker, tint-soft ground, 3px violet top rule, solid button), `fits` (a larger plan that also fits, outline button) and `too-small` (paper-2 ground, ink-2 text, the two lines "Too small for 5,000 subscribers." and "It holds up to 2,500, where it costs €18 a month.", no button). Above the last stop every column keeps a small body-size note, "Talk to us" and "Holds up to N subscribers.", with no price and no button (the one call to action is under the sentence, see below). On a phone a too-small column folds to those two lines.
- **Price, as written by `priceParts`.** Monthly: "€35", "a month", then "or €350 a year, which saves €70". Yearly: "€350", "a year", then "10 months at €35, which saves €70". The saving is two months of the monthly price in euros and never a percentage.
- **Quiet row.** Under the plans: the more-than-100,000 line and "Prices are in euros a month or a year, excluding VAT." Above 100,000 the single "Write to us" button appears under the sentence, inside the first view, and this row keeps only the VAT line, so the action is not at the bottom edge of the screen.
- **Price list.** A real table with a caption, one row per stop and a last row "More than 100,000: Talk to us". The chosen row has `aria-current="true"`, a 3px violet bar and the tint-soft ground. The cheapest fitting plan's cell is weight 600; in the two rows where the cheapest plan changes a violet note says "Edition starts here" or "Press starts here". An over-limit cell draws a short CSS rule with visually hidden text "Not available at this size". The last column is the price per 1,000 subscribers of the cheapest fit, always monthly.
- **Comparison matrix.** Thirteen rows in four groups (Audience and sending, Paid subscriptions, People and reports, Support). The head row is sticky at the top of the viewport and shows each plan's name and `headLine`: its price at the chosen audience, or "Up to 2,500" when it is too small. The recommended column is tinted with the violet top rule.
- **Example block.** A `--paper-2` block with the worked example from `takeExample`: "If 5 percent of 5,000 subscribers pay €6 a month, that is 250 readers and €1,500 a month. Pennypost's share of it: €0. Our fee is €35 a month for Edition." The fee is always monthly so it stays true while the toggle reads Yearly.
- **Quote.** Work Sans 20px at 500 with a 3px violet rule at the left, name and role beneath. At most two on the page.
- **Discount row.** Heading, text, the computed line from `discountExample` ("At 5,000 subscribers that is €17.50 a month on Edition instead of €35.") and an outline button that opens a mailto link.
- **Question.** A native `details` with a plus drawn in CSS that becomes a minus when open. Seven of them.
- **Footer.** On `--paper-2`: wordmark, "Pennypost Lda., Lisbon, Portugal", in-page links, the email, and the price list date.

## The data model

One object, `DATA`, and a small set of pure functions, `LOGIC`, are pasted into the page between the marker comments `/* DATA:start */`, `/* DATA:end */`, `/* LOGIC:start */` and `/* LOGIC:end */`. Everything on the page is rendered from them. Nothing that the data can compute is typed into the HTML, except the `<meta>` description and the `<noscript>` line, which mirror the default state (5,000 subscribers, monthly, Edition at 35 euros).

The price book, in euros a month excluding VAT:

| Subscribers up to | Letter | Edition | Press | Per 1,000 on the cheapest fit |
|---|---|---|---|---|
| 500 | 6 | 12 | 24 | 12.00 |
| 1,000 | 9 | 15 | 29 | 9.00 |
| 2,500 | 18 | 26 | 39 | 7.20 |
| 5,000 | n/a | 35 | 59 | 7.00 |
| 10,000 | n/a | 58 | 89 | 5.80 |
| 25,000 | n/a | 110 | 159 | 4.40 |
| 50,000 | n/a | n/a | 199 | 3.98 |
| 100,000 | n/a | n/a | 349 | 3.49 |

Plan limits are 2,500 (Letter), 25,000 (Edition) and 100,000 (Press); each is itself a stop, so a plan's column in the price list ends exactly where its limit is. The prices are invented and not benchmarked beyond the range seen on the reference pages.

Rules that are always true, checked by a script (`invariants.mjs` in the build scratch folder, 33 rules) and by a DOM check that loads the page at every stop and both billings:

- Yearly is ten times monthly. The saving is two months of the monthly price, in euros, and equals monthly times 12 minus yearly.
- At one audience, a larger plan always costs more. Within a plan, price rises with the audience and price per 1,000 falls. Along the cheapest fitting plan, price per 1,000 falls at every stop, including the two plan switches (7.20 to 7.00, 4.40 to 3.98).
- A plan fits when the audience is at most its limit: exactly 2,500 fits Letter, 5,000 does not. The recommended plan is the lowest one that fits.
- Above 100,000 no plan fits and no price exists.
- A limit on a card is the same value as the matrix cell, because both read `limits`. No matrix row is identical in all three columns.
- Prices exclude VAT and the page says so.

To change a price: edit the `prices` object of the plan, keep each plan's keys equal to the stops up to its limit, then run the invariants. If the price per 1,000 stops falling, the script names the plan and stop.

State is written to the address as `?audience=5000&billing=monthly` with `history.replaceState` inside a try and catch (a file URL can refuse), and read back on load; an unknown value falls back to 5,000 and monthly.

Hooks for a DOM check: `data-inv="sentence"`, `plan` (with `data-plan` and `data-state`), `plan-price`, `plan-limit`, `book-row` (with `data-stop`, and `aria-current` on the chosen one), `matrix-cell` (with `data-plan` and `data-key`), `take-example`, `discount-example`.

## Responsive behaviour

- 1121px and up: one row with the ruler left and the billing group right; three plan columns; the sentence reserves two lines so the plans do not move when the yearly sentence runs longer.
- 900 to 1120px: the billing group wraps under the ruler; three columns.
- 700 to 899px: the header folds behind the menu button; plans stack in one column with the recommended plan first and any too-small plan last (CSS `order`; the too-small plans have no controls, so focus order and visual order agree); the ruler stays one row.
- Below 700px: the nine stops become a 3 by 3 grid of 44px buttons; billing is full width with the "2 months free" note under the word; a too-small plan folds to its name and two lines; the price list drops the "starts here" notes (the bold diagonal still shows the staircase); the matrix stays four columns at 13px, 30% for the labels, with the sticky head working, so nothing scrolls sideways. Row labels are 13px with `hyphens: auto` (the page is `lang="en"`), so "subscriptions" breaks as "subscrip-tions" and never mid-word at the cell edge; a check at 360 and 375 fails when a label word is broken at the edge without room for a hyphen.
- Measured with `overflow.mjs`: no page-level horizontal overflow at 320, 360, 390, 768 and 1024 for `index.html` and `components.html`.

## Accessibility

- Landmarks (header, main, footer), one H1, a skip link, a hidden "Plans" heading before the columns so the plan names sit under an H2, `lang="en"`.
- Both controls are real radio groups in fieldsets with legends. Keyboard: Tab to the group, arrows move and select, the ring is on the label.
- The sentence is `aria-live="polite"`. Tables have captions and header scopes; the chosen row has `aria-current`. Over-limit cells carry visually hidden text.
- Contrast is measured, including every tinted ground (see Colour). Control edges are at least 3:1.
- Touch targets are at least 44px tall on a phone (checked by script). Focus rings are 2px violet with a 2px offset on every interactive element.
- `prefers-reduced-motion` removes the one transition.
- Known gap: the page cannot work out a price without JavaScript. The `<noscript>` line gives the Edition price at 5,000 and the contact email.

## Do and don't

Do:

- Compute every price, limit, saving and sentence from `DATA`.
- Keep the marker slot in every column.
- Hide radio inputs with the clip pattern only.
- Keep violet to the jobs listed above.
- Say what is too small and why, instead of removing the plan.

Don't:

- Add a "Most popular" badge, a ribbon, a raised card or a gradient.
- Put ticks in the plan columns, or add a matrix row that is the same in every column.
- Show a percentage saving.
- Name a competitor, a payment provider or a bank.
- Set Young Serif bold, or use it for text or figures.
- Dim a plan with `opacity`.

## Decisions and rejected options

| Choice | Chosen | Runner-up | Why the runner-up lost |
|---|---|---|---|
| Audience control | A ruler of nine radio stops | A stepper (minus, value, plus), as the direction first described it | Shows one stop at a time, up to eight presses to cross the list, and gives one value two controls. The retired first round's pricing page used minus, slider and plus |
| Plans | Three contiguous columns, no cards | Three cards with the middle one raised | The raised middle card is the generated page; contiguous columns read as one price list |
| Plan limits | 2,500, 25,000, 100,000, each a stop | 1,000, 10,000, 100,000 | Leaves Letter two rows long and dims it from 2,500 on; the boundary rule (exactly at a limit fits) is tested at 2,500 instead |
| Plan names | Letter, Edition, Press | Single, Weekly, Daily | A plan here is about size and team, not cadence |
| Matrix | Only rows that differ | The full feature list | Most rows would be the same tick in every column |
| Per 1,000 column | Always monthly | Follows the toggle | "€120.00 per 1,000" a year at 500 is an odd unit to compare by |
| Saving | Two months in euros | A percentage | A percentage that the sums do not give is the trap this page avoids |
| Plans for a list over 100,000 | A quiet row and "Talk to us" in every column | A fourth enterprise card | A filler card |
| Heading serif | Young Serif | A light serif | The catalog's warm pages already carry light serifs; a heavy soft one is the quiet distinctive decision |
| Photographs | None | A hero photograph | No pricing page in the references has one, and the allocation says zero |

Not verified: the price levels against real vendors beyond the range seen on the reference pages; the two quote authors and their publications (invented, unsearched); the tax wording (VAT is "added at checkout where it applies, at the rate for where you live", and a business in another EU country with a valid VAT number pays none; stated from the general EU reverse-charge rule, not checked with a tax authority); Safari, Firefox and a real phone (the page uses `subgrid` and `clip-path`, both current in those browsers, but they were not opened).

## Tells table

| The generic tell | What Pennypost does instead |
|---|---|
| Three cards, the middle one raised, with a gradient and a "Most popular" badge | Three contiguous columns; the only marker is computed ("Fits 5,000 subscribers") and moves with the audience |
| A slider that hides where the price jumps | Nine visible stops, a sentence naming the next stop, and a table of every price |
| A wall of ticks, the same in every column | Only the rows that differ, with numbers and words; what is shared is one line |
| "Save 20%" that the sums do not give | Two months in euros, checked against monthly times 12 minus yearly |
| A filler enterprise card | A quiet row: more than 100,000, write to us |
| "No hidden fees" with nothing behind it | A paragraph on what we take (nothing), what the payment provider takes, when payouts arrive, with the reader's own numbers |
| Indigo gradient, glow, rounded white cards on grey | One flat violet ink on near-white paper, no shadow, no radius on the columns |
| The receipt concept of the rejected round | No receipt, no stamp, no paper effect; the penny in the wordmark is the only object |
| A competitor table and a named payment processor | Neither; the paragraph says "the payment provider" |
