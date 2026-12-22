---
version: alpha
name: "Hot Spring Hotel Site / Casa Arruda"
description: "One-page site for Casa Arruda, an invented twelve-room thermal pool house in Furnas, Azores. White page, dark green-black ink, one teal, Tenor Sans headings with Lato text and prices, a full-width photograph with the booking bar over its lower edge, and a dated pool temperature as the one distinctive idea."

colors:
  paper: "#FFFFFF"
  on-paper: "#14201F"
  ink: "#14201F"
  on-ink: "#FFFFFF"
  muted: "#566362"
  soft: "#F1F5F4"
  on-soft: "#14201F"
  accent: "#0E5E63"
  on-accent: "#FFFFFF"
  accent-deep: "#0A474B"
  on-accent-deep: "#FFFFFF"
  line: "#DCE3E2"
  control: "#7A8887"
  warn: "#9A2F12"
  scrim: "rgba(20, 32, 31, 0.45)"

typography:
  h1:
    fontFamily: "Tenor Sans, Georgia, serif"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  h1-mobile:
    fontFamily: "Tenor Sans, Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  h2:
    fontFamily: "Tenor Sans, Georgia, serif"
    fontSize: 38px
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: -0.01em
  h3:
    fontFamily: "Tenor Sans, Georgia, serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.01em
  body:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  lede:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  bar-value:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  reading:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.2
    fontVariantNumeric: "tabular-nums lining-nums"
  label:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0em

rounded:
  photo: 10px
  control: 8px
  pill: 999px

spacing:
  gutter: 112px
  gutter-1280: 56px
  gutter-980: 32px
  gutter-phone: 24px
  column-max: 1216px
  section: 120px
  section-phone: 72px

layout:
  header-height: 72px
  hero-height: "clamp(440px, 44vw, 800px)"
  hero-height-phone: 380px
  booking-bar-overlap: 48px
  booking-bar-max: 1120px
  content-max: 1216px

components:
  button-accent:
    backgroundColor: "#0E5E63"
    textColor: "#FFFFFF"
    hoverBackgroundColor: "#0A474B"
    rounded: 8px
  button-quiet:
    backgroundColor: "#FFFFFF"
    textColor: "#14201F"
    borderColor: "#7A8887"
    rounded: 8px
  booking-bar:
    backgroundColor: "#FFFFFF"
    borderColor: "#DCE3E2"
    rounded: 10px
    shadow: "0 14px 34px rgba(20, 32, 31, 0.09)"
  calendar-day-selected:
    backgroundColor: "#0E5E63"
    textColor: "#FFFFFF"
    rounded: 8px
  calendar-day-in-range:
    backgroundColor: "#F1F5F4"
    textColor: "#14201F"
---

# Casa Arruda

## Overview and intent

For a small hotel, guesthouse or thermal house that sells direct. A guest must answer three things
fast: what is it like, can I have my dates, what will it cost. The page does that with a photograph,
a bar with real dates and a real total, and plain facts below.

The one distinctive idea is the pool reading. A thermal house is judged by its water, so the 07:00
temperature sits in the header, in a short dated note from the manager beside the headline, and as
seven mornings in the pool section. All three come from one list (`POOL_LOG`).

Considered and rejected: the name laid over a dark photograph (another theme on the shelf does it);
the headline above a boxed photograph (another theme does that too); a calendar left open on the
page (turns a house into a booking tool); one large room photograph with a list that swaps it
(hides three of four rooms).

## Colour

White paper, one very dark green-black ink, one grey-green muted, one soft tint and one teal. The
teal is the only accent: primary buttons, the chosen dates, links and the latest reading. The colour
in the page otherwise comes from the photographs, above all the ochre pool.

| Pair | Ratio |
|---|---|
| ink on paper / soft | 16.72 / 15.21 |
| muted on paper / soft | 6.26 / 5.69 |
| accent on paper / soft | 7.50 / 6.82 |
| white on accent / accent-deep | 7.50 / 10.42 |
| warn on paper | 7.53 |
| control edge on paper | 3.68 (edges only) |

No gradient, no dark section, no scrim on the photograph, because nothing is written on it.

## Typography

Tenor Sans for the brand and headings only, at weight 400. It has no tabular figures, so no price or
temperature is set in it. Lato carries text and every figure with `tabular-nums lining-nums`. Two
families, one link. Sentence case everywhere.

## Layout

A 72px header, then the photograph edge to edge, then the booking bar half on the picture and half
on the page. Under it, headline and lede on the left, the morning note on the right behind a
hairline. Sections are separated by space and hairlines, not boxes; the pool section sits on the soft
tint. Content column 1216px with 112px gutters.

## Elevation and borders

Flat, with two exceptions: the booking bar and the dialog carry one soft shadow because they float.
Everything else is divided by 1px lines in `line`. Table heads are underlined in ink.

## Shape

Photographs 10px, controls 8px, the small "now" badge is a pill. No other pills, no circles.

## Motion

Only 110 to 140ms colour changes on hover. Anchor links scroll smoothly. Both stop under
`prefers-reduced-motion`.

## Imagery

**Nine of the eleven photographs are generated**, with OpenAI's image tool through Codex on
23 December 2026, because no licensed search could supply one house with matching rooms. They show
no real person, building or product. The lake and the cooking pit are real photographs from
Wikimedia Commons. `PHOTOS.md` lists each file. Room photographs were brightened slightly.

The shot list, to replace with your own house:

| File | Shot |
|---|---|
| `photo-pool` | The water and the house in one frame, from standing height at a corner, overcast daylight, the bottom edge calm so the bar can sit on it |
| `photo-room-*` | One per room type: bed, window or door, the material the house is made of, daylight only, no styling props beyond a towel or a jug |
| `photo-pool-edge` | The thing a guest needs to be told, shown: here a marked towel and a dark swimsuit |
| `photo-garden-path` | What is in flower now |
| `photo-breakfast` | The actual table, seen from a chair's height or a little above |
| `photo-house-front` | The front door as a guest first sees it |
| `photo-lake`, `photo-cozido-pit` | Two places near the house, real and credited |

Keep one light: soft, grey, natural. A sunset or a blue infinity pool would break the set. The hero
is cropped to about 2.3 to 1 on a wide screen, so keep the roof and the water in the middle band.

## Components

- **Header**: brand and place, six links, the pool reading, one button. The reading and the place
  name hide below 1160px; links move into a Menu button below 980px.
- **Booking bar**: Arrive, Leave, Guests, a summary (cheapest free room and total) and "See rooms".
- **Booking dialog**: three steps (dates, rooms, request) in a native `<dialog>`. Focus returns to
  the control that opened it.
- **Calendar day**: number over price; past is faded and disabled; full is struck and says "full";
  ends are accent; nights between are soft.
- **Room card**: 3:2 photograph, name, facts line, one sentence, "from" price and a link.
- **Rate table**: season switch (three pressed-state buttons) over Sunday to Thursday, Friday, Saturday.
- **Facts list**, **log strip**, **season-of-bloom list**, **supper card**, **questions** as native
  `<details>`, **footer**.

## The data model

One script block holds everything: `SEASONS` and `SEASON_RANGES` (rates and dates), `TYPES` (four
room types, twelve rooms), `BOOKED` (room, arrival, departure), `POOL_LOG`, and a fixed `TODAY` of
2026-12-15.

- A night's price is the season's rate for that weekday, plus the type's extra, plus EUR 35 for a
  third adult.
- A total is the sum of its nights. Garden room, 22 to 25 January 2027: 168 + 182 + 154 = 504.
- A stay that includes a Saturday night is at least two nights.
- A stay needs one room free for every night of it; a room is never booked twice.
- A full night cannot be an arrival, but can be a departure day.

To connect a real system, replace `BOOKED` and `SEASONS` with your availability feed and keep the
rule functions.

**Check before you use it for a real place:** tourist tax. The page only says a municipal tax may be
due. Povoação, the municipality Furnas belongs to, has one in its regulations; its current rate was
not checked against the official text.

## Responsive behaviour

Gutters 112, 56 below 1280px, 32 below 980px, 24 on phones. The bar wraps to two rows below 1080px
and stacks on phones. The calendar shows two months from 880px, one below. Two-column blocks stack
below 980px; the seven mornings become seven rows. Tables scroll inside their own box.

## Accessibility

One `h1`, a skip link, landmarks, visible 2px focus, 44px controls on phones. Calendar days are
buttons with a full-date label and price, arrow keys move by day and week, and a live line explains
the Saturday rule. The menu closes on Escape and on choosing a link. Every photograph has a
description; nothing is written over a photograph.

## Do and don't

**Do**
- Show the total for real dates before asking for anything.
- Put practical truths on the page: the stain, the brushing day, the minimum stay.
- Keep one accent and let photographs carry the colour.
- Compute every price and figure from the data block.

**Don't**
- Write on the photograph or darken it.
- Add stars, review badges, countdowns or "rooms left" pressure.
- Use Tenor Sans for figures.
- Mix in photographs with a different light or a different house.

## Tells table

| The generated version | This theme |
|---|---|
| "Your escape awaits" in gold serif on black | A plain sentence in ink on white |
| Sunset silhouette, blue infinity pool | An ochre iron pool under an overcast sky |
| Stars, review badges, smiling faces | A dated note from the manager with a measured temperature |
| "From $99" typed by hand | Every price computed from one rate table and one booking list |
| Three icon cards: Relax, Dine, Explore | Rooms, seven mornings of readings, the breakfast list, distances |
| A date picker with no prices | A price under every night, full nights struck, the minimum stay explained |
