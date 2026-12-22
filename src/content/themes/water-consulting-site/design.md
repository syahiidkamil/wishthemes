---
version: alpha
name: "Water Loss Consulting Website / Haddadin Water"
description: "Website of Haddadin Water, an invented water loss consultancy in Amman, for utilities that supply water only some days a week. White paper ground, ink text, one blue, Crimson Pro headings over Noto Sans, and the IWA water balance as a live table in the first view."

colors:
  ground: "#FFFFFF"
  on-ground: "#121A2B"
  ink: "#121A2B"
  on-ink: "#FFFFFF"
  muted: "#55607A"
  soft: "#F3F5FA"
  on-soft: "#121A2B"
  accent: "#1D3F8F"
  on-accent: "#FFFFFF"
  accent-strong: "#162F6B"
  line: "#DFE3EC"
  control: "#727D96"
  changed: "#E7EDFB"
  on-changed: "#121A2B"
  error: "#9B1C1C"

typography:
  h1:
    fontFamily: "'Crimson Pro', Georgia, serif"
    fontSize: "clamp(32px, 3.2vw, 46px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.01em
  h2:
    fontFamily: "'Crimson Pro', Georgia, serif"
    fontSize: "clamp(28px, 2.5vw, 36px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.01em
  h3:
    fontFamily: "'Crimson Pro', Georgia, serif"
    fontSize: 23px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  body:
    fontFamily: "'Noto Sans', system-ui, -apple-system, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  table:
    fontFamily: "'Noto Sans', system-ui, -apple-system, sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  meta:
    fontFamily: "'Noto Sans', system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  sm: 4px
  md: 4px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section: 96px

layout:
  maxWidth: 1280px
  margin: "clamp(20px, 5.5vw, 80px)"
  indexColumn: 272px
  columnGap: 48px
  breakpoints:
    index-below: 1180px
    nav: 900px
    table: 860px
    phone: 560px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    height: 40px
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.control}"
    height: 40px
    rounded: "{rounded.sm}"
  water-balance:
    borderColor: "{colors.line}"
    changedBackground: "{colors.changed}"
    typography: "{typography.table}"
---

# Haddadin Water

A consultancy website that is mostly its own evidence. The first view is the firm's latest working
paper, with the water balance it rests on, and the four practice areas as an index beside it.

## Intent

The visitor is the deputy director of a utility whose network is supplied two days a week. The
question they bring is whether this firm understands that. A slogan cannot answer it, a table can.

## Colour

White ground, ink `#121A2B`, muted `#55607A`, one blue `#1D3F8F` for links, buttons, supply days, the
word "assumed" beside the two lines that rest on an assumption, and the figures that just changed (as
a `#E7EDFB` tint). Red `#9B1C1C` is for form errors only. Hairlines `#DFE3EC` carry the structure. Control
edges use `#727D96` so inputs and secondary buttons clear 3:1. Soft `#F3F5FA` separates the
Practices and Partners sections; nothing else is tinted.

## Type

Crimson Pro for headings, the wordmark and practice names: a text serif that reads like a paper.
Noto Sans for everything else, with tabular lining figures in every column of numbers. Sentence case
throughout. Body 16/1.55, tables 13.5px.

## Layout

Max width 1280px. The first view is two columns: a 272px practice index and the paper. Later
sections are single column or a wide column with one side element. Sections are separated by space
and hairlines, never by card boxes.

## Elevation and shape

No shadows, no gradients. Radius 4px on buttons, inputs and photographs.

## Motion

One: a cell whose figure changed is tinted for a moment. Nothing moves under
`prefers-reduced-motion`.

## Imagery

Two kinds, both documentary:

- **The city.** Amman roof tanks (Wikimedia Commons, CC BY 3.0, Alexey Komarov), cropped to the
  roofs, in the index column. Replace it with a view of your own service area that shows how homes
  store water.
- **The work.** A crouching technician's hands on a ground microphone beside a valve cover, low sun,
  pale limestone, no face. Generated with OpenAI's image tool through Codex. Replace it with a
  photograph of your own crews, close, hands and tools, no logos.
  The practices column shows it cropped to 4:5.
- **Partners.** Three head and shoulders portraits against one plain warm wall with the same window
  light, 4:5. Generated with OpenAI's image tool through Codex; they show no real people. Replace
  them with your own partners, shot in one session so they match.

## Components

- **Water balance.** The IWA balance as a real table: two levels of merged cells, a subtotal under
  each name, volume, share, value and revenue class. Below 860px it becomes an indented list built
  from the same data.
- **Assumption controls.** Two range inputs between hairlines, with a live value each and a text
  button that restores the published figures. Changing them moves volume between apparent and real
  losses and never changes the total. A sentence under the table says what moved.
- **Practice index and practice rows.** Numbered rows with a lead partner and a deliverable list.
- **Supply strip.** Seven day cells, supplied days in blue, labelled in words as well as colour.
- **Paper row.** Weekday date, type, title, pages, author.
- **Request form.** Labelled fields, inline errors tied with `aria-describedby`, and a success state.

## Data rules

Every figure comes from one object in `index.html`. Non-revenue water is system input less billed
authorised consumption. Apparent losses are priced at the tariff and real losses at production and
pumping cost. Real losses per connection per day are stated for the hours the zone is pressurised,
with the calendar average beside it for contrast.

## Responsive behaviour

The practice index moves below the paper at 1180px and down, because the table needs about 770px.
Under 900px the navigation folds behind a Menu button. Under 860px the table becomes an indented
list. Under 720px the engagements table stacks, and under 560px partners become rows with a small
portrait. No page-level horizontal scroll from 360px up.

## Accessibility

One `h1`, landmarks, a skip link, visible focus, inputs labelled, live region for the changed
figures, colour never the only signal (supply days are labelled, changes are written in a sentence).

## Do

- Lead with a real piece of your work and its table.
- State the period, the zone and the assumptions beside every figure.
- Price apparent and real losses differently and say why.

## Do not

- Replace the table with a chart or a row of big numbers.
- Add stat counts, testimonials, water shapes or a skyline hero.
- Use a second accent.
