---
version: alpha
name: Coffee Subscription Store (Brimwell Coffee)
description: A bright direct-to-consumer subscription store for a small coffee roastery. White ground, one friendly geometric sans, near-black ink and a single cobalt accent for buttons, selected states and one tinted panel. A working plan builder sits at the centre of the page, with daylight coffee photography around it.

colors:
  ground: "#FFFFFF"
  on-ground: "#101322"
  surface: "#F5F6F8"
  on-surface: "#101322"
  tint: "#ECEFFE"
  on-tint: "#101322"
  ink: "#101322"
  on-ink: "#FFFFFF"
  ink-hover: "#262A3D"
  muted: "#4A4F63"
  faint: "#61677C"
  accent: "#2443E6"
  accent-hover: "#1A34C4"
  accent-ink: "#1D37C9"
  on-accent: "#FFFFFF"
  accent-soft: "#9FB0FF"
  hairline: "rgb(16 19 34 / 0.10)"
  rule: "rgb(16 19 34 / 0.18)"
  field-border: "#878DA0"
  error: "#B4232B"
  positive: "#13724A"
  scrim: "rgb(16 19 34 / 0.40)"
  plate: "rgb(255 255 255 / 0.94)"
  glass: "rgb(255 255 255 / 0.92)"
  roast-1: "#C9A27A"
  roast-2: "#9C6B43"
  roast-3: "#6B4428"
  roast-4: "#432816"
  roast-off: "#E3E5EB"

typography:
  display:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.4vw, 76px)"
    fontWeight: 550
    lineHeight: 1.02
    letterSpacing: -0.035em
  headline:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 52px)"
    fontWeight: 550
    lineHeight: 1.06
    letterSpacing: -0.03em
  title:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.012em
  lead:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
  small:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  logo:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.04em
  price:
    fontFamily: "Figtree, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.035em
    fontVariantNumeric: tabular-nums

rounded:
  sm: 8px
  md: 12px
  card: 16px
  lg: 24px
  xl: 32px
  full: 999px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 24px
  s-6: 32px
  s-7: 48px
  s-8: 64px
  s-9: 96px
  section: 128px
  section-tablet: 96px
  section-mobile: 72px
  gutter: "clamp(20px, 5vw, 72px)"

layout:
  content-width: 1296px
  header-height: 72px
  header-height-mobile: 64px
  bar-height: 40px
  hero-split: "5fr 7fr"
  hero-photo-ratio: "16 / 15"
  builder-split: "7fr 5fr"
  product-columns: 4
  product-columns-tablet: 2
  product-columns-mobile: 1
  product-ratio: "4 / 5"
  product-ratio-tablet: "4 / 3"
  farm-ratio: "4 / 5"
  breakpoint-builder-stack: 1100px
  breakpoint-nav: 1023px
  breakpoint-mobile: 767px

elevation:
  shadow-float: "0 1px 2px rgb(16 19 34 / 0.06), 0 12px 32px -8px rgb(16 19 34 / 0.18)"
  shadow-card: "0 1px 2px rgb(16 19 34 / 0.05), 0 4px 16px -6px rgb(16 19 34 / 0.10)"
  shadow-bar: "0 -8px 24px -12px rgb(16 19 34 / 0.18)"

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 280ms
  reveal: 520ms
  reveal-distance: 16px
  photo-grade: "saturate(1.04) contrast(1.02)"

components:
  announcement-bar:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-tint}"
    emphasisColor: "{colors.accent-ink}"
    height: "{layout.bar-height}"
    fontSize: 13px
  header:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    navColor: "{colors.muted}"
    height: "{layout.header-height}"
    borderColor: "{colors.hairline}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    height: 48px
    paddingInline: 24px
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
    height: 48px
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.full}"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-small:
    height: 40px
    paddingInline: 18px
    fontSize: 14px
  text-link:
    textColor: "{colors.accent-ink}"
    typography: "{typography.ui}"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field-border}"
    placeholderColor: "{colors.faint}"
    rounded: "{rounded.full}"
    height: 48px
  option-card:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.card}"
    padding: 16px
  option-card-selected:
    borderColor: "{colors.accent}"
    ringWidth: 2px
    checkColor: "{colors.accent}"
  option-chip:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
    height: 40px
  option-chip-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  builder-step:
    backgroundColor: "{colors.ground}"
    sectionColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 28px
  plan-summary:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.lg}"
    shadow: "{elevation.shadow-card}"
    priceTypography: "{typography.price}"
  first-box-row:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
  pill-tint:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.full}"
    height: 24px
    fontSize: 12px
  product-card:
    photoRatio: "{layout.product-ratio}"
    photoRounded: "{rounded.card}"
    photoBackground: "{colors.surface}"
    noteChipBackground: "{colors.surface}"
  photo-chip:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    fontSize: 12px
  roast-meter:
    segments: 4
    segmentSize: "14px x 6px"
    offColor: "{colors.roast-off}"
  floating-card:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.card}"
    shadow: "{elevation.shadow-float}"
  review-card:
    borderColor: "{colors.hairline}"
    rounded: "{rounded.lg}"
    padding: 28px
    starColor: "{colors.accent}"
  rating-bar:
    trackColor: "{colors.surface}"
    fillColor: "{colors.accent}"
    height: 8px
  compare-table:
    borderColor: "{colors.hairline}"
    headerBackground: "{colors.surface}"
    rounded: "{rounded.lg}"
    yesColor: "{colors.accent}"
    noColor: "{colors.faint}"
  faq-item:
    borderColor: "{colors.hairline}"
    toggleBackground: "{colors.surface}"
    toggleOpenBackground: "{colors.accent}"
  closing-panel:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-tint}"
    rounded: "{rounded.xl}"
  drawer:
    backgroundColor: "{colors.ground}"
    width: 440px
    backdrop: "{colors.scrim}"
  plan-bar:
    backgroundColor: "{colors.ground}"
    shadow: "{elevation.shadow-bar}"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    iconColor: "{colors.accent-soft}"
    rounded: "{rounded.full}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 3px
---

# Coffee Subscription Store (Brimwell Coffee)

## Overview

A home page for Brimwell Coffee, an invented four-person roastery in Providence that roasts to order on Tuesdays and Fridays and sells mostly by subscription. It is built the way the better direct-to-consumer brands build a subscription page: a confident headline next to one big daylight photograph, then a plan builder that does real maths, then the proof (coffees, process, sourcing, reviews, a fair comparison, questions) and a closing offer.

Order of the page: a tinted announcement bar, a sticky header, the hero with a floating "your next box" card, a row of press wordmarks, the plan builder with a sticky summary, four coffee cards, how it works in three steps, a sourcing story with a farm photograph and four numbers, reviews with a rating breakdown, a comparison table against the supermarket, an FAQ accordion, a closing panel on the tint, and a footer with a newsletter field. A native dialog drawer shows the plan as built.

The point of view: bright, friendly and exact. Coffee brands usually reach for brown, cream and a serif. This one stays on white with one cobalt accent so the coffee in the photographs is the only warm colour on screen, and every claim comes with a number.

## Colors

- **Ground `#FFFFFF`** is the page and every card that sits on the builder section.
- **Surface `#F5F6F8`** is the builder section, photo placeholders, tasting-note chips, the FAQ toggle and the comparison table header.
- **Tint `#ECEFFE`** is the one tinted panel family: the announcement bar, the closing panel, and small pills (first box row, free shipping, most picked). Text on it is ink or **accent-ink**.
- **Ink `#101322`** is headings, body and the dark newsletter button. **Muted `#4A4F63`** is secondary copy; **faint `#61677C`** is placeholders, press wordmarks and the comparison "no" icon.
- **Accent `#2443E6` (cobalt)** is the single accent. It marks what you can press or have chosen: primary buttons, selected options and chips, the check on a chosen card, stars, rating bars, the open FAQ toggle, and the focus ring. **Accent-hover `#1A34C4`** is its hover. **Accent-ink `#1D37C9`** is the same hue a step darker for small text on the tint.
- **Accent-soft `#9FB0FF`** appears once, as the icon colour inside the dark toast.
- **Positive `#13724A`** marks "Subscriber" on reviews and the reassurance shield; **error `#B4232B`** is for form errors.
- **Roast meter** colours (`roast-1` to `roast-4`, off `#E3E5EB`) are taken from the beans themselves and appear only in the four-segment roast scale. They are never used for text or fills larger than a 14 x 6px segment.
- Lines: **hairline** 10% ink, **rule** 18% ink for secondary button borders and chips, **field-border `#878DA0`** for the email field (3.31:1 on white).
- **Plate** (white at 94%) is the chip behind any text on a photograph; **glass** (white at 92% with a blur) is the sticky header.

Do not use the accent on ink or on photographs: cobalt on ink is only 2.65:1.

## Typography

One family from Google Fonts, one `<link>`: **Figtree** at 400, 500, 550, 600 and 700. It is a geometric sans with round, open letters, so it reads friendly without being childish, and it holds up at 76px with tight tracking.

Scale: display `clamp(44px, 5.4vw, 76px)` at 550, line height 1.02, -0.035em; headline `clamp(34px, 3.6vw, 52px)` at 550; title 22px 600; lead 19px (17px on phones) at 1.6; body 16/1.55; UI 15px 600 for buttons and links; small 14px; label 13px 600. The plan price is 44px 600 with tabular figures. The wordmark is set lowercase in 700 at -0.04em beside a round cobalt cup mark.

Rules: sentence case everywhere, no uppercase labels except two of the invented press wordmarks. Headings use `text-wrap: balance`. Every price and count uses tabular figures.

## Layout

- Content column 1296px with a fluid gutter that reaches 72px. Sections are 128px apart on desktop, 96px under 1024px and 72px under 768px.
- Section heads are a 7 to 5 split: eyebrow and headline left, lead right, aligned to the baseline. They stack under 900px.
- Hero: 5 to 7 split, copy left, photograph right at 16:15 with a 24px radius. The "your next box" card overlaps the photo's lower left edge by 40px. Under 1024px the photo stacks below the copy at 4:3; under 768px it goes square and the card sits under it, overlapping by 56px.
- Builder: four step cards (7 columns) beside a sticky summary (5 columns). Under 1100px the summary drops below the steps and a fixed bottom bar with the price and a Review plan button takes over.
- Product cards: 4 columns, 2 under 1100px with a 4:3 photo, 1 under 560px.
- How it works: 3 columns joined by a hairline through the step numbers; stacks under 900px.
- Sourcing: 6 to 6 split, a 4:5 farm photo with a drying-bed inset breaking its lower right edge.
- Reviews, comparison and FAQ: 4 to 8 split with the heading and summary in the narrow column.

## Elevation & Depth

Mostly flat. Three shadows, all tokens: **shadow-float** for things that float over a photograph (the next box card, the drying inset), **shadow-card** for the plan summary and the small vignette cards, and **shadow-bar** for the mobile plan bar. Everything else separates by colour step (white on surface) or a hairline. Dialogs dim the page with a 40% ink scrim. Product photos zoom to 1.04 over 900ms on hover.

## Shapes

Soft and round, to match the type. Pill buttons, pill chips, pill inputs. 16px on option cards, product photos and floating cards; 24px on builder steps, the summary, review cards, the hero photo and the comparison table; 32px on the closing panel. Small icon tiles take 12px.

## Components

- **Announcement bar**: tint band, 13px, two messages with a dot between; the second hides on phones.
- **Header**: lowercase wordmark, five links, Log in, a "Your plan" button with a count pill that opens the drawer, and a primary Build your plan button. Under 1024px links collapse into a right-hand menu dialog; under 480px the plan button shows only its icon and count (the label stays for screen readers).
- **Hero**: a status chip naming the next roast date (computed live), display headline, lead, primary and secondary buttons, three checked reassurances, and a rating line. A plate chip on the photo says the roast date is printed on every bag.
- **Next box card**: white floating card with the coffee, the plan in one line and a three-step tracker (ordered, roasted, at your door) whose dates come from the same roast calendar.
- **Plan builder**: four fieldsets of real radios. Coffee and frequency use option cards with a round check; bag size uses compact option cards; grind uses pill chips with a help line that changes per grind. Arrow keys move within each group.
- **Plan summary**: the four choices as a definition list, the price per delivery in 44px, a tinted first-box row with the old price struck through, per cup and per month tiles, a full-width primary button, a cancellation promise and the live roast and arrival dates.
- **Product card**: 4:5 photo on surface with a plate badge carrying the roast meter, name and price on one line, origin line, tasting-note chips, a footer with best use and roast date, and an Add to plan button that becomes "In your plan" (`aria-pressed`) and opens the drawer.
- **How it works**: numbered circles on a hairline, each with a vignette: mini builder chips, a roast photo with a caption chip, and a shipment timeline.
- **Sourcing**: eyebrow, headline, two paragraphs and a 2 x 2 grid of numbers in a ruled definition list.
- **Reviews**: a sticky rating block (4.8, stars, a five-row distribution that adds up to 2,316) beside four review cards with a title, quote, portrait and the reviewer's plan.
- **Comparison table**: a real table with row headers. Under 640px each row restacks into two labelled columns so both sides stay visible.
- **FAQ**: buttons with `aria-expanded` controlling regions; the toggle turns cobalt with a minus when open.
- **Closing panel**: tint, headline, lead, two buttons, the next roast date, and a photograph inside the panel.
- **Footer**: wordmark and blurb, a newsletter field with inline validation, three link columns, legal row.
- **Plan drawer**: right-hand native dialog with the line item, delivery, roast and arrival dates, first box total with the discount, then the ongoing price and a monthly estimate.
- **Toast**: ink pill at the bottom centre that confirms an add.

## Imagery

Thirteen photographs: nine of coffee and four small portraits. All are real, all CC0 or public domain except one CC BY 1.0 farm photo. Full credits in `PHOTOS.md`.

| Slot | File | Shot |
|---|---|---|
| Hero | `photo-hero.webp` | Pour-over from directly above in daylight on a pale table: kettle, glass dripper, a jar of beans, white cups. Keep the brightest, emptiest area on the right so chips can sit there. At least 1400px wide. |
| Coffee cards (4) | `photo-kiruga`, `photo-mirlo`, `photo-cerrado`, `photo-choice` | 4:5 portrait, top-down, one cup or a cup of beans centred on a light ground. Each coffee gets a different serve (black, flat white, cappuccino, whole beans) so the row does not repeat. |
| Roast step | `photo-roast.webp` | Green and roasted beans side by side, flat lay. |
| Farm | `photo-farm.webp` | Picked cherries at the farm, outdoors, with sky. Portrait 4:5. No recognisable faces. |
| Drying inset | `photo-drying.webp` | Beans on raised drying beds, close. |
| Closing | `photo-closing.webp` | Hands holding a cup, close, calm. Landscape 5:4. |
| Portraits (4) | `photo-face-*.webp` | Head and shoulders, plain background, looking at the camera, 192px square. |

How to replace: export WebP at quality 74 to 80, card photos 800 x 1000, the hero about 1360px wide, everything under 220 KB. Keep the file names or update `src`, `width` and `height` in `index.html`. The shared grade `saturate(1.04) contrast(1.02)` is applied through `.photo-frame img`; tune it in the token, not per image. Reject any photo with a visible brand logo on a cup, bag or machine rather than editing the logo out.

## Do's and Don'ts

- Do keep cobalt for what you can press or have chosen. If it is not interactive or selected, it is ink or muted.
- Do keep the coffee photographs as the only warm colour on the page.
- Do show the maths: price per delivery, per cup, per month, and the first box saving, all from the same numbers.
- Do keep every text-on-photo element on a plate chip.
- Don't add brown, cream or a serif to make it "feel like coffee". The white and cobalt are the point of difference.
- Don't add a second accent or gradients. The roast meter colours stay inside the meter.
- Don't use a fake countdown or invented scarcity. The roast date is real and computed.
- Don't put cobalt on ink or on a photograph.

## Iconography

Lucide icons (ISC licence), inline SVG symbols at 20px (16px small) with a 1.75 stroke, round caps and joins: check, x, menu, arrow right, box, truck, calendar, flame, info, shield, bean and a filled star. Icons sit next to text or carry `aria-hidden` with a labelled parent.

## Tone & Voice

Warm, plain and specific. Numbers instead of adjectives: two roast days, 12 kilo batches, 15 g a cup, $4.60 a pound at the farm gate, fourteen days on the beds. Honest where it costs something ("A supermarket bag can cost less per cup"). Buttons say what happens: Build your plan, Add to plan, Review my plan. No exclamation marks.

## Responsive Behavior

- 1440 and up: as in Layout. Tested to 1920.
- Under 1100: builder stacks, the summary moves below, the fixed plan bar appears while the builder is in view; product grid goes to 2 columns with 4:3 photos.
- Under 1024: header links move into a menu dialog; hero stacks; sourcing, reviews, comparison and FAQ stack to one column.
- Under 900: how it works stacks; section heads stack.
- Under 768: hero photo goes square and the next box card sits under it; hero buttons go full width; press wordmarks wrap under their label.
- Under 640: coffee and frequency options go to one column; the comparison table restacks into labelled pairs.
- Under 480: the header plan button shrinks to icon and count.

Tested at 360, 768, 1024, 1440 and 1920 with no horizontal overflow.

## Accessibility

- Landmarks: header, two navs, main, footer; one h1; a skip link as the first tab stop.
- The builder is four fieldsets of native radios with legends; selected state is never colour alone (a check appears and the border thickens).
- Prices update in a polite live region. The toast is a status region.
- Drawer and menu are native `<dialog>` elements opened with `showModal()`: focus moves in, Escape and the backdrop close them, and focus returns to the button that opened them.
- FAQ buttons use `aria-expanded` and `aria-controls`; the comparison table has row and column headers and stays a table on phones.
- The newsletter field validates on submit and announces the result; invalid input sets `aria-invalid`.
- Focus ring: 2px cobalt outline with a 3px offset on every control, including hidden radios (drawn on their visible card).
- Reduced motion: reveals are not set up at all, transitions drop to 1ms and smooth scrolling is off.

Measured contrast (WCAG 2.x):

| Pair | Ratio |
|---|---|
| ink on ground / surface / tint | 18.45 / 17.06 / 16.12 |
| muted on ground / surface / tint | 8.11 / 7.50 / 7.08 |
| faint on ground / surface / tint | 5.62 / 5.19 / 4.91 |
| on-accent on accent (primary button) | 6.95 |
| on-accent on accent-hover | 9.00 |
| accent on ground / surface / tint (links, selected text) | 6.95 / 6.43 / 6.07 |
| accent-ink on tint (pills, first box price) | 7.51 |
| on-ink on ink / ink-hover | 18.45 / 14.18 |
| positive on ground / surface | 5.94 / 5.50 |
| error on ground | 6.53 |
| field-border on ground / surface (non-text, 3:1) | 3.31 / 3.06 |
| accent-soft icon on ink (non-text) | 8.90 |
| ink on plate over a black pixel (worst case) | 16.19 |
| muted on plate over a black pixel (worst case) | 6.80 |
| accent on ink (do not use) | 2.65 |

## Adaptation boundaries

Safe to change: the brand, copy, coffees and prices (the `COFFEES`, `CUPS`, `FREQ_LABEL` and `FIRST_BOX_OFF` constants drive every number), roast days (the `nextRoast` function), the accent hue (keep white text at 4.5:1 or better on it), and the font, as long as it stays one friendly geometric sans.

Keep: the white ground with photographs as the only warm colour, one accent reserved for actions and selection, real radios in the builder, the summary and drawer reading from the same state, and plate chips under any text on a photo.

This is a home page. Checkout, account and product detail pages are not included; the drawer and summary show their visual language.
