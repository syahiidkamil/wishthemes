---
version: alpha
name: "Lens Order Tracking / Läätsekoda"
description: "Order tracking for a made-to-prescription pair of varifocals from an invented optician in Estonia. A lab job ticket beside a sign-off ladder, one legibility sans and its mono for lab values, pale mint ground, green reserved for work done and the one action."

colors:
  ground: "#F8FBF8"
  on-ground: "#141A16"
  panel: "#EDF4EE"
  on-panel: "#141A16"
  card: "#FFFFFF"
  on-card: "#141A16"
  ink: "#141A16"
  on-ink: "#F8FBF8"
  muted: "#52605A"
  accent: "#1D6A45"
  on-accent: "#FFFFFF"
  accent-hover: "#145238"
  line: "#D5E0D8"
  edge: "#6F7F76"
  hold-bg: "#FFF1D6"
  hold-ink: "#6E3D00"
  hold-edge: "#9A5B00"

typography:
  h1:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.015em
  h2:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.01em
  ticket-head:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.15
  lede:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  rx-value:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, monospace"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  stamp:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    fontVariantNumeric: "tabular-nums"
  initials:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, monospace"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1

rounded:
  small: 6px
  card: 10px
  pill: 999px

spacing:
  page-pad: 40px
  page-pad-mobile: 16px
  section: 88px
  section-mobile: 56px
  board-gap: 40px
  ticket-pad: 24px

layout:
  content-max: 1240px
  header-height: 72px
  ticket-columns: 7
  ladder-columns: 5
  breakpoint-menu: 1100px
  breakpoint-stack: 980px
  breakpoint-transpose: 640px

components:
  job-ticket:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    footBackground: "{colors.panel}"
  rx-table:
    valueTypography: "{typography.rx-value}"
    rowBorder: "{colors.line}"
    headingNote: "{colors.muted}"
  sign-off-box:
    width: 32px
    height: 27px
    rounded: 5px
    pending: "{colors.edge}"
    done: "{colors.accent}"
    inHandFill: "{colors.accent}"
    holdFill: "{colors.hold-bg}"
  stage-tag:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
  button:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    hover: "{colors.accent-hover}"
    rounded: "{rounded.pill}"
    minHeight: 44px
  locker-option:
    borderColor: "{colors.edge}"
    checkedBorder: "{colors.accent}"
    checkedBackground: "{colors.panel}"
    rounded: "{rounded.card}"
  field:
    borderColor: "{colors.edge}"
    height: 44px
    rounded: "{rounded.small}"
    invalidBorder: "{colors.hold-edge}"
  result-hold:
    backgroundColor: "{colors.hold-bg}"
    textColor: "{colors.hold-ink}"
    borderColor: "{colors.hold-edge}"
---

# Lens Order Tracking / Läätsekoda

## Intent

A customer in Pärnu ordered varifocals on Monday 7 December and checks on Friday 11 at 11:00. They do not want a map or a van. They want to know which bench has the job, whether the numbers are right, and when to go to the locker. So the page shows the lab's own job ticket and the lab's own stages, and it says plainly what can still be changed.

The one quiet decision: each column of the ticket carries the lab abbreviation and, under it, a few plain words (SPH, distance power). The reader can hold their paper next to the screen and compare.

## Colour

Pale mint ground, near-black ink, one green. Green means "done" or "the one action", never decoration. Amber appears only for a hold or a box that needs attention.

| Pair | Ratio |
|---|---|
| Ink on ground | 16.9 |
| Ink on card | 17.7 |
| Muted on ground | 6.3 |
| Muted on panel | 5.9 |
| Accent on ground | 6.3 |
| Accent on panel | 5.9 |
| White on accent | 6.6 |
| Hold ink on hold ground | 8.1 |
| Edge on ground (control borders, 3:1 needed) | 4.1 |

## Type

Atkinson Hyperlegible for words, because the reader is often waiting for the glasses that would help them read it. Atkinson Hyperlegible Mono for lab values, order and tray numbers, times and initials. Both are served from Google Fonts in one link. Measured with `tabular-figures.mjs`: both are tabular and aligned; the sans is slightly narrower in bold, so totals are not set as columns.

Body is 17px, the lede 20px and the prescription values 22px. Prose numbers use the sans; only ticket fields use the mono.

## Layout

A header with six anchors, then the headline and one sentence about arrival, then two columns: ticket (7) and ladder (5). Below come stage meanings beside one photograph, locker choice, the prescription check, the remake table, contact and footer.

On phones the ladder moves above the ticket, and the prescription table is transposed (values down, eyes across) so nothing scrolls sideways.

## Elevation and shape

No shadows. One hairline (`#D5E0D8`) around cards; 10px card corners, 6px fields, pill buttons. The sign-off boxes are slightly squared, like the initial column on a paper ticket.

## Motion

Smooth scrolling and a chevron turn. Both stop under `prefers-reduced-motion`. Nothing loops.

## Imagery

Two photographs, both generated with OpenAI's image tool through Codex on 23 December 2026, showing no real product, brand or person.

- **Frame** (`photo-frame.webp`): straight front view of the frame on a flat pale mint ground, window light from the upper left, temples behind. Replace with your own product shot on the same kind of ground so it blends into the panel.
- **Edger** (`photo-edger.webp`): close view of a lens held over grinding wheels with water, shallow depth of field, no text. A real photograph of your own lab is better; keep hands and faces out.

## Components

- **Job ticket:** order and tray, frame photo and measurements, the right and left lens table, lens and coating, centring, what was paid.
- **Sign-off ladder:** one row per stage with initials box, name, time. The current stage is filled and tagged "In hand"; a hold is amber. Press a row for what was done and by whom.
- **Locker options:** radio cards that each show their own ready date.
- **Prescription check:** five fields per eye, the ticket value as placeholder, results in a live region, a hold button.
- **Remake table**, **initials key**, **footer note**.

## Data rules

Everything on the page comes from one order object, one stage list and one locker list in the script.

- Stages are in order and their times rise. A stage is done when its time has passed; the first one that is not done is in hand.
- The courier leaves the lab at 14:00 on weekdays. Arrival is the collection day plus the locker's working days.
- Surfacing cuts at 09:30 on Wednesday 9. Before that a report holds the whole job; after it only the posting can be held, and the page says the lenses exist.
- Prescriptions are compared in minus-cylinder form. A plus cylinder is transposed first (add it to the sphere, change its sign, turn the axis 90 degrees).
- Sphere and cylinder step by 0.25, axis is 1 to 180 (0 means 180), add +0.75 to +3.50, monocular PD 22 to 40 mm. Commas are read as decimal points.

The demo clock is fixed. A link under the prescription check shows the page as it was on Tuesday 8, before surfacing.

## Responsive behaviour

1100px: the navigation folds into a menu button that closes on Escape or on choosing a link. 980px: one column, lockers in two. 640px: transposed lens table, lockers in one column, remake table as stacked rows.

## Accessibility

Skip link, one `h1`, labelled regions and fields, `aria-current` on the stage in hand, live region for results, 44px targets, visible focus. Text contrast is 5.9:1 or better.

## Do and don't

- Do keep the ticket's words and order of values as your lab writes them.
- Do say what can no longer be changed, with the time it happened.
- Don't add a delivery van, a map pin, confetti or "on its way".
- Don't promise a legal right or give medical advice on this page.
