---
version: alpha
name: "Banco de Sangre Relevo"
description: "Budget pacing dashboard for a blood bank's December donor campaign: blood group need, one row per channel on a shared day axis, a move-budget panel, the path to donation and the adverts. White ground, ink, one brand red, amber for warnings."
colors:
  ground: "#FFFFFF"
  soft: "#F7F4F4"
  ink: "#1B1517"
  muted: "#61585B"
  line: "#EAE4E5"
  line-strong: "#D5CCCE"
  control: "#857B7E"
  plan: "#8F8588"
  rest: "#5B5255"
  red: "#A4122E"
  red-deep: "#870C24"
  red-soft: "#FBEDF0"
  on-red: "#FFFFFF"
  warn: "#7E5200"
  warn-soft: "#FFF3D6"
typography:
  h1:
    fontFamily: "Andika, system-ui, sans-serif"
    fontSize: "38px"
    fontWeight: 400
    letterSpacing: "-0.025em"
  h2:
    fontFamily: "Andika, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Andika, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  row:
    fontFamily: "Andika, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  small:
    fontFamily: "Andika, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  sm: "5px"
  md: "8px"
spacing:
  gutter: "28px"
  gutter-phone: "16px"
  column-gap: "16px"
  section: "36px"
layout:
  top-bar: "60px"
  move-panel: "340px"
  row: "86px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.md}"
    height: "34px"
  button-secondary:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.control}"
    height: "34px"
  need-cell-short:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
  need-cell-low:
    backgroundColor: "{colors.warn-soft}"
    textColor: "{colors.warn}"
---

# Banco de Sangre Relevo

## Intent

Monday 21 December, 08:00, day 21 of 31. Paola Quesada, who runs a blood bank's adverts in San José,
has figures to Sunday night and O negative stock is short. The page answers, in order: which groups do the
adverts need to call, which channels are ahead or behind plan, what happens if money moves for the
last 11 days, where people drop between seeing an advert and donating, and what the adverts say.
The bank, its people and every figure are invented.

## The one quiet decision

Every channel row shares one 31 day axis with one line for today, so the rows read as one pacing
sheet. After today each row draws the rest of its budget as dotted money, and the move panel redraws
that segment in red before anything is applied. Weekends are shaded, which is why the radio line has
flat steps and the text message line climbs twice a week.

## Colour

White ground, ink, one brand red and amber. Red means three things only: the brand, the primary
action and the short blood group (plus the preview of a move). Amber means over pace or low stock.
Under pace is stated in words and a grey gap, not in a warning colour.

| Pair | Ratio |
|---|---|
| ink on white | 18.01 |
| muted on white | 6.87 |
| muted on soft | 6.28 |
| warn on warn-soft | 6.15 |
| white on red | 7.76 |
| control border on white (3:1 needed) | 4.09 |
| plan line on white (3:1 needed) | 3.57 |
| plan line on the weekend band (3:1 needed) | 3.24 |

## Type

Andika only, chosen for legibility at small sizes. Its digits are tabular as served, but bold digits
are wider than regular ones, so all figures, totals included, are set at weight 400. Sentence case.

## Layout

A top bar (no sidebar), a header band that pairs the day and money with the eight blood groups, then
the channel table beside a 340px move panel. Below: the path to donation as a table with the share of
each step, and the adverts in four columns. There are no KPI cards. Under 1280px the move panel drops
below the rows; under 860px rows become stacked blocks and the menu collapses; under 560px the path
table becomes one block per channel. Checked at 360, 390, 768, 1024, 1280 and 1440.

## Data

All figures come from the `CH`, `STOCK` and `ADS` arrays in the page script. Planned spend to Sunday the
20th is budget times 20/31 (3,096,774 of 4,800,000); spent is the sum of daily spend (2,910,000); behind is
186,774. Days of stock are units divided by daily use. Funnel counts only fall from step to step.
Adverts add up to their channel's spend and bookings. A move never changes the month's total.

The forecast is an assumption, written beside the curve: donations for a channel are its first
20 days' rate scaled by (daily money / first 20 days' daily money) raised to a power below 1
(social 0.70, search 0.55, video 0.75, texts 0.30, radio 0.80). The money fed in is the smaller of
what the channel has and its last seven days' daily pace times the 11 days left, so the totals never
spend what the rows report as unspent; the curve goes flat at that point. With these figures the
forecast is 800 against a goal of 850, the opening move of 200,000 from video to search makes it
828, and no set of moves passes 831; the page works that out and says so. The total is a ceiling, so
a total at or over the goal reads "could reach", never "reaches". Bus shelters are booked and cannot
move. Replace these exponents with fitted values before anyone decides with them.

## Imagery

Two CC0 photographs stand for the advert creative, each beside its copy: an empty Guanacaste beach
and a glass of fruit drink. Channel rows carry line icons, because a 44 px crop of a photograph reads
as noise. No person, no face, no donor or patient. To
replace them, keep daylight, one subject, no lettering, and no one recognisable. Search, message and
radio adverts are set as text; the feed poster, the bus shelter poster and the paused first cut are
type only. No image was generated.

## Motion

Only smooth scrolling to sections and the fade of the confirmation message, both removed under
reduced motion. Charts do not animate.

## Accessibility

Each chart has a text summary for screen readers and is never the only carrier of a fact: over and
under plan, run-out dates and unspent money are written out. Column names are read with every figure
in a row. Form controls have labels, the move result is a polite live region, focus is visible, and
the wide path table scrolls inside its own focusable region. Screen readers and real phones were not
tested.

## Do and don't

Do:

- Keep one day axis and one today line across every channel.
- State a consequence with a date or an amount, not a score.
- Write the forecast's assumption where the forecast is shown.

Don't:

- Add hearts, blood drops, donuts, donor faces or KPI cards.
- Use red for every warning; over pace and low stock are amber.
- State who can give blood; that belongs to the screening desk.

## Alternatives considered

A sidebar with KPI cards (every neighbouring dashboard has it, and the web analytics theme is exactly
that); green, amber and red status pills (red would then mean both the brand and every warning); and
an optimiser button that suggests a move (the reader could not check it, so the panel shows a transfer
they choose and the curve behind it).
