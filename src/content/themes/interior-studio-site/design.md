---
version: alpha
name: Interior Studio Site
description: A quiet, photography-led website for a small interior architecture studio, built to show finished rooms, explain how the studio works and take a project enquiry.

colors:
  background: "#ECEDEA"
  on-background: "#1B1D1A"
  background-alt: "#E1E3DF"
  on-background-alt: "#1B1D1A"
  surface: "#F8F9F7"
  on-surface: "#1B1D1A"
  ink: "#1B1D1A"
  on-ink: "#ECEDEA"
  ink-hover: "#353932"
  text-secondary: "#4A4F48"
  text-muted: "#5A6058"
  accent: "#8A5432"
  on-accent: "#FFFFFF"
  error: "#A23A2A"
  on-error: "#FFFFFF"
  line: "rgba(27, 29, 26, 0.12)"
  line-strong: "rgba(27, 29, 26, 0.28)"
  field-line: "#787E76"
  photo-placeholder: "#D5D8D2"
  footer: "#282C23"
  on-footer: "#EEF0EC"
  on-footer-muted: "#A9AF9F"
  footer-line: "rgba(238, 240, 236, 0.14)"

typography:
  display:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(42px, 6vw, 88px)"
    fontWeight: 300
    lineHeight: 1.0
    letterSpacing: -0.045em
  headline:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.7vw, 52px)"
    fontWeight: 350
    lineHeight: 1.06
    letterSpacing: -0.035em
  title:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(21px, 1.7vw, 25px)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.02em
  wordmark:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.035em
  lede:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.005em
  label:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
    textTransform: uppercase
  numeral:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em

rounded:
  none: 0
  sm: 2px
  pill: 999px

spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  2xl: 80px
  gutter: 24px
  mobile-gutter: 16px
  page-pad: "clamp(20px, 5vw, 72px)"
  section: "clamp(88px, 10vw, 144px)"

layout:
  content-max: 1296px
  columns: 12
  header: 76px
  header-compact: 60px
  header-mobile: 64px
  header-compact-mobile: 56px
  breakpoint-desktop: 1024px
  breakpoint-desktop-narrow: 1279px
  breakpoint-mobile: 719px

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  duration: 560ms
  rise: 16px
  photo-grade: "saturate(0.9) contrast(0.98)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 44px
    paddingInline: 22px
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-small:
    height: 36px
    paddingInline: 16px
    fontSize: 14px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.sm}"
    height: 44px
  link-arrow:
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    fontSize: 15px
    minHeight: 40px
  header:
    backgroundColor: transparent
    backgroundColorScrolled: "rgba(236, 237, 234, 0.94)"
    borderColorScrolled: "{colors.line}"
    height: "{layout.header}"
    heightScrolled: "{layout.header-compact}"
  filter-tab:
    textColor: "{colors.text-muted}"
    textColorActive: "{colors.ink}"
    indicatorColor: "{colors.accent}"
    indicatorHeight: 1px
    minHeight: 40px
  project-card:
    backgroundColor: "{colors.photo-placeholder}"
    rounded: "{rounded.none}"
    metaPaddingTop: 18px
    typeColor: "{colors.accent}"
  project-dialog:
    backgroundColor: "{colors.background}"
    backdrop: "rgba(27, 29, 26, 0.55)"
    rounded: "{rounded.sm}"
    barHeight: 64px
    inset: 24px
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.field-line}"
    borderColorError: "{colors.error}"
    rounded: "{rounded.sm}"
    height: 44px
    paddingInline: 14px
  choice:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.field-line}"
    selectedBackground: "{colors.ink}"
    selectedText: "{colors.on-ink}"
    rounded: "{rounded.sm}"
    height: 40px
  footer:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.on-footer}"
    mutedText: "{colors.on-footer-muted}"
    dividerColor: "{colors.footer-line}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 3px
---

# design.md: Arden Lowe, interior studio site

> This file is the source of truth for the theme. Tokens are normative and equal the CSS custom properties in `index.html`; the prose explains why those values exist and how to keep the character when you change them.

## Overview

Arden Lowe is an invented six-person interior architecture studio in Bristol that designs homes, small hotels and restaurants. The site has three jobs, in this order: show finished rooms well enough that a prospective client can judge the work, explain how a project runs so the client knows what they are buying, and take a project enquiry that a partner can answer.

The base implementation is `index.html`, a single self-contained file (HTML, CSS and vanilla JS, one Google Fonts link). `components.html` puts every component on one sheet with the same tokens and class names. `PHOTOS.md` lists every photograph with its creator, licence and source.

**Personality**: calm, exact, cool in the frame and warm in the pictures, confident enough to leave space empty.

**Style direction**: an architect's portfolio, not a lifestyle magazine. A cool plaster ground with a faint green-grey cast, slightly darker plaster bands, near-black ink, a deep olive footer, one leather-tan accent taken from the hero chair, and a light grotesque set tight for every headline. The only serif is an italic used for numerals. The interface is cool and neutral on purpose so the oak, linen and leather in the photographs read as the warm part of the page.

**The one distinctive decision**: the project grid is placed by hand on a 12-column grid with deliberate offsets (a wide landscape, a tall portrait dropped 200px, a pair, a narrow portrait aligned to the bottom, a full-width room, a closing landscape). It reads as an edited spread rather than a card grid. Everything else is restrained so this has room to work.

### Who it is for

- **Homeowners** renovating a house or flat. They want to see rooms like theirs, understand the stages and know what it costs to start.
- **Hotel and restaurant owners** commissioning a refit. They look for hospitality work, the scope the studio covers (FF&E, lighting, site supervision) and evidence the studio can work to an opening date.
- **Press and peers**, occasionally. The press row and journal are for them.

### Core journeys

- **Judge the work**: hero, then Selected projects, filter by type, open a project in the dialog, step through the others with the arrow keys.
- **Understand the process**: Approach (four stages with a materials photo), then Services.
- **Make contact**: any "Start a project" button, then the enquiry form, then the confirmation with what was sent.

## Colors

The palette is plaster and ink. `background` #ECEDEA is a light neutral grey with a faint green-grey cast, like lime plaster or raw concrete. It is deliberately cooler than the rooms in the photographs, so oak, linen and leather look warm against it instead of matching it (and it keeps the theme clear of the warm stone grounds elsewhere in the catalog). `background-alt` #E1E3DF is one step darker and marks the Approach, Studio and Enquiry sections, so the page alternates in slow bands without hard edges. `surface` #F8F9F7 is a near-white used only inside form fields, so the fields read as places to type. The one deep tone is the footer, a dark olive.

Text runs in three steps, all with the same faint green cast as the ground: `ink` #1B1D1A for headings and anything interactive, `text-secondary` #4A4F48 for body copy, `text-muted` #5A6058 for metadata, labels and counts. All three pass 4.5:1 on every ground (text-muted is the tightest, 5.0:1 on `background-alt`).

`accent` #8A5432 is the tan of the leather chair in the hero photograph. It appears in exactly four places: the active filter underline, the project type (in each card and in the dialog), the italic step numerals in Approach, and the tick in the form confirmation. It never fills a button. Primary actions are ink, because a dark button is the most legible action on a pale photograph-heavy page and it keeps the accent rare enough to mean "this is the category".

`error` #A23A2A is a brick red, distinct from the tan accent: 6.3:1 on `surface` (in fields), 5.1:1 on `background-alt` (the Enquiry section) and 5.6:1 on `background`. Every error also has an icon and a sentence, so colour is never the only signal.

`field-line` #787E76 is the border of inputs and choices. It is darker than the hairlines on purpose: 3.94:1 against `surface`, 3.22:1 against `background-alt` and 3.54:1 against `background`, so the field edge passes the 3:1 non-text contrast rule wherever a form sits.

The footer inverts to `footer` #282C23, a dark olive, with `on-footer` #EEF0EC (12.4:1) and `on-footer-muted` #A9AF9F (6.3:1).

## Typography

Two families from one Google Fonts request.

- **Host Grotesk** for everything a person reads: the display line, headings, project names, the wordmark, body, labels, navigation, buttons and forms. Headlines are set light (300 for the display, 350 for section headings) with tight tracking (-0.045em and -0.035em), which is how contemporary architecture practices set their names and titles: quiet, exact, no flourish. Body runs at 400, labels and buttons at 500.
- **Source Serif 4 italic**, in one small role only: numerals. The Approach step numbers (in the accent) and the studio facts (2011, 37, 9) use it, which gives the figures a second, handwritten-feeling voice next to the grotesque. Do not spread it to headings.

The press row's invented publication mastheads use both families in different weights and cuts because they stand for other publications' logos, not for this studio's voice.

Scale: display clamp(42px, 6vw, 88px) on 1.0; headline clamp(32px, 3.7vw, 52px) on 1.06; title clamp(21px, 1.7vw, 25px) on 1.2; lede 18px; body 16px on 1.5; small 14px; label 12px uppercase at +0.08em (11px under 720px). Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Sentence case everywhere except labels.

## Layout

A 12-column grid inside `content-max` 1296px, with `page-pad` clamp(20px, 5vw, 72px) on each side and a 24px gutter (16px on mobile). Sections are separated by `section` clamp(88px, 10vw, 144px) of vertical space, not by lines.

Section headings sit on the left in seven columns; a short supporting line or link sits on the right, bottom-aligned. Content then uses asymmetric splits: Approach is 5 columns of intro and photo against 6 of steps; Services is 4 against 7; Studio is a 6-column photo against 5 columns of text; Enquiry is 5 against 6.

The project grid is hand-placed only when the filter is "All". When a filter is active, every visible card spans six columns so two sit side by side, because a sparse hand-placed layout with holes in it looks broken.

## Elevation & Depth

There is no shadow anywhere. Depth comes from the photographs and from tone: `background-alt` sections, the olive footer and the dialog backdrop at rgba(27, 29, 26, 0.55). The sticky header gains a 94% plaster background, a 10px backdrop blur and a hairline when the page scrolls, which is the only layered surface on the page.

## Shapes

Square. Photographs have no rounding at all (`rounded.none`), because rounded photo corners read as app cards and this is a portfolio. Buttons, inputs, choices and the dialog take `rounded.sm` 2px, just enough to stop the edges looking sharp on a high-density screen. `rounded.pill` is reserved for the tick and the tiny fact separators. Dividers are 1px hairlines in `line` or `line-strong`.

## Motion

Motion is slow and small. `ease` cubic-bezier(0.2, 0.7, 0.2, 1), `duration` 560ms, `rise` 16px.

- Sections and cards fade up by 16px as they enter the viewport (IntersectionObserver, once each).
- Photographs settle from a 4% scale to 100% over 1.4s as they reveal; on hover a project photo scales to 102.5% over 900ms.
- Filtering re-runs a 520ms fade up on the cards that remain.
- The dialog rises 16px in 420ms over a 320ms backdrop fade. The mobile menu drops 8px in 320ms.
- The header compacts from 76px to 60px over 260ms.

Under `prefers-reduced-motion: reduce` none of this runs: reveal elements are shown at once, there is no smooth scrolling, the dialog and menu appear without animation and hover zoom is off. Reveals also only apply when JS has run (`.js` on the root), so the page is complete without scripts.

## Imagery

Fourteen photographs, all real rooms, all from Wikimedia Commons under CC0 or CC BY 2.0 (see `PHOTOS.md`). They are graded together in CSS with `photo-grade` saturate(0.9) contrast(0.98), so a set from several photographers reads as one studio's archive.

**Point of view**: finished rooms photographed in daylight at eye height, from a corner or straight on, with the camera level so verticals stay vertical. Natural light from a window in or near the frame. Palette of pale plaster, oak, walnut, linen, stone and one muted colour (bottle green, rust, sage). No people, no styling props that date the image (no fruit bowls, no laptops, no TV screens), no wide-angle distortion, no dusk shots with every lamp on.

| Slot | File | Shot to replace it with | Ratio on page |
|---|---|---|---|
| Hero | photo-hero.webp | One quiet object in a large daylit room, sheer curtains, the window doing the work. Wide frame, object in the lower third. | 2.4:1 desktop, 4:5 mobile |
| Project, home | photo-eaves-dining.webp, photo-eaves-kitchen.webp | A dining corner, then a detail of the same flat (joinery, worktop). | 3:2 |
| Project, hotel | photo-guesthouse-hall.webp, photo-guesthouse-vanity.webp | A corridor or stair with one strong material, then a bathroom detail. Portrait. | 4:5 |
| Project, restaurant | photo-sala-booth.webp, photo-sala-table.webp | Two portrait frames of one room: the seating, then a table close up. | 3:4 pair |
| Project, hotel | photo-orchard-bed.webp, photo-orchard-room.webp | A guest room bed wall, then the room toward its window. | 3:4 |
| Project, home | photo-loft-room.webp | A wide, nearly empty room with one or two pieces. | 16:7 desktop, 4:3 mobile |
| Project, restaurant | photo-garden-room.webp, photo-garden-table.webp | A dining room with a distinctive wall, then one laid table. | 3:2 |
| Approach | photo-approach-samples.webp | Materials at close range: timber, stone or fabric samples, flat light. | 4:3 desktop, 16:9 tablet |
| Studio | photo-studio.webp | The studio's own table and room, empty, in daylight. | 3:2 |

**How to replace**: keep the file names (or change the `src` in `index.html` and in the `projects` object in the script, which also holds the dialog photos and their alt text). Export the long edge at 1600px (2000px for the hero), WebP around quality 75, under 220KB each. The page crops with `object-fit: cover`; adjust `object-position` on `.hero-figure img` if the subject sits elsewhere. Update `alt` text and the credit lines in the footer and the dialog, and replace `PHOTOS.md`.

Text never sits on a photograph. Captions and project names sit below each image on the page background, so contrast never depends on the picture.

## Components

`components.html` shows each of these with its states.

### Header
Sticky. Wordmark left, five section links and a small "Start a project" button right. Transparent at the top of the page; as soon as the page scrolls it compacts and gains its plaster background and hairline. The current section's link is ink with a 1px underline (set by IntersectionObserver and `aria-current`). Under 1024px the links and button give way to a "Menu" button that opens a full-screen menu panel.

### Buttons and links
Primary button: ink fill, plaster text, 44px. Small button: 36px, header only. Ghost button: transparent with a `line-strong` border, used for secondary actions like "Send another enquiry" and dialog navigation. Arrow link: text with a hairline underline and a 16px Lucide arrow whose gap opens on hover.

### Filter
Text tabs with counts, not pills. Active tab is ink with a 1px tan underline, the others are `text-muted`. Buttons use `aria-pressed`; a polite live region announces "Showing 2 hotel projects".

### Project card
Photograph (or a pair), then the project name in the title style, then location, year and type separated by small dots, then an optional one-line description. The whole card is one button (a stretched `::after`), and the focus ring goes round the whole card.

### Project dialog
Native `<dialog>`, inset 24px from the viewport, with a top bar (count and Close), photographs on the left and a sticky text column on the right: type label, name, a facts list (location, completed, scope), two short paragraphs, the photo credit and previous and next buttons. Escape, the Close button and a backdrop click all close it; arrow keys move between projects; focus returns to the card that opened it. On mobile it fills the screen and the text comes before the photographs.

### Steps, services, team, journal
Hairline lists. Steps have a column of italic serif numerals in the accent; services pair a grotesque name with a short description; the team list pairs a name at weight 500 with a right-aligned role; journal entries are a full-width row with date, title, a one-line summary and an arrow.

### Press row
Six invented publication wordmarks set in the theme's two fonts with different weights, tracking and small caps, all in `text-muted`. They are text, not images, so they recolour with the theme. Replace them with real logos only if the studio has actually been published there.

### Enquiry form
Name, email, project type (three choice buttons), budget band (select) and a message of at least 20 characters. Validation runs on submit, and after that live as the person corrects each field (a field the person has filled is also checked when they leave it): the field border turns `error`, an icon and a sentence appear under it, `aria-invalid` and `aria-describedby` are set, and focus moves to the first invalid field. A valid submit disables the button for a moment, then replaces the form with a confirmation that names the person, repeats their email, project type and budget, and offers "Send another enquiry".

### Footer
Dark. Wordmark and one line, studio address, hours, links, then a bottom row with the company line, the photo credits and "Back to top".

## Do's and Don'ts

- Do let photographs run edge to edge of their columns with no frame, border or radius.
- Do keep one photograph per idea. A project gets one or two frames on the page; the rest belong in the dialog.
- Do keep the accent rare. If it appears on more than a handful of elements it stops meaning anything.
- Do write captions as facts: place, year, type, scope.
- Do keep primary actions ink, and label them with what happens ("Send enquiry", "Start a project").
- Don't put text on photographs or add gradient scrims to make it legible.
- Don't add shadows, glass cards, rounded photos or decorative shapes.
- Don't introduce a third font or a second accent colour, and don't move the serif into headings.
- Don't warm the ground back up to beige: the cool plaster is what lets the photographs carry the warmth.
- Don't use stock-photo clichés: compasses on drawings, hands over plans, people pointing at screens.
- Don't fake press. The press row is placeholder content and must be replaced or removed before launch.

## Responsive Behavior

| Range | Behavior |
|---|---|
| 1280px and up | Full 12-column layout, hand-placed project grid, side-by-side sections |
| 1024px to 1279px | Same layout; hero aside, section heads and studio columns rebalance so text columns do not get too narrow; the press label moves above the wordmarks so all six stay on one line |
| 720px to 1023px | Menu button replaces the nav; projects use a 6-column grid with portraits in pairs; all split sections stack, text before photograph (the Studio heading and team come before the studio photo and facts, which is also the source order); the dialog stacks with text first |
| Under 720px | One column throughout; hero photo becomes 4:5; the wide loft photo becomes 4:3; labels drop to 11px; the dialog fills the screen; studio facts stay in three narrow columns |

Checked at 360, 768, 1024 and 1440px.

## Accessibility

- All text pairs meet WCAG AA. On `background`: ink 14.4:1, text-secondary 7.1:1, text-muted 5.5:1, accent 5.3:1, error 5.6:1. On `background-alt`: ink 13.1:1, text-secondary 6.5:1, text-muted 5.0:1, accent 4.8:1, error 5.1:1. On `surface`: ink 16.1:1, text-secondary 7.9:1, placeholder 6.1:1, accent 5.9:1, error 6.3:1. Footer: 12.4:1 and 6.3:1. Form field edges are 3.94:1 on `surface`, 3.22:1 on `background-alt` and 3.54:1 on `background`.
- No text sits on a photograph.
- A skip link leads to `main`. Landmarks: header, nav, main, footer.
- Focus is visible everywhere as a 2px ink outline with a 3px offset (plaster on the footer, 12.4:1).
- The mobile menu is a modal: the rest of the page is made `inert`, focus is trapped, Escape closes it and focus returns to the Menu button.
- The project dialog is a native modal `<dialog>` with a labelled heading; focus returns to the card.
- The filter uses `aria-pressed` and announces the result count in a live region.
- Form errors use `aria-invalid`, `aria-describedby` and an icon plus text, and focus moves to the first invalid field. The confirmation is a region labelled by its heading and takes focus.
- Every photograph has descriptive alt text that says what is in the room.
- Targets are at least 40px tall; primary buttons and inputs are 44px.
- Reduced motion removes every animation and smooth scrolling.

## Adaptation boundaries

The theme fits any small design practice that sells through finished work: architects, landscape designers, furniture makers, joinery workshops, lighting designers. Change the project types in the filter, the stages in Approach and the services list. Keep the order of the page (work, process, services, people, contact) and keep the enquiry form short.

It is not a shop and not a magazine. A practice that publishes daily or sells products needs a different structure, not more sections on this one.

---

**Last updated**: 2026-12-03

**How AI agents should read this**: YAML tokens are normative and should be used verbatim; they match the custom properties at the top of `index.html`. Prose explains intent. When prose and tokens disagree, tokens win.
