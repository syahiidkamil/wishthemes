---
version: alpha
name: Photographer Portfolio (Tove Brandel)
description: A one page portfolio for a working architecture and landscape photographer. Near-white gallery ground, ink and two greys, one grotesque (Archivo) with a heavy name and quiet small text, square photographs with 2px corners, and a lightbox on the ground colour. There is no accent colour; the photographs are the only colour on the page. Dark mode is built in.

colors:
  ground: "#F8F8F6"
  on-ground: "#161616"
  surface: "#FFFFFF"
  on-surface: "#161616"
  ink: "#161616"
  on-ink: "#F8F8F6"
  ink-hover: "#3A3A39"
  muted: "#5C5C5A"
  faint: "#6F6F6D"
  hairline: "rgb(22 22 22 / 0.12)"
  rule: "rgb(22 22 22 / 0.24)"
  field-border: "#8A8A87"
  photo-bg: "#EAEAE7"
  lightbox: "#F8F8F6"
  error: "#9B2C1F"

typography:
  name:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 5vw, 72px)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: -0.03em
  heading:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(26px, 2.4vw, 34px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.025em
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.015em
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
  small:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: tabular-nums

rounded:
  none: 0px
  sm: 2px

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
  content-width: 1296px
  max-width: 1440px
  header-height: 64px
  columns: 12
  columns-tablet: 6
  breakpoint-hero-stack: 1100px
  breakpoint-nav: 1023px
  breakpoint-mobile: 767px
  hero-ratio: "2000 / 1362"
  hero-ratio-mobile: "4 / 3"
  portrait-ratio: "4 / 5"
  caption-stack-below: 400px

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 320ms
  reveal: 520ms
  reveal-distance: 14px
  photo: 700ms
  photo-hover-scale: 1.015
  photo-grade: "saturate(0.9) contrast(0.98)"

components:
  header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.on-ground}"
    height: "{layout.header-height}"
    borderColor: "{colors.hairline}"
  nav-link:
    textColor: "{colors.muted}"
    activeColor: "{colors.ink}"
    typography: "{typography.ui}"
    activeUnderline: 1px
  icon-button:
    size: 36px
    borderColor: "{colors.hairline}"
    hoverBorderColor: "{colors.rule}"
    rounded: "{rounded.sm}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    height: 44px
    paddingInline: 22px
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.sm}"
    height: 44px
  text-link:
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    hoverBorderColor: "{colors.ink}"
    typography: "{typography.ui}"
  plate:
    backgroundColor: "{colors.photo-bg}"
    rounded: "{rounded.sm}"
    filter: "{motion.photo-grade}"
  caption:
    numberColor: "{colors.faint}"
    titleColor: "{colors.ink}"
    metaColor: "{colors.faint}"
    typography: "{typography.caption}"
  availability:
    dotColor: "{colors.ink}"
    dotSize: 7px
    textColor: "{colors.muted}"
  series-facts:
    labelColor: "{colors.faint}"
    valueColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
  step:
    borderColor: "{colors.rule}"
    numberColor: "{colors.faint}"
  rate-table:
    borderColor: "{colors.hairline}"
    priceColor: "{colors.ink}"
    descriptionColor: "{colors.muted}"
  estimate:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sm}"
    padding: 28px
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.field-border}"
    focusBorderColor: "{colors.ink}"
    errorColor: "{colors.error}"
    rounded: "{rounded.sm}"
    height: 44px
  choice-chip:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    selectedBorderColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 36px
  lightbox:
    backgroundColor: "{colors.lightbox}"
    textColor: "{colors.on-ground}"
    backdrop: "{colors.lightbox}"
  footer:
    textColor: "{colors.muted}"
    borderColor: "{colors.hairline}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 3px
---

# Photographer Portfolio (Tove Brandel)

## Overview

A one page site for Tove Brandel, an invented architecture and landscape photographer based in Copenhagen who shoots for magazines and for the practices that design the buildings. Tove Brandel is not a real person, and the photographs on the page were not taken by her: they are real photographs by seier+seier, published under CC BY 2.0, used here as stand-ins. All captions, years and clients are invented. See `PHOTOS.md`.

The page is built the way working photographers' sites are built: a gallery wall. Near-white ground, small type, wide margins, photographs at generous sizes with plain captions under them, and nothing else asking for attention. A commissioning editor or an architect should be able to see the work, judge whether the eye fits their building, find the day rate and send an enquiry without leaving the page.

Order of the page: a sticky header with the wordmark and section links; a hero with the name, one line on what she does, and current availability, above one large photograph; Selected work as an uneven twelve column grid of six plates; two Series told as short stories (title, years, a paragraph, three facts and three photographs); About with a portrait, two paragraphs and the client list; How commissions work with four steps, a day rate table and a worked example; a contact block with an enquiry form; a footer. Every photograph opens a lightbox that steps through all thirteen plates in page order.

## Colors

- **Ground `#F8F8F6`** is the page and the lightbox. It is a gallery white with the faintest warmth, so a cool grey sky in a photograph does not look dirty against it and a white interior does not disappear into it.
- **Surface `#FFFFFF`** is only for fields, choice chips and the worked example box: the things you type into or read as a document.
- **Photo-bg `#EAEAE7`** sits behind every photograph while it loads.
- **Ink `#161616`** is the name, headings, caption titles, prices and the one solid button. **Ink-hover `#3A3A39`** is the button on hover.
- **Muted `#5C5C5A`** is running copy and descriptions. **Faint `#6F6F6D`** is captions, plate numbers, labels and hints; it still passes 4.5:1 on both ground and surface, so it can carry real information.
- **Lines**: hairline at 12% ink for dividers, rule at 24% ink for step tops, link underlines and quiet button borders, and **field-border `#8A8A87`** for inputs (3.46:1 on surface, past the 3:1 needed for a control boundary).
- **Error `#9B2C1F`** is the only hue in the interface, and it appears only when a field is wrong.
- There is no accent colour. Availability is marked with an ink dot, the active nav link with an ink underline, and the chosen chip with an ink border. If you need an accent for a brand, add it in one place (the status dot) and nowhere else.


### Dark mode

The front matter holds the light values, which are the `:root` custom properties. Dark mode sets the same names under `[data-theme="dark"]`:

| Token | Light | Dark |
|---|---|---|
| ground, lightbox | `#F8F8F6` | `#121212` |
| surface | `#FFFFFF` | `#1A1A1A` |
| photo-bg | `#EAEAE7` | `#1E1E1E` |
| ink, on-ground, on-surface | `#161616` | `#EDEDEA` |
| on-ink | `#F8F8F6` | `#121212` |
| ink-hover | `#3A3A39` | `#FFFFFF` |
| muted | `#5C5C5A` | `#A3A3A0` |
| faint | `#6F6F6D` | `#8E8E8B` |
| hairline | `rgb(22 22 22 / 0.12)` | `rgb(237 237 234 / 0.12)` |
| rule | `rgb(22 22 22 / 0.24)` | `rgb(237 237 234 / 0.26)` |
| field-border | `#8A8A87` | `#6A6A68` |
| error | `#9B2C1F` | `#F08A7A` |

The lightbox goes dark with the page, which is what most photographers want for night viewing; the photographs are untouched. The theme follows the system setting until the switch in the header is used, then remembers the choice.

## Typography

One family, **Archivo** (Google Fonts, variable, Open Font Licence), at 400 and 500 for everything, and 600 for the name alone. No italics, no uppercase labels, no letter-spaced small caps. The voice of the page is the photographs; the type is a caption rail.

- **Name** `clamp(44px, 5vw, 72px)`, 600, line height 0.96, tracking -0.03em (`--fw-name`, `--ls-name`). It is the largest and the only heavy text on the page, reaches 72px at 1440px wide, and gives the first view its weight while everything around it stays at 400.
- **Heading** `clamp(26px, 2.4vw, 34px)`, 400, for section titles.
- **Title** 20px, 500, for series titles, the rate table heading and the worked example.
- **Lead** 17px at 1.6 for About and the contact intro; **body** 16px; **UI** 14px 500 for nav, buttons and the availability line.
- **Small** 13px for caption titles and form labels; **caption** 12px with tabular figures for places, years, plate numbers and hints.

Rules: sentence case everywhere. Years, prices and plate numbers use tabular figures. The wordmark is the name in 15px 500 followed by "Photographer" in faint 400.

## Layout

- Container max 1440px with a fluid gutter that reaches 72px, so the content column is 1296px. Twelve columns, 24px gaps (16px on phones).
- Sections are 128px apart on desktop, 96px under 1024px and 72px under 768px, each separated by a hairline.
- **Hero**: a three part head row (name in columns 1 to 5, the line in 6 to 9, availability in 10 to 12) aligned to the bottom, then the hero photograph full content width at its own ratio (about 3:2). Under 1100px the name takes its own row. Under 768px the photograph goes edge to edge at 4:3 with square corners.
- **Selected work**: an uneven grid. Ring 7 columns at 3:2; Wall 4 columns at 4:5 dropped 136px; Snow 5 columns square, offset one column; Steps 5 columns at 4:3, aligned to the bottom; Canopy 4 columns at 3:4; House 7 columns at 12:7. Rows are 112px apart. The unevenness is deliberate: it reads as a selection someone hung, not a template grid.
- **Series**: text in a sticky three column rail beside eight columns of photographs. Series one is a tall plate beside two stacked 4:5 plates; series two flips the text to the right and puts one wide 3:2 plate over two squares.
- **About**: a 4:5 portrait in four columns, copy in seven, clients in three columns under a hairline.
- **Commissions**: four steps under a rule, then the rate table (seven columns) beside the worked example box (four).
- **Contact**: intro and details in five columns, the form in six.
- **Captions** sit 12px under the photograph as a three part line: number, title, place and year. When a plate is narrower than 400px (a container query, not a breakpoint) the place and year drop under the title.

## Elevation & Depth

Flat. No shadows anywhere. Depth comes from the photographs alone. The header gets a hairline once the page scrolls. On hover a photograph scales to 1.015 over 700ms, enough to show it is clickable without making the grid move.

## Shapes

Photographs, buttons, fields, chips and the worked example take a 2px radius, which reads as square. The hero photograph on phones is fully square because it touches the screen edges. The status dot is the only round shape.

## Components

- **Header**: wordmark left, five section links, a dark mode switch (`aria-pressed`). The current section is marked with `aria-current` and a 1px ink underline. Under 1024px the links move into a drop down panel behind a menu button.
- **Availability**: an ink dot, "Booking from 11 January 2027" in UI weight, one line of detail in muted, and a text link to the form.
- **Plate**: a `<button>` wrapping the photograph, with an accessible name "Plate 03, Bank wall, November. Open larger". Caption below as described in Layout.
- **Series story**: kicker (Series 01, years), title, one paragraph, then a small definition list (Places, Published or Shown, Plates).
- **Client list**: three short lists (Publications, Practices, Books) with faint headings. Names only, no logos.
- **Steps**: numbered, each hung from a 1px rule.
- **Rate table**: a real `<table>` with row headers, muted descriptions and right aligned tabular prices; a VAT note under it. On phones each row becomes a block with the price floated right.
- **Worked example**: the one boxed element: surface, hairline border, a line of context and a short sum ending in a total row on a stronger rule.
- **Enquiry form**: name, email, a radio group of chips (What is it for?), building and town, an optional "ready from", and a message of at least 20 characters. Errors appear under each field on blur or submit, set `aria-invalid`, and a polite status line counts the fields that need attention; focus moves to the first one. On success the form is replaced by a thank you note that uses the first name, with a quiet button to send another.
- **Lightbox**: a native `<dialog>` opened with `showModal()`, filling the screen in the ground colour. Plate count top left, close top right, previous and next beside the photograph (under it on phones), and a caption row with title, place, client and the alt text. Arrow keys move and wrap, Escape closes, focus returns to the plate that opened it, page scroll is locked while open.
- **Footer**: name and one line, three link columns, a bottom row with Back to top and the credit line: "Photographs by seier+seier (flickr.com/photos/seier), CC BY 2.0, used here as stand-ins. Tove Brandel is an invented name for this template." The creator name links to the Flickr profile and "CC BY 2.0" to the licence deed. Replace the line when you replace the photographs.

## Imagery

Thirteen photographs and one portrait. The thirteen are all by one photographer, seier+seier, so the set holds together the way a real portfolio does: one eye, one kind of light, one set of habits. **They were not taken by Tove Brandel, who is invented.** The portrait is a separate CC0 stock photograph of a model. Full credits, real subjects and every change made are in `PHOTOS.md`.

What the set has in common, and what to keep when you replace it with your own work:

- Overcast, flat northern light. No golden hour, no blue skies, no drama in the sky that the building did not earn.
- Concrete, stone, brick and white plaster. Buildings shown in their site: grass, water, trees and weather in the frame.
- A mix of wide views and close details in the ratio of roughly two to one. Three black and white frames among colour ones, which is normal for an architecture photographer.
- Cool grey palette. The shared grade `saturate(0.9) contrast(0.98)` on every plate pulls the colour frames slightly toward the black and white ones.
- People appear only at a distance, as scale.

Shot list:

| Slot | File | Shot |
|---|---|---|
| Hero, plate 01 | `photo-hero.webp` 2000x1362 | The strongest single building in its landscape, landscape format, horizon low, a lot of sky. This is the first thing seen; it should be calm, not busy. |
| Work 02 | `photo-ring.webp` 2000x1299 | A whole building on open ground, landscape. |
| Work 03 | `photo-wall.webp` 2000x1838 | A facade detail, black and white works well. Shown at 4:5 crop. |
| Work 04 | `photo-snow.webp` 2000x2000 | A house in weather (snow, rain, fog). Square. |
| Work 05 | `photo-steps.webp` 2000x1463 | A public building from the street, strong lines. 4:3. |
| Work 06 | `photo-canopy.webp` 1500x2000 | A tall view under a canopy or roof. 3:4. |
| Work 07 | `photo-house.webp` 2000x1165 | A small building with landscape around it, wide. 12:7. |
| Series 1 (3) | `photo-pavilion`, `photo-nave`, `photo-stair` | Three interiors on one theme. One tall, two 4:5. |
| Series 2 (3) | `photo-lattice`, `photo-coping`, `photo-panels` | Three details on one theme. One 3:2, two square. |
| About | `photo-portrait.webp` 512x640 | The photographer at work, outdoors, camera visible. 4:5. |

How to replace: export WebP at about quality 80, 2000px on the longest edge for every plate (the lightbox shows them large), under 220 KB each, about 2 MB for the set. Keep the file names or update `src`, `width` and `height` in `index.html`. Update `data-title` and `data-meta` on each plate button, the visible caption, and the alt text; alt text says what is in the frame. The lightbox reads everything from the plate buttons, so it needs no other change.

## Do's and Don'ts

- Do let the photographs be the only colour. No accent, no tinted section backgrounds.
- Do put captions under photographs. Never on them: no overlays, no scrims, no hover text.
- Do keep one solid button on the page (Send enquiry). Everything else is a text link or a quiet button.
- Do show prices. Photographers who list a day rate get better enquiries.
- Don't use a black lightbox in light mode. A print is hung on a white wall; the photograph should be seen the same way.
- Don't crop the hero to a short banner. It keeps its own ratio.
- Don't add a carousel, autoplay or parallax. People scroll a portfolio at their own pace.
- Don't mix in photographs from other photographers to fill a slot. A set that does not hold together is the first thing an art director notices.

## Iconography

Lucide (ISC licence), inline SVG at 18px with a 1.5 stroke, round caps and joins: moon, sun, menu, x, arrow left, arrow right, arrow up right. Icon buttons always carry a visually hidden text label.

## Tone & Voice

First person, plain and specific, the way a working photographer writes: what the light needs, how many days, what it costs. Real numbers (nine hours, 15 to 25 photographs, ten working days, €1,450). No superlatives, no "passionate", no exclamation marks. Captions are short nouns: "Bank wall, November".

## Responsive Behavior

- 1440 and up: as described in Layout.
- Under 1100: the name takes its own row above the line and availability.
- Under 1024: section links move into the menu panel; selected work becomes a six column grid (wide plates full width, others in pairs); series stack text above photographs; rates and the worked example stack; the form goes full width.
- Under 768: hero photograph goes edge to edge at 4:3; single column copy; series photographs in two columns; clients in one column; the rate table turns into blocks; lightbox arrows move below the photograph.
- Captions stack by container width, so a narrow plate in any layout gets the stacked caption.

Tested at 360, 768, 1024, 1440 and 1920 with no horizontal overflow.

## Accessibility

- Landmarks: header, nav, main, footer; one h1 (the name); a skip link as the first tab stop.
- Every plate is a real button with a name that includes the plate number and title. The lightbox is a native modal dialog: focus moves in, stays in, Escape closes, focus returns.
- Form fields have visible labels; errors are tied with `aria-describedby` and announced through a polite status region; the choice chips are a fieldset of radios, so arrow keys work.
- Focus ring: 2px ink outline with a 3px offset on everything; fields show an ink border instead.
- Reduced motion: scroll reveals are not set up at all, transitions drop to 1ms, smooth scrolling and the hover zoom are off. Without JavaScript every section is visible.
- No text sits on a photograph, so no contrast depends on an image.
- The theme is chosen before first paint from a saved choice or the system setting, so there is no flash.

Measured contrast (WCAG 2.x):

| Pair | Light | Dark |
|---|---|---|
| ink on ground | 17.02:1 | 15.97:1 |
| ink on surface | 18.10:1 | 14.84:1 |
| on-ink on ink (button) | 17.02:1 | 15.97:1 |
| on-ink on ink-hover | 10.71:1 | 18.73:1 |
| muted on ground | 6.30:1 | 7.41:1 |
| muted on surface | 6.70:1 | 6.88:1 |
| faint on ground | 4.74:1 | 5.70:1 |
| faint on surface | 5.04:1 | 5.30:1 |
| error on ground | 7.12:1 | 7.69:1 |
| error on surface | 7.57:1 | 7.15:1 |
| field-border on surface (non-text) | 3.46:1 | 3.21:1 |

## Adaptation boundaries

- Fits: architecture, interiors, landscape, still life and product photographers; illustrators and printmakers with a body of work; small studios with one principal.
- Change freely: the sections between Selected work and Contact, the series count (one to three), the rate table rows, the currency.
- Keep: the ground lightbox, captions under photographs, no accent colour, one family, quiet at 400 and 500, with only the name at 600, the 2px corners.
- Not a fit: wedding and event photographers who need packages, galleries by date and client proofing; agencies with many photographers; anything where the photographs are bright and saturated enough to need a dark page by default.
