---
version: alpha
name: Hotel Software Landing / Fanlight
description: A landing page for Fanlight, an invented booking engine and guest inbox for independent hotels and guesthouses of 8 to 60 rooms. A pale green-white ground, green-black ink, one pine green accent, one grotesque, Onest, for headlines and text, and real photographs of rooms, breakfast tables and coastlines with the product's own interface floating over them.

colors:
  mist: "#F3F6F1"
  on-mist: "#1A1F1C"
  card: "#FFFFFF"
  on-card: "#1A1F1C"
  sand: "#EDEDE6"
  on-sand: "#1A1F1C"
  sage: "#E0E8E1"
  on-sage: "#1A1F1C"
  blush: "#F2EAE5"
  on-blush: "#1A1F1C"
  wash: "#EBEFE9"
  on-wash: "#1A1F1C"
  ink: "#1A1F1C"
  on-ink: "#F3F6F1"
  ink-soft: "#49514C"
  muted: "#5E6761"
  muted-on-ink: "#CBD3CD"
  wordmark: "#6D7570"
  disabled: "#9DA59F"
  disabled-label: "#828A85"
  hairline: "rgba(26, 31, 28, 0.10)"
  rule: "rgba(26, 31, 28, 0.18)"
  rule-hover: "rgba(26, 31, 28, 0.30)"
  rule-on-ink: "rgba(243, 246, 241, 0.16)"
  hover-tint: "rgba(26, 31, 28, 0.04)"
  ink-hover: "#2F3632"
  accent: "#2C5A49"
  on-accent: "#FFFFFF"
  on-accent-soft: "rgba(255, 255, 255, 0.82)"
  accent-hover: "#234A3C"
  accent-tint: "#D4E5DA"
  on-accent-tint: "#1F4537"
  accent-ink: "#1F4537"
  accent-line: "rgba(44, 90, 73, 0.45)"
  accent-on-ink: "#9CC7B4"
  travel-site: "#E9DDC7"
  on-travel-site: "#4A3F2C"
  phone: "#DCE3EA"
  on-phone: "#2F3A46"
  photo-bg: "#D2D9D1"

typography:
  display:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.032em
  heading:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 46px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.028em
  price:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.035em
  figure:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.03em
  quote:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 25px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: -0.015em
  title:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.018em
  lead:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  interface:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13.5px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0em
  label:
    fontFamily: "'Onest', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
  logotype:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Georgia, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0em

rounded:
  tile: 8px
  inner: 12px
  card: 16px
  panel: 24px
  pill: 999px

spacing:
  grid-gap: 20px
  gutter: 32px
  gutter-mobile: 20px
  cell-pad: 36px
  section: 128px
  section-mobile: 80px

layout:
  page-max: 1232px
  header-height: 72px
  header-height-mobile: 64px
  columns: 12
  hero-photo-height: 640px
  measure: 70ch
  target-min: 44px
  breakpoint-hero-wide: 1400px
  breakpoint-hero-cards: 1260px
  breakpoint-wide: 1240px
  breakpoint-bento: 1180px
  breakpoint-hero: 1120px
  breakpoint-plans: 1020px
  breakpoint-menu: 960px
  breakpoint-tokens: 760px
  breakpoint-mobile: 600px

motion:
  dur-quick: 150ms
  dur-ui: 200ms
  dur-lift: 300ms
  dur-open: 350ms
  dur-reveal: 600ms
  ease-out: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  photo-grade: "saturate(0.9) contrast(1.02)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-hover}"
    rounded: "{rounded.pill}"
    height: "{layout.target-min}"
    paddingInline: 20px
    fontSize: 15px
    fontWeight: 500
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    hoverBorderColor: "{colors.rule-hover}"
    hoverBackground: "{colors.hover-tint}"
    rounded: "{rounded.pill}"
    height: "{layout.target-min}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    hoverBackground: "{colors.accent-hover}"
    rounded: "{rounded.pill}"
  float-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-card}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.card}"
    shadow: "0 1px 2px rgba(26, 31, 28, 0.06), 0 12px 32px -8px rgba(26, 31, 28, 0.18)"
  ui-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-card}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.card}"
    shadow: "0 1px 2px rgba(26, 31, 28, 0.05), 0 4px 12px -4px rgba(26, 31, 28, 0.08)"
  bento-cell:
    backgrounds: "{colors.sand}, {colors.sage}, {colors.card}, {colors.blush}"
    rounded: "{rounded.panel}"
    padding: "{spacing.cell-pad}"
    gap: "{spacing.grid-gap}"
  channel-chip:
    whatsapp: "{colors.sage} with {colors.accent-ink}"
    email: "{colors.phone} with {colors.on-phone}"
    sms: "{colors.travel-site} with {colors.on-travel-site}"
    rounded: "{rounded.pill}"
    typography: "{typography.label}"
  date-tile:
    rounded: "{rounded.tile}"
    hoverBackground: "{colors.wash}"
    rangeBackground: "{colors.accent-tint}"
    endsBackground: "{colors.accent}"
    endsText: "{colors.on-accent}"
    endsPriceText: "{colors.on-accent-soft}"
    disabledText: "{colors.disabled}"
    disabledLabel: "{colors.disabled-label}"
  tab:
    textColor: "{colors.ink-soft}"
    hoverBackground: "{colors.wash}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    selectedCount: "{colors.muted-on-ink}"
    rounded: "{rounded.pill}"
  tape-bar:
    direct: "{colors.accent} with {colors.on-accent}"
    travel-site: "{colors.travel-site} with {colors.on-travel-site}"
    phone: "{colors.phone} with {colors.on-phone}"
    rowHeight: 46px
    rounded: 6px
  billing-toggle:
    trackBackground: "{colors.sand}"
    selectedBackground: "{colors.card}"
    selectedText: "{colors.ink}"
    text: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    optionHeight: 36px
  rooms-stepper:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.rule}"
    disabledIcon: "{colors.disabled}"
    rounded: "{rounded.pill}"
    height: 40px
  plan-card:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.panel}"
    padding: 32px
  plan-card-featured:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    secondaryText: "{colors.muted-on-ink}"
    checkColor: "{colors.accent-on-ink}"
    dividerColor: "{colors.rule-on-ink}"
    focusRing: "{colors.on-ink}"
  faq-item:
    borderColor: "{colors.rule}"
    questionSize: 18px
    openDuration: "{motion.dur-open}"
  focus-ring:
    color: "{colors.accent}"
    colorOnInk: "{colors.on-ink}"
    width: 2px
    offset: 3px
---

# design.md: Hotel Software Landing / Fanlight

## Overview and intent

Fanlight is an invented booking engine and guest inbox for independent hotels and guesthouses of 8 to 60 rooms. The reader is an owner-operator who also runs the front desk: the person who answers WhatsApp at midnight, pays 15 to 18 percent of every travel-site booking in commission, and has no IT department. The page has to feel like a well-run small hotel: calm, warm, and quietly competent. It should never feel like a fintech dashboard or a startup pitch.

The one distinctive decision is the hero: a warm photograph of a real guest room bleeds off the right edge of the page, and two pieces of Fanlight's own interface sit on it. A WhatsApp thread with a suggested reply floats over the top right; a confirmed direct booking overlaps the photo's left edge and steps out into the page. The product is shown in the place where it is used, a room that is about to be slept in.

Everything else is conventional on purpose: a sticky header, a split hero, a logo row, four steps, a bento of working product pieces, a photo band, a customer story with numbers, three testimonials, pricing with a billing toggle, an FAQ, and a closing panel.

### What must survive a rebuild

- The numbers reconcile. The hero booking (Fri 14 to Mon 17 May 2027, 3 nights, Harbour Double) is the bento's default selection: Fri and Sat at €142, Sun at €118, €402 for the room, €2.50 city tax per person per night for 2 guests (€15), €417 in total, and €68.34 kept (17 percent of the room rate, the typical travel-site commission). The arrivals schedule and the room calendar follow the same guest (Marta Eklund) on the same dates, and the calendar footer (31 of 42 nights booked, 74 percent, 18 direct) is the count of its bars.
- Dates fall on the right weekdays for 2027. Mon 10 May 2027 is a Monday.
- Prices are per room per month, in euros, excluding VAT: Guesthouse €5 (€4 annual, up to 15 rooms), Inn €7 (€5.60 annual), Hotel €9 (€7.20 annual). Annual is 20 percent off and selected by default. The estimate under each price is rate times rooms.
- One family, Onest, sets everything. Headlines are weight 600 with tight tracking; text is 400 and 500. The only serif on the page is a system serif for the invented customers' own logotypes (the logo row, the proof brand and the hotel name in the booking engine), so they read as other companies' marks.

### Page order

1. Sticky header: wordmark, four links, Log in, Start free trial. Below 960px the links fold into a menu button.
2. Hero: "New" pill, h1 "Keep the commission. Keep the guest.", lead, two buttons, three assurances; photo with the thread card and the booking card.
3. Logo row: six invented guesthouse wordmarks set in type, in grey.
4. How it works: four steps on a timeline, each with its real duration.
5. The product: a 12-column bento with four cells (booking engine, shared inbox, arrivals, room calendar), each with a working miniature.
6. Photo band: breakfast, a late check-in, a direction sign, each with a small status chip.
7. Customer story: the quote and three figures on the left, the hotel itself on the right with a share-of-direct chart pinned to its sky. Below 1120px the photograph comes first.
8. Testimonials: three owners with their room counts.
9. Pricing: billing toggle, rooms stepper, three plans, the small print.
10. FAQ: seven questions in an accordion beside a support note.
11. Closing panel: sage panel with a coastal photograph and a guest-side booking widget.
12. Footer: four link columns and a legal row.

## Colour

The ground is `mist` (`#F3F6F1`), an off-white with a little green in it, so the page and the pine accent read as one family; text is `ink` (`#1A1F1C`), a near-black leaning the same way, and the greys (`ink-soft`, `muted`, `wordmark`, `disabled`) follow it. White `card` is reserved for interface surfaces, so every piece of the product reads as a thing you could click.

The single accent is `accent` (`#2C5A49`), a pine green: the colour of a painted front door or a guesthouse sign. It marks direct bookings everywhere (booking confirmation dot, selected dates, the "direct" bars in the room calendar, the share-of-direct chart), so the accent carries meaning: green is money you kept. Inside the product pictures it also fills the product's own small controls, as a real interface would: the Send button on the suggested reply, the Unread dots, the Reserve button and the done marks in the setup plan. On the site itself it is limited to the check marks in feature lists and the first step marker; the site's own buttons, Start free trial among them, are ink. It is never used for decoration. `accent-tint` (`#D4E5DA`) with `on-accent-tint` (`#1F4537`) is the quiet version for chips and the "You keep" row.

Three soft panel colours tint the bento cells: `sand` (`#EDEDE6`), `sage` (`#E0E8E1`) and `blush` (`#F2EAE5`). `sage` is a step darker than the ground so it still reads as a panel on it, while `sand` (a pale stone) and `blush` keep a little warmth against the cool ground so the four cells do not blur into one. They sit close to the ground so the page stays calm; the white cards inside them carry the contrast.

Two booking-source colours appear only in the product UI: `travel-site` (`#E9DDC7`) for bookings from travel sites, a dull tan that looks like money leaving, and `phone` (`#DCE3EA`) for phone and email. Each has an `on-` partner measured above 7:1.

`muted` (`#5E6761`) is the darkest grey that still feels secondary; it passes 4.5:1 on `mist`, `card`, `sand`, `sage` and `blush` (lowest 4.68:1 on `sage`). `ink-soft` (`#49514C`) is for running text that should step back from headings.

The featured plan inverts to `ink` with `on-ink` text, `muted-on-ink` (`#CBD3CD`) for its secondary lines and `accent-on-ink` (`#9CC7B4`) for its check marks.

## Typography

One Google family in one link: **Onest** (400, 500, 600). The customer logotypes use `--font-logo`, a system serif stack (Iowan Old Style, Palatino Linotype, Georgia) that loads nothing.

- Headlines are Onest 600 with tracking between -0.018em (22px titles) and -0.035em (52px prices), the way SaaS templates set a single grotesque. Onest's open counters keep 11px date-picker figures and 12px labels clear, and its slightly rounded terminals keep it friendly rather than bank-like.
- The h1 is two sentences on two lines from 961px up (each sentence is a block span with `white-space: nowrap`), and wraps naturally below that. It is 64px from 1400px up, where the hero copy column widens to 1.1fr against the photo's 0.9fr so "Keep the commission." (about 620px at 64px) fits; between 961 and 1399px it is 4.2vw, at most 58px; on phones it is 44px.
- Figures are proportional everywhere. Onest's tabular figures put the 1 on a full-width slot ("€41 7.00"), which looks broken in prices. Amounts that change in place are right-aligned, so a changing width moves only their left edge.
- Eyebrows are 12px uppercase with 0.08em tracking in `muted`.
- Running text is capped at about 70 characters a line (`max-width` in em on every paragraph).

## Layout and grid

- Content width `page-max` 1232px with a 32px `gutter` (20px below 760px). Sections are 128px apart (80px below 760px).
- The hero is a two-column grid of equal halves. The photo column breaks out of the right gutter to the viewport edge, so the photo is square-cornered on the right and rounded on the left. At 960px and below the hero stacks, the photo returns inside the gutter with all corners rounded, and below 600px the thread card is hidden and the booking card sits under the photo, overlapping it by 64px.
- The bento is a 12-column grid with a 20px gap: 7 and 5 on the first row, 5 and 7 on the second, so the heavy cells cross diagonally. At 1180px and below every cell spans the full width.
- Section heads are split: heading left, a short lead right, aligned to the heading's baseline area.

## Elevation and borders

Two shadows only. `shadow-card` is a barely-there lift for interface cards inside panels. `shadow-float` is the deeper shadow for cards that sit on a photograph (the hero cards, the photo band chips, the arrivals schedule, the share chart, the closing widget), so they look physically placed on the image. Hairlines are `hairline` (10 percent ink); input and secondary-button outlines are `rule` (18 percent ink). No outlines thicker than 1px, no offset shadows.

## Shape

Large, soft radii that belong to a calm product: 24px `panel` for bento cells, photo frames, plan cards and the closing panel; 16px `card` for interface cards; 12px `inner` for boxes inside cards; 8px `tile` for date tiles; `pill` for buttons, tabs, chips and the toggle.

## Motion

Quiet, and only where it explains something.
- Sections below the fold rise 16px and fade in over `dur-reveal` (600ms) the first time they enter the viewport. Reveals are armed on the first scroll and only for elements still below the fold, so the first viewport is never hidden and a full-page capture shows everything.
- FAQ answers open with a `grid-template-rows` transition (`dur-open`, 350ms); closed answers are `visibility: hidden` so screen readers skip them.
- Photographs in the band scale by 3 percent on hover; testimonial cards lift 3px.
- Under `prefers-reduced-motion: reduce` nothing is armed, every transition is cut to 0.01ms with no delay, and the hover movements are removed.

## Imagery

The photographs should look like one shoot made for a small coastal hotel group: natural daylight or warm lamp light, no flash, nobody looking at the camera except in portraits, colour slightly muted (the shared CSS grade is `saturate(0.9) contrast(1.02)`, token `photo-grade`).

Shot list, by slot:

| Slot | File | What it must show | Light and framing |
|---|---|---|---|
| Hero | `photo-hero.webp` | A made bed in a characterful guest room, with space at top right for the thread card and at left for the booking card | Warm lamp light, wide, from the foot of the bed |
| Arrivals cell | `photo-keys.webp` | A key in a front door, the moment of arrival | Daylight, close, soft green background |
| Band 1 | `photo-breakfast.webp` | A laid breakfast table by a window | Morning light, three-quarter from above |
| Band 2 | `photo-window.webp` | A guest alone and at ease in a quiet lounge, seen from behind or in profile | Bright window light, wide, symmetrical |
| Band 3 | `photo-sign.webp` | A sign or wayfinding detail on an old building | Overcast daylight, close |
| Customer story | `photo-cottage.webp` | The customer's own house: a small hotel on the coast | Bright day, the building filling the left two-thirds |
| Closing | `photo-coast.webp` | The landscape a guest is travelling to | Soft weather, the horizon in the upper third |
| Avatars | `photo-ines.webp`, `photo-tomas.webp`, `photo-hendrik.webp`, `photo-aoife.webp` | Head and shoulders, plain background, friendly | Stock portraits only, cropped square |

To replace a photograph, keep the file name, the slot's subject and its light. Export WebP at about quality 78 to 80, longest edge up to 1600px (hero up to 2000px), under 220 KB, and update `width`, `height` and `alt` on the `<img>`. Check that the floating cards still sit over quiet parts of the image (in the hero, the top right and the left third), and adjust `object-position` if not. Every image sits on `photo-bg` so the layout holds before it loads. Credit each file in `PHOTOS.md`. Use only CC0, Public Domain Mark or CC BY photographs with no visible brand marks, and take portraits only from stock providers.

## Components

### Header and mobile menu
Sticky on `mist`; a hairline appears once the page scrolls. Below 960px the links fold into a 44px round menu button that toggles `aria-expanded`, swaps its icon and label, moves focus to the first link, closes on Escape (returning focus to the button), on choosing a link, and when the window widens past 960px.

### Hero cards
The thread card shows a guest's WhatsApp question and a dashed `accent-line` box with a suggested reply. The booking card shows the confirmed direct booking with its total and the commission kept. Their buttons are decorative (`tabindex="-1"`), because the real controls live in the bento.

### Booking engine (live)
A guest-side widget framed by the hotel's own name ("Fonda Llevant") and a "Best rate, booked here" chip. Three weeks of May 2027 as date tiles with nightly prices; Sat 22 is sold out and disabled. The first click sets check-in, the second sets check-out, and a range that crosses a sold-out night restarts at the new date. The summary recomputes nights, room total, city tax, total and the commission kept, and is announced through `aria-live`. Tiles carry `aria-pressed` and full spoken labels ("Fri 14 May, €142 a night").

### Shared inbox (live)
An ARIA tablist (All, Email, SMS, WhatsApp, with counts) filtering four threads. Arrow keys move between tabs with roving `tabindex`; Home and End jump to the ends. Channel chips use the booking-source colours.

### Arrivals
A schedule card over a photograph: four messages for one stay with their send dates and states (Read, Answered, Scheduled).

### Room calendar
A seven-day tape chart for six rooms, bars coloured by source, with a legend and a footer that totals the bars. Below 600px it scrolls sideways inside a focusable, labelled region.

### Photo band, proof and testimonials
Photo frames with a white chip card pinned to the bottom edge. The proof block pairs a photograph and a share-of-direct sparkline with a quote and three figures. Testimonials are three white cards with a portrait, name, place and room count.

### Pricing
A radiogroup toggle (Monthly, Annual with "Save 20%"); arrow keys switch it. A rooms stepper (8 to 60) clamps typed values and disables the button at each limit. Plan cards show the per-room price, an estimate for the chosen room count, a full-width button and a feature list; the middle plan is inverted to `ink` and its focus ring switches to `on-ink`.

### FAQ
Each question is a button inside an `h3` with `aria-expanded` and `aria-controls`; the answer is a labelled region. Plus and minus are drawn, not typed.

### Closing panel and footer
A sage panel with the closing headline and both actions, beside a coastal photograph carrying the guest-side booking widget. The footer has the wordmark, a one-line description, four link columns and a legal row.

## Responsive behaviour

Checked at 360, 375, 414, 480, 600, 640, 768, 900, 961, 1000, 1024, 1100, 1120, 1180, 1200, 1240, 1280, 1440, 1600 and 1920 with no horizontal overflow.
- 1240px and below: the logo row moves under its caption. 1000px and below: three wordmarks per row; 560px and below: two.
- 1180px and below: bento cells go full width.
- 1260px and below: hero cards tighten and the booking card drops below the photo's bottom edge so it never covers the thread card.
- 1120px and below: the hero gap narrows to 48px; the customer story stacks, photograph first.
- 1020px and below: plan cards stack in one column, 560px wide.
- 960px and below: hero stacks and the menu button replaces the links; testimonials stack.
- 760px and below: gutters 20px, sections 80px, header 64px.
- 600px and below: hero tightened so the photo starts inside a 360x800 first screen; booking widget stacks; arrivals schedule widens to the cell; tabs tighten.

## Accessibility

- One `h1`, landmarks (`header`, `nav`, `main`, `footer`), a skip link that is the first tab stop, and `lang="en"`.
- Focus is a 2px `accent` ring with a 3px offset (7.23:1 on `mist`), switched to `on-ink` inside the featured plan (15.33:1 on `ink`).
- Measured text contrast (WCAG 2.x): `ink` on `mist` 15.33:1; `ink-soft` on `mist` 7.51:1; `muted` on `mist` 5.37:1, on `card` 5.85:1, on `sand` 4.98:1, on `sage` 4.68:1, on `blush` 4.93:1; `on-accent` on `accent` 7.88:1; `on-accent-tint` on `accent-tint` 8.15:1; `accent-ink` on `sage` 8.55:1; `on-travel-site` on `travel-site` 7.67:1; `on-phone` on `phone` 8.94:1; `muted-on-ink` on `ink` 10.93:1.
- Below the 4.5:1 line on purpose: the customer wordmarks (`wordmark`, 4.35:1, logotypes) and the sold-out date (`disabled` and `disabled-label`, inactive controls).
- Outlines in `rule` measure 1.44:1 on `mist`. No control depends on its outline to be found: every outlined button, the stepper and the FAQ toggles carry a text label or a filled icon at full contrast. If you remove a label, darken the outline to at least 3:1 (50 percent ink measures 3.17:1 on `mist`).
- Text never sits directly on a photograph; it sits on a white card.
- Every control works by keyboard: dates (Enter or Space), tabs (arrows, Home, End), billing (arrows), stepper (buttons and the number input), FAQ (Enter or Space), menu (Enter, Escape).

## Icons

Inline SVG symbols from Lucide (ISC licence), declared once and referenced with `<use>`. The Fanlight mark (an arched fanlight over a door) and the six customer marks are drawn for this theme.

## Do and don't

- Do keep the accent for direct bookings and the product's own controls inside its pictures. Don't use it for the site's buttons, decoration or headings.
- Do keep the product numbers reconciled when you change any of them.
- Do keep interface pieces on white cards over photographs. Don't set text straight on an image.
- Do keep one family. Don't bring a second webfont back for headings; the system serif is only for customer logotypes.
- Don't add a second accent, gradients, glass effects or a dark mode that changes the green-white ground.
- Don't use real hotel, travel-site or software brand names; the travel sites stay unnamed.
