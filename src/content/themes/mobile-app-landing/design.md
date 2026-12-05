---
version: alpha
name: Mobile App Landing (Lacet)
description: A landing page for a hut-to-hut hiking app. Pale grey-green ground, deep forest ink, one signal orange kept for primary actions and the "you are here" marker, and Manrope for everything. Phones built in HTML and CSS show real app screens against real Alpine photographs.

colors:
  ground: "#EBF0EE"
  on-ground: "#10261C"
  ground-deep: "#DFE7E3"
  on-ground-deep: "#10261C"
  surface: "#F8FAF9"
  on-surface: "#10261C"
  screen: "#FFFFFF"
  on-screen: "#10261C"
  ink: "#10261C"
  on-ink: "#F3F6F4"
  ink-hover: "#1D3D2E"
  muted: "#475A51"
  faint: "#56685F"
  muted-on-ink: "#B4C3BB"
  accent: "#F2611D"
  accent-hover: "#F4783A"
  on-accent: "#10261C"
  ok: "#1E6A46"
  ok-tint: "#DCEBE2"
  full: "#56645D"
  full-tint: "#E7ECE9"
  hairline: "rgb(16 38 28 / 0.10)"
  rule: "rgb(16 38 28 / 0.18)"
  hairline-on-ink: "rgb(243 246 244 / 0.14)"
  field-border: "#7C8D85"
  bezel: "#0D1612"
  bezel-edge: "#2A352F"
  avatar-1: "#CFE0D6"
  avatar-2: "#D9DEE9"
  avatar-3: "#E6DFD0"
  avatar-4: "#DCE6E8"
  scrim: "rgb(10 26 19 / 0.62)"
  on-scrim: "#D9E2DD"
  ok-on-ink: "#9FD3B6"
  press: "#7F8D86"
  map-ground: "#EEF2E6"

typography:
  display:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(42px, 5.3vw, 74px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.035em
  headline:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.5vw, 50px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.03em
  title:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 30px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.02em
  logo:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.03em
  lead:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.4
  small:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.08em
    textTransform: uppercase
  app:
    fontFamily: "Manrope, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"

rounded:
  sm: 8px
  md: 12px
  lg: 20px
  xl: 28px
  full: 999px
  phone: 46px
  screen: 37px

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
  gutter: "clamp(20px, 5vw, 96px)"

layout:
  content-width: 1248px
  header-height: 72px
  hero-stage-height: 572px
  phone-width: 292px
  phone-height: 604px
  feature-photo-height: 560px
  route-columns: 4
  route-columns-tablet: 2
  route-columns-mobile: 1
  route-ratio: "4 / 5"
  breakpoint-wide: 1180px
  breakpoint-nav: 1023px
  breakpoint-mobile: 767px
  breakpoint-narrow: 560px

elevation:
  shadow-card: "0 1px 2px rgb(16 38 28 / 0.06), 0 8px 24px -12px rgb(16 38 28 / 0.18)"
  shadow-float: "0 2px 6px rgb(16 38 28 / 0.08), 0 24px 48px -20px rgb(16 38 28 / 0.38)"
  shadow-phone: "0 30px 60px -24px rgb(8 22 15 / 0.55), 0 10px 20px -10px rgb(8 22 15 / 0.3)"

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 320ms
  reveal: 560ms
  reveal-distance: 16px
  photo-grade: "saturate(0.86) contrast(0.97) brightness(1.02)"

components:
  header:
    backgroundColor: "rgb(235 240 238 / 0.88)"
    textColor: "{colors.on-ground}"
    height: "{layout.header-height}"
    borderColor: "{colors.hairline}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    height: 44px
    paddingInline: 20px
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.on-ground}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
    height: 44px
  button-small:
    height: 38px
    fontSize: 14px
  store-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    captionColor: "{colors.muted-on-ink}"
    rounded: "{rounded.md}"
    height: 52px
  store-button-light:
    backgroundColor: "{colors.on-ink}"
    textColor: "{colors.ink}"
    captionColor: "{colors.muted}"
  pill:
    borderColor: "{colors.rule}"
    rounded: "{rounded.full}"
    badgeBackground: "{colors.ink}"
    badgeText: "{colors.on-ink}"
  phone-frame:
    backgroundColor: "{colors.bezel}"
    edgeColor: "{colors.bezel-edge}"
    rounded: "{rounded.phone}"
    width: "{layout.phone-width}"
    height: "{layout.phone-height}"
    padding: 9px
    shadow: "{elevation.shadow-phone}"
  app-screen:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.on-screen}"
    rounded: "{rounded.screen}"
    typography: "{typography.app}"
  status-chip-ok:
    backgroundColor: "{colors.ok-tint}"
    textColor: "{colors.ok}"
    rounded: "{rounded.full}"
    height: 22px
  status-chip-full:
    backgroundColor: "{colors.full-tint}"
    textColor: "{colors.full}"
    rounded: "{rounded.full}"
    height: 22px
  toast:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.on-screen}"
    rounded: "{rounded.lg}"
    width: 316px
    shadow: "{elevation.shadow-float}"
  feature-tab:
    textColor: "{colors.on-ink}"
    secondaryText: "{colors.muted-on-ink}"
    selectedBackground: "rgb(243 246 244 / 0.07)"
    selectedBorder: "{colors.hairline-on-ink}"
    rounded: "{rounded.lg}"
  route-card:
    imageRatio: "{layout.route-ratio}"
    rounded: "{rounded.lg}"
    chipBackground: "{colors.screen}"
  save-toggle:
    backgroundColor: "{colors.screen}"
    pressedBackground: "{colors.ink}"
    pressedText: "{colors.on-ink}"
    size: 38px
    rounded: "{rounded.full}"
  review-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.lg}"
    padding: 32px
  plan-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.lg}"
  plan-card-featured:
    backgroundColor: "{colors.screen}"
    borderColor: "{colors.rule}"
    shadow: "{elevation.shadow-card}"
  segmented-control:
    backgroundColor: "{colors.ground-deep}"
    selectedBackground: "{colors.screen}"
    rounded: "{rounded.full}"
  faq-row:
    borderColor: "{colors.rule}"
    fontSize: 18px
  download-band:
    rounded: "{rounded.xl}"
    scrim: "{colors.scrim}"
    textColor: "{colors.on-ink}"
    secondaryText: "{colors.on-scrim}"
  select:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.field-border}"
    rounded: "{rounded.sm}"
    height: 36px
  focus-ring:
    color: "{colors.ink}"
    colorOnInk: "{colors.on-ink}"
    width: 2px
    offset: 3px
---

# Mobile App Landing (Lacet)

## Overview

A landing page for Lacet, an invented app for multi-day hut-to-hut walks in the Alps and the Pyrenees. The name is the French word for the hairpin bends that take a mountain path up a slope; the logo mark is one such zigzag ending in an orange dot.

The page sells four things the app does: plan the stages, show live bed availability at mountain huts, keep maps offline, and share one plan with the group. Every claim is shown on a phone screen built in HTML and CSS, with real numbers: a 14.2 km stage with 1,030 m of ascent, an elevation profile drawn from 19 sample points, beds per hut per night.

Order of the page: sticky header, a hero with the headline and store buttons above a wide photograph that carries two phones and a confirmation toast, a press row, two alternating feature rows (stage planner, live hut beds), a dark "On the trail" band with three tabs that swap the phone screen, a route gallery, reviews with a rating breakdown, pricing with a currency switch, FAQ, a download band on a photograph, and the footer.

The point of view: walkers read numbers. The phones and the route cards carry distances, ascents, dates and bed counts in tabular figures, and the photographs show where those numbers happen. Nothing is drawn to stand in for the mountains.

## Colors

- **Ground `#EBF0EE`** is a pale grey-green, the colour of limestone in shade. It keeps the page cool and lets the white phone screens and route chips read as the brightest surfaces.
- **Ground-deep `#DFE7E3`** sits behind photographs while they load, under the currency switch and in the rating bars.
- **Surface `#F8FAF9`** for review and plan cards; **screen `#FFFFFF`** only for app screens, the featured plan, the toast and chips that sit on photographs.
- **Ink `#10261C`** is a deep forest green, used for all text, the store buttons, the dark band, the logo tile and in-app primary buttons. **Muted `#475A51`** for secondary copy; **faint `#56685F`** for labels and meta. On the dark band, **muted-on-ink `#B4C3BB`**.
- **Accent `#F2611D` (signal orange)** appears in exactly two roles: primary actions (header "Get the app", the yearly pass button, the mobile menu button) and one data highlight, the "you are here" marker on the elevation profile, the map and the arrival timeline. Text on it is ink (4.94:1). White on it fails (3.23:1) and is never used. Orange is never used for text. One small exception sits outside the two roles: the dot in the logo is orange, as part of the brand mark, and it never grows into a shape or a background.
- **Status** inside the app: **ok `#1E6A46`** on **ok-tint `#DCEBE2`** for free beds and confirmations; **full `#56645D`** on **full-tint `#E7ECE9`** for full huts. Full is grey, not red, because a full hut is information, not an error.
- **Lines**: hairline at 10% ink for dividers inside cards and screens, rule at 18% ink for outline buttons and FAQ rows, hairline-on-ink at 14% for the dark band.
- **Small roles**: field-border `#7C8D85` for the language select; bezel `#0D1612` and bezel-edge `#2A352F` for the phone frame; avatar-1 to avatar-4 for initials in the group screen; on-scrim `#D9E2DD` and ok-on-ink `#9FD3B6` for secondary text and ticks on the download band; press `#7F8D86` for the invented publication names; map-ground `#EEF2E6` for the in-app map.

Inline SVG inside the app screens uses the same hex values as attributes (ink, accent, faint), plus two map-only tints: contours `#B9C6AE` and water `#9FB7C9`.

## Typography

One family, **Manrope**, from one Google Fonts link at weights 400, 500, 600 and 700. It is a geometric grotesque with open counters and good tabular figures, which matters on a page full of kilometres and metres.

Scale: display `clamp(42px, 5.3vw, 74px)` at weight 500, line height 1.02 and -0.035em; headline `clamp(32px, 3.5vw, 50px)` at 500; title `clamp(24px, 2.2vw, 30px)`; lead 19/1.6 (17 to 18px in the hero side column and feature rows); body 16/24; UI 15px 600; small 14px; labels 12px 600 uppercase at +0.08em.

Inside the phones the scale is an app scale: screen title 18px 700, body 12 to 13px, meta 10.5 to 11.5px, all with `font-variant-numeric: tabular-nums`.

Rules: headings are sentence case and weight 500, never bold. Labels are the only uppercase text. Every number on the page that sits in a column (stats, route facts, prices, rating bars) uses tabular figures.

## Layout

- Content column 1248px with a fluid gutter up to 96px. Sections are 128px apart on desktop, 96px under 1024px and 72px under 768px.
- Section heads use a 7 to 5 split: label and headline left, lead and an optional link right, aligned to the bottom.
- Hero: headline left (7 columns), lead, store buttons and two reassurance ticks right (5 columns). Below, a 572px stage with the photograph, a toast top-left and two phones overlapping on the right, the back one scaled to 0.94 and cut by the stage edge.
- Feature rows: 5 to 7 split, alternating sides. The photograph is 560px tall; the phone sits 40px in from the outer edge and hangs 56px below the photo.
- The dark band: copy and a vertical tab list left (5 columns), a 4:5 photograph at 80% width with the phone on its right edge (7 columns), so the walkers in the photograph stay visible.
- Route gallery: 4 columns of 4:5 cards, 2 under 1180px (4:3), 1 under 560px.
- Reviews and pricing: 4 to 8 split; the rating column is sticky on desktop.

## Elevation & Depth

Three shadows, all tinted with the ink green rather than black: `shadow-card` for the save buttons, the featured plan and the map card; `shadow-float` for the toast and the open mobile menu; `shadow-phone` for the phone frames, which are the only objects that should look physical. Everything else is flat and separated by hairlines or a step in ground colour. The header gains a hairline once the page scrolls.

## Shapes

Rounded but not soft. Phone frames 46px with a 37px screen. Large photographs and the download band 28px. Cards, tabs and route images 20px. In-app cards and store buttons 12px. The language select 8px. Buttons, chips, the pill, the currency switch and save toggles are fully round.

## Components

- **Header**: logo tile and wordmark, five anchor links, Sign in, and an orange "Get the app" button. Translucent ground with a blur; hairline after scroll. Under 1024px the links move into a full-width menu under the header, opened by a round menu button.
- **Store buttons**: plain ink buttons with a download icon and two lines of text, "Download on the / App Store" and "Get it on / Google Play". No store logos. A light version sits on the download band.
- **Phone frame**: a 292 x 604 HTML and CSS frame with a dynamic island, status bar, the app screen and, where the screen needs it, a four-item tab bar (Today, Map, Huts, Group). Every phone carries `role="img"` with a label that says what the screen shows; its contents are hidden from screen readers.
- **App screens** (six): Today (stage 4, stats, elevation profile with done segment and orange marker, tonight's hut), Beds (five huts with free beds or a waitlist), Trip plan (seven stages with totals), Hut card (nights calendar, facts, held beds), Offline map (contours, route, position, saved region card), Group (four walkers, what each has paid), Arrival (ETA card and a timeline).
- **Toast**: white card with a green tick, a two-line message and a time.
- **Feature row**: label with an index ("01, Stage planner"), title, lead, three ticked points with a bold lead phrase, and an optional pair of stats under a hairline.
- **On the trail tabs**: a vertical `tablist` of three large tabs with icon, title and description. Arrow keys, Home and End move between tabs; only the selected tab is in the tab order. The panel swaps the phone screen with a short fade.
- **Route card**: 4:5 photograph with a region chip, a save toggle (`aria-pressed`), the route name as the card link, a one-line summary and three facts (days, distance, ascent).
- **Reviews**: big 4.8 with stars, a five-row distribution, the source and month; one wide quote and two regular quotes with stock portraits.
- **Pricing**: currency switch as a radio fieldset (EUR, CHF, GBP) that rewrites the prices; Free card with an outline button; Yearly pass card on white with the orange button.
- **FAQ**: native `details` and `summary` rows with a chevron that turns.
- **Download band**: photograph with a left-to-right scrim, headline, one line, light store buttons and three requirement ticks.
- **Footer**: brand blurb, four link columns, copyright with photo credits, legal links and a language select.

## Imagery

Twelve photographs: nine landscapes from Wikimedia Commons (eight by one photographer, so they read as one walk in one summer) and three CC0 stock portraits, one from StockSnap and two Unsplash photographs on Wikimedia Commons. Full credits and licences in `PHOTOS.md`.

| Slot | File | Shot |
|---|---|---|
| Hero | `photo-hero.webp` | A path running through alpine pasture to a hut, a big range behind, clear sky. Wide (about 2.2:1), with the right third calm enough to carry two phones. |
| Stage planner | `photo-lacets.webp` | A path climbing in hairpin bends. 4:3 or wider, cropped to 560px tall. |
| Hut beds | `photo-hut.webp` | A hut seen from outside in daylight, rock behind. The left third will be covered by a phone. |
| On the trail | `photo-walkers.webp` | Walkers small on a ridge path, seen from below or behind. Keep them in the left half of the frame. |
| Routes (4) | `photo-route-*.webp` | One view per route: a lake, a cliff band, a granite peak, a pasture. Cropped to 4:5. |
| Download | `photo-cta.webp` | A wide view with a track and walkers small in the lower part, sky in the upper left for the scrim and copy. |
| Portraits (3) | `photo-face-*.webp` | Head and shoulders, 320px square, warm daylight. Adults only. |

How to replace: WebP at about quality 60 to 70, 1600px wide for the hero and download band, 1000px for feature photos, 800px for route cards, each under 220 KB. Write alt text that says what is in the frame. The shared grade `saturate(0.86) contrast(0.97) brightness(1.02)` is applied through the `.photo` class to pull photographs from different days toward one look. Keep people small or seen from behind; the product is the walk, not a model.

## Do's and Don'ts

- Do keep orange for primary actions and the single "you are here" marker. If something else wants to be orange, it should be ink.
- Do put real, consistent numbers in the app screens. Stage 4 is 14.2 km, +1,030 m on every screen that mentions it.
- Do keep phone screens as interface: lists, numbers, chips and simple SVG lines. The photographs carry the scenery.
- Don't draw mountains, mascots or illustrated scenery inside or around the phones.
- Don't use real store logos or brand marks; the store buttons are text.
- Don't put text directly on a photograph. Use a solid chip, a white card or the scrim, and measure the worst case.
- Don't show the same photograph twice.
- Don't add gradients, glass cards or a second accent.

## Iconography

Lucide icons (ISC licence) as inline SVG symbols at stroke 1.75 (2 for small ticks), round caps and joins: check, check-circle, arrow-right, chevron-down, menu, x, star, bookmark, bed, users, map, route, clock, download, home, wifi-off. The x icon is swapped in by script when the menu opens. Icons sit next to text or carry an `aria-label` on their button. The phone status bar icons (signal, battery) are drawn shapes, not Lucide.

## Tone & Voice

Written for walkers who have done this before. Concrete and calm: "Most of the work of a hut trek happens at a kitchen table in March." Real numbers everywhere (1,140 huts, 7 minutes median update age, 412 MB for Mont Blanc west). Promises are bounded ("Free for one trip a season", "Free to cancel until Sun 11 July"). Buttons say what happens: Get the app, Download free, Get the yearly pass. No exclamation marks, no superlatives.

## Responsive Behavior

- 1440 and up: as in Layout.
- Under 1180: phones in the hero move closer to the edge; routes 2 columns at 4:3; footer brand row spans the top; press row stacks its intro above the names.
- Under 1024: header links move into the menu; hero stacks (headline, then lead and buttons); toast hides; phones centre on the photograph; feature rows, the band, reviews, pricing and FAQ stack to one column; the band's photo goes full width at 4:3 with the phone overlapping its lower edge; the download scrim becomes stronger across the whole width.
- Under 768: one phone in the hero (500px stage); feature phones overlap the photo by 96px; reviews and plans one column; download scrim vertical; footer 2 columns; store buttons tighter.
- Under 560: route cards one column; store buttons share the row equally.
- Under 400: phones scale to 0.94.

Tested at 360, 768, 1024 and 1440 with no horizontal overflow.

## Accessibility

- Landmarks: header, three named navs (Main, Mobile, Legal), main, footer; one h1; a skip link as the first tab stop.
- Phones, the toast, star ratings and the press row are `role="img"` with a text label; their inner content is hidden from assistive tech so it is not read twice.
- Tabs follow the WAI-ARIA tabs pattern with roving tabindex. Save toggles use `aria-pressed` and update their label. The currency switch is a fieldset of radios. FAQ uses native disclosure. The mobile menu button reports `aria-expanded`, Escape closes it and returns focus.
- Focus ring: 2px ink outline at 3px offset on light grounds, on-ink on the dark band.
- Reduced motion: scroll reveals are never set up, smooth scrolling is off, and hover zoom, screen fades and chevron turns have no transition.

Measured contrast (WCAG 2.x):

| Pair | Ratio |
|---|---|
| ink on ground | 13.85:1 |
| muted on ground / ground-deep / surface | 6.40:1 / 5.85:1 / 7.03:1 |
| faint on ground / ground-deep / surface / screen | 5.15:1 / 4.71:1 / 5.66:1 / 5.93:1 |
| on-ink on ink / ink-hover | 14.66:1 / 10.97:1 |
| muted-on-ink on ink / on selected tab | 8.71:1 / 7.14:1 |
| ink on accent / accent-hover (primary button) | 4.94:1 / 5.77:1 |
| ok on ok-tint (chip) | 5.31:1 |
| full on full-tint (chip) | 5.20:1 |
| faint on map-ground | 5.22:1 |
| field-border on surface (non-text, 3:1) | 3.34:1 |
| accent marker on screen (non-text, 3:1) | 3.23:1 |
| download headline / text / ticks over photo, worst pixel at 1440 | 4.86:1 / 5.38:1 / 5.45:1 |
| same at 768 | 9.90:1 / 5.00:1 / 7.73:1 |
| same at 360 | 11.21:1 / 7.63:1 / 7.25:1 |

The press names (press on ground, 3.01:1) are logotypes inside one labelled image.

## Adaptation boundaries

Safe to change: the brand, copy, routes, huts and numbers (keep them consistent across screens), photographs, the currency list and prices (in the `prices` object of the script), the accent hue (keep ink text on it at 4.5:1 or more), and the font, as long as it is one grotesque with tabular figures.

Keep: one accent with two roles, phones as HTML interface rather than images, the cool pale ground with forest ink, real photographs with people small in them, numbers in tabular figures, and text over photographs only on a chip, card or measured scrim.

This is a single landing page. Sign in, route detail and the app itself are not included; the six phone screens show their visual language.
