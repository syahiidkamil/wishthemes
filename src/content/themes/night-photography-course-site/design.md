---
version: alpha
name: "Night Photography Course / Averted Vision"
description: "Course page for Averted Vision, an invented eight-week night photography course in Windhoek. Near-black ground, warm paper-white ink, one red taken from the astronomer's lamp, Vollkorn for reading and Open Sans for every figure. One photograph across the page with its camera settings set below it like a print label, then a numbered two-column syllabus."

colors:
  ground: "#0D0F14"
  on-ground: "#E8E4DC"
  panel: "#171B23"
  on-panel: "#E8E4DC"
  ink: "#E8E4DC"
  muted: "#9C9A94"
  red: "#FF6B5E"
  on-red: "#0D0F14"
  red-hover: "#FF877C"
  line: "#262B35"
  edge: "#666D7B"
  photo: "#05070A"

typography:
  h1:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.012em
  h1-mobile:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.012em
  h2:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.005em
  week-title:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
  lede:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "Open Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    fontVariantNumeric: "tabular-nums lining-nums"
  meta:
    fontFamily: "Open Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  button:
    fontFamily: "Open Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
  shutter-answer:
    fontFamily: "Vollkorn, Georgia, Times New Roman, serif"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.1
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  control: 6px
  panel: 10px
  seat: 50%
  photo-hero: 0px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  section: 112px
  section-mobile: 80px

layout:
  content-width: 1216px
  gutter: 24px
  gutter-mobile: 20px
  header-height: 72px
  hero-height: "clamp(360px, 41vw, 600px), 420px under 640px"
  syllabus: "two columns of four read down, one column under 1100px"
  breakpoints: [1100px, 860px, 640px, 380px]

components:
  button-primary:
    backgroundColor: "#FF6B5E"
    textColor: "#0D0F14"
    rounded: 6px
    height: 40px
  button-primary-hover:
    backgroundColor: "#FF877C"
    textColor: "#0D0F14"
  button-outline:
    borderColor: "#666D7B"
    textColor: "#E8E4DC"
    rounded: 6px
    height: 40px
  print-label:
    typography: data
    labelColor: "#9C9A94"
    valueColor: "#E8E4DC"
    divider: "1px #262B35"
  week-entry:
    columns: "28px number, text, 224px plate"
    divider: "1px #262B35"
    target: "2px #FF6B5E rule and red number"
  input:
    backgroundColor: "#0D0F14"
    borderColor: "#666D7B"
    textColor: "#E8E4DC"
    height: 44px
    rounded: 6px
  input-error:
    borderColor: "#FF6B5E"
    messageColor: "#FF6B5E"
  answer-panel:
    backgroundColor: "#171B23"
    rounded: 10px
    padding: 20px
---

# Averted Vision

## Intent

A course page for one teacher and one group of twelve. The reader is a nurse with a second-hand
camera, on a phone or a laptop on Wednesday 9 December 2026, deciding about the group that starts
Monday 4 January. The page answers, in order: can I make a picture like that, when, what do I learn
each week, who teaches it, what does it cost, is my camera enough.

The one decision that makes it this theme: a photograph carries its making data. The large image has
nothing on it; below it sits a print label (place, lens, aperture, shutter, ISO, camera) and the week
in which you shoot the same subject, the core. The syllabus plates keep the habit, printing settings only where
the file carries them.

Rejected: a title over the photograph (common in this trade, and it hides the sky), an accordion
syllabus (it hides the moon column), one slider with a chart for the shutter rules (the lesson is that
two rules disagree, so both answers are shown).

## Colour

Dark is right here: the reader looks at night skies and the class is taught at night. The accent is the
red of the lamp astronomers use so their eyes stay adapted. It is used for the one primary button,
links that move you, the linked week and the after-dark hours of the field weekend. Do not add a second
accent, and do not tint the photographs red.

| Pair | Ratio |
|---|---|
| ink on ground | 15.12 |
| ink on panel | 13.60 |
| muted on ground | 6.81 |
| muted on panel | 6.13 |
| red on ground | 6.86 |
| red on panel | 6.17 |
| on-red on red | 6.86 |
| on-red on red-hover | 8.22 |
| edge on ground (control borders) | 3.69 |
| edge on panel | 3.32 |

## Type

Vollkorn carries headings, the syllabus and prose. Open Sans carries labels, settings, fees, hours and
controls, with tabular lining figures. Vollkorn needs `font-variant-numeric: tabular-nums` where its
figures stack. Font smoothing is set to antialiased, because light text on a dark ground renders heavy
without it.

## Layout

Header, one photograph the width of the page, the label, then the title and facts. The syllabus is a
catalogue of eight numbered entries in two columns, read down. Then the shutter rules, the instructor,
fees beside the field weekend hour by hour, enrolment beside seats and total, five questions, footer
with photograph credits. Sections are separated by space and hairlines, not boxes.

## Elevation and shape

No shadows. Depth is one step of ground (`panel`) for the answer panel, the field weekend and the
confirmation. Controls have a 6px radius, panels and plates 6 to 10px, the large photograph none.

## Motion

Smooth scrolling to anchors, turned off under `prefers-reduced-motion`. Nothing else moves.

## Imagery

Real night skies of the southern hemisphere, natural colour, no HDR, no added stars, no aurora (there
is none in Namibia). The large frame is a Namibian sky with a foreground you could stand in. The eight
plates show the frame each week is about: a compact camera in the dark, the Magellanic Clouds, a
moonlit slope, the Moon, Venus and the Milky Way, Orion, star trails, the Southern Cross, the southern Milky
Way. One crop shows trailed stars at pixel size.

To replace them: keep the large image 2:1 with the horizon in the lower quarter and a quiet top; keep
plates 3:2; write the real place and, only if you have them, the real settings. Never invent a setting.

The instructor portrait (`photo-instructor.webp`) was generated with OpenAI's image tool through
Codex on 23 December 2026. It shows no real person and no real product. All other photographs are real
and credited in `PHOTOS.md`.

Plates from Chile are labelled Chile. A real course would replace them with students' own frames.

## Data

Every figure comes from a few constants in the page script.

- `COHORT`: 12 seats, 7 enrolled, start and demo dates. Seats left and days to start are computed.
- `FEES`: N$ 4,650 course, N$ 2,380 weekend, N$ 1,500 deposit. Totals and balance are computed.
- `WEEKS`: dates and text. Weekdays are computed from the dates.
- Moon: mean synodic month of 29.530589 days from the new moon of 9 December 2026 00:52 UT. It puts
  the February 2027 new moon within 14 hours of the USNO time, which is close enough for a weekly
  column and not for an eclipse. Week 2 carries its own `moonNote` (sets about 22:00): on 11 January
  the crescent is still up when full dark starts at about 21:07. Drop or redo it if you move dates.
- Field weekend times (sunset 19:43, dark 21:02, first light 05:25 at Spitzkoppe on 6 February) were
  computed for the site and are written in the page. Check them for your own place and date.
- Moon discs are drawn as seen from the southern hemisphere: a waxing moon is lit on the left.
- Shutter rules: 500 rule `500 / (focal x crop)`; NPF (short form)
  `(35 x f-number + 30 x pixel pitch in microns) / focal`; trail in pixels
  `15.041 arcsec/s x time x focal / pitch`, at the celestial equator.

## Components

See `components.html`: buttons, print label, syllabus entry, moon discs, shutter answers, fields and
their error, seats and total, confirmation, fee table, weekend hours, questions.

## Responsive behaviour

Under 1100px the syllabus becomes one column and paired blocks stack. Under 860px the navigation folds
into a menu (Escape closes it) and the header keeps "Hold a seat". Under 640px the label becomes a
three-column grid and plates sit under their text. No page-level sideways scroll at 360px.

## Accessibility

One `h1`, a skip link, visible red focus, labelled inputs, errors in words tied to their field with
focus moved to the first one, live regions on the shutter answers, alt text on every photograph.

## Do and do not

- Do keep the photograph bare. Put words under it.
- Do say what a week lets you do, not what it covers.
- Do keep the moon honest for your own dates and latitude.
- Do not add testimonials, a countdown banner or a second accent.
- Do not promise the galactic core on a month it is not in the sky: at this latitude in early February
  it rises after 02:40.
