---
version: alpha
name: Apparel Store (Sable & Rye)
description: A quiet, premium storefront home page for a small clothing label. Warm off-white ground, near-black ink, one clay accent, a light serif for headlines and a neutral grotesque for everything you click. The photographs carry the colour.

colors:
  ground: "#F2EEE7"
  on-ground: "#1E1C19"
  surface: "#FBFAF7"
  on-surface: "#1E1C19"
  tile: "#E8E3DA"
  on-tile: "#1E1C19"
  oat: "#E4DCCF"
  on-oat: "#1E1C19"
  ink: "#1E1C19"
  on-ink: "#FBFAF7"
  ink-hover: "#3A3631"
  muted: "#5C564D"
  faint: "#6B655B"
  oat-muted: "#4F4A42"
  accent: "#8A4A2D"
  on-accent: "#FBFAF7"
  error: "#8A2D1F"
  field-border: "#7D766B"
  hairline: "rgb(30 28 25 / 0.12)"
  rule: "rgb(30 28 25 / 0.22)"
  scrim: "rgb(30 28 25 / 0.36)"

typography:
  display:
    fontFamily: "Newsreader, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(46px, 6.2vw, 84px)"
    fontWeight: 350
    lineHeight: 1.0
    letterSpacing: -0.025em
  headline:
    fontFamily: "Newsreader, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(32px, 3.4vw, 46px)"
    fontWeight: 380
    lineHeight: 1.08
    letterSpacing: -0.018em
  title:
    fontFamily: "Newsreader, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  logo:
    fontFamily: "Newsreader, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.01em
  lead:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.14em
    textTransform: uppercase

rounded:
  none: 0px
  sm: 2px
  md: 4px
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
  section: 120px
  section-tablet: 96px
  section-mobile: 72px
  gutter: "clamp(20px, 5vw, 72px)"
  grid-gap: 20px
  grid-gap-mobile: 12px

layout:
  max-width: 1440px
  content-width: 1296px
  header-height: 72px
  header-height-mobile: 64px
  bar-height: 36px
  product-grid-columns: 4
  product-grid-columns-tablet: 3
  product-grid-columns-mobile: 2
  breakpoint-nav: 1023px
  breakpoint-hero-stack: 899px
  breakpoint-mobile: 767px
  product-ratio: "4 / 5"
  lookbook-ratio: "3 / 4"
  editorial-ratio: "1 / 1"

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 320ms
  reveal: 560ms
  reveal-distance: 16px
  photo-grade: "saturate(0.92) contrast(0.97) sepia(0.04)"

components:
  announcement-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    height: "{layout.bar-height}"
    fontSize: 12px
  header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.on-ground}"
    height: "{layout.header-height}"
    borderColor: "{colors.hairline}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    height: 48px
    paddingInline: 26px
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    height: 48px
  text-link:
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    typography: "{typography.ui}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.field-border}"
    rounded: "{rounded.sm}"
    height: 44px
  filter-chip:
    borderColor: "{colors.hairline}"
    rounded: "{rounded.full}"
    height: 36px
    fontSize: 13px
  filter-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  product-tile:
    backgroundColor: "{colors.tile}"
    ratio: "{layout.product-ratio}"
    rounded: "{rounded.none}"
    nameTypography: "{typography.ui}"
  quick-add-bar:
    backgroundColor: "rgb(251 250 247 / 0.95)"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  swatch:
    size: 12px
    rounded: "{rounded.full}"
  drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    width: 440px
    backdrop: "{colors.scrim}"
  quick-view:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    width: 960px
  size-option:
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sm}"
    height: 40px
    minWidth: 48px
  size-option-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  newsletter-band:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.on-oat}"
  editorial-band:
    backgroundColor: "{colors.surface}"
    labelColor: "{colors.accent}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 3px
---

# Apparel Store (Sable & Rye)

## Overview

A storefront home page for Sable & Rye, an invented label that makes shirting, knitwear and leather goods in small runs and repairs them free. The page is built the way good independent fashion stores are built: big photographs, small type, a lot of ground around both, and almost no colour that is not in a photograph.

Order of the page: a one-line announcement bar, a sticky header with the wordmark centred, a hero where the photograph dissolves into the ground behind a short serif headline, a category row, the product grid with filters and sort, an editorial band about one cloth, a lookbook strip, a newsletter band, and a full footer that ends with the wordmark set very large and very pale.

The point of view: the clothes are the colour. Interface chrome stays warm grey and near black so a rust blouse or a tan derby reads as the brightest thing on screen.

## Colors

- **Ground `#F2EEE7`** is the page. It is warm, close to unbleached cotton, so white product photographs read as lit rather than as holes in the page.
- **Surface `#FBFAF7`** lifts the editorial band, drawers, the quick view and chips that sit on photographs.
- **Tile `#E8E3DA`** sits behind every photograph while it loads, and stays visible at the edges of transparent or light shots.
- **Oat `#E4DCCF`** is the newsletter band. Text on it uses **oat-muted `#4F4A42`**, which keeps 6.46:1.
- **Ink `#1E1C19`** is headings, body, the announcement bar and the primary button. **Muted `#5C564D`** is for secondary copy and meta; **faint `#6B655B`** is for placeholders only.
- **Accent `#8A4A2D` (clay)** is the single accent. It appears in two places: the small label above editorial copy, and the focus ring. Do not spread it to buttons, prices or badges; that is what keeps it meaningful.
- **Error `#8A2D1F`** for form and size errors. It is close to the accent on purpose so the page never gets a second loud colour.
- Lines: **hairline** at 12% ink for dividers, **rule** at 22% ink for secondary button borders and link underlines, **field-border `#7D766B`** for inputs (3.30:1 on oat, 4.30:1 on surface).

Every text pair and how it measures is in Accessibility.

## Typography

Two families from Google Fonts, one `<link>`:

- **Newsreader** (variable, optical size axis) for the display headline, section headings, product names in the quick view and the wordmark. Weight 350 to 400; never bold. Optical size is set to 60 to 72 on large sizes so the serif tightens.
- **Hanken Grotesk** at 400 to 600 for everything you read in passing or click: navigation, product names in tiles, prices, buttons, forms.

Scale: display `clamp(46px, 6.2vw, 84px)` at line height 1.0 and -0.025em; headline `clamp(32px, 3.4vw, 46px)`; title 24px; lead 17/1.65; body 16/24; UI 14px 500; small 13px; labels 11px 500 uppercase at +0.14em.

Rules: headings are sentence case. Labels are the only uppercase text. Prices use tabular figures so columns of prices line up in the bag.

## Layout

- Container max 1440px with a fluid gutter that reaches 72px, so the content column is 1296px at desktop widths.
- Sections are 120px apart on desktop, 96px on tablet, 72px on mobile.
- The hero is full width and as tall as the viewport allows (600 to 820px). The photograph fills the right side from `max(30%, gutter + 380px)` and fades in from the left through a CSS mask, so the copy sits on plain ground. Below 900px the photograph stacks on top at 4:3 and the copy follows.
- Product grid: 4 columns, 3 under 1024px, 2 under 768px. Gaps are 20px across and 44px down so each name and price belongs clearly to its photo.
- Category list: four full-width ruled rows (number, serif name at 30 to 46px, one line of description, piece count, arrow). No photographs, so nothing on the page repeats an image. Under 768px the description drops under the name and the arrow goes.
- Editorial: 7 to 5 split with a square photograph left and copy right; stacks under 900px.
- Lookbook: 4 columns on desktop; a horizontal scroll-snap strip with arrow buttons under 1024px.

## Elevation & Depth

Flat. No shadows on cards or tiles. Depth comes from three things only: the surface colour stepping up from the ground, the scrim behind open drawers and dialogs (36% ink), and the image zoom on hover (scale 1.03 to 1.04 over 900ms). The header gains a hairline once the page scrolls past 40px.

## Shapes

Photographs are square cornered. Buttons, inputs, size options and badges use a 2px radius, which reads as square at a glance but avoids the sharp edge. Filter chips, swatches and icon buttons are fully round. The quick view dialog takes 4px.

## Components

- **Announcement bar**: ink band, 12px text, two messages separated by a dot; the second hides on mobile.
- **Header**: links left, wordmark centred, search, account and bag right. The bag shows a count pill. Under 1024px the links collapse into a menu button that opens a left drawer.
- **Hero**: label, display headline, lead, one primary button, and a short note set after a 28px rule. A caption chip names the photograph.
- **Category row**: a ruled text row: index number, serif name, a one-line description, piece count and an arrow. Hover slides the name 8px and darkens the description. Clicking filters the grid.
- **Product tile**: 4:5 photograph on tile colour, optional badge (New, Back in stock), name and price on one line, colour name below, swatch dots with the current colour ringed.
- **Quick add bar**: slides up 8px over the bottom of the photo on hover or keyboard focus. Sized items list their sizes as buttons; one-size items get a single Add to bag button. On touch screens it is replaced by a round plus button that opens the quick view.
- **Filter chips and sort**: chips are toggle buttons with `aria-pressed`; sort is a native select. A live count reads the number of pieces shown.
- **Quick view**: a native `<dialog>` with the photograph left, name, price, description, colour, size radios, an error line, Add to bag, and two disclosure rows.
- **Bag drawer**: right drawer with a free delivery progress line (threshold €150), line items with quantity steppers and Remove, subtotal, VAT note, Checkout and Continue shopping. Empty state offers a way back.
- **Editorial band**: accent label, headline, two short paragraphs, a spec list with hairlines, a secondary button and a text link.
- **Lookbook card**: 3:4 photograph, look number label, a one-line outfit, Shop the look link.
- **Newsletter**: oat band, headline and promise left, email field and button right, status line and a privacy note.
- **Footer**: brand blurb with studio hours, four link columns, legal links, a ship-to region select, and the oversized pale wordmark.

## Imagery

Fourteen photographs, all real, all CC0. Full credits in `PHOTOS.md`.

Shot list, and what to shoot when you replace them:

| Slot | File | Shot |
|---|---|---|
| Hero | `photo-hero.webp` | A rail of garments against a pale wall, light from the left, lots of empty wall above. Landscape, at least 2000px wide if you have it. Keep the left third quiet so the mask fade has nothing to cut through. |
| Products (8) | `photo-shirt`, `photo-rollneck`, `photo-derby`, `photo-tophandle`, `photo-holdall`, `photo-watch-maple`, `photo-watch-day`, `photo-hat` | 4:5 portrait, product filling about 70% of the frame. Ideally one background for all eight: a warm off-white sweep or the same table. |
| Editorial | `photo-cloth.webp` | The cloth or the maker. Square. A still life with space above it works because the copy column is tall. |
| Lookbook (4) | `photo-look-coat`, `photo-look-stool`, `photo-look-knit`, `photo-look-walk` | 3:4 portrait, worn outfits in daylight against pale walls. Mix full figures with one close detail. |

How to replace: export WebP at quality about 78, longest edge 1600px (2000 for the hero), under 220 KB each. Keep the file names or update the `src`, `width` and `height` in `index.html` and the `PRODUCTS` object in the script. Write new alt text that says what is in the frame, not what it is for. Every photograph gets the shared grade `saturate(0.92) contrast(0.97) sepia(0.04)` through the `.photo` class; that grade is what pulls photos from different sources toward one shoot, so keep it or tune it in one place.

## Do's and Don'ts

- Do let the photographs be the only saturated colour on the page.
- Do keep one primary button per view. Everything else is secondary or a text link.
- Do keep prices in plain figures with the euro sign before the number.
- Don't add a second accent colour, gradients, or coloured section backgrounds beyond surface and oat.
- Don't put text directly on a photograph. Captions and badges sit on an opaque or 88 to 95% opaque chip.
- Don't use drop shadows on tiles or rounded photo corners.
- Don't add carousels with autoplay. The lookbook scrolls only when asked.

## Iconography

Lucide icons (ISC licence), inline SVG symbols at 20px with a 1.5 stroke, round caps and joins: search, user, shopping bag, menu, x, plus, minus, arrow right, chevrons left and right. Icons always sit next to a text label or carry an `aria-label`.

## Tone & Voice

Plain, specific, a little dry. Short sentences with real numbers in them (340 g per metre, fourteen farms, 600 metres a run). Promises are concrete ("repaired free for as long as you own them") and never superlative. Buttons say exactly what happens: Shop the autumn edit, Add to bag, Subscribe. No exclamation marks.

## Responsive Behavior

- 1440 and up: as described in Layout.
- 1024 to 1120: footer brand row spans the top, link columns below.
- Under 1024: header links move into a left drawer; grid goes to 3 columns; lookbook becomes a scroll-snap strip with arrow buttons.
- Under 900: hero stacks (photo 4:3 on top, copy below); editorial stacks.
- Under 768: product grid 2 columns with 12px gaps; filter chips scroll sideways in one row; sort sits under them; newsletter field and button stack; quick view stacks.
- Under 420: account icon hides (it stays in the menu); prices drop under product names.
- `hover: none`: the hover quick add bar is replaced by a plus button that opens the quick view.

Tested at 360, 768, 1024 and 1440 with no horizontal overflow.

## Accessibility

- Landmarks: header, nav, main, footer; one h1; a skip link as the first tab stop.
- Drawers, search and quick view are native `<dialog>` elements opened with `showModal()`, so focus moves in, stays in, and Escape closes them. Focus returns to the control that opened them. A click on the backdrop also closes.
- Quick add size buttons carry full labels ("Add Oxford shirt, size M"). Additions and removals are announced through a polite live region. The bag button's label includes the item count.
- Size choice in the quick view is a fieldset of radios, so arrow keys work; submitting without a size shows an error in an alert region.
- Focus ring: 2px clay outline, 3px offset, on every interactive element.
- Reduced motion: scroll reveals are not set up at all, transitions and animations drop to 1ms, smooth scrolling is off.

Measured contrast (WCAG 2.x):

| Pair | Ratio |
|---|---|
| ink on ground | 14.70:1 |
| ink on surface | 16.29:1 |
| muted on ground | 6.28:1 |
| muted on surface | 6.95:1 |
| faint on ground | 4.99:1 |
| faint on surface (placeholder) | 5.53:1 |
| accent on surface (editorial label) | 6.49:1 |
| on-ink on ink (bar, primary button) | 16.29:1 |
| on-ink on ink-hover | 11.48:1 |
| oat-muted on oat | 6.46:1 |
| ink on oat | 12.50:1 |
| error on oat / on surface | 6.24:1 / 8.13:1 |
| field-border on surface / on oat (non-text, 3:1) | 4.30:1 / 3.30:1 |
| accent focus ring on ground / surface (non-text) | 5.86:1 / 6.49:1 |
| muted on quick add bar over a black photo (worst case) | 6.24:1 |
| muted hero caption chip over a black photo (worst case) | 4.77:1 |

## Adaptation boundaries

Safe to change: the brand name, copy, prices and currency (the `Intl.NumberFormat` call sets the format), the product list, photographs, the free delivery threshold (`FREE_SHIPPING`), the accent hue (keep it dark enough for 4.5:1 on surface), and the two font families as long as one is a light serif and one a neutral grotesque.

Keep: the warm neutral ground with photographs as the only strong colour, square photo corners, one primary button per view, the 4:5 product ratio across every tile, labels as the only uppercase text, and native dialogs for anything that opens.

This is a home page. Product detail, collection and checkout pages are not included; the quick view and bag drawer show their visual language.
