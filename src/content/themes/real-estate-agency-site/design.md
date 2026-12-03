---
version: alpha
name: Real Estate Agency Site (Vang & Holm)
description: A home page for an independent estate agency in Copenhagen that sells and lets homes. White ground, deep navy ink, one brick red accent used sparingly, a single grotesque with character, 10 to 16px rounding, and real street and interior photographs. It should feel current and trustworthy, never luxurious.

colors:
  ground: "#FFFFFF"
  on-ground: "#0F1E33"
  mist: "#F3F5F8"
  on-mist: "#0F1E33"
  surface: "#FFFFFF"
  on-surface: "#0F1E33"
  ink: "#0F1E33"
  on-ink: "#FFFFFF"
  ink-hover: "#26385A"
  on-ink-muted: "#B9C3D3"
  muted: "#4A5870"
  faint: "#5E6A7E"
  accent: "#C73B23"
  on-accent: "#FFFFFF"
  positive: "#18704A"
  positive-tint: "#E7F2EC"
  on-positive-tint: "#0F4D33"
  pending: "#B7791F"
  field-border: "#7E899E"
  error: "#B42318"
  hairline: "rgb(15 30 51 / 0.10)"
  rule: "rgb(15 30 51 / 0.18)"
  chip-scrim: "rgb(255 255 255 / 0.94)"

typography:
  display:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(40px, 4.6vw, 66px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.035em
  headline:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 3.3vw, 46px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.03em
  title:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.015em
  stat:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.03em
  price:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  logo:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  lead:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4

rounded:
  sm: 8px
  md: 10px
  lg: 14px
  xl: 16px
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
  grid-gap: 24px

layout:
  max-width: 1296px
  header-height: 72px
  header-height-mobile: 64px
  listing-columns: 3
  listing-columns-tablet: 2
  listing-columns-mobile: 1
  breakpoint-wide: 1180px
  breakpoint-nav: 1023px
  breakpoint-search-stack: 899px
  breakpoint-mobile: 767px
  listing-ratio: "4 / 3"
  area-ratio: "4 / 5"
  agent-ratio: "4 / 5"
  hero-height: "clamp(420px, 40vw, 560px)"

elevation:
  shadow-float: "0 1px 2px rgb(15 30 51 / 0.06), 0 16px 40px -12px rgb(15 30 51 / 0.28)"
  shadow-card: "0 1px 2px rgb(15 30 51 / 0.05), 0 8px 24px -12px rgb(15 30 51 / 0.18)"

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  reveal: 520ms
  reveal-distance: 16px
  photo-grade: "saturate(0.94) contrast(1.02)"

components:
  header:
    backgroundColor: "rgb(255 255 255 / 0.96)"
    textColor: "{colors.ink}"
    height: "{layout.header-height}"
    borderColor: "{colors.hairline}"
  logo-mark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    size: 30px
    rounded: "{rounded.sm}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    height: 48px
    paddingInline: 22px
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.md}"
    height: 48px
  button-small:
    height: 40px
    paddingInline: 16px
    fontSize: 14px
  text-link:
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    typography: "{typography.ui}"
  segmented-control:
    backgroundColor: "{colors.mist}"
    selectedBackground: "{colors.surface}"
    textColor: "{colors.muted}"
    selectedTextColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 34px
  hero-search:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    shadow: "{elevation.shadow-float}"
    fieldBorder: "{colors.rule}"
    fieldHeight: 66px
  listing-card:
    ratio: "{layout.listing-ratio}"
    rounded: "{rounded.lg}"
    priceTypography: "{typography.price}"
    metaColor: "{colors.muted}"
  status-chip:
    backgroundColor: "{colors.chip-scrim}"
    textColor: "{colors.ink}"
    height: 28px
    rounded: "{rounded.full}"
  status-chip-new:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  save-button:
    backgroundColor: "{colors.chip-scrim}"
    iconColor: "{colors.ink}"
    savedColor: "{colors.accent}"
    size: 40px
    rounded: "{rounded.full}"
  filter-chip:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.rule}"
    height: 32px
    rounded: "{rounded.full}"
  photo-tag:
    backgroundColor: "{colors.chip-scrim}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  area-card:
    ratio: "{layout.area-ratio}"
    rounded: "{rounded.lg}"
  area-table:
    backgroundColor: "{colors.mist}"
    barColor: "{colors.ink}"
    trackColor: "{colors.rule}"
    rounded: "{rounded.lg}"
  fee-calculator:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    shadow: "{elevation.shadow-card}"
    keepBackground: "{colors.positive-tint}"
    keepText: "{colors.on-positive-tint}"
  step-number:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    size: 40px
    rounded: "{rounded.full}"
  agent-card:
    ratio: "{layout.agent-ratio}"
    rounded: "{rounded.lg}"
  quote-card:
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
  quote-featured:
    backgroundColor: "{colors.mist}"
    rounded: "{rounded.xl}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    placeholderColor: "{colors.faint}"
    borderColor: "{colors.field-border}"
    errorColor: "{colors.error}"
    rounded: "{rounded.md}"
    height: 44px
  choice-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  form-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    shadow: "{elevation.shadow-card}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    linkColor: "{colors.on-ink-muted}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 3px
---

# Real Estate Agency Site (Vang & Holm)

## Overview

A home page for Vang & Holm, an invented independent estate agency with two offices in Copenhagen. It sells flats and townhouses and lets flats for landlords. The page is built the way the better agency and listing templates are built: a short, confident headline, a big real photograph of a street with a search panel sitting on it, and then the listings straight away.

Order of the page: a sticky header (logo, five links, phone, a Saved counter and the Free valuation button), the hero with its search, the listings with views, sort, removable filter chips and a save heart on every card, neighbourhoods with photographs and the agency's own price per square metre, how selling works (one fixed fee, a calculator, four steps), three agents with direct phone and email, client quotes, the valuation form, and a navy footer with both offices and the opening hours.

The point of view: an agent you can check. Every claim on the page is a number (fee, days to offer, share of asking price achieved, homes sold this year), and every person has a direct line.

## Colors

- **Ground `#FFFFFF`** is the page and the surface of cards, panels and forms. White keeps photographs of white Scandinavian interiors looking lit, not grey.
- **Mist `#F3F5F8`** is a cool, very light blue grey for alternate sections (selling, valuation), the area table, the featured quote and the segmented controls. It is the only tinted ground.
- **Ink `#0F1E33`** is a deep navy, used for headings, body text, the primary button, step numbers, the area bars and the footer band. **Ink hover `#26385A`** is the button hover.
- **Muted `#4A5870`** is for leads and card meta. **Faint `#5E6A7E`** is for small labels, per square metre figures and placeholders. Both pass 4.5:1 on white and on mist.
- **Accent `#C73B23` (brick red)** is the single accent, taken from the brick in the street photographs. It appears in three places only: the "New this week" chip, a saved heart, and the Saved counter once it holds a home, plus the small dot before the hero label. Never on buttons, headings or prices.
- **Positive `#18704A`** marks good news: the live dot in the search, ticks in the valuation list, the alert confirmation. **Positive tint `#E7F2EC`** with **on-positive-tint `#0F4D33`** is the "You keep" row in the calculator and the success icon.
- **Pending `#B7791F`** is only the status dot on "Under offer". It is never text.
- **Error `#B42318`** for form errors.
- Lines: **hairline** (10% ink) for dividers, **rule** (18% ink) for secondary button borders, link underlines and table rows, **field-border `#7E899E`** for inputs (3.52:1 on white, 3.23:1 on mist).
- **Chip scrim** is white at 94%. Every label that sits on a photograph sits on it.

## Typography

One family from Google Fonts: **Schibsted Grotesk**, variable 400 to 700. It is a newspaper grotesque with a slightly squared, compact build, which reads as practical and local rather than as a tech startup. Fallbacks: Helvetica Neue, Arial, sans-serif.

Scale: display `clamp(40px, 4.6vw, 66px)` at 500, line height 1.04 and -0.035em; headline `clamp(32px, 3.3vw, 46px)` at 500; title 22px; stat figures 40px at 500; prices 21px at 600; lead 18/1.6; body 16/1.55; UI 15px at 500; small 14px; labels 13px at 500.

Rules: sentence case everywhere, no uppercase labels. Weights stay between 400 and 600; headings are 500, not bold. Figures are proportional (lining), not tabular: Schibsted's tabular figures put wide gaps around the thousands comma in prices. Prices are written "DKK 4,295,000" and rents "DKK 16,800 a month". Headings use `text-wrap: balance`, and the hero line break is placed by hand on wide screens so "to let" never splits.

## Layout

- Content column max 1296px with a fluid gutter up to 72px.
- Sections are 128px apart on desktop, 96px under 1024px, 72px under 768px. Selling and valuation sit on mist to break the long scroll into chapters.
- Hero: label, h1 and a short paragraph with a link share one row (h1 left, paragraph right). The photograph below is full content width, `clamp(420px, 40vw, 560px)` high with 16px corners, and the search panel overlaps its lower left edge. Under 900px the panel drops below the photograph and overlaps it by 64px.
- Listings: 3 columns, 2 under 1024px, 1 under 768px. Gaps are 48px down and 24px across.
- Neighbourhoods: three 4:5 photo cards and a fourth column with the area table. Under 1180px the table spans the full width under the cards.
- Selling: copy and three stats left, the calculator card right; four numbered steps below on a connecting line.
- Agents: three 4:5 portraits with name, record, role and two contact buttons.
- Quotes: a featured quote with a photograph on mist, beside two plain bordered quotes.
- Valuation: promise list left, form card right; they stack under 1024px.

## Elevation & Depth

Mostly flat. Two shadows only: **shadow-float** under the hero search panel (it floats over a photograph) and **shadow-card** under the calculator and the valuation form, the two places you work. Listing cards have no shadow; the photograph is the card. The header is white at 96% with a hairline.

## Shapes

Photographs take 14px corners (16px for the hero). Buttons, inputs, the segmented controls and choice buttons take 10px. Cards and forms take 16px. Chips, the save heart, step numbers and the avatar initials are fully round. Nothing is square cornered and nothing is pill shaped except chips.

## Motion

- Hover: listing and area photographs scale to 1.03 over 600ms; arrow links nudge 3px; the heart scales to 1.06.
- Scroll reveal: sections fade up 16px over 520ms with the shared ease. Reveals only apply under `.js-reveal`, which the script adds when IntersectionObserver exists and the visitor has not asked for reduced motion, so the page is complete without JavaScript.
- Reduced motion: no reveals, transitions and animations cut to 0.01ms, no smooth scrolling.

## Imagery

Fourteen photographs. The four street photographs are CC BY 2.0 by one photographer in one city; the rest are CC0. Full credits in `PHOTOS.md`, and the CC BY credit is in the footer.

Shot list, and what to shoot when you replace them:

| Slot | File | Shot |
|---|---|---|
| Hero | `photo-hero.webp` | A real residential street in your city on a clear day: a facade with balconies, some green, sky in the top right. Landscape, at least 1800px wide, cropped to about 2.3:1. Keep the lower left calm because the search panel sits there. |
| Listings (6) | `photo-home-norrebro`, `photo-home-osterbro`, `photo-home-valby`, `photo-home-orestad`, `photo-home-islands-brygge`, `photo-home-christianshavn` | 4:3 interiors in daylight, white walls, pale floors, eye height, no people. One room per home: the living room or the kitchen. |
| Neighbourhoods (3) | `photo-christianshavn`, `photo-norrebro`, `photo-orestad` | 4:5 portrait street views that say which part of town it is: water, an old corner block, a new building. Same photographer as the hero if possible. |
| Agents (3) | `photo-agent-signe`, `photo-agent-jonas`, `photo-agent-amalie` | 4:5 waist-up portraits, same office background, natural light, smiling. Shoot all agents on one day. |
| Featured client | `photo-client-maja.webp` | A square, relaxed portrait indoors. Use a real client only with written consent, or a stock portrait. |

How to replace: export WebP at quality about 78, 1920px wide for the hero, 800 to 1000px for the rest, under 220 KB each. Keep the file names or update `src`, `width` and `height` in `index.html`. Write alt text that says what is in the frame. Every photograph gets the shared grade `saturate(0.94) contrast(1.02)` from the `--photo-grade` token; tune it there, once. If you keep any CC BY photograph, keep its credit in the footer.

## Components

- **Header**: logo mark (navy square with a house outline) and wordmark; Buy, Rent, Sell, Neighbourhoods, Agents; the main phone number; a Saved button with a count that turns brick red once a home is saved; the Free valuation primary button. Under 1024px the links, phone and button move into a right drawer opened by a menu button.
- **Hero search**: a Buy / Rent segmented control and a live "Listings updated" note; then Neighbourhood, Price and Bedrooms selects and a submit button whose label counts the matches live ("Show 4 homes", "No matches yet"). Switching to Rent swaps the price list for monthly rents. Each select fills its whole field, so the full field is the tap target.
- **Listings toolbar**: views All, For sale, To let and Saved with counts; "Showing 6 homes"; a sort select (newest, price both ways, largest). Active filters from the search show as removable chips with Clear all. An empty state explains itself and offers Clear filters.
- **Listing card**: 4:3 photograph, status chip top left (New this week in brick red, Open house with a date, Under offer, To let from a date, Townhouse), save heart top right, price and per square metre (or deposit for rentals), address as the card link, postcode line, then beds, baths, m² and the energy label.
- **Alert band**: one line on mist with an email field and Set up an alert; it validates the address and confirms in place.
- **Area card**: 4:5 photograph with a place tag, name, two lines on the area, price per m² and days to offer, and a link that filters the listings to that area.
- **Area table**: five more areas with price per m², each with a thin bar scaled from zero, then homes sold this year and days to offer.
- **Fee calculator**: a range from DKK 2m to 12m in 50,000 steps; shows a 1.5% commission, the fixed fee, and what the seller keeps.
- **Steps**: numbered navy circles on a hairline, a title, two or three lines, and a time chip (Day 1, Within 6 working days, Weeks 1 to 4, Usually 2 to 3 months).
- **Agent card**: portrait, name and record ("46 sold in 2026"), role and areas, a phone button and an email button.
- **Quotes**: a featured quote with photograph and a result chip ("Sold in 19 days, 1.2% over asking"), two bordered quotes with initials.
- **Valuation form**: street, postcode (1000 to 2990), living area, type of home as three radio buttons, name, phone (Danish, eight digits), email, best time to call, consent. Errors appear under each field on blur and on submit, focus goes to the first problem, and success names the agent who will call.
- **Footer**: navy band with the brand line, both offices with address and phone, two link columns, opening hours, legal links and the photo credit.

## Responsive Behavior

- 1440 and up: as described in Layout.
- Under 1180px: the hero paragraph column narrows to 320px and the manual h1 break is dropped; the area table spans the full width under the three area cards.
- Under 1024px: header links collapse into a drawer; hero text stacks; listings go to 2 columns; selling stacks with steps in two columns; agent names stack above their record; quotes stack; the form stacks under its promise list.
- Under 900px: the search panel leaves the photograph and sits below it, with Bedrooms and the submit button sharing a row; area cards go to two columns with Ørestad spanning both.
- Under 768px: one column throughout; the search fields stack; the toolbar views spread across the full width with the sort below; the alert field and button stack; stats stack; agent portraits go square.

Tested at 360, 768, 1024, 1180 and 1440 with no horizontal overflow.

## Accessibility

- Landmarks: header, nav, main, footer; one h1; a skip link as the first tab stop.
- The mobile menu is a native `<dialog>` opened with `showModal()`: focus moves in, Escape closes it, focus returns to the menu button, and a tap on the backdrop or a link closes it.
- Buy and Rent, the listing views, and every save heart are buttons with `aria-pressed`. Hearts carry labels such as "Save Lærkehøjgade 54" and change to "Saved Lærkehøjgade 54". Reordering after a sort keeps keyboard focus where it was.
- Removing a filter chip moves focus to the next chip or to the active view. Submitting the search moves focus to the listings heading.
- The calculator range has an `aria-valuetext` in kroner. Form fields have visible labels, errors are tied to fields with `aria-describedby` and marked `aria-invalid`.
- Focus ring: 2px navy outline, 3px offset (white on the footer). The save heart adds a 2px white halo so the ring reads on any photograph.
- Tap targets are at least 24px everywhere outside running text; most controls are 40 to 48px.
- Reduced motion: no reveals, no smooth scrolling.

Measured contrast (WCAG 2.x):

| Pair | Ratio |
|---|---|
| ink on ground / on mist | 16.75:1 / 15.33:1 |
| muted on ground / on mist | 7.19:1 / 6.58:1 |
| faint on ground / on mist | 5.47:1 / 5.01:1 |
| on-ink on ink (primary button, footer) | 16.75:1 |
| on-ink on ink-hover | 11.69:1 |
| on-ink-muted on ink (footer links, hours) | 9.42:1 |
| on-accent on accent (New this week, saved count) | 5.15:1 |
| positive on ground / on mist | 6.08:1 / 5.56:1 |
| on-positive-tint on positive-tint (You keep) | 8.60:1 |
| error on ground / on mist | 6.57:1 / 6.02:1 |
| field-border on ground / on mist (non-text, 3:1) | 3.52:1 / 3.23:1 |
| ink on chip scrim over a black photo (worst case) | 14.70:1 |

## Do's and Don'ts

- Do put a number on every claim: the fee, the days, the share of asking price, the homes sold.
- Do keep one primary button per view; everything else is secondary or a text link.
- Do keep the brick red for New, Saved and the hero dot. If it spreads to buttons it stops meaning anything.
- Don't put text straight on a photograph. Labels sit on the 94% white chip or the solid red chip.
- Don't use gold, black and serif display type, or full-bleed dark heroes. This is an agency for ordinary homes, not a luxury broker.
- Don't add a carousel to the hero or the listings. Six honest cards and a link to the rest is enough.
- Don't use tabular figures in Schibsted Grotesk for prices.

## Iconography

Lucide icons (ISC licence), inline SVG symbols at 20px (16px in links and chips) with a 1.5 stroke, round caps and joins: phone, mail, heart, search, map pin, bed, bath, expand (area), menu, x, arrow right, chevron down, clock, trending up, check, alert circle, house. Icons always sit next to a text label or carry an `aria-label`.

## Tone & Voice

Plain and local. Short sentences with real numbers in them ("Three bids came in after the first Sunday viewing"). The agency speaks as "we" and names its people. Buttons say what happens: Show 4 homes, Request valuation, Set up an alert. No exclamation marks, no superlatives, no "dream home".

## Adaptation boundaries

Safe to change: the brand, city, currency (the `dkk` helper in the script formats it), the listings and their data attributes, the price bands in `PRICES`, the fee and percentage in the calculator (`FEE`, `PCT`), the postcode range and phone rule in the form, the photographs, and the accent hue (keep it dark enough for 4.5:1 with white text).

Keep: the white ground with one cool tint, navy ink, a single grotesque, photographs with 14 to 16px corners, the search panel on the hero photograph, real numbers in every section, and a native dialog for the mobile menu.

This is a home page. Listing detail, search results with a map, and the agent profile pages are not included; the cards, toolbar and form show their visual language.
