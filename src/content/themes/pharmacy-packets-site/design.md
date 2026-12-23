---
version: alpha
name: "Pharmacy Packets Site / Yearwood's Pharmacy"
description: "Website of Yearwood's Pharmacy, an invented neighbourhood pharmacy in Fontabelle, Bridgetown, that packs medicines by day and time. Opens on the week of packets, drawn as sealed pouches on a pale teal ground. One family, Signika Negative; teal for action, rust only for a packet that is missing."

colors:
  ground: "#FBFCFB"
  on-ground: "#121B1A"
  surface: "#FFFFFF"
  on-surface: "#121B1A"
  panel: "#EEF5F3"
  on-panel: "#121B1A"
  ink: "#121B1A"
  muted: "#50605D"
  accent: "#0B655F"
  on-accent: "#FFFFFF"
  accent-hover: "#084F4A"
  line: "#D3E0DD"
  perf: "#9FB5B1"
  crimp: "#C2D5D1"
  edge: "#6F807C"
  gap-ink: "#8A3B06"
  gap-bg: "#FFF1E3"
  on-gap-bg: "#8A3B06"
  gap-line: "#B8620F"

typography:
  h1:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 46px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.008em
  h2:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.1
  h3:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.1
  lead:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    fontVariantNumeric: "tabular-nums lining-nums"
  packet:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.3
  packet-time:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.05
  meta:
    fontFamily: "Signika Negative, Trebuchet MS, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4

rounded:
  pouch: 10px
  card: 16px
  pill: 999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 56px
  section: 104px

layout:
  max-width: 1440px
  side-padding: "clamp(16px, 5.5vw, 80px)"
  header-height: 64px

components:
  button-primary:
    backgroundColor: "#0B655F"
    textColor: "#FFFFFF"
    rounded: 999px
    height: 40px
  pouch:
    backgroundColor: "#FFFFFF"
    textColor: "#121B1A"
    seal: "1px lines every 3px, #C2D5D1, 6px tall, top and bottom"
    divider: "1px dashed #9FB5B1 with a 10px notch at each end"
  pouch-missing:
    backgroundColor: "#FFF1E3"
    textColor: "#8A3B06"
    border: "1px dashed #B8620F"
  coverage-line:
    backgroundColor: "#FFFFFF"
    textColor: "#121B1A"
    rounded: 10px
---

## Intent

A daughter looks after her father's medicines. It is Wednesday 23 December, 16:20, and the pharmacy shuts for two days. She needs one answer: will he have what he takes until the new packets reach him. So the page opens on the packets themselves, by day and time, and not on a shopfront. The two choices that change the answer (which day, collect or deliver) sit beside the headline.

## Colour

Ground is a near white. The week lies on a pale teal panel so that white pouches read as objects. Teal is for actions, the chosen state and packet counts. Rust appears only when a packet would be missing, always with the words "No packet" or "packets short" and a dashed, hatched shape, so it never rests on hue alone. There is no red and no green cross.

## Type

Signika Negative alone, a signage face that stays clear at 13 to 15px inside a pouch. Its figures are tabular as served and keep their width in bold, so day totals and the medicine table line up. The loud thing on a packet is the time.

## Layout

Header 64px. The first view holds the headline, the choice card, the coverage line and the whole week: a time column, the packets still at home as small stubs (from today to the day before the new roll), the seven new days, and a week total. Below: how the packets work (three pouches and three one line steps), the medicine table with safety notes, the repeat request, opening hours, and the counter services beside the one photograph.

## Elevation

Flat. Hairlines and the tint separate things. Only the packet dialog casts a shadow.

## Shape

Pouches are joined in rows like a roll: rounded only at the ends, a dashed tear line between neighbours, a half round notch top and bottom, and a crimped heat seal along both long edges. Buttons and switches are pills. Cards are 16px.

## Motion

None beyond smooth scrolling to a section, which is off under reduced motion.

## Imagery

One photograph, below the fold: two hands folding the top of a plain white paper bag on a pale wooden counter, beside a short strip of blank sachets, warm side light, shelves of unlabelled boxes behind. It was generated with OpenAI's image tool through Codex on 2026-12-23 and shows no real person, pharmacy or product. To replace it, keep: hands and objects only (no face), no lettering, no brand, no loose pills, daylight, white, pale wood and a little deep teal, 3:2.

## Components

- Wordmark: a small pouch with a torn top edge and "Yearwood's Pharmacy".
- Choice card: two radio pairs styled as segmented switches.
- Coverage line: tick and "No gap", or warning, "N packets short", what is uncovered, and a button back to the earlier day.
- Week grid: a table with a time column, at home stubs, seven days and totals. Each new packet is a button that opens the printed label.
- Day picker and strip: the same data for phones.
- Printed packet: name, time, weekday, date, then count, medicine, strength, form and purpose.
- Medicine table, repeat form with a "has anything changed" box, eleven day hours list, service rows.

## Data

Everything is computed from one block in the script: times, medicines, weekly hours, holidays, prices, the delivery window and the demo moment. A packet is missing when it is due before the hand over: the opening or ready hour for collection, the end of the window for delivery. Change the data and the grid, totals, sentences and price follow.

## Responsive behaviour

At 1180px and wider the grid shows the at home stubs. From 900 to 1179px they are dropped and a sentence carries that fact. Under 900px the grid becomes a seven day picker and four packet rows; days with a gap are dashed and rust, and the first one is selected when a choice creates a gap. The navigation folds into a menu under 1080px. The medicine table restacks under 640px.

## Accessibility

Real tables with captions and scoped headers, radio inputs behind the switches, a live coverage line, packet buttons with a full spoken label, a native dialog, a skip link and visible focus. All text pairs measure 5.9:1 or better; control borders 3.7:1 or better.

## Safety wording

Medicines and strengths are examples and say so wherever they are listed. Nothing advises a dose change. A missed packet: never take two, ask the pharmacist. Too many: get medical help. Changes, extras and interactions: ask your pharmacist. Keep that standard if you extend the page, and have a pharmacist read any new health sentence before a real business uses it.

## Do and don't

- Do lead with the next pick-up and whether there is a gap.
- Do name medicines by purpose in the grid and keep generic names to the printed label and the table.
- Don't draw pills or capsules, use a green cross, or add a smiling pharmacist.
- Don't use rust for anything but a missing packet or a form that cannot be sent.
- Don't add phone numbers that are not yours.
