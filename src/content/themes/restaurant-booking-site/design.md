---
version: alpha
name: Restaurant Booking Site (Brannick)
description: A one-page website for a 46-seat wood-fired neighbourhood restaurant. Dark warm ground with an aubergine cast, cream text, one saffron accent, a soft characterful serif at moderate sizes and a quiet grotesque for everything else. The hours table drives the opening status and the booking slots.

colors:
  ground: "#1A1416"
  on-ground: "#F0E6D4"
  surface: "#231B1D"
  on-surface: "#F0E6D4"
  raised: "#2D2326"
  on-raised: "#F0E6D4"
  muted: "#B9AB98"
  faint: "#9E9080"
  accent: "#E2A33C"
  on-accent: "#1A1416"
  accent-hover: "#EDB65C"
  hairline: "rgb(240 230 212 / 0.10)"
  rule: "rgb(240 230 212 / 0.22)"
  field-border: "#7A6C68"
  scrim: "rgb(14 10 11 / 0.62)"
  tint: "rgb(240 230 212 / 0.06)"
  error: "#EE8B6E"

typography:
  display:
    fontFamily: "Fraunces, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(52px, 6.4vw, 88px)"
    fontWeight: 360
    lineHeight: 1.0
    letterSpacing: -0.02em
    fontVariation: "SOFT 60"
  headline:
    fontFamily: "Fraunces, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(34px, 3.6vw, 50px)"
    fontWeight: 360
    lineHeight: 1.08
    letterSpacing: -0.015em
    fontVariation: "SOFT 60"
  course:
    fontFamily: "Fraunces, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 26px
    fontStyle: italic
    fontWeight: 340
    lineHeight: 1.2
    fontVariation: "SOFT 80"
  quote:
    fontFamily: "Fraunces, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 24px
    fontSizeLarge: "clamp(28px, 2.8vw, 38px)"
    fontWeight: 340
    lineHeight: 1.35
  title:
    fontFamily: "Fraunces, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  logo:
    fontFamily: "Fraunces, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.01em
    fontVariation: "SOFT 80"
  lead:
    fontFamily: "Albert Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Albert Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Albert Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
  small:
    fontFamily: "Albert Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Albert Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.14em
    textTransform: uppercase

rounded:
  sm: 6px
  md: 10px
  lg: 16px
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
  grid-gap-mobile: 16px

layout:
  max-width: 1296px
  header-height: 72px
  header-height-tablet: 64px
  breakpoint-compact: 1180px
  breakpoint-nav: 1023px
  breakpoint-mobile: 767px
  hero-height: "min(100svh, 940px), at least 640px"
  gallery-columns: 12
  gallery-columns-tablet: 6
  gallery-columns-mobile: 2
  gallery-row: 264px
  gallery-row-tablet: 220px
  gallery-row-mobile: 150px

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 320ms
  reveal: 600ms
  reveal-distance: 16px
  photo-zoom: "scale(1.03) over 700ms"
  photo-grade: "saturate(0.9) sepia(0.06) brightness(0.96)"

components:
  header:
    backgroundColor: "transparent over the hero, then rgb(26 20 22 / 0.94) with a 10px blur"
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
    textColor: "{colors.on-ground}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
    height: 48px
  button-small:
    height: 40px
    paddingInline: 18px
    fontSize: 14px
  text-link:
    textColor: "{colors.on-ground}"
    borderColor: "{colors.rule}"
    typography: "{typography.ui}"
  status-chip:
    backgroundColor: "rgb(26 20 22 / 0.86)"
    textColor: "{colors.on-ground}"
    dotOpen: "{colors.accent}"
    dotClosed: "{colors.faint}"
    rounded: "{rounded.full}"
  menu-tabs:
    backgroundColor: "{colors.surface}"
    selectedBackground: "{colors.on-ground}"
    selectedText: "{colors.ground}"
    rounded: "{rounded.full}"
    height: 40px
  dietary-mark:
    borderColor: "{colors.rule}"
    textColor: "{colors.muted}"
    rounded: 4px
    height: 20px
  booking-widget:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.on-raised}"
    rounded: "{rounded.lg}"
    padding: "{spacing.s-7}"
  choice-chip:
    backgroundColor: "{colors.tint}"
    borderColor: "{colors.hairline}"
    selectedBackground: "{colors.on-raised}"
    selectedText: "{colors.ground}"
    rounded: "{rounded.md}"
    slotHeight: 40px
    dayHeight: 64px
  stepper:
    borderColor: "{colors.field-border}"
    rounded: "{rounded.full}"
    buttonSize: 40px
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.field-border}"
    errorBorder: "{colors.error}"
    rounded: "{rounded.sm}"
    height: 46px
  place-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.s-7}"
  today-tag:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
  photo:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    galleryRounded: "{rounded.md}"
    filter: "{motion.photo-grade}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 3px
---

# Restaurant Booking Site (Brannick)

## Overview

A one-page website for Brannick, an invented 46-seat restaurant in Leith with a wood oven, dinner Wednesday to Sunday and lunch at the weekend. It is built the way good independent restaurant sites are built: the room and the food in real photographs, a menu you can actually read, and a booking form that answers the two questions people arrive with (are you open, and can I get a table).

Order of the page: a fixed header that turns solid after the hero, a full-bleed photo hero with the name, one line, a live opening status and Book a table; an intro beside the oven photograph; the menu with Dinner, Lunch and Drinks tabs; the booking band with the widget; a gallery of six photographs in an uneven grid; the private dining room; press quotes; hours and an address card; the footer with a newsletter.

The point of view: a room at night. The ground is a warm charcoal with an aubergine cast so it reads as candlelit wood and plaster, never as a black app. Cream text, and one saffron accent that only marks the booking action, the open dot and the focus ring.

## Colors

- **Ground `#1A1416`** is the page. It has a red-violet cast so warm photographs sit in it without a seam. Never pure black.
- **Surface `#231B1D`** steps up for the booking band, the press band, the legend, the place card and inputs.
- **Raised `#2D2326`** is the booking widget only, so the form is the lightest panel on the page.
- **Cream `#F0E6D4`** (`on-ground`, `on-surface`, `on-raised`) is headings and body. **Muted `#B9AB98`** is leads, dish descriptions and meta. **Faint `#9E9080`** is placeholders, table heads, closed days and legal lines.
- **Accent `#E2A33C` (saffron)** with **on-accent `#1A1416`**: the primary button, the open status dot, the Today tag in the hours, the small labels above section headings, the confirmation tick and the focus ring. Hover lifts to **`#EDB65C`**. Nothing else is saffron.
- **Error `#EE8B6E`** is a warm coral for field messages and invalid borders, readable on surface and raised.
- Lines: **hairline** (cream at 10%) for dividers, **rule** (cream at 22%) for secondary buttons, link underlines and dietary marks, **field-border `#7A6C68`** for inputs and the stepper (3:1 against surface and raised).
- **Tint** (cream at 6%) fills unselected day and time chips and hover states. **Scrim** (`rgb(14 10 11 / 0.62)`) is the base value the hero gradients are built from.

Every text pair and how it measures is in Accessibility.

## Typography

Two families from Google Fonts in one `<link>`:

- **Fraunces** (variable: optical size, weight and the SOFT axis) for the name, section headings, course headings, press quotes, the address and the logo. Weights 320 to 400, never bold. SOFT is set to 60 to 80 so the serifs round off and the face feels warm rather than bookish. Course headings are italic.
- **Albert Sans** at 400 to 600 for everything you read in passing or click: navigation, dish names and prices, the booking form, buttons, labels.

Scale: display `clamp(52px, 6.4vw, 88px)` at line height 1.0; headline `clamp(34px, 3.6vw, 50px)` at 1.08; course 26px italic; quote 24px, the lead quote `clamp(28px, 2.8vw, 38px)`; title 24px; lead 18/1.65 (19px in the hero); body 16/1.55; UI 15px 500; small 14px; labels 12px 500 uppercase at +0.14em.

The serif stays at moderate sizes on purpose. The hero name tops out at 88px and the section headings at 50px; the photographs do the shouting. Prices and times use tabular figures so they line up in columns.

## Layout

- Content column max 1296px with a fluid gutter that reaches 72px.
- Sections are 128px apart on desktop, 96px under 1024px, 72px under 768px.
- Hero: full bleed, `min(100svh, 940px)` tall and at least 640px, content anchored to the bottom left. A three-item fact row (address, dinner days, lunch hours) runs along the bottom on a rule.
- Intro: 5 to 7 split, copy left, oven photograph and three big facts right.
- Menu: a 4 to 8 split. A sticky aside on the left holds a photograph and the dietary legend; the right holds the tab panel. Courses sit in a two-column grid; wide courses (From the oven, By the glass) span both columns with their dishes in two columns inside. Drinks use three columns.
- Booking: 5 to 7 split on the surface band. A sticky copy column with the policies and a photograph, the widget on the right.
- Gallery: a 12-column grid with three 264px rows and 12px gaps. Two tall portrait cells (dough, glasses) frame four landscape cells, so no two neighbours have the same shape.
- Private dining: 7 to 5, photograph left. Press: 7 to 5, one large quote and two smaller ones. Visit: 6 to 6, hours table and place card.

## Elevation & Depth

Mostly flat, made of steps in the ground colour: ground, surface, raised. Cards use a 1px inset hairline instead of a border. The booking widget is the only element with a shadow (`0 30px 60px -30px` black at 50%), so it reads as the thing to use. The hero uses layered gradients rather than one flat scrim: a short dark band at the top for the header, a dark wash from the bottom and from the left where the copy sits, and the right half of the photograph left clear. Gallery photographs zoom to 1.03 on hover.

## Shapes

Soft but not bubbly. Photographs take 16px (10px in the gallery so the gaps stay crisp). Buttons, tabs, the status chip, the stepper and the today tag are fully round. Day and time chips take 10px, inputs 6px, dietary marks 4px.

## Motion

Slow and small, like a room settling. Hovers and state changes take 160ms, the header fade 320ms, all on `cubic-bezier(0.2, 0.7, 0.2, 1)`. Sections fade up 16px over 600ms as they enter the viewport, but only after the script adds `js-reveal` to the root and only when reduced motion is not requested, so content is never hidden without JavaScript. Arrows in buttons and links slide 3px on hover; gallery photographs zoom to 1.03 over 700ms. Nothing moves on its own: no carousels, no autoplay, no parallax.

## Components

- **Header**: logo with a small uppercase "Leith" tag, four anchor links, the phone number, a small Book a table button. Transparent over the hero; solid ground at 94% with a blur and a hairline once you scroll past 24px. Under 1024px the links collapse into a menu button that opens a panel; Escape closes it.
- **Hero**: label, display name, lead, the status chip, Book a table (primary) and See this week's menu (secondary), then the fact row.
- **Status chip**: a round chip at 86% ground with a dot. The text is computed from the hours table: "Open tonight until 23:00", "Open now for lunch until 14:30", "Closed today. Opens Wednesday at 17:30". The dot is saffron with a soft halo when open, faint when closed. The same status repeats above the hours table.
- **Menu tabs**: a segmented control on surface. The selected tab is cream with ground text. Tabs follow the ARIA tabs pattern: arrow keys, Home and End.
- **Dish row**: name with dietary marks, price right aligned in tabular figures, a one-line description below in muted. Rows are separated by a dashed hairline.
- **Dietary marks and legend**: V, VG, GF, N in small outlined boxes, each an `<abbr>` with the full word as its title; the legend lists them in the menu aside and says to ask about allergies.
- **Booking widget**: a guests stepper (1 to 8, with a link to the back room for larger parties), fourteen day chips with weekday, date and a note ("Today", "Closed", "Full"), time slots grouped by service, three fields, a live summary line and Confirm booking.
- **Confirmation**: a saffron tick, "Your table is booked", a definition list of name, party, time and a reference like `BRN-K4T9Q`, a note on how to change it, and Make another booking.
- **Gallery cell**: a photograph only. Alt text carries the description.
- **Spec list**: icon, one bold line, one muted line, ruled top and bottom. Used in private dining.
- **Press quote**: serif quote, publication name set in its own style (italic, spaced caps or plain serif) so the three read as different mastheads, and the piece it came from in faint.
- **Hours table**: a real `<table>` with day, lunch and dinner. Today's row is cream with a saffron Today tag.
- **Place card**: label, the address in the serif, coordinates, three ways in (tram, step-free, email), Copy address and a call button. There are no map tiles; the written directions and the coordinates stand in for a map.
- **Footer**: logo and a line, two link columns, the Thursday letter signup, and a legal row.

## Imagery

Eleven photographs, all real, all CC0. Full credits in `PHOTOS.md`.

Shot list, and what to shoot when you replace them:

| Slot | File | Shot |
|---|---|---|
| Hero | `photo-hero.webp` | A plate set down on a candlelit table, warm and low. Landscape, 2000px wide. The left 40% and the bottom third will sit under the scrim, so keep the plate right of centre. |
| Intro | `photo-oven.webp` | The oven or the fire. Wide landscape, no signage or plaques in frame. |
| Menu aside | `photo-chanterelles.webp` | One raw ingredient that is on the menu this week. Portrait-friendly. |
| Booking | `photo-table.webp` | A table mid-meal, close and warm. |
| Gallery (6) | `photo-dough`, `photo-kitchen`, `photo-glasses`, `photo-supper`, `photo-plate`, `photo-station` | Two portraits (dough, glasses) and four landscapes: the kitchen at work, a full table from above, one plate, a prep station. |
| Private dining | `photo-room.webp` | The room itself, empty and set, low light. |

How to replace: export WebP at about quality 78, longest edge 1600px (2000 for the hero), under 220 KB each. Keep the file names or update `src`, `width` and `height` in `index.html`. Write alt text that says what is in the frame. Every photograph passes through the shared grade `saturate(0.9) sepia(0.06) brightness(0.96)` (`--photo-grade` on `.photo img`); it pulls photographs from different shoots toward one warm evening. If your own photographs are already consistent, set it to `none`.

Hero contrast depends on the photograph. After a swap, re-measure the hero text against the brightest pixel behind it, and strengthen the left and bottom gradients in `.hero::before` if any text drops under 4.5:1.

## Do's and Don'ts

- Do keep saffron for the booking action, the open dot, the Today tag, small labels and focus. One saffron button per view.
- Do edit the hours in the table only. The status chips and the booking slots read it.
- Do keep prices in plain figures with the pound sign and no trailing zeros on whole pounds.
- Don't use pure black or neutral grey grounds; the aubergine cast is what keeps the photographs warm.
- Don't set the serif at poster sizes or in bold. Let the photographs be the loud thing.
- Don't put text on a photograph without the layered scrim or a chip, and measure it.
- Don't draw a fake map. Use the address, written directions and coordinates.

## Iconography

Lucide icons (ISC licence), inline SVG symbols, 18px with a 1.5 stroke (16px inside buttons), round caps and joins: menu, x, plus, minus, arrow right, map pin, phone, mail, clock, copy, check, users, flame, utensils, calendar, tram, accessibility. Icons sit beside a text label or the control carries an `aria-label`.

## Tone & Voice

Warm, specific, unhurried. The copy names the place and the produce (the boats at Newhaven, three farms in East Lothian, a forager in the Pentlands) and gives real numbers (46 seats, six at the counter, fourteen days ahead, fifteen minutes' grace). It speaks as "we" and is honest about limits: closed Monday and Tuesday, no card for parties under six, nine or more ask about the back room. No exclamation marks, no superlatives about itself; praise comes only from the press quotes.

## Responsive Behavior

- 1440 and up: as described in Layout.
- Under 1180: the phone number leaves the header; column gaps tighten to 64px.
- Under 1024: header links move into a panel; section heads stack; intro, menu, booking, private dining, press and visit all go to one column. The menu aside becomes two columns (photo and legend side by side). The gallery becomes six columns and four 220px rows. The hero scrim switches to a strong bottom wash because the copy now spans the width.
- Under 768: the hero fills the screen and shows only the address fact; hero buttons stretch; tabs stretch to full width; dishes and drinks go to one column; the widget loses side padding, fields stack and the confirm button goes full width; the gallery becomes two columns of 150px rows; the newsletter field and button stack.

Tested at 360, 390, 768, 1024, 1280, 1440 and 1920 with no horizontal overflow.

## Accessibility

- Landmarks: header, nav, main, footer; one h1; a skip link as the first tab stop.
- The status chips are `role="status"`. The party count and the booking summary are polite live regions.
- Day and time pickers are radio groups in fieldsets with legends, so arrow keys move between options. Closed days and full slots are disabled radios, struck through, with the reason in the label.
- Validation runs on submit: each missing field shows its message, gets `aria-invalid`, and focus moves to the first problem (the first free time if none is chosen). On success focus moves to the confirmation heading.
- The menu tabs follow the ARIA tabs pattern. The mobile menu button carries `aria-expanded`, closes on Escape and returns focus.
- Focus ring: 2px saffron outline with a 3px offset on every interactive element (2px offset on chips, 0 on inputs).
- Reduced motion: reveals are never set up, smooth scrolling is off, transitions drop to near zero and the gallery zoom is off.

Measured contrast (WCAG 2.x):

| Pair | Ratio |
|---|---|
| cream on ground / surface / raised | 14.69 / 13.62 / 12.30:1 |
| muted on ground / surface / raised | 8.08 / 7.50 / 6.77:1 |
| faint on ground / surface / raised | 5.85 / 5.42 / 4.89:1 |
| cream on tint over raised (day chips) | 10.46:1 |
| weekday label at 80% cream on a day chip | 7.28:1 |
| accent on ground / surface (labels) | 8.25 / 7.65:1 |
| on-accent on accent / accent hover | 8.25 / 9.91:1 |
| ground on cream (selected tab, day, time) | 14.69:1 |
| error on surface / raised | 6.86 / 6.20:1 |
| field border on surface / raised (non-text, 3:1) | 3.35 / 3.02:1 |
| focus ring on ground / raised (non-text, 3:1) | 8.25 / 6.91:1 |
| status chip text over a white photo (worst case) | 9.73:1 |

Hero text measured against the brightest pixel behind each line, at 1440, 1024, 768, 390 and 360: the lowest values are the lead at 1024 (5.43:1), the label at 390 and 360 (5.42:1) and the header logo over the photograph on mobile (3.80:1, large text, needs 3:1).

## Adaptation boundaries

Safe to change: the name, copy, menu, prices and currency, the hours (in the table), the photographs, the party limit, booking window and same-day notice (`MAX_PARTY`, `WINDOW` and `LEAD` in the script), the accent hue as long as it keeps 4.5:1 with ground text on it, and the two families as long as one is a soft display serif and one a quiet grotesque.

Keep: the warm dark ground with a coloured cast, cream rather than white text, one accent, the hours table as the single source for status and slots, real form controls (radios, fieldsets, labels) under the chip styling, and measured scrims on every photograph that carries text.

This is a single page. There is no booking backend: availability is a stable pseudo-random pattern by date and time, and the confirmation is generated in the browser. Swap `slotsFor()` and the submit handler for calls to your booking provider.
