---
version: alpha
name: Fair Copy
description: "A design studio site on a black stage. The headline is a sentence you can rewrite to filter the work, and each project is a flat two-colour plate that floods the whole page with its colour."

colors:
  stage: "#0D0D0D"
  on-stage: "#F2EFE9"
  surface: "#171717"
  on-surface: "#F2EFE9"
  muted: "#A6A29A"
  hairline: "#333333"
  control-border: "#77736C"
  plate-low-hum: "#E8432A"
  on-plate-low-hum: "#1A0A06"
  plate-low-hum-cream: "#FFF3E0"
  on-plate-low-hum-cream: "#1A0A06"
  plate-weights-measures: "#E3A72B"
  on-plate-weights-measures: "#151515"
  plate-lantern-slide: "#CBBBF3"
  on-plate-lantern-slide: "#4E141D"
  plate-port-ellery: "#8CCBF2"
  on-plate-port-ellery: "#10204A"
  plate-tin-leaf: "#14493A"
  on-plate-tin-leaf: "#F7BFD0"
  plate-common-ground: "#172A4D"
  on-plate-common-ground: "#C4EAD6"

typography:
  sentence:
    fontFamily: "\"Bodoni Moda\", Didot, \"Bodoni 72\", Georgia, serif"
    fontSize: 132px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.01em
  statement:
    fontFamily: "\"Bodoni Moda\", Didot, \"Bodoni 72\", Georgia, serif"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.2
  case-title:
    fontFamily: "\"Bodoni Moda\", Didot, \"Bodoni 72\", Georgia, serif"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.15
  body:
    fontFamily: "\"Hanken Grotesk\", \"Helvetica Neue\", sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "\"Hanken Grotesk\", \"Helvetica Neue\", sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "\"Hanken Grotesk\", \"Helvetica Neue\", sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4

rounded:
  none: 0px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 96px
  gutter: 24px
  page-pad: 48px
  stagger-2: 96px
  stagger-3: 40px
  control-height: 44px
  wall-top: 160px
  statement-top: 240px

layout:
  page-max: 1440px
  columns: 12
  wall-columns: 3
  breakpoint-two-columns: 1023px
  breakpoint-one-column: 599px
  text-measure: 34em

motion:
  dur-flood: 450ms
  dur-swap: 200ms
  dur-case: 250ms
  dur-hold: 120ms
  dur-marquee: 64s
  ease-stage: "cubic-bezier(0.4, 0, 0.2, 1)"

components:
  sentence-word:
    typography: "{typography.sentence}"
    fontStyle: italic
    textColor: "{colors.on-stage}"
    underline: 1px
    underlineOffset: 0.08em
    role: button
  plain-select:
    backgroundColor: transparent
    textColor: "the live ink: {colors.on-stage} at rest, the plate ink when flooded"
    borderColor: "the live control colour: {colors.control-border} at rest, the plate ink when flooded"
    optionBackground: "{colors.surface}"
    optionText: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: 44px
    minWidth: 13em
  text-button:
    textColor: "{colors.on-stage}"
    typography: "{typography.label}"
    underline: 1px
    hoverUnderline: 2px
  plate:
    backgroundColor: "per project: {colors.plate-*}"
    textColor: "per project: {colors.on-plate-*}"
    rounded: "{rounded.none}"
    aspectRatios: "4:5, 1:1, 3:2"
    floodOutline: 1px
  plate-caption:
    titleTypography: "{typography.case-title}"
    metaTypography: "{typography.caption}"
    metaColor: "{colors.muted}"
  case-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "the live line colour"
    padding: "{spacing.space-7}"
    titleTypography: "{typography.statement}"
    rounded: "{rounded.none}"
  empty-plate:
    borderColor: "{colors.control-border}"
    aspectRatio: "3:2"
    padding: "{spacing.space-7}"
    lineTypography: "{typography.statement}"
  marquee:
    fontSize: 84px
    lineHeight: 1.1
    borderColor: "{colors.hairline}"
    duration: "{motion.dur-marquee}"
  pause-button:
    height: 44px
    typography: "{typography.label}"
    mark: "two drawn bars, 4px wide"
  ruled-list:
    borderColor: "{colors.hairline}"
    itemTypography: "{typography.case-title}"
    noteTypography: "{typography.caption}"
  focus-ring:
    color: "the live ink: {colors.on-stage} at rest, the plate ink when flooded, {colors.on-surface} in the case panel"
    width: 2px
    offset: 2px
---

# design.md: Fair Copy

> The tokens above are normative and equal the custom properties on `:root` in `index.html` (`stage` is `--stage`, `plate-low-hum` is `--plate-low-hum`, `space-5` is `--space-5`, the one radius is `--radius-none`, motion tokens keep their names). The prose explains why they are what they are, so a rebuild in React, Vue or anything else keeps the idea and not only the values.

## Overview

Fair Copy is a design studio of nine in Glasgow, founded in 2014, making identities, books and signs. Two partners: Ottoline Reyes (new business) and Sem Adeyemi (design). The site is one page: a short top line, the work, the studio, the clients, recognition and contact.

The whole design rests on two ideas.

1. **The headline is the filter.** The H1 reads "We design *things* for *people*." The two italic words are buttons. The first steps through things, identities, books, signs; the second through people, museums and festivals, ferries, shops and banks. The plate wall under it answers at once, and a count line says how many projects match. A combination with no project gets an honest sentence ("Books for ferries: not yet. We would like to.") instead of a blank grid.
2. **Each project is a plate that lights the room.** Every project is a flat artefact in two colours (a festival poster, a tea tin, a deck sign, a museum ticket, book spines, a passbook) drawn as inline SVG with real text. Hovering, focusing or opening one floods the whole page with that plate's ground and ink, like a stage lit in one colour. Leaving returns it to black.

The stage has no colour of its own. That is the point: the work supplies every colour on the page, and the studio supplies only type and order.

**Personality:** exact, literate, quietly confident, a little dry.
**Motion character:** stage lighting. Slow and total, never bouncy.

### Who it is for

Prospective clients (a museum director, a festival producer, a marketing lead at a credit union) who want to see whether this studio has done work like theirs, and designers who might apply. The sentence answers the first question in their own words: "Do you design signs for ferries?" Yes, one project.

## Colour

| Token | Hex | Role | Measured contrast |
|---|---|---|---|
| `stage` | `#0D0D0D` | Page ground at rest | |
| `on-stage` | `#F2EFE9` | All text on the stage | 16.9:1 on stage |
| `surface` | `#171717` | Case panel and the open list of a select | |
| `on-surface` | `#F2EFE9` | Text on surface | 15.6:1 on surface |
| `muted` | `#A6A29A` | Captions, meta lines, the hint | 7.6:1 on stage, 7.1:1 on surface |
| `hairline` | `#333333` | Rules between list rows, marquee borders | decorative |
| `control-border` | `#77736C` | Select borders, the empty plate frame | 4.1:1 on stage |

The six plates, each a ground and an ink:

| Project | Ground | Ink | Ink on ground |
|---|---|---|---|
| Low Hum Festival | `plate-low-hum` `#E8432A` vermilion | `on-plate-low-hum` `#1A0A06` | 4.8:1 |
| Museum of Weights & Measures | `plate-weights-measures` `#E3A72B` ochre | `#151515` | 8.6:1 |
| Lantern Slide Books | `plate-lantern-slide` `#CBBBF3` lilac | `#4E141D` oxblood | 8.3:1 |
| Port Ellery Ferries | `plate-port-ellery` `#8CCBF2` sky | `#10204A` navy | 9.0:1 |
| Tin & Leaf Tea | `plate-tin-leaf` `#14493A` forest | `#F7BFD0` pink | 6.5:1 |
| Common Ground Credit Union | `plate-common-ground` `#172A4D` navy | `#C4EAD6` mint | 10.9:1 |

Low Hum has a third colour, `plate-low-hum-cream` `#FFF3E0`. Cream on vermilion is 3.6:1, so cream is for lettering of 24px and up only (the "Low Hum" display letters). Small text on vermilion always uses the ink. Text on cream uses the same ink (17.6:1).

### The live stage

The page does not paint with the tokens directly. It paints with five live colours that start equal to the stage tokens and change when a plate floods the page:

| Live property | At rest | When a plate floods |
|---|---|---|
| `--lit-ground` | `stage` | the plate ground |
| `--lit-ink` | `on-stage` | the plate ink |
| `--lit-muted` | `muted` | the plate ink |
| `--lit-line` | `hairline` | the plate ink |
| `--lit-control` | `control-border` | the plate ink |

They are registered with `@property` as `<color>` so that one transition on `:root` animates the whole page together. When the page floods, muted text and hairlines take the plate's ink at full strength. There is no grey on a coloured ground: a grey that works on black turns to mud on ochre and fails contrast on lilac.

The case panel sits on `surface` and never floods: it is the fixed reading surface. Everything else is lit, the select fields included. They are transparent with the live ink and live control border, so a light plate never leaves two dark boxes stuck in the hero; only their open option list (drawn by the browser) uses `surface` and `on-surface`.

**Do not** add a brand accent colour. The studio's colour is whichever project you are looking at.

## Typography

Two families, loaded with one Google Fonts link (`display=swap`):

- **Bodoni Moda** (variable: optical size 6 to 96, weight 400 to 900, true italics) for the sentence, the statement, every project title, the recognition list, the client line and "Say hello". Fallback: `Didot, "Bodoni 72", Georgia, serif`.
- **Hanken Grotesk** (400 to 600) for body, labels and captions. Fallback: `"Helvetica Neue", sans-serif`.

| Token | Use | Size and leading |
|---|---|---|
| `sentence` | The H1 | `clamp(48px, 8vw, 132px)`, line 0.95, weight 500, tracking -0.01em |
| `statement` | Studio statement, case headline, empty line, email address | `clamp(26px, 3.6vw, 36px)`, 1.2, weight 400 |
| `case-title` | Plate titles, facts, recognition, partners | 28px (24px on phones), 1.15, weight 500 |
| `body` | Running text | 17px, 1.55 |
| `label` | Navigation, buttons, select text, list rows | 15px, 1.4, weight 500 |
| `caption` | Meta lines, field labels, notes | 13px, 1.4, weight 500 |

Two display sizes are used once each and are not in the type scale: "Say hello" at `clamp(64px, 15vw, 232px)` and the client line at `clamp(40px, 5.6vw, 84px)`.

**The gesture:** roman and italic of a high-contrast didone side by side in one sentence, where the italic always means "you can change this". Italic is reserved for that meaning in the hero; elsewhere it appears only inside the plates' own lettering and in the wordmark.

The italic control words carry a 1px underline set 0.08em below the baseline, thickening to 0.035em on hover. Bodoni Moda has no W and e kerning pair, so the H1 wraps its "W" in a span with `letter-spacing: var(--kern-we)` (-0.1em); without it "We" reads as "W e" at 132px.

Hanken Grotesk has no tabular figures. The theme has no figure columns; keep it that way.

## Layout and grid

- 12 columns, 1440px maximum, 24px gutters, 48px page padding (32px on tablet, 24px on phones).
- Large, uneven spacing is part of the voice: `wall-top` 160px above the plate wall and between later sections, `statement-top` 240px before the studio statement and before contact.
- Running text never exceeds about 34em (well under 70 characters).

Order, top to bottom:

1. Top line: the wordmark in italic, then Work, Studio, Contact.
2. The sentence (H1), the count line with its hint, and the plain filter (two labelled selects and "Show all six").
3. The plate wall: six plates of mixed proportion (4:5, 1:1, 3:2) on a 3-column grid. Tops stagger: column two drops 96px, column three 40px. The order (Low Hum, Tin & Leaf, Common Ground; Lantern Slide, Port Ellery, Weights & Measures) pairs a tall plate with two squares in the first row and puts the tall plate in the unshifted first column of the second, which keeps the gaps under shorter plates small. Rows still align, because the case panel opens under a row. The top edge of the wall rises into the first screen at 1440x900.
4. The case panel, which opens across the full width under the chosen plate's row.
5. The studio statement, then a 5-column paragraph block and a 2x2 list of facts.
6. Clients: a slow marquee of the six names, with a pause button.
7. Recognition: a ruled list, the award left and the project right.
8. Contact: a huge "Say hello", the email address, and three columns (two partners and the studio).
9. Footer.

## Elevation and borders

There is no elevation. No shadows anywhere: the plates are flat print and the stage is flat light. Separation comes from colour (a plate on the stage), from 1px rules in the live line colour, and from space. When the page floods, every plate gains a 1px outline in the live ink so that the plate of the same colour as the stage does not dissolve into it.

## Shape

One radius: `none`, 0px. Plates, panels, selects and buttons are all sharp. The only curves are inside the artwork (the passbook corners, the stamp, the rings), because they belong to the drawn objects, not to the interface.

## Motion

| Token | Value | Use |
|---|---|---|
| `dur-flood` | 450ms | The page taking a plate's colour, and returning to black |
| `dur-hold` | 120ms | Delay before the flood lifts on pointer leave, so crossing the gutter between two plates does not blink black |
| `dur-swap` | 200ms | A control word fading in after it changes |
| `dur-case` | 250ms | The case panel and a refiltered wall fading in |
| `dur-marquee` | 64s | One full pass of the client line |
| `ease-stage` | `cubic-bezier(0.4, 0, 0.2, 1)` | Everything that eases |

Nothing moves on load: the page is finished as soon as it renders. There is no scroll animation, no parallax, no cursor effect.

With `prefers-reduced-motion: reduce` the colours switch at once (no transition), words and panels appear without a fade, scrolling to the case is instant, and the marquee becomes a static wrapped list with no pause button.

## Components

### Sentence word (the signature)

An inline `span` with `role="button"` and `tabindex="0"` inside the H1, so the heading still reads as one sentence. Each has a description ("Kind of work, option 2 of 4. Press Enter for the next option, or use the arrow keys.") kept current as it changes.

- Click, Enter or Space: next option. Arrow Right or Down: next. Arrow Left or Up: previous. Options wrap.
- States: rest (italic, 1px underline), hover (thicker underline), focus (2px ring in the live ink, 2px offset), active (opacity 0.7), changing (200ms fade in).
- The count line is an `aria-live="polite"` region. It carries a visually hidden copy of the whole sentence plus the count ("We design books for museums and festivals. One of six projects."), so a screen reader hears the filter and the answer together.

### Plain filter

Two native selects labelled "Work" and "For" offer the same filter for anyone who does not notice that the italic words are controls. They stay in sync with the sentence both ways. "Show all six" appears only while a filter is active and returns focus to the first word. Selects are transparent, with text and a drawn chevron in the live ink and a 1px border in the live control colour; 44px tall. Their options sit on `surface` so the open list reads on every platform. Disabled: dashed border, live muted text.

### Plate

A `button` holding the artwork (inline SVG, `aria-hidden`), labelled by the caption underneath. The caption (title, meta line and the `+`) opens the case too on click, but the button stays the single keyboard stop. Caption: project title (`case-title`) and a meta line ("Identity, 2026" in `caption`, muted). A `+` sign at the right of the caption turns to `−` when the case is open. `aria-expanded` and `aria-controls` point to the case panel.

- Hover (mouse only) and keyboard focus flood the page with the plate's colours. If both are present, whichever moved last leads, so tabbing to a plate is never overruled by a pointer resting on another. Touch does not flood on tap; tapping opens the case, which floods.
- While a case is open, its plate holds the stage. Hovering or focusing other plates does not change the colour until the case closes. This keeps the page from changing colour on its own when it scrolls under a resting pointer.
- Plate lettering is real text in Bodoni Moda or Hanken Grotesk, never outlines.

### Case panel

A `section` on `surface` that spans all columns and is moved in the DOM to sit after the last plate of the chosen plate's row (directly under the plate on phones). It holds the project line and a Close button, a headline in `statement` size, three lines of description, a deliverables list, and a second artefact on the plate's ground.

- Opens on click or Enter; focus moves to the panel. Escape or Close closes it and returns focus to the plate. Opening another plate closes the first. Changing the filter closes it.
- The panel never floods: it is the fixed reading surface. Its border uses the live line colour so it sits in the lit room.

### Empty plate

When the sentence matches no project, the wall shows one unlit plate: a 1px frame in the control colour, 3:2, spanning two columns. The line sits at the top ("Books for ferries: not yet. We would like to."), with "Ask us to make them" (to contact) and "Show all six" at the bottom. It is honest and a little warm; it is not an error.

### Client marquee and pause button

The six client names in Bodoni Moda at up to 84px, one line, drifting left at a constant slow rate. It stops on hover and while the pause button has focus. The pause button shows two drawn bars and the word "Pause", becomes a drawn triangle and "Play" when pressed (`aria-pressed`). Pressing Play resumes the line even while the button still has focus. On phones and with reduced motion the marquee is a wrapped list ending in a full stop, and the button is removed.

### Ruled list

Recognition rows: the award in `case-title` weight 400, the project as a muted caption, a 1px rule above each row and below the last. Award names are invented.

### Links and text buttons

Underlined, 1px, offset 0.2em; the underline thickens to 2px on hover. Navigation links hide the underline until hover; the current page is marked `aria-current` and keeps it.

## Responsive behaviour

| Range | Behaviour |
|---|---|
| 1024px and up | 3-column wall with staggered tops; case text, list and artefact side by side |
| 600 to 1023px | 2-column wall, the second column drops 64px; 32px page padding; case artefact under the text |
| Up to 599px | One column; plates keep their own proportions; the sentence takes only the lines it needs (three at rest, four or five for the longest words; the tapped word stays put because everything that moves is below it); `wall-top` drops to 48px and the hero top to 32px so the first plate shows well over half of itself in a 360x800 screen; one select per row; the case opens directly under its plate; the marquee is a wrapped list; 24px page padding |

The signature survives at 360px: the sentence is still the control, and every plate still floods the page.

## Accessibility

- Every text pair meets WCAG AA (table above). Control borders reach 3:1 against the stage in every state: at rest 4.1:1, flooded they take the plate ink (4.8:1 or more).
- Focus ring: 2px solid in the live ink, offset 2px. On the stage that is `on-stage`, on a flooded page the plate ink, inside the case panel `on-surface`.
- One H1 (the sentence). Landmarks: header, primary nav, main, footer nav. A skip link goes to the work.
- Artwork inside plates is `aria-hidden`; the plate button is named by its caption. Case artefacts have `role="img"` and a description.
- Escape closes the case. Nothing appears over the page on load.
- Reduced motion is honoured as described under Motion.

## Do and don't

- Do let the work supply every colour. The stage stays black and neutral.
- Do keep italic meaning "you can change this" in the hero.
- Do write empty results as a sentence in the studio's voice.
- Do keep plates flat: two colours (three for Low Hum), real lettering, no gradient, no shadow, no mockup.
- Do keep every plate pair at 4.5:1 for small lettering; cream-like third colours only for display sizes.
- Don't make the studio wordmark the hero. The sentence is the hero.
- Don't add grey placeholders, hover-play video, a custom cursor, smooth-scroll hijacking or a preloader.
- Don't put muted grey text on a flooded page.
- Don't add a seventh plate without its ground, ink and measured ratio in this file first.
- Don't use real award names, client names or domains. Email addresses use `.example`.

---

**Last updated:** 2026-12-03

**How AI agents should read this:** tokens are normative and match `index.html`. Prose explains intent. When they disagree, the CSS in `index.html` is the ground truth and this file should be corrected.
