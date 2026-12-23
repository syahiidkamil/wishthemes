---
version: alpha
name: "Sauna Directory / Lauteet"
description: "City directory of public saunas in Tampere for an invented site, Lauteet. Off-white ground, warm near-black ink, one slab serif (Kameron), large photograph on the left half of every listing, open state computed from hours, a check line saying who last confirmed each listing, and orange kept for what is heated and for the main action."

colors:
  ground: "#FBF9F4"
  on-ground: "#1C1610"
  surface: "#FFFDF9"
  on-surface: "#1C1610"
  sunken: "#F1ECE1"
  on-sunken: "#5E5347"
  ink: "#1C1610"
  on-ink: "#FFFFFF"
  muted: "#5E5347"
  line: "#E3DCCF"
  line-strong: "#8C8072"
  accent: "#A6430A"
  on-accent: "#FFFFFF"
  accent-deep: "#873507"
  accent-tint: "#F6E7DB"
  on-accent-tint: "#1C1610"
  error: "#8F1D14"

typography:
  h1:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.012em
  h1-mobile:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 34px
    fontWeight: 500
    lineHeight: 1.12
  answer:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.45
  listing-name:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.008em
  state:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    fontVariantNumeric: "lining-nums tabular-nums"
  label:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3
  button:
    fontFamily: "Kameron, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1

rounded:
  sm: 4px
  md: 6px
  lg: 12px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 88px

layout:
  column: 1216px
  gutter: 40px
  gutter-tablet: 28px
  gutter-phone: 16px
  header-height: 72px
  listing-columns: "1fr 1fr"
  photo-ratio: "16 / 10"

components:
  button-fill:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    height: 40px
  filter-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 38px
  filter-chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  week-today:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.on-accent-tint}"
---

## Intent

Lauteet (Finnish for sauna benches) is an invented directory of public saunas in Tampere. It answers
one question at one moment: Saturday 12 December, 17:30, minus 4, which sauna with a hole in the
lake ice and a women's side is open now? The answer is written out under the title and every listing
is a picture-sized row, so eighteen places can be compared by scrolling. It suits any local
directory where hours matter and listings go stale: swimming spots, studios, markets, workshops.

The one distinctive decision is the check line. Every listing says who last checked it and when.
Claiming a listing buys exactly that: your hours, your price, your date.

## Colour

Warm off-white ground, near-black ink, two hairlines and one orange. Orange means heated: the dot
beside an open sauna, the count of open saunas, the owner's badge and the main button. Selected
filters are filled with ink, not orange, so a chosen chip never reads as an open state. Closed is
grey text with a hollow dot, and the word "Closed" is always there, so colour never carries the
meaning alone.

| Pair | Ratio |
|---|---|
| ink on ground | 17.0 |
| muted on ground | 7.1 |
| accent on ground | 5.8 |
| white on accent | 6.1 |
| white on accent-deep | 8.3 |
| muted on sunken | 6.4 |
| ink on accent-tint | 14.8 |
| line-strong on ground (control edge) | 3.7 |
| error on surface | 8.8 |

## Type

Kameron for everything, 400 to 700. Listing names are 32px at 500, the open state 18px at 700, facts
17px with 14px labels. Kameron's figures are tabular but its bold digits are wider than its regular
ones, so prices and counts are set at 400 and nothing is totalled in bold.

## Layout

A 1216px column. Header, a title row split the same way as the listings (title left, answer right),
a filter line that sticks to the top on wide screens, then one row per sauna: photograph on the left
half, state, name, address, one sentence, four facts and the check line on the right. Rows are
divided by hairlines, never boxed. A listing without a photograph keeps the same frame and says so.

The sauna page (`#sauna-<id>`) has the state and name, a wide photograph, the week's hours with
today tinted, the check history, and a facts panel with the claim button.

## Elevation

None. No shadows. The dialog is separated by a dimmed backdrop.

## Shape

6px on photographs and controls, 12px on the facts panel, dialog and claim band.

## Motion

A slight photograph zoom on hover, and a two-second tint on the row just edited. Both stop under
`prefers-reduced-motion`.

## Imagery

The shot list, so a buyer can replace the pictures and keep the look: the inside of a working sauna
(benches, stove stones, fire in the stove door, bucket and ladle), the outside of small wooden
saunas by water, ladders and holes in lake ice, frozen shores. Winter light, natural colour, no
people, no sign or logo that names a place. Twelve photographs are openly licensed stock, credited
in `PHOTOS.md`; the CC BY ones are also credited in the page footer, as their licence asks. Two (the bathing hole and the log sauna at dusk) were generated with OpenAI's image
tool through Codex on 2026-12-23 and show no real person, product or place. None of the fourteen
shows the invented sauna it is listed under, and the footer says so.

## Components

- Filter chip: label and a count of what that choice would show with the other filters kept.
- Side and heat chips are single choice within their group; Open now and Lake hole are switches.
- With Open now on, a side means who can bathe at this minute (turn-taking saunas change by hour).
- State line: "Open until", "Closes at ... in N min" inside 45 minutes, "Closed, opens" with the day.
- Check line: owner (orange badge), volunteer (ink ring), or older than 60 days (dashed clock and
  "May have changed").
- Listing row with and without photograph, week table, check history.
- Claim dialog: find the sauna, confirm a six-digit code sent to its address on file, set today's
  hours, prices and the ice hole. Publishing adds a history entry and recounts everything.
- Empty result: names the one filter to turn off and how many saunas that brings back.

## Data

`SAUNAS` in `index.html` is the only source. Each entry has a week of hours, turns where the room is
shared by the hour, prices, lake and hole, heat and a dated log. The check line is the first log
entry. Open states, sides, counts, the answer sentence and the week table are computed from the
array and the fixed moment in `NOW`. A lake hole counts only when the check line is dated on or after
`ICE_FROM` (the first day the ice could carry one this winter); an older one reads "Hole not
confirmed this winter" and stays out of the filter and the headline. Move `ICE_FROM` each autumn. To use real time, replace `NOW` with the clock.

## Responsive behaviour

Below 1100px the facts stack in one column beside the photograph. Below 900px the photograph sits
above the text, the filter line stops sticking and the sauna page is one column. Below 640px the
header keeps the wordmark and "This is mine" with the two section links on a second line, each filter
group takes its own line and the title drops to 34px.

## Accessibility

One `h1`, a skip link, visible focus, toggle buttons with `aria-pressed`, a live results count, a
native `dialog` for the claim flow, `aria-current` on today's row, and alt text that says what each
photograph shows.

## Do and don't

- Do say who checked a listing and when, including when nobody has lately.
- Do compute open states from hours. Don't type "Open now" into a card.
- Do let a row with no photograph look unfinished but calm.
- Don't add star ratings without counts, steam gradients, birch whisk drawings or bathers.
- Don't give orange to decoration.
