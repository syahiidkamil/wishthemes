---
version: alpha
name: "Field Recorder Product Page / Klausa"
description: "Product page for one handheld field recorder from an invented maker in Riga. White ground, near-black ink, one plum accent, Pathway Extreme for everything. The device is photographed flat from three sides with its controls numbered, and the same numbers head the spec tables."

colors:
  ground: "#FFFFFF"
  on-ground: "#1A1619"
  ink: "#1A1619"
  on-ink: "#FFFFFF"
  muted: "#5F5A5E"
  plum: "#8B2252"
  plum-deep: "#6F1A41"
  on-plum: "#FFFFFF"
  tint: "#F9EEF3"
  on-tint: "#1A1619"
  panel: "#F7F5F6"
  on-panel: "#1A1619"
  line: "#E7E2E4"
  line-strong: "#D3CCCF"
  field: "#857E82"

typography:
  h1:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.035em
  h2:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.03em
  verdict:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.02em
  price:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
  body:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  spec:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.55
  callout:
    fontFamily: "Pathway Extreme, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4

rounded:
  control: 6px
  media: 14px

spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  section: "clamp(64px, 8vw, 112px)"
  row: 12px

layout:
  maxWidth: 1280px
  breakpoints:
    labelled-device-ends: 1179px
    single-column: 960px
    compact-header: 760px
    phone: 640px

components:
  button-primary:
    background: "{colors.plum}"
    color: "{colors.on-plum}"
    rounded: "{rounded.control}"
    height: 44px
  button-quiet:
    background: "transparent"
    color: "{colors.ink}"
    border: "1px solid {colors.field}"
    rounded: "{rounded.control}"
    height: 36px
  segment-selected:
    background: "{colors.tint}"
    color: "{colors.plum}"
    border: "1px solid {colors.plum}"
    rounded: "{rounded.control}"
    height: 36px
  callout-number:
    color: "{colors.plum}"
    border: "1px solid {colors.plum}"
    size: 19px
  spec-group-lit:
    background: "{colors.tint}"
---

# Klausa: a product page for one handheld recorder

## Intent

One object, shown the way a person choosing it wants to see it: square to the camera, every control
named, then the question that matters before a dawn outdoors, which is whether the card and the
cells will last. The invented reader is a birder in Riga on Sunday 6 December 2026 planning
tomorrow morning at about -10 °C.

The page has one quiet idea: the numbers on the photographs are the keys of the spec sheet. Each
spec group carries the numbers of the parts it describes. Hovering or focusing a part lights its
group, pressing the part scrolls to it, and pressing a number beside a heading goes back up.

## Colour

White ground, near-black ink, greys for supporting text and rules, and plum (#8B2252) used only for
actions, selection, the callouts and the bar that runs out first. The plum is the record button.

| Pair | Ratio |
|---|---|
| ink on ground | 17.9 |
| muted on ground | 6.8 |
| muted on panel | 6.2 |
| muted on tint | 6.0 |
| plum on ground | 8.6 |
| plum on tint | 7.6 |
| on-plum on plum | 8.6 |
| field (control edge) on ground | 4.0 |

line and line-strong are decorative rules only; anything a control needs to be seen by uses field.

## Type

Pathway Extreme alone, with its optical size axis, from 12.5px notes to a 60px name. Figures use
tabular, lining numbers. Its bold digits are wider than its regular ones, so totals and figure
columns stay at weight 400.

## Layout

Content sits in a 1280px column. The first view is the name and one sentence on the left, price and
one buy button on the right, then the device across the whole width: input end, front, card end,
with labels around it. A section bar sticks under it (Recording time, Specifications, In the box,
Warranty, Reviews). There is no docked buy bar.

Below 1180px the labels and leader lines give way to numbered pins placed beside each part and a
two-column list; below 640px the front takes the full width and the two ends sit under it.

## Elevation and shape

No cards and no shadows. Sections are separated by space and hairlines; the only filled surface is
the lit spec group and the selected segment. Controls have 6px corners, photographs 14px; the white
studio shots have no frame at all, so the device sits on the page.

## Motion

Smooth scrolling for the jumps and a short width change on the two bars. Both stop under
prefers-reduced-motion. Nothing loops.

## Imagery

All photographs were generated with OpenAI's image tool through Codex on 2026-12-23, because no
stock library holds an invented recorder. They show no real person and no real product. The legends
on the front plate (klausa 2, REC, MARK, PLAY, HOLD, GAIN and the dial marks) were printed on
afterwards in code, so every view agrees. The screen is not part of the photograph: it is HTML laid
over the front shot, so it shows the settings chosen below.

Shot list, to replace with your own product:

1. Front, dead square to the camera, pure white behind, one soft light from the upper left.
2. Both end faces in the same light and at the same scale as the front.
3. One hand holding it where it is used, no face, muted winter light.
4. Everything in the box from straight above, evenly spaced.
5. One close view of the control people touch most.

Replace the three device shots together and move the callout positions (percentages in the markup)
and the screen rectangle (`.screen` in the CSS) to match.

## Components

Buy block, callout (label and dot, or numbered pin and list row), section bar, segmented control,
answer sentence with two bars on one scale, a disclosure table of the figures used, spec group with
a changed-only state, box list, sold-separately row, terms list, review with stars, rating bars and
the cart drawer. See `components.html`.

## Data

Everything figured is computed in the page: card hours from sample rate, bit depth, channels and
card size (a gigabyte is 1,000,000,000 bytes, so 128 GB at 48 kHz 32-bit stereo is 92.6 hours);
cell hours from a small draw model and a table of usable watt hours by cell type and temperature;
the end time from the chosen start; first light and sunrise in Riga from the solar equations; spec
change counts; the review average and bars from the seven listed reviews; cart totals and the VAT
inside them.

## Accessibility

A skip link, one h1, labelled regions, native radio inputs for every setting, a switch with
aria-checked for the changed-only view, a native dialog for the cart, and visible focus. The answer
area is announced politely when settings change. Pins and leader lines repeat what the list and
labels already say in text.

## Do and don't

- Do show the object square on and name what is really there.
- Do keep the price small beside the name; the device is the hero.
- Do say which figures are examples, and keep them in one table.
- Don't write that 32-bit float cannot clip. It covers the converters; the capsules have their own
  limit, which the Loudest sound row gives.
- Don't put the device on a black stage or add glow.
- Don't add a second accent; the plum is the record button.
- Don't turn the specs into cards with check marks.
- Don't dock a buy bar over the specs.
