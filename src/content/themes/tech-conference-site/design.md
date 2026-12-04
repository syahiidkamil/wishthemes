---
version: alpha
name: Tech Conference Site (Joinery 2027)
description: A one-page site for a two-day, single-track conference for designers and engineers. Cool off-white ground, near-black ink, one vermilion accent, one grotesque for everything, and speaker portraits as the visual identity.

colors:
  ground: "#F3F5F6"
  on-ground: "#111518"
  surface: "#FFFFFF"
  on-surface: "#111518"
  sunken: "#E8ECEE"
  on-sunken: "#111518"
  ink: "#111518"
  on-ink: "#F3F5F6"
  ink-muted: "#A9B3BA"
  muted: "#4E5961"
  faint: "#636E77"
  accent: "#D23C14"
  on-accent: "#FFFFFF"
  accent-hover: "#B83210"
  accent-text: "#B83210"
  accent-tint: "#FBE6DE"
  accent-on-ink: "#FF8A66"
  error: "#B42318"
  field-border: "#7D8890"
  hairline: "rgb(17 21 24 / 0.10)"
  rule: "rgb(17 21 24 / 0.22)"
  hairline-on-ink: "rgb(243 245 246 / 0.14)"
  scrim: "rgb(17 21 24 / 0.48)"

typography:
  display:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 6.4vw, 92px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: -0.01em
  headline:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 52px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.012em
  title:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.01em
  lead:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
  small:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  logo:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: 21px
    fontWeight: 600
    letterSpacing: -0.02em

rounded:
  sm: 6px
  md: 12px
  lg: 20px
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
  grid-gap: 20px

layout:
  max-width: 1440px
  content-width: 1296px
  header-height: 72px
  header-height-mobile: 64px
  speaker-columns: 5
  speaker-columns-tablet: 4
  speaker-columns-mobile: 2
  speaker-ratio: "4 / 5"
  venue-ratio: "4 / 3"
  summary-width: 360px
  breakpoint-summary-stack: 1180px
  breakpoint-nav: 1023px
  breakpoint-hero-stack: 899px
  breakpoint-mobile: 767px

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 320ms
  reveal: 600ms
  reveal-distance: 16px
  photo-grade: "saturate(0.9) contrast(1.02)"

components:
  header:
    backgroundColor: "rgb(243 245 246 / 0.92)"
    textColor: "{colors.on-ground}"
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
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
    height: 40px
  button-on-ink:
    backgroundColor: "transparent"
    textColor: "{colors.on-ink}"
    borderColor: "rgb(243 245 246 / 0.32)"
    rounded: "{rounded.full}"
  text-link:
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    typography: "{typography.ui}"
  eyebrow:
    textColor: "{colors.muted}"
    markColor: "{colors.accent}"
    markSize: 8px
    typography: "{typography.eyebrow}"
  hero-band:
    rounded: "{rounded.lg}"
    height: "clamp(360px, 43vw, 620px)"
  hero-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    width: 400px
    shadow: "0 1px 2px rgb(17 21 24 / 0.08), 0 16px 40px rgb(17 21 24 / 0.16)"
  photo-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    fontSize: 12px
  speaker-card:
    ratio: "{layout.speaker-ratio}"
    rounded: "{rounded.md}"
    backgroundColor: "{colors.sunken}"
    nameSize: 17px
    nameWeight: 600
  day-tabs:
    backgroundColor: "{colors.sunken}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    rounded: "{rounded.full}"
    height: 44px
  programme-row:
    borderColor: "{colors.hairline}"
    timeSize: 18px
    titleSize: 20px
    targetBackground: "{colors.accent-tint}"
  tag:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: 26px
  tag-accent:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-text}"
  ticket-tier:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    selectedBorder: "1.5px {colors.ink}"
    rounded: "{rounded.md}"
    priceSize: 40px
  quantity-stepper:
    size: 40px
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
  order-summary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    secondaryText: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    width: "{layout.summary-width}"
  venue-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    iconColor: "{colors.accent-on-ink}"
  logo-cell:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
  faq-row:
    borderColor: "{colors.hairline}"
    fontSize: 18px
    iconBackground: "{colors.sunken}"
  input-field:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.field-border}"
    errorBorder: "{colors.error}"
    rounded: "{rounded.full}"
    height: 48px
  newsletter-band:
    backgroundColor: "{colors.sunken}"
    rounded: "{rounded.lg}"
  speaker-panel:
    backgroundColor: "{colors.surface}"
    width: 520px
    backdrop: "{colors.scrim}"
  focus-ring:
    color: "{colors.accent-text}"
    colorOnInk: "{colors.accent-on-ink}"
    width: 2px
    offset: 3px
---

# Tech Conference Site (Joinery 2027)

## Overview

A one-page site for Joinery, an invented conference for the designers and engineers who build products together: two days, one track, 600 seats, in a concert hall in Ghent on Thursday 20 and Friday 21 May 2027. The page is built the way good independent conference sites are built: plain type, a real photograph, the programme and the prices in full, and the speakers' faces doing the work that gradients and illustrations do on weaker sites.

Order of the page: a sticky header, a hero with the line "Good products are made at the joins." beside the dates, the ticket button and a stock line, then a wide photograph of empty auditorium seats with a card that shows the Thursday morning programme. After it: a short "one track" section with four numbers from the previous edition, the speaker grid, the programme with day tabs, ticket tiers with an order summary, a dark venue band, partners in three tiers, the code of conduct beside the questions, a newsletter band and the footer.

The point of view: a conference is people in a room. The portraits are the only strong colour after the hero photograph, and vermilion appears only where the visitor acts (the ticket button) or where the page marks something (the square before each section label, stock counts, the opening and closing talks).

## Colors

- **Ground `#F3F5F6`** is the page: off-white with a cool, slightly blue cast, so it never reads as beige next to warm photographs.
- **Surface `#FFFFFF`** lifts ticket tiers, the hero card, logo cells, the conduct card and the speaker panel. **Sunken `#E8ECEE`** is for the tab track, tags, the FAQ icon discs and the newsletter band.
- **Ink `#111518`** is text, the selected day tab, the order summary and the venue band. On ink, secondary text is **ink-muted `#A9B3BA`**.
- **Muted `#4E5961`** is for lead copy and meta. **Faint `#636E77`** is for placeholders and separators on ground or surface only; it drops to 4.39:1 on sunken, so it never goes there.
- **Accent `#D23C14` (vermilion)** fills primary buttons and the small square marks. As text it is too light on ground (4.37:1), so vermilion text uses **accent-text `#B83210`**, which is also the hover fill. **Accent-tint `#FBE6DE`** backs the opening and closing talk tags and the row highlighted from the speaker panel. On the ink band, icons and focus use **accent-on-ink `#FF8A66`**.
- **Error `#B42318`** for the email field. Lines: **hairline** 10% ink, **rule** 22% ink, **field-border `#7D8890`** (3.62:1 on surface).

Every text pair and how it measures is in Accessibility.

## Typography

One family from Google Fonts, one `<link>`: **Bricolage Grotesque** (variable, weight 400 to 700 and optical size 12 to 96, normal width only). It is a grotesque with real character: at display sizes the optical size axis draws tight spacing, ink traps and a big lower case, so the 92px headline feels made by hand; at 14px the same axis opens the letters up and it reads as a calm text face. That is why one family can carry the whole page. The browser picks the optical size from the font size (`font-optical-sizing: auto`, the default), so nothing has to be set per style.

Scale: display `clamp(44px, 6.4vw, 92px)` at weight 500, line height 0.98, -0.01em (the optical size already sets it tight, so it needs only a touch; tighter and the o and d in "Good" touch); headline `clamp(32px, 3.6vw, 52px)` at 500, -0.012em; title 22px 500; lead 19/1.55 muted; body 16/1.55; UI 15px 500; small 14px; eyebrow 14px 500 in sentence case after an 8px vermilion square.

Rules: headlines never go above weight 500 and are sentence case with a full stop. Names, tier names and the order heading use 600. Nothing is uppercase except the Linnea wordmark. Figures stay proportional so times like 09:45 set tight; only the quantity in a stepper uses tabular figures, so the count does not jump as it changes.

## Layout

- Container max 1440px with a fluid gutter up to 72px, so the content column is 1296px on desktop.
- Sections are 128px apart on desktop, 96px under 1024px, 72px under 768px.
- Hero: eyebrow across the top, then a 7 to 4 split with the headline left and the sentence, buttons and stock line right, aligned to the headline's baseline. Below, the photograph runs the full content width at `clamp(360px, 43vw, 620px)` tall with 20px corners and is cut by the fold on a 900px screen. The programme card sits on it, top right, 24px in.
- Section heads follow one pattern: eyebrow, then headline (7 columns) with a short paragraph (5 columns) bottom-aligned beside it.
- Speakers: 5 columns of 4:5 portraits (two rows of five, one row per day), 4 columns under 960px, 2 under 768px.
- Programme: rows of time (112px), session, and a right-aligned meta column (150px). Breaks are shorter rows in muted type.
- Tickets: three tiers on a shared subgrid so price, stock line and stepper line up, beside a 360px sticky order summary. Under 1180px the summary moves below and splits into two columns; under 768px everything stacks.
- Venue: a 6 to 5 split, photograph left at 4:3.

## Elevation & Depth

Mostly flat. Two things float: the hero card (a two-layer soft shadow so it reads as lying on the photograph) and the speaker panel (a shadow towards the page and a 48% ink scrim). Everything else separates by fill (ground, surface, sunken, ink) and hairlines. The header gains a hairline after 8px of scroll.

## Shapes

Buttons, tabs, tags, inputs and steppers are fully round. Cards, tiers and portraits take 12px; the hero photograph, venue photograph and newsletter band take 20px. Inline marks are square (the 8px eyebrow square and the logo), which is the one hard edge in the system and echoes the joint in the logo.

## Components

- **Header**: logo (a vermilion block with a notch and an ink tenon), five section links, the dates and a small Get tickets button. Under 1024px the links go into a menu panel.
- **Hero card**: "Thursday morning", four rows (time, talk, speaker), and a link to both days. Talk titles jump to the row in the programme.
- **Speaker card**: a link to the talk row, so it works without script. With script it opens the speaker panel. The portrait carries a time chip (Thu 09:45) on a solid white pill; hover or keyboard focus scales the photo 3.5% and shows a round arrow.
- **Speaker panel**: a native `<dialog>` from the right with portrait, name, role, bio, a talk block (kind, day and time, title, abstract), "See it in the programme" (closes, switches day, scrolls and tints the row) and previous and next buttons. Arrow keys also page through speakers.
- **Day tabs**: an ARIA tablist with arrow, Home and End keys. Without script both days show.
- **Programme row**: time, title, abstract, speaker name as a button that opens the panel, kind tag and length. Breaks, lunch and the drinks are muted rows.
- **Ticket tier**: name, who it is for, price excluding VAT, a stock line in vermilion, what is included, and a quantity stepper. Team jumps from 0 to 5 and back; Indie and student stops at 2. A tier with tickets in the order gets an ink outline.
- **Order summary**: ink card with line items, subtotal, 21% Belgian VAT, total, Continue to checkout (disabled when empty) and the VAT and refund note. Changes are announced in a polite live region.
- **Venue band**: the one dark section; name, address, Copy address with a status line, and travel rows with icons.
- **Partner tiers**: label left, invented wordmarks in white cells right; community cells have no fill.
- **Code of conduct**: a white card with three numbered commitments and a reporting address, beside the FAQ.
- **FAQ**: native `<details>` rows with a plus that turns into a cross.
- **Newsletter**: sunken band, headline left, labelled email field and Subscribe right, validation in a status line.

## Imagery

Twelve photographs. Ten speaker portraits are CC0, three from StockSnap and seven from Wikimedia Commons; the hero and venue photographs are CC BY from Wikimedia Commons and must keep their credit. Full credits in `PHOTOS.md`.

Shot list, and what to shoot when you replace them:

| Slot | File | Shot |
|---|---|---|
| Hero | `photo-hero.webp` | An empty hall before doors: rows of seats, warm light, no people. Landscape at 2:1, at least 1800px wide. Keep the top right calm enough for the programme card, and the bottom left calm enough for the caption chip. |
| Speakers (10) | `photo-halvorsen`, `photo-owusu`, `photo-verhaegen`, `photo-nwosu`, `photo-park`, `photo-keane`, `photo-rivero`, `photo-ferraro`, `photo-krenn`, `photo-claes` | Head and shoulders at 4:5, eyes about a third from the top, looking at or near the camera, soft daylight, plain light backgrounds. Ask every speaker for the same crop and, if you can, shoot them on the same wall at the event. |
| Venue | `photo-venue.webp` | The hall from the back rows with the stage and screen in view, empty. 4:3, at least 1200px wide. No faces and no other event's branding. |

How to replace: export WebP at quality about 76 to 78, longest edge up to 1800px for the hero and 1200px for the venue, 560px for portraits, each under 220 KB. Keep the file names or update the `src`, `width` and `height` in `index.html` and the `w` and `h` in the `SPEAKERS` list in the script. Write alt text that says who or what is in the frame. Every photograph gets the shared grade `saturate(0.9) contrast(1.02)` through `--photo-grade`.

## Do's and Don'ts

- Do let the portraits be the visual identity. One portrait per speaker, one crop, the same ratio everywhere.
- Do show prices with "excl. VAT" next to them, and the VAT line in the summary.
- Do keep vermilion for the primary action and small marks. Body text and links stay ink.
- Don't put text straight onto a photograph. Captions and time labels sit on solid white chips; the programme card is a solid white card.
- Don't use condensed poster type, giant numerals, gradients or a second accent.
- Don't show the same photograph twice, and don't add speaker avatars to programme rows.

## Iconography

Lucide icons (ISC licence), inline SVG symbols at 20px with a 1.5 stroke, round caps and joins: arrow right, arrow up right, chevrons, menu, x, plus, minus, check, copy, train, tram, bike, plane, parking, bed. Icons sit next to a label or carry a visually hidden one.

## Tone & Voice

Plain, specific, a little dry, and written by people who run the thing. Numbers are real and small (600 seats, 96 left, 32 minutes from Brussels). Promises are concrete ("We reply to every report within an hour"). Headlines are full sentences with a point of view. Buttons say what happens: Get tickets, See the programme, Continue to checkout, Copy address. No exclamation marks.

## Responsive Behavior

- 1440 and up: as in Layout.
- Under 1180: header dates hide; the order summary moves under the tiers and splits into two columns; community logos go to two columns.
- Under 1024: header links move into the menu panel; hero stacks (headline, then copy); section heads stack; tiers go 2 plus 1; venue stacks; FAQ goes under the conduct card.
- Under 960: speakers go to 4 columns.
- Under 900: the programme card and caption leave the photograph and sit below it; the photo becomes 16:10.
- Under 768: speakers 2 columns; programme rows stack (time, title, meta); tabs fill the width; tiers stack; the newsletter field and button stack; host logos stack.

Tested at 360, 768, 1024 and 1440 with no horizontal overflow.

## Accessibility

- Landmarks: header, nav, main, footer; one h1; a skip link as the first tab stop.
- The speaker panel and the mobile menu are native `<dialog>` elements opened with `showModal()`, so focus moves in, stays in and Escape closes them; focus returns to the control that opened them, and a backdrop click closes them.
- Speaker cards are links to the talk row, so they work without script. Programme names are buttons with `aria-haspopup="dialog"`.
- Day tabs follow the ARIA tabs pattern. Steppers are labelled groups; each button has a full label ("One more Team ticket"), and when a button disables itself focus moves to its partner. Order changes are announced politely.
- The email field has a visible label; errors set `aria-invalid` and are read from a status line.
- Focus ring: 2px accent-text, 3px offset; accent-on-ink on the dark band and the order summary.
- Reduced motion: scroll reveals are not set up at all, smooth scroll is off, and transitions drop to 1ms.

Measured contrast (WCAG 2.x):

| Pair | Ratio |
|---|---|
| ink on ground | 16.78:1 |
| ink on sunken | 15.44:1 |
| ink on accent-tint | 15.27:1 |
| muted on ground / on surface | 6.56:1 / 7.18:1 |
| muted on sunken | 6.04:1 |
| muted on accent-tint | 5.97:1 |
| faint on ground / on surface | 4.77:1 / 5.21:1 |
| on-accent on accent (primary button) | 4.78:1 |
| on-accent on accent-hover | 6.00:1 |
| accent-text on ground / surface / sunken | 5.48:1 / 6.00:1 / 5.04:1 |
| accent-text on accent-tint (tag) | 4.99:1 |
| on-ink on ink | 16.78:1 |
| ink-muted on ink | 8.60:1 |
| accent-on-ink on ink (icons, focus) | 7.93:1 |
| error on surface / on sunken | 6.57:1 / 5.53:1 |
| field-border on surface / on ground (non-text, 3:1) | 3.62:1 / 3.31:1 |
| chips and the programme card: ink and muted on solid white over any photo | 18.65:1 and 7.18:1 |

## Adaptation boundaries

Safe to change: the conference name, city, dates, copy, speakers (the `SPEAKERS` list drives the panel), the programme, prices and VAT rate (`TIERS` and `VAT` in the script; `Intl.NumberFormat` sets the currency format), partners, photographs, the accent hue (keep a fill that holds 4.5:1 under white and a darker text step), and the font, as long as it is one grotesque with a 500 weight that holds up at 92px.

Keep: the cool off-white ground with portraits as the main colour, one family, headlines at weight 500 or lighter, the 4:5 portrait ratio, solid chips over photographs, one dark band, and native dialogs for anything that opens.

This is a single page. Ticket checkout, speaker detail pages and a call for papers are not included; the speaker panel and order summary show their visual language.
