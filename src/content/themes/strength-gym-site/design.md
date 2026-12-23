---
version: alpha
name: "Plomada"
description: "A light strength studio site led by today's session: large sets, reps and loads at three levels, swaps with a reason, free places by class, one lime used as a fill."
colors:
  ground: "#FFFFFF"
  on-ground: "#141614"
  muted: "#5A5F58"
  on-muted: "#FFFFFF"
  lime: "#D4F25A"
  on-lime: "#141614"
  lime-hover: "#C8E84A"
  on-lime-hover: "#141614"
  lime-text: "#4C6100"
  on-lime-text: "#FFFFFF"
  line: "#E3E5E0"
  on-line: "#141614"
  edge: "#868B82"
  on-edge: "#141614"
  error: "#9B2C13"
  on-error: "#FFFFFF"
typography:
  h1:
    fontFamily: "Anybody"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  h2:
    fontFamily: "Anybody"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.01em"
  lift:
    fontFamily: "Anybody"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.22
  figure:
    fontFamily: "Anybody"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "Anybody"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Anybody"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  control: "10px"
  large: "16px"
  dot: "50%"
spacing:
  xs: "6px"
  s: "12px"
  m: "20px"
  l: "32px"
  xl: "56px"
  section: "88px"
layout:
  page: "1312px"
  gutter: "clamp(18px, 4.5vw, 64px)"
  today: "board 1fr, side column 352px, gap 56px (40px at 1340px and below); one column at 1180px and below"
  breakpoints: "1340px, 1180px, 980px, 820px, 640px"
components:
  button-primary:
    background: "{colors.lime}"
    text: "{colors.on-lime}"
    border: "1px solid {colors.on-ground}"
    height: "44px"
    radius: "{rounded.control}"
  segment:
    border: "1px solid {colors.line}"
    checked-background: "{colors.lime}"
    checked-border: "{colors.on-ground}"
    height: "52px"
  board-row:
    border: "1px solid {colors.line}"
    head-rule: "1.5px solid {colors.on-ground}"
    min-height: "84px"
  class-cell:
    border: "1px solid {colors.line}"
    selected-background: "{colors.lime}"
    full: "no border, muted text, not a button"
  field:
    border: "1px solid {colors.edge}"
    height: "46px"
---

# Plomada

## Intent

Plomada is an invented strength studio in Colegiales, Buenos Aires, for people who start lifting after 50, often because a doctor told them to. The page answers what such a visitor fears: what would I actually do, what if my knees or back are bad, and is there room for me. So the first view is today's session, not a claim about the studio.

It is Monday 14 December 2026, 08:40. That moment is fixed in the page.

## The one quiet decision

Under every load the page says what to put in your hands: "bar 15, plus 5 on each side", "one kettlebell", "nothing to hold". For a first timer this is the frightening part, and no number in large type answers it alone.

## Colour

White ground, near black ink, one grey for supporting text. Lime (`#D4F25A`) is only a fill behind ink: the chosen level, a chosen class, the one button, the bar beside the coaching note. Lime as text is the darker `#4C6100`, used for the reason behind a swapped exercise and for focus rings. A selected state never rests on lime alone, since lime on white is about 1.2:1: it also gets an ink border, and checkboxes get a tick.

Measured contrast: ink on white 18.2, muted on white 6.5, ink on lime 14.1, lime text on white 7.0, field edge on white above 3, error text on white above 6.

## Type

Anybody, one family, two widths. Text runs at 106% width, headings at 112%, figures at 100% with tabular numerals. Weights 400, 600 and 700 (brand only). Bold digits are about 5% wider than regular ones in this face, so figures stay at weight 400 and nothing that has to line up is bold. No condensed display type and no capitals for effect.

## Layout

- Header 68px: wordmark with a plumb bob, one line that says who it is for, four links and a "Trial class" button.
- Today: the board takes the width. A 352px column holds one photograph and today's four classes with a button each.
- Board: a real table. Exercise and one cue, sets, reps, load with what goes on the bar.
- This week: a table of times by day; Saturday has one session and takes one tall cell. Under 820px it becomes six day buttons and a list.
- Coaches: initials, role, certificates, days counted from the timetable. No portraits.
- Prices: a four row table; price per class is computed.
- Trial class: form beside the room.

## Elevation and shape

No shadows. Hairlines separate, an ink rule heads each table, controls have 10px corners and photographs 16px. Coach initials sit in an outlined circle.

## Motion

Only smooth scrolling to the form, off under `prefers-reduced-motion`.

## Imagery

One shoot: morning daylight from high windows on the left, white limewashed brick, pale sealed concrete, black iron, natural colour, 35 to 50mm, no faces, no lettering, no logos.

1. `photo-hands.webp`: hands of an older lifter on a bar. Waist framing, portrait.
2. `photo-kettlebells.webp`: five bells in rising size. Portrait.
3. `photo-plates.webp`: small plates on rack pegs. Square.
4. `photo-room.webp`: the whole room, empty. Landscape.

All four were generated with OpenAI's image tool through Codex and show no real person, place or product (see `PHOTOS.md`). Licensed stock was searched first and could not give a matched, logo free set. To replace them, photograph your own room in the same morning light from the same side.

## Data rules

One array for the session and one for the week. A barbell load is the 15 kg bar plus twice the plates on one side. Free places are 8 less bookings; a full class is not a button. Price per class is price divided by classes. Weekdays come from the date. Holding a place updates the week, today's list and the form together, and it can be given back.

## Responsive behaviour

At 1180px the side column moves under the board in two halves. At 980px the links fold into a menu. At 820px the week becomes a day picker. At 640px each exercise stacks into a name over sets, reps and load with their labels.

## Accessibility

One `h1`, a skip link, real tables with captions, radios and checkboxes behind the level and swap controls, a live status line for swaps, `aria-pressed` on chosen classes, error text tied to fields, focus moved to the confirmation and back.

## Do

- Show the real exercises and real loads of the day.
- Say why an exercise was swapped, in one line.
- Say "Full" in words.
- Tell people to stop for sharp or new pain.

## Don't

- Promise a medical result, or show before and after pictures.
- Set lime as text, or put it behind white.
- Add bare torsos, shouting capitals, neon on black or counters of members.
- Bold a column of figures.
