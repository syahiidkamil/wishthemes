---
version: alpha
name: "HR SaaS Landing / Tussock"
description: "A landing page for Tussock, an invented HR product for New Zealand companies of 50 to 500 people. Warm off-white ground, tussock straw product tiles, green-black ink, a restrained petrol accent, Radio Canada Big and Radio Canada typography, and real workplace photography paired with live interfaces that show their working."

colors:
  ground: "#FAF8F3"
  on-ground: "#16211E"
  surface: "#FFFFFF"
  on-surface: "#16211E"
  surface-2: "#F3F0E8"
  on-surface-2: "#16211E"
  straw: "#EEDFB8"
  on-straw: "#16211E"
  straw-soft: "#F6EEDA"
  on-straw-soft: "#16211E"
  ink: "#16211E"
  ink-hover: "#263531"
  ink-2: "#3E4A46"
  ink-3: "#535E5A"
  on-ink: "#FFFFFF"
  on-ink-muted: "#A9B5B0"
  line: "#E3DED2"
  line-strong: "#7C8984"
  line-on-ink: "#2C3935"
  accent: "#0B5D6E"
  accent-hover: "#084B59"
  accent-tint: "#E2EEEF"
  on-accent: "#FFFFFF"
  on-accent-tint: "#0B5D6E"
  positive: "#2F6B32"
  positive-tint: "#E4F0E2"
  warning: "#8A5300"
  warning-tint: "#FBF0DC"
  negative: "#B42318"
  negative-tint: "#FBE9E7"
  focus-on-ink: "#F6EEDA"
  photo-bg: "#E6E0D3"

fonts:
  font-display: '"Radio Canada Big", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
  font-sans: '"Radio Canada", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'

fontSizes:
  text-h1: 64px
  text-h1-tablet: 48px
  text-h1-mobile: 40px
  text-h2: 44px
  text-h2-tablet: 36px
  text-h2-mobile: 30px
  text-h3: 24px
  text-h3-mobile: 20px
  text-tab-heading: 28px
  text-tab-heading-mobile: 22px
  text-figure: 32px
  text-quote: 30px
  text-quote-mobile: 22px
  text-quote-sm: 22px
  text-quote-sm-mobile: 19px
  text-wordmark: 22px
  text-body: 17px
  text-body-mobile: 16px
  text-ui: 15px
  text-sm: 14px
  text-label: 13px
  text-xs: 12px

typography:
  h1:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.02em
  h2:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.015em
  h3:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h3}"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.01em
  tab-heading:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-tab-heading}"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  quote:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-quote}"
    fontWeight: 400
    lineHeight: 1.28
    letterSpacing: -0.015em
  quote-sm:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-quote-sm}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-wordmark}"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  panel:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  label:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-label}"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  figure:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-figure}"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.015em
  working-line:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-label}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em

rounded:
  radius-xs: 4px
  radius-photo: 6px
  radius-control: 8px
  radius-card: 10px
  radius-pill: 999px

spacing:
  space-0-5: 2px
  space-1: 4px
  space-1-5: 6px
  space-2: 8px
  space-2-5: 10px
  space-3: 12px
  space-3-5: 14px
  space-4: 16px
  space-4-5: 20px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 80px
  space-10: 120px
  page-pad: 48px
  page-pad-tablet: 32px
  page-pad-mobile: 24px
  grid-gap: 24px
  section-space: 120px
  section-space-tablet: 80px
  section-space-mobile: 64px
  quotes-space: 80px
  quotes-space-tablet: 64px
  quotes-space-mobile: 48px

layout:
  page-max: 1200px
  header-height: 72px
  header-height-mobile: 64px
  sticky-offset: 96px
  border-width: 1px
  border-width-check: 1.5px
  focus-width: 2px
  focus-offset: 2px
  quote-rule-width: 2px
  tab-marker-height: 2px
  control-height: 48px
  control-height-sm: 40px
  control-height-xs: 36px
  tab-height: 46px
  tab-height-mobile: 44px
  chip-height: 28px
  checkbox-size: 18px
  icon-size: 16px
  icon-size-md: 18px
  icon-size-lg: 20px
  slider-track-height: 6px
  slider-thumb-size: 22px
  textarea-min-height: 92px
  hero-copy-max: 640px
  hero-mosaic-row-top: 250px
  hero-mosaic-row-bottom: 370px
  tab-photo-min-height: 440px
  story-media-max: 440px
  story-figure-col: 150px
  compliance-label-col: 200px
  headcount-input-width: 92px
  pricing-head-max: 660px
  credit-max: 880px

motion:
  dur-fast: 120ms
  dur: 220ms
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"

elevation:
  shadow-panel: "0 1px 2px rgba(22, 33, 30, 0.06), 0 8px 24px rgba(22, 33, 30, 0.06)"

components:
  header:
    backgroundColor: "{colors.ground}"
    borderBottomScrolled: "{colors.line}"
    height: "{layout.header-height}"
    heightMobile: "{layout.header-height-mobile}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-hover}"
    rounded: "{rounded.radius-control}"
    height: "{layout.control-height}"
    heightPanel: "{layout.control-height-sm}"
    fontSize: "{fontSizes.text-ui}"
    fontWeight: 500
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    hoverBackground: "{colors.surface-2}"
    hoverBorderColor: "{colors.ink}"
    rounded: "{rounded.radius-control}"
    height: "{layout.control-height}"
    heightPanel: "{layout.control-height-sm}"
  straw-tile:
    backgroundColor: "{colors.straw}"
    rounded: "{rounded.radius-photo}"
    paddingHero: "{spacing.space-5}"
    paddingPanel: "{spacing.space-4}"
  product-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.radius-card}"
    shadow: "{elevation.shadow-panel}"
    paddingBlock: "{spacing.space-3-5}"
    paddingInline: "{spacing.space-4}"
  working-line:
    textColor: "{colors.ink-3}"
    typography: "{typography.working-line}"
    numeric: "tabular-nums"
  tab:
    textColor: "{colors.ink-2}"
    hoverBackground: "{colors.surface-2}"
    selectedBackground: "{colors.accent-tint}"
    selectedText: "{colors.ink}"
    selectedMarker: "{colors.accent}"
    markerHeight: "{layout.tab-marker-height}"
  chip:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    selectedBackground: "{colors.accent-tint}"
    selectedBorder: "{colors.accent}"
    selectedText: "{colors.ink}"
    rounded: "{rounded.radius-pill}"
    height: "{layout.chip-height}"
  tag:
    neutral: "{colors.surface-2} with {colors.ink-2}"
    positive: "{colors.positive-tint} with {colors.positive}"
    warning: "{colors.warning-tint} with {colors.warning}"
    accent: "{colors.accent-tint} with {colors.accent}"
    rounded: "{rounded.radius-pill}"
  input:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    invalidBorderColor: "{colors.negative}"
    rounded: "{rounded.radius-control}"
    height: "{layout.control-height-sm}"
    heightPanel: "{layout.control-height-xs}"
  plan-card:
    backgroundColor: "{colors.ground}"
    featuredBackground: "{colors.surface}"
    borderColor: "{colors.line}"
    featuredBorder: "{colors.line-strong}"
    rounded: "{rounded.radius-card}"
    padding: "{spacing.space-6}"
  quote-item:
    backgroundColor: "{colors.ground}"
    ruleColor: "{colors.accent}"
    ruleWidth: "{layout.quote-rule-width}"
    paddingLeft: "{spacing.space-5}"
    typography: "{typography.quote-sm}"
  faq-item:
    borderColor: "{colors.line}"
    questionColor: "{colors.ink}"
    hoverColor: "{colors.accent}"
    duration: "{motion.dur}"
  focus-ring:
    color: "{colors.accent}"
    colorOnInk: "{colors.focus-on-ink}"
    width: "{layout.focus-width}"
    offset: "{layout.focus-offset}"
    rounded: "{rounded.radius-xs}"
---

# design.md: HR SaaS Landing / Tussock

## Overview and intent

Tussock (`tussock.example`) is an invented HR software landing page built for New Zealand companies of 50 to 500 people. The reader is a head of people (often a people and culture manager who also prepares the fortnightly payroll changes). They have outgrown spreadsheets and a shared calendar: employee records sit in three places, leave balances are disputed, new starters arrive without a laptop, and every fortnight someone retypes changes into a payroll provider's form.

The page feels like a calm, competent colleague: warm workplace photography, plain New Zealand English, conventional landing-page anatomy, and live product panels running on one reconciled demo company (Southerly Roasters Ltd, 146 people).

### The one quiet decision: shows its working

New Zealand leave law (the Holidays Act 2003, with the Employment Leave Act 2026 arriving on 6 August 2028) is notorious for payroll errors. Tussock's defining product pattern is that every figure carries the sum behind it directly underneath in a small `working-line` component:

- Hero leave card: `11 days` with `15 weekdays, less 4 public holidays`.
- Time off calculator: live weekday count minus Mondayised and regional Wellington public holidays, plus the exact list of skipped holidays.
- Payroll hand-off: pay-change row shows `+NZ$4,500, 6.6%` computed directly from `NZ$68,000` and `NZ$72,500`.
- Pricing calculator: monthly total with `146 x NZ$8` (or `250 x NZ$8 + 50 x NZ$6` above 250 people) and the 15% GST total underneath.

Tussock deliberately does **not** run payroll. It keeps records and leave accurate, then hands a checked list of changes to the company's existing payroll provider (Kingfisher Payroll in the demo) every fortnight. Saying this plainly is part of the product's trust.

### Section order

1. Sticky header: type-only wordmark "Tussock", four nav links (Product, Pricing, Security, Customers), Sign in link, ink "Book a demo" button, and a mobile menu button below 900px.
2. Hero on `ground`: left 5 columns top-aligned (`align-items: start`) with a `16px` top offset so the headline begins close to the mosaic; right 7 columns with the 2 x 2 mosaic.
3. Wordmark row: one count with scope ("Used by 340 New Zealand companies of 50 to 500 people") and six invented customer wordmarks set purely in type.
4. Feature tabs ("Four jobs, one record"): four ARIA tabs (People records, Time off, Onboarding, Payroll hand-off), each showing a top copy row over a photograph stretched to the exact height of its live product panel on a straw tile.
5. Customer story on `surface`: portrait of Westwind Freight's Head of People beside a quote and three 32px figures that name their basis.
6. Trust and compliance on `ground` ("The careful part"): eight plain label-and-fact rows, no invented certification badges.
7. Pricing on `surface` ("Priced per person, worked out in front of you"): synced slider and number field (50 to 500, default 146) updating Core and Plus totals, working lines and 15% GST, with Core and Plus side by side from 700px up.
8. Quotes on `ground` ("From people teams on Tussock"): two unboxed editorial quotes set directly on the ground with a `2px` petrol left rule, the person's name in strong weight, and their role and company underneath.
9. FAQ on `ground`: five accordion questions.
10. Book a demo on `straw-soft`: sticky left column (`top: var(--sticky-offset)` at 1024px and up) with heading, four plain points (including who answers from the Wellington team), and a validated form on a white card with no photograph.
11. Footer on `ink`: Product, Company and Help columns, legal line, and the required CC BY 2.0 photograph credit.

## Colour

The ground is `ground` (`#FAF8F3`), a warm off-white rather than flat white or beige. White `surface` (`#FFFFFF`) is reserved for product panels, plan cards, forms and alternating light bands (Customer story and Pricing). `straw` (`#EEDFB8`) is the colour a visitor remembers: it forms the warm tiles that every white product panel rests on. `straw-soft` (`#F6EEDA`) carries the demo band and selected directory rows. Straw is strictly a surface colour and is never used for text.

Primary actions use `ink` (`#16211E`, green-black) with `on-ink` (`#FFFFFF`) text. The petrol `accent` (`#0B5D6E`) stays intentionally small: links, the active tab's 2px marker, the 2px left rule on editorial quotes, checkboxes, progress fill, slider thumb and focus rings. On the `ink` footer, petrol measures only 2.21:1, so focus rings switch to `focus-on-ink` (`#F6EEDA`, 14.30:1).

### Measured WCAG 2 contrast pairs

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `ink` (`#16211E`) | `ground` (`#FAF8F3`) | 15.57:1 | Primary body and headings |
| `ink-2` (`#3E4A46`) | `ground` (`#FAF8F3`) | 8.71:1 | Secondary text |
| `ink-3` (`#535E5A`) | `ground` (`#FAF8F3`) | 6.35:1 | Labels, captions, working lines |
| `ink-3` (`#535E5A`) | `surface` (`#FFFFFF`) | 6.74:1 | Panel labels and working lines |
| `ink-3` (`#535E5A`) | `surface-2` (`#F3F0E8`) | 5.92:1 | Inset working lines |
| `ink-3` (`#535E5A`) | `straw` (`#EEDFB8`) | 5.10:1 | Captions on straw |
| `ink-3` (`#535E5A`) | `straw-soft` (`#F6EEDA`) | 5.83:1 | Labels in demo band |
| `ink-2` (`#3E4A46`) | `straw` (`#EEDFB8`) | 6.99:1 | Secondary text on straw |
| `accent` (`#0B5D6E`) | `ground` (`#FAF8F3`) | 7.05:1 | Links, quote rules and focus ring |
| `accent` (`#0B5D6E`) | `straw` (`#EEDFB8`) | 5.66:1 | Links on straw |
| `accent` (`#0B5D6E`) | `straw-soft` (`#F6EEDA`) | 6.47:1 | Links on straw-soft |
| `accent` (`#0B5D6E`) | `surface-2` (`#F3F0E8`) | 6.57:1 | Accent indicators on inset |
| `accent` (`#0B5D6E`) | `accent-tint` (`#E2EEEF`) | 6.31:1 | Accent tags and text |
| `ink` (`#16211E`) | `accent-tint` (`#E2EEEF`) | 13.94:1 | Active tab and selected chip |
| `on-accent` (`#FFFFFF`) | `accent` (`#0B5D6E`) | 7.49:1 | Checkmark glyph on accent |
| `on-accent` (`#FFFFFF`) | `accent-hover` (`#084B59`) | 9.72:1 | Hover accent state |
| `on-ink` (`#FFFFFF`) | `ink` (`#16211E`) | 16.53:1 | Primary buttons and footer links |
| `on-ink-muted` (`#A9B5B0`) | `ink` (`#16211E`) | 7.81:1 | Quiet footer copy |
| `line-strong` (`#7C8984`) | `surface` (`#FFFFFF`) | 3.64:1 | Input, checkbox and slider edges |
| `line-strong` (`#7C8984`) | `straw-soft` (`#F6EEDA`) | 3.15:1 | Control edges on straw-soft |
| `positive` (`#2F6B32`) | `positive-tint` (`#E4F0E2`) | 5.46:1 | Approved, done, ready states |
| `positive` (`#2F6B32`) | `surface` (`#FFFFFF`) | 6.42:1 | Positive text on white |
| `warning` (`#8A5300`) | `warning-tint` (`#FBF0DC`) | 5.61:1 | Starting, leaving, low balance |
| `negative` (`#B42318`) | `negative-tint` (`#FBE9E7`) | 5.61:1 | Inline calculator alerts |
| `negative` (`#B42318`) | `surface` (`#FFFFFF`) | 6.57:1 | Form validation errors |
| `focus-on-ink` (`#F6EEDA`) | `ink` (`#16211E`) | 14.30:1 | Focus ring inside footer |

### Runner-ups and catalog neighbours

Nearby catalog themes already claim orange, dark green, gold, plum (used by the HRIS admin dashboard) and cool grey with racking blue (used by the Ontario ERP landing page). Deep green (`#1F5C3A`) was rejected because it sits too close to neighbouring green landings, and plum was rejected because the HRIS dashboard owns it. Petrol (`#0B5D6E`) sits about 16 degrees of hue from an inventory admin accent at similar lightness, which is another reason petrol stays restrained while straw (`#EEDFB8`) carries the visual identity.

## Typography

One Google Fonts `<link>` loads **Radio Canada Big** (weights 400 and 500) and **Radio Canada** (weights 400, 500 and 600), with the fallback stack `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`.

### Tabular-figures measurement

Measured prior to build, **Radio Canada** has natively tabular, aligned digits with identical advance width in regular and bold weights. **Radio Canada Big** is tabular only when requested and drifts by default (digit widths spread 26 units at 100px). Therefore:

- **Radio Canada Big** is used exclusively for headings (`h1`, `h2`, `h3`, the story quote, the editorial quotes and the wordmark).
- **Radio Canada** (weight 500, `font-variant-numeric: tabular-nums`) sets every live or measured figure: the 32px leave totals, balances, pricing totals, story metrics, directory counts, dates, progress indicators and working lines.
- `font-variant-numeric: tabular-nums` is still declared on all numeric displays and working lines so fallback fonts behave consistently.

### Scale and rules

- H1: `64px` (`--text-h1`) at 1440px, `48px` (`--text-h1-tablet`) at 1180px and below, `40px` (`--text-h1-mobile`) at 640px and below, weight 500, line-height 1.04, letter-spacing -0.02em.
- H2: `44px` (`--text-h2`) at 1440px, `36px` (`--text-h2-tablet`) at 1180px and below, `30px` (`--text-h2-mobile`) at 640px and below, weight 500, line-height 1.1, letter-spacing -0.015em.
- H3: `24px` (`--text-h3`) at 1440px, `20px` (`--text-h3-mobile`) at 640px and below, weight 500, line-height 1.25.
- Editorial quotes: `22px` (`--text-quote-sm`) at 1440px, `19px` (`--text-quote-sm-mobile`) at 640px and below, Radio Canada Big 400, line-height 1.4.
- Body: `17px` (`--text-body`) at 1440px, `16px` (`--text-body-mobile`) at 640px and below, weight 400, line-height 1.55.
- Small: `14px` (`--text-sm`), line-height 1.45.
- Labels: `13px` (`--text-label`), weight 500, sentence case in `ink-3`. Never use all-caps UI labels.
- Panel figures and customer story metrics: `32px` (`--text-figure`) Radio Canada 500.
- Working lines: `13px` (`--text-label`) Radio Canada 400 in `ink-3`.

### Rejected typefaces

- **Wix Madefor**: proportional figures failed the tabular measurement.
- **Mona Sans**: already used by the ERP SaaS sibling theme.
- **Familjen Grotesk**: runner-up, slightly too quirky in numerals.
- **Any serif**: warm off-white plus serif already appears twice in the catalog.

## Layout

- Maximum content width is `1200px` (`--page-max`), with side padding (`--page-pad`) of `48px` on desktop, `32px` at 1024px and below and `24px` at 640px and below.
- A 12-column CSS grid with `24px` gutter (`--grid-gap`) structures the hero, tab copy rows, customer story, compliance table, FAQ and demo band.
- Vertical section spacing (`--section-space`) is `120px` at 1440px, `80px` at 768px and `64px` at 360px. The unboxed quotes section uses `--quotes-space` (`80px` / `64px` / `48px`) to sit cleanly between the Pricing surface band and the FAQ without a blank gap.
- Every section heading (`h2`) keeps a uniform `16px` (`--space-4`) gap above its intro paragraph across all viewports.

### The 2 x 2 hero mosaic and top alignment

Instead of floating cards over a full-bleed photograph, the hero places copy in 5 columns and a 2 x 2 mosaic in 7 columns (about 692px wide at 1440px):

- The hero grid uses `align-items: start` with `padding-top: var(--space-6)` (`32px`) on `.hero` and a modest `16px` (`--space-4`) top offset on `.hero-copy`. That removes the empty band between the header and eyebrow while keeping the headline starting alongside the upper third of the mosaic and fitting the entire hero, buttons, price line and mosaic (including the Approve and Ask Hannah buttons) cleanly inside `1440 x 900`.
- Mosaic grid tracks: `44fr 56fr` columns (about 300px and 380px after the 12px gap) and `250px minmax(370px, auto)` rows (`--hero-mosaic-row-top`, `--hero-mosaic-row-bottom`) with `12px` (`--space-3`) gaps.
- Left column (spanning both rows, about 300 x 632): `photo-hero-desk.webp` cropped with `object-position: 50% 30%`.
- Top right cell (about 380 x 250): `photo-hero-checkin.webp` cropped with `object-position: 50% 35%`.
- Bottom right cell (about 380 x 370): a `straw` tile with `24px` padding containing the white interactive leave request card (about 332 x 322).
- Photos and the straw tile share `--radius-photo` (`6px`). No text ever touches a photograph.
- At 1080px and below (including 768px): the copy resets its top offset and sits above the full-width 2 x 2 mosaic (both photos remain visible).
- At 640px and below (including 360px): single-column stack showing the check-in photo (`4:3`) and the leave card on its straw tile only; `.mosaic-desk` is hidden (`display: none`) so phones reach the wordmark row without an extra tall photo.

### Feature tab stage and compact product panels

Photographs carry the page; product interfaces are compact and balanced beside them:

- Above 900px (including 1024px and 1440px): every tab stage uses a `50fr 50fr` two-column grid (`588px` photograph beside a `588px` straw tile at 1440px; `468px` beside `468px` at 1024px) with `align-items: stretch`. The photograph stretches to the exact height of the straw tile (`position: absolute; inset: 0; height: 100%; object-fit: cover`), so photo and panel always finish on the same horizontal line.
- No list anywhere on the page scrolls internally: the records directory, onboarding checklist (all 11 tasks across three groups) and payroll hand-off list (all 7 changes) render in full without `max-height` or `overflow` clipping, and the stretched photograph grows cleanly with the panel.
- Inside **People records** (`#records-panel`), the directory list (`44fr`) and selected person detail (`56fr`) sit side by side at `1200px` and up (including 1440px) and again between `700px` and `900px` (where the stage is stacked and the panel spans full width, including 768px). Between `901px` and `1199px` (including 1024px, where the stage stays side by side at `50fr 50fr`) and at `699px` and below (including 360px), the directory list stacks above the detail card. In every directory row, the name never wraps (`white-space: nowrap; text-overflow: ellipsis` as a last resort), and when the list container is `210px` or narrower a container query drops the site or status tag below the role line instead of squeezing the name. The detail card keeps short fields in two columns across all viewports (including 360px) while giving `Type and hours`, `Tax code` and `Annual leave` full width (`grid-column: 1 / -1`) so longer values stay on one line.
- At `900px` and below (including 768px): the stage stacks with the photograph cropped to `16:9` as a horizontal band above the full-width panel, where the records list and detail sit side by side down to `700px`. At `640px` and below (360px): the photograph crops to `4:3` and the records list sits above the detail card.

### Customer story, quotes, pricing and sticky demo column

- **Customer story**: 5-column portrait (`4:5`) beside 7-column quote and figures at desktop and down to 901px. At 900px and below (including 768px and 360px), the photograph expands to full column width (`max-width: none`) with a `4:3` crop (`object-position: 50% 16%`) so her face stays framed with no empty space beside the photo.
- **Pricing**: Core and Plus plan cards stay side by side from `700px` up (including 768px), stacking to one column only at `699px` and below; the head-count control remains full width above them.
- **Quotes**: titled `"From people teams on Tussock"` (`h3` display scale) with `--quotes-space` vertical rhythm. Both quotes sit directly on `--ground` (no white card boxes) with a `2px` (`--quote-rule-width`) left rule in `--accent`, larger `22px` Radio Canada Big text, the person's name in strong weight (`600`), and their role, company and head count underneath.
- **Book a demo**: at 1024px and up, the left column (`.demo-copy`) uses `position: sticky; top: var(--sticky-offset)` (`96px`, header height plus `24px`) so it travels beside the form card and leaves no dead space underneath. Four plain rows sit under the intro paragraph, including who answers (`"Hemi or Ruth from the Wellington team, the same people who set you up"`). The `"Your role"` placeholder is `"Head of People"` so it never truncates at 1440px or 360px.

## Elevation and borders

- **One shadow token only**: `--shadow-panel` (`0 1px 2px rgba(22, 33, 30, 0.06), 0 8px 24px rgba(22, 33, 30, 0.06)`), applied strictly to white product panels sitting on straw tiles (the hero leave card and the four tab product panels). Nothing else on the page carries a drop shadow.
- **Two border roles**: `--line` (`#E3DED2`) is strictly decorative (section dividers, row rules, table borders, header hairline). `--line-strong` (`#7C8984`) marks interactive control edges (text inputs, selects, textareas, checkboxes, quiet button outlines, slider tracks and filter chips) so every control edge exceeds 3:1 non-text contrast on white and `straw-soft`.

## Shape

Five radius tokens keep the geometry disciplined:

- `--radius-xs`: `4px` for focus outlines and custom checkbox corners.
- `--radius-photo`: `6px` for photographs, straw tiles and checklist hover rows.
- `--radius-control`: `8px` for buttons, inputs, selects, tabs and status boxes.
- `--radius-card`: `10px` for white product panels, plan cards, pricing control bar and the demo form card.
- `--radius-pill`: `999px` strictly for status tags, site filter chips, the thin progress bar track and the range slider thumb.

Page-level buttons are `48px` (`--control-height`) tall; panel buttons, header button and demo form inputs are `40px` (`--control-height-sm`) tall; compact panel inputs are `36px` (`--control-height-xs`) tall.

## Motion

- Tokens: `--dur-fast: 120ms`, `--dur: 220ms`, `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Switching feature tabs fades the incoming panel over `120ms`.
- FAQ accordion panels animate `grid-template-rows` over `220ms` while keeping closed panels `visibility: hidden` so screen readers and keyboard focus skip hidden answers.
- Scroll reveals live strictly behind `.js-reveal .reveal`. JavaScript arms them on the first scroll event (marking anything already in or above the viewport visible immediately, then observing elements below the fold with `IntersectionObserver`), so initial load, no-JS environments and full-page captures never hide content.
- Under `prefers-reduced-motion: reduce`, reveals are never armed and all transitions and animations collapse to `0.01ms`.

## Imagery

All seven photographs come from one WOCinTech Chat shoot series (CC BY 2.0), so light, wardrobe and office architecture match naturally. Apply no colour filters, duotones or tints. Never place text over a photograph.

### Shot list

| File | Pixels | Slot | Shown at (1440px) | `object-position` |
|---|---|---|---|---|
| `photo-hero-desk.webp` | 1548 x 1600 | Hero mosaic, left column (both rows; hidden below 640px) | about 300 x 632 | `50% 30%` |
| `photo-hero-checkin.webp` | 1600 x 1350 | Hero mosaic, top right | about 380 x 250 | `50% 35%` |
| `photo-records.webp` | 1114 x 1154 | People records tab | about 588 x 490 (stretched to panel) | `50% 22%` |
| `photo-timeoff.webp` | 1600 x 1205 | Time off tab | about 588 x 515 (stretched to panel) | `50% 35%` |
| `photo-onboarding.webp` | 1280 x 1600 | Onboarding tab | about 588 x 625 (stretched to panel) | `50% 25%` |
| `photo-payroll.webp` | 1600 x 1068 | Payroll hand-off tab | about 588 x 700 (stretched to panel) | `50% 50%` |
| `photo-story.webp` | 1275 x 1600 | Customer story | about 440 x 550 (4:5 desktop; 4:3 full width at 900px and below) | `50% 20%` (`50% 16%` at 4:3) |

Every `<img>` declares exact `width` and `height` attributes, sits on `photo-bg` (`#E6E0D3`) so layout holds before decode, uses `loading="lazy"` below the hero, and carries descriptive `alt` text of the scene rather than invented character names.

### CC BY 2.0 credit requirement

The seven photographs carry their own CC BY 2.0 licence and are not covered by the theme's MIT licence. The people pictured are stock models from the WOCinTech Chat series; they have no connection to Tussock, its customers, or the invented names, roles and quotes the page gives them. CC BY asks for the credit where a reader sees the work, so the footer carries a visible `.footer-credit` paragraph under the legal row: the creator (WOCinTech Chat), a link to the licence (`https://creativecommons.org/licenses/by/2.0/`), each work's title linked to its Wikimedia Commons source page, the note that the photographs were cropped and resized (and, for the onboarding photograph, a headphone logo retouched out), and the line that the people pictured have no connection to the names and quotes. Keep that paragraph (or move it to a dedicated credits page linked from every page) whenever these photographs remain in use; PHOTOS.md lists each source, crop and change.

### Replacing a photograph

To replace a photograph, choose natural-light workplace imagery from a single shoot with warm daylight and no visible brand logos on laptops or notebooks. Export as WebP at quality 74 to 78, longest edge up to 1600px, under 220 KB. Keep the exact filename, update `width`, `height`, `alt` and `object-position` if the subject's eyes move, and update `PHOTOS.md` with the new licence and source URL.

## Components

### Header and mobile menu
Sticky on `ground`; adds a `1px solid var(--line)` hairline after 8px of vertical scroll. Wordmark is type only. Below 900px, navigation links and actions fold into a 40px button (`aria-expanded`, `aria-controls="mobile-nav"`) that moves focus to the first link on open, closes on Escape (returning focus to the button), closes on link click, and resets above 900px.

### Hero mosaic and leave card
The bottom-right straw tile carries the manager view of Hannah Kirk's leave request (`11 days`, `15 weekdays, less 4 public holidays`, `14.5 days now, 3.5 after`). States:
- **Pending**: shows `Approve` (ink) and `Ask Hannah` (quiet).
- **Approved**: switches to `"Approved. Hannah and Kingfisher Payroll have been told."` in `positive-tint`, with a live 5-second `Undo` button that restores Pending if clicked.
- **Asking**: reveals a one-line text field with `Send` and `Cancel`, validating non-empty input inline.
- **Asked**: displays `"Sent to Hannah"` with the message text and a `"Back to request"` button.

### Working line
Reusable 13px `ink-3` line with `tabular-nums`, placed directly under figures across the hero card, time off panel, payroll pay-change row and pricing cards.

### Feature tabs
Four ARIA tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`) with roving `tabindex`. Left and Right arrows wrap across tabs; Home and End jump to the ends. Active tab shows `accent-tint` background with a `2px` `accent` bottom indicator (switching to a 2 x 2 bordered grid at 640px and below). Footer product links also activate the corresponding tab when clicked.

### Records directory (Tab 1)
Search input filters by name or role live; site filter chips (`All 8`, `Cuba Street 3`, `Seaview 3`, `Ponsonby 2`) use `aria-pressed` and compute counts from `DATA.people`. The directory list (`44fr`) and selected record detail (`56fr`) sit side by side at `1200px` and up and between `700px` and `900px`, stacking list above detail at `901px` to `1199px` (including 1024px) and at `699px` and below (including 360px). All 8 rows display without an internal scrollbar. Rows are native buttons with `aria-current="true"` and `straw-soft` fill when selected; names never wrap (`white-space: nowrap; text-overflow: ellipsis` as a last resort), and when the list container is `210px` or narrower the site or status tag drops below the role line instead of squeezing the name. Mei Lin Chow and Sione Fifita display `Starting` tags, Jack Henare displays `Leaving 11 Dec`. Selecting a row updates the detail card (short fields in two columns, with `Type and hours`, `Tax code` and `Annual leave` full width, plus masked IRD number and `"Last change"` audit line) while preserving keyboard focus. Empty filter results show `"No one matches. Try a first name."`.

### Leave calculator (Tab 2)
Employee view for Hannah Kirk (`Mon to Fri, 40 h`). Select between Annual leave (14.5 days), Sick leave (10 days) and Alternative holiday (1 day, earned Labour Day Mon 26 Oct 2026). Date inputs span `Mon 7 Dec 2026` to `Fri 30 Apr 2027` and default to `Mon 21 Dec 2026` to `Fri 8 Jan 2027`. Displays live days taken, working line, skipped Wellington public holidays, and balance before and after. Inline errors handle end-before-start, ranges with no weekdays, out-of-range dates and requests exceeding available balance. Submitting confirms `"Sent to Tom Rees. You will see his answer here."` with an option to change dates.

### Onboarding checklist (Tab 3)
Tracks Sione Fifita's 11 tasks across three groups (`Before day one`, `First week`, `First 90 days`), starting at 4 of 11 done. All three groups and all 11 tasks show in full with no internal scroll. Real `<input type="checkbox">` elements with labels update the overall count, percentage, thin `accent` progress bar and each group's `N of M` count. Done tasks stay at full weight in `--ink-2` with no strikethrough (relying on the ticked petrol checkbox as the signal); open tasks stay in `--ink`. Checking all five `"Before day one"` tasks reveals `"Everything Sione needs for Monday is ready."` in a polite live region.

### Payroll hand-off list (Tab 4)
Shows the fortnightly pay period (`Mon 30 Nov to Sun 13 Dec 2026`, cut-off `Tue 15 Dec, 12 pm`, pay day `Thu 17 Dec`) and all seven typed change rows in full with no internal scroll, starting with rows 1 to 4 checked. Row 3 computes `+NZ$4,500, 6.6%` from the salary figures. The `"Send to Kingfisher Payroll"` button stays disabled with an explicit text reason (`aria-describedby`) until 7 of 7 lines are checked. Sending locks the list and announces `"Sent. Kingfisher Payroll has 7 changes for the Thu 17 Dec pay."`.

### Pricing calculator
Synced `<input type="range">` and `<input type="number">` (50 to 500, step 1, default 146). Values outside 50 to 500 clamp on blur with `"Over 500 people? We will quote."`. Core and Plus cards sit side by side from `700px` up and compute monthly subtotal, working line and 15% GST total live.

### Compliance rows
Semantic `<dl>` with `200px` (`--compliance-label-col`) labels left and plain facts right, separated by `1px solid var(--line)` rules. Zero badges or certifier marks.

### Quotes
Heading `"From people teams on Tussock"` over a 2-column grid (stacking below `700px`). Each quote sits directly on `--ground` with a `2px` `--accent` left rule, `22px` Radio Canada Big text, and an attribution showing the person's name in strong weight (`600`) above their role, company and head count.

### FAQ accordion
Five buttons inside `<h3>` headings with `aria-expanded` and `aria-controls`, toggling plus/minus Lucide icons and labelled regions (`role="region"`).

### Demo form
Sticky left column (`top: var(--sticky-offset)`) at 1024px and up with four plain rows. Right card has six required fields (Your name, Work email, Company, People employed, Your role with placeholder `"Head of People"`, When suits you) and one optional textarea, with `--line-strong` edges. Validates on blur and on submit with inline error messages linked via `aria-describedby` and `aria-invalid`, moving focus to the first invalid field on submit. On valid submission, replaces the form with the personalised confirmation naming the user's first name and email address.

## The data model

Every figure, count, balance, difference and list on the page originates from one `DATA` object inside the inline script:

- `DATA.company`: Southerly Roasters Ltd, headcount 146, sites `["Cuba Street", "Seaview", "Ponsonby"]`, payroll provider Kingfisher Payroll.
- `DATA.people`: the 8 named staff records with site, manager, start date, work type, tax code, KiwiSaver rate (following the 3.5% default from 1 April 2026), masked IRD number (`*** *** 4xx`), annual leave balance as at `Mon 30 Nov 2026` and reconciled last change.
- `DATA.publicHolidays`: the 9 Wellington region public holidays from `Fri 25 Dec 2026` to `Mon 26 Apr 2027`, including Mondayised dates.
- `DATA.heroLeave` and `DATA.timeOff`: Hannah Kirk's default request (`2026-12-21` to `2027-01-08`) and leave balances.
- `DATA.onboarding`: Sione Fifita's 11 tasks in 3 groups.
- `DATA.payroll`: the 7 fortnightly changes, with numeric `payFrom: 68000` and `payTo: 72500` on Aroha Ngata's row.
- `DATA.pricing`: min 50, max 500, default 146, tier threshold 250, GST rate 0.15, Core (`8` / `6`) and Plus (`12` / `9`).
- `DATA.faq`: the 5 questions and answers.

### Invariants that are always true

1. **Leave taken equals weekdays less public holidays on weekdays**: `calcLeave(start, end)` iterates calendar days in UTC, counts Monday to Friday days (`weekdays`), subtracts every entry in `DATA.publicHolidays` matching one of those weekdays, and outputs `leaveTaken = weekdays - skipped.length`. For `2026-12-21` to `2027-01-08`: `15 - 4 = 11 days`.
2. **Balance after equals balance less leave taken**: `balanceAfter = round1(balance - leaveTaken)`. For Hannah Kirk: `14.5 - 11 = 3.5 days`.
3. **Pricing equals the first 250 people at the first rate plus the rest at the second**: `tier1 = min(n, 250)`, `tier2 = max(0, n - 250)`, `subtotal = tier1 * first250 + tier2 * after250`. At 146: Core `NZ$1,168`, Plus `NZ$1,752`. At 300: Core `NZ$2,300`, Plus `NZ$3,450`.
4. **GST is 15% of the total**: `gst = round2(subtotal * 0.15)` and `withGst = subtotal + gst`. At 146: Core `NZ$1,343.20`, Plus `NZ$2,014.80`.
5. **Site counts equal the people at each site**: filter chip numbers are computed live by counting `DATA.people` (`All 8`, `Cuba Street 3`, `Seaview 3`, `Ponsonby 2`).
6. **Derived panel counts and deltas stay live**: pay-change difference (`+NZ$4,500`) and percentage (`6.6%`), onboarding completion (`4 of 11 done`, `36%`, group counts) and payroll checks (`4 of 7 checked`) are computed on every render.

## Responsive behaviour

Designed from 360px to 1440px+ with zero page-level horizontal overflow:

- **1440px**: 1200px container, 48px side padding, 120px section spacing. Top-aligned hero 5/7 split with 2 x 2 mosaic; 6-column wordmark row; feature tabs 5/7 copy row over `50fr 50fr` stretched photo-and-panel stage (with `44fr 56fr` side-by-side records list and detail, and full-height onboarding and payroll lists with no internal scrolling); 2-column pricing and unboxed quotes; sticky demo copy column.
- **1199px to 901px (including 1024px)**: tab stage stays side by side (`50fr 50fr`) while the records panel switches to its stacked list-above-detail layout inside the tile. At `1080px` and below, hero copy moves full width above the full-width 2 x 2 mosaic.
- **1024px and below**: 32px side padding, 80px section spacing, 64px quotes spacing. Wordmarks switch to 3 columns; the story keeps its 5 and 7 column split; compliance and FAQ stack cleanly; pricing cards and quotes stay 2 columns down to `700px`. Demo copy remains sticky at `1024px` and stacks at `1023px` and below.
- **900px and below (including 768px)**: header collapses to the menu button; tab copy row and tab stage stack with a `16:9` photo band above the full-width panel (where records list and detail sit side by side down to `700px`); the story photo becomes full column width at `4:3`; footer drops to 2 columns.
- **699px and below**: pricing plan cards, quotes and the records directory/detail split stack to 1 column.
- **640px and below (360px phone)**: 24px side padding, 64px section spacing, 48px quotes spacing, 64px header, H1 40px, H2 30px, body 16px. Hero mosaic shows only the check-in photo (`4:3`) and leave card (desk photo hidden). Tabs lay out as a 2 x 2 grid; tab photographs crop to `4:3`; records detail stays in 2 columns; wordmarks sit in 2 columns; demo form fields stack in 1 column.

## Accessibility

- `lang="en-NZ"`, `<title>`, meta description, semantic landmarks (`header`, `nav`, `main`, `footer`), one `<h1>`, and a skip link as the first focusable element.
- Every interactive control works by mouse and keyboard alone with a visible `2px` focus ring (`--accent` on light surfaces, `--focus-on-ink` inside the dark footer). Interactive list rows use inset focus offsets so rings are never clipped, and re-rendered lists restore focus to the active control.
- Proper ARIA patterns: tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, roving `tabindex`, arrow/Home/End keys), toggle chips (`aria-pressed`), accordion triggers (`aria-expanded`, `aria-controls`), form validation (`aria-invalid`, `aria-describedby`), disabled send button explanation (`aria-describedby`), and polite live regions (`aria-live="polite"`) for status updates, totals and readiness messages.
- Zero text placed on photographs; every text pair meets WCAG AA (most exceed AAA) and control edges meet 3:1 non-text contrast.

## Do and don't

- **Do** keep `straw` as a surface tile behind white product panels and `ink` as the primary button colour.
- **Do** compute every displayed count, total, balance, difference and percentage from `DATA`, and always pair key figures with a `working-line`.
- **Do** set every live or calculated number in Radio Canada (never Radio Canada Big) with `tabular-nums`.
- **Do** preserve the CC BY 2.0 attribution line in the footer whenever the WOCinTech Chat photographs are used.
- **Don't** put text, badges or floating chips on top of photographs.
- **Don't** use em dashes, exclamation marks, all-caps UI labels, emoji, illustrations, gradients, glass effects or invented certification badges.
- **Don't** claim Tussock runs payroll; keep the payroll hand-off distinction plain.

## Tells table

| Tell | What we do instead |
|---|---|
| Dark hero, gradient blob, glow, glass | Warm off-white ground, real photographs |
| Three identical icon cards | Four tabs, each a working product panel beside a photograph |
| Invented certification badges | Plain text rows; "SOC 2 Type II report available on request" as text |
| "Trusted by 10,000+ HR leaders" with an avatar stack | One count with its scope, wordmarks set in type |
| Giant stat numerals | Figures at 32px inside sentences that name their basis |
| Highlighter or scribble under headline words | Plain type |
| Floating chips over a photograph | The product card is a cell of the mosaic |
| Testimonial carousel or boxed avatar cards | Two unboxed quotes with a 2px accent left rule, and one customer story |
| Pill gradient buttons | Ink buttons, 8px radius |
| Emoji, sparkles, "AI-powered" | None |
