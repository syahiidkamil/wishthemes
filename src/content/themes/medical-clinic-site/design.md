---
version: alpha
name: "Family Clinic Website / Kemuning"
description: "Website for Kemuning Family Clinic, an invented clinic in George Town, Penang. White ground, near-black ink, one plum accent, Heebo only, rounded photographs of rooms and a matched set of staff portraits, and a finder that returns free times before any form."

colors:
  ground: "#FFFFFF"
  on-ground: "#1F1A22"
  ink: "#1F1A22"
  on-ink: "#FFFFFF"
  muted: "#5F5866"
  plum: "#7A2A5E"
  on-plum: "#FFFFFF"
  plum-hover: "#621F4B"
  tint: "#F7EDF3"
  on-tint: "#1F1A22"
  line: "#E7DFE6"
  control: "#877D8C"
  chip-line: "#D5C6D1"
  backdrop: "rgba(31, 26, 34, 0.48)"
  open: "#2E7D4F"
  error: "#A3161C"

typography:
  h1:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.02em
  h2:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.015em
  h3:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  body:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  small:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  slot-time:
    fontFamily: "Heebo, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  control: 10px
  panel: 16px
  photo: 16px
  round: 999px

spacing:
  base: 4px
  gutter: 40px
  gutter-mobile: 20px
  section: 104px
  section-mobile: 64px

layout:
  content-max: 1240px
  header-height: 72px
  breakpoint-nav: 1100px
  breakpoint-doctors-2col: 1000px
  breakpoint-phone: 600px
  target-min: 44px

components:
  button-primary:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.on-plum}"
    hoverBackground: "{colors.plum-hover}"
    rounded: "{rounded.control}"
    minHeight: 44px
  choice-chip:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.chip-line}"
    checkedBackground: "{colors.plum}"
    checkedText: "{colors.on-plum}"
    rounded: "{rounded.control}"
    minHeight: 44px
  finder-panel:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.panel}"
  slot-group:
    borderColor: "{colors.line}"
    portraitSize: 64px
    timeTypography: "{typography.slot-time}"
    timeColor: "{colors.plum}"
  time-button:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.chip-line}"
    hoverBackground: "{colors.tint}"
    rounded: "{rounded.control}"
    minHeight: 60px
  form-field:
    borderColor: "{colors.control}"
    invalidColor: "{colors.error}"
    rounded: "{rounded.control}"
    minHeight: 46px
  status-dot:
    color: "{colors.open}"
  focus-ring:
    color: "{colors.plum}"
    width: 2px
    offset: 2px
---

# Family Clinic Website / Kemuning

## Overview and intent

A website for **Kemuning Family Clinic** (`kemuningclinic.example`), an invented clinic on an invented
street in George Town, Penang. Kemuning is a small white flower, which is where the mark comes from:
no red cross, no heartbeat line, no stethoscope.

The page is built for one moment: a daughter at 8:40 pm on a Monday booking a diabetes review for her
father, who speaks Hokkien. So the first thing on it is a finder that asks what it is for and which
language to speak, and answers with the next three free times before any form. The person booking may
not be the patient, and the form knows it.

## Colour

White ground, near-black ink, two greys and one plum (`#7A2A5E`, 9.1:1 on white). Plum is for actions,
links and chosen states. The pale plum tint holds the finder and a few bands. Green appears only as
the "open" dot. No gradients.

| Pair | Ratio |
|---|---|
| ink on white | 17.1 |
| muted on white | 6.8 |
| muted on tint | 6.0 |
| plum on white | 9.1 |
| plum on tint | 7.9 |
| white on plum | 9.1 |

## Type

Heebo only, weights 400, 500 and 600. Body 18px because the reader may be tired, older or both.
Money and times use tabular lining figures. Heebo's bold digits are slightly wider than its regular
ones, so prices in a column are all set at one weight.

## Layout

A 1240px column. The finder takes about three fifths of the first view and a tall photograph of the
waiting room takes the rest; the photograph sticks under the header while the other days are open.
The next three times are grouped under the doctor they belong to, so a name is never repeated three
times. Departments are a wide photograph over a four row directory. Sections are separated by space
and alternate tint bands.

## Elevation and shape

Flat. Controls have a 10px radius, panels and photographs 16px. The only floating element is the small
card of today's hours laid on the waiting room photograph.

## Motion

New results fade in. Nothing else moves. Everything stops under `prefers-reduced-motion`.

## Imagery

All six pictures were **generated with OpenAI's image tool through Codex**. None shows a real person or
place. Replace them with your own before using the theme for a real clinic.

Shot list, so a replacement keeps the look:

1. **Waiting room**, no people: seated eye height, straight verticals, soft daylight from a window on
   the left, warm off-white walls, timber and rattan, plum cushions, no lettering or posters.
2. **Consulting room**, no people: from just inside the door, the desk and two chairs on the patient's
   side, the examination couch half behind a curtain.
3. **Staff portraits**, four as one set: same plain warm off-white wall, window light from the left,
   85mm look at eye level, chest up with the same space above the head, their own work shirts, no white
   coats or stethoscopes, no badges. 4:5.

## Components

Header with computed open status; segmented choices and language chips (real radio buttons); next
free times grouped by doctor, with each time a button; week view with day tabs and time buttons; empty
state that offers who does speak the language; booking dialog with visit type and per-field errors (family
doctor, women and children and physiotherapy ask which kind of visit, because the fee differs);
confirmation with a calendar file and how to cancel; address with phone and email; department rows; doctor cards with working days and a button for the
next free time; fee table; hours table with today marked; emergency block; phone booking bar.
`components.html` shows them with their states.

## Data

One object in `index.html` holds hours, the holiday, staff, sessions, languages, fees, what to bring and
the contact details. The phone number and the `.example` email are placeholders: replace both, they are
shown in Getting here, the footer and the booking confirmation.
Every time, day, count, price and open or closed line is computed from it. Doctors are booked in 20
minute slots and physiotherapy in 45 minute slots inside each person's sessions, so slots never
overlap; a fixed hash marks some as taken, so the page reads the same on every visit. The demo clock is
fixed at Monday 14 December 2026, 8:40 pm. Online booking needs 60 minutes notice.

Doctors' consultation fees are invented. Malaysia regulates what private general practitioners may
charge: check the current rule and your own schedule before using real figures.

## Responsive behaviour

Under 1100px the header links move into a menu. Under 1060px the photograph moves below the finder. On
phones the four departments become a two by two grid, tonight's card sits under the photograph, the
dialog takes the full screen, staff become rows with a small portrait beside the details, and a "Book a
time" bar stays at the bottom once the finder has scrolled away.

## Accessibility

Real radios, table markup for fees and hours, a polite live region for results, visible plum focus
rings, 44px targets, a dialog that returns focus, a skip link, and text alternatives on every picture.

## Do and don't

- Do say what is closed and why before someone picks a time.
- Do keep the language filter honest: say who does not speak it and offer who does.
- Don't add slogans, star ratings or patient counts.
- Don't put a stethoscope doctor in the hero.
- Don't offer online booking for emergencies. Say what to do, in words.
