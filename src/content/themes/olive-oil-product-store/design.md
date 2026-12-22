---
version: alpha
name: "Olive Oil Product Store / Prosilio"
description: "A one-product shop told at length for an invented olive grower in Messinia. White ground, near-black olive ink, Gelasio for headings and lot figures, Ysabeau Office for everything else, early-harvest lime reserved for the buy button, daylight photographs of one farm, and a buy bar docked at the foot."

colors:
  ground: "#FFFFFF"
  on-ground: "#1A1C12"
  ink: "#1A1C12"
  on-ink: "#FFFFFF"
  muted: "#5C604F"
  soft: "#F6F7EE"
  on-soft: "#1A1C12"
  line: "#E2E4D6"
  edge: "#878C72"
  lime: "#99C43A"
  on-lime: "#1A1C12"
  lime-ink: "#4C6A0F"
  sold: "#D3D7C0"

typography:
  h1:
    fontFamily: "Gelasio, Georgia, Times New Roman, serif"
    fontSize: "clamp(40px, 4.8vw, 64px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.015em
  h2:
    fontFamily: "Gelasio, Georgia, Times New Roman, serif"
    fontSize: "clamp(28px, 3vw, 36px)"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.01em
  h3:
    fontFamily: "Gelasio, Georgia, Times New Roman, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.28
  body:
    fontFamily: "Ysabeau Office, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  table:
    fontFamily: "Ysabeau Office, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  table-head:
    fontFamily: "Ysabeau Office, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.45
  total:
    fontFamily: "Gelasio, Georgia, Times New Roman, serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.15
    fontVariantNumeric: "tabular-nums lining-nums"
  note:
    fontFamily: "Ysabeau Office, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55

rounded:
  image: 2px
  control: 4px

spacing:
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 20px
  s-6: 24px
  s-7: 32px
  s-8: 40px
  s-9: 56px
  s-10: 64px
  section: 112px
  section-phone: 64px
  gutter: "clamp(20px, 6vw, 96px)"

layout:
  content-max: 1216px
  header-height: 64px
  buy-bar-height: "measured from the bar and written to --buy-bar-h"
  ledger-columns: "300px and the rest"
  breakpoint-bar-two-rows: 1120px
  breakpoint-ledger: 1100px
  breakpoint-two-up: 960px
  breakpoint-lab-stacked: 900px
  breakpoint-menu: 720px
  breakpoint-phone: 640px

elevation:
  shadow-none: none

motion:
  hover: "colour and filter, 120 to 140ms"
  scroll: smooth

components:
  buy-button:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
    borderColor: "{colors.lime-ink}"
    rounded: "{rounded.control}"
    height: 44px
    heightPhone: 40px
  buy-bar:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    tallyHeight: 5px
    tallySold: "{colors.sold}"
    tallyLeft: "{colors.lime-ink}"
  stepper:
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 42px
    heightPhone: 36px
  country-select:
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 42px
  data-table:
    headRule: "{colors.edge}"
    rowRule: "{colors.line}"
    totalRule: "{colors.ink}"
  meter:
    track: "{colors.line}"
    fill: "{colors.lime-ink}"
    limitTick: "{colors.ink}"
  order-dialog:
    borderColor: "{colors.edge}"
    backdrop: "rgba(26, 28, 18, 0.56)"
    noticeBackground: "{colors.soft}"
---

## Overview and intent

For a producer selling one thing from one season. The page's visitor, on Saturday 19 December 2026,
is a home cook who buys one good oil a year and arrived from a friend's message. They want to know
whether it is real, what it costs delivered and when it lands. So the page reads in this order: the
year, the grove, the log of picking days, the mill, the lab numbers beside their limits, what buyers
wrote, shipping, questions. The price and the delivery date stay on screen the whole way.

The one quiet decision is the top edge of the buy bar: the lot drawn to scale, pale for sold and
green for left, with "572 of 1,800 left" written beside it.

## Colour

White, because the photographs carry the colour. Ink is a very dark olive rather than black. Lime is
the colour of early-harvest oil and is used for one thing that asks for a click; its darker ink is for
links, bars and marks. There are no national colours and no motifs.

| Pair | Ratio | Where |
|---|---|---|
| ink on ground, on soft | 17.23, 15.97 | all text |
| muted on ground, on soft | 6.48, 6.00 | labels, notes, captions |
| lime-ink on ground, on soft | 6.22, 5.76 | links, review stars, meter fills |
| on-lime on lime | 8.46 | buy button |
| edge on ground, on soft | 3.49, 3.23 | input and button edges, table head rule |
| lime-ink on line | 4.83 | meter and bar fills on their track |
| lime-ink on sold | 4.22 | the two halves of the tally |

White headline and sentence over the photograph: 8.4 to 14.5 against the 99th percentile pixel behind
them, measured at 360, 768, 1024, 1440 and 1920 px. Lime against white is 2.04: it is a fill behind
dark text and never the only sign of anything.

## Typography

Gelasio (500, 600) for headings and the few figures that matter (totals, prices, the rating).
Ysabeau Office (400, 500, 600) for text, tables and controls. Both were measured as served by Google
Fonts: digits are tabular and keep their width in bold, and every figure sets
`font-variant-numeric: tabular-nums lining-nums`. Ligatures are off, because Ysabeau joins Q and u
into a long swash that reads as a stray underline. Runner-up: one family for everything; rejected
because the log and lab sheet read better with a serif on the figures that carry the story.

## Layout

One column of 1216 px. Three sections are ledgers: a 300 px column of words beside the data (harvest
log, shipping, questions); reviews use the same shape with the rating beside the list. The grove and
the mill are two-up with photographs. Sections are separated by space, a hairline and every other one
by the soft ground. Full width belongs to the first photograph only.

## Elevation and shape

No shadows. Hairlines do the separating. Photographs have 2 px corners, controls 4 px.

## Motion

Hover changes colour only; anchor links scroll smoothly. Nothing animates on scroll, and reduced
motion removes the smooth scroll and transitions.

## Imagery

All photographs were generated with OpenAI's image tool through Codex on 2026-12-23 as one matched
shoot, because the licensed photo search returned nothing that day. They show no real person, farm,
product or brand, and no faces. `PHOTOS.md` lists each file.

Replace them with your own, keeping the direction: late-morning autumn light from one side, real
colour, no filter, no faces, one farm. The shot list:

1. Hero, wide: the grove at harvest with nets and crates; keep the lower left calm for the words.
2. The oldest trunk on the farm.
3. Hands in the olives on a net.
4. Crates being weighed at the mill door.
5. A blank or your own labelled bottle, portrait. Do not paint a label onto a photograph.
6. The mill: washing conveyor or decanter.
7. Fresh oil at the spout.
8. Two blue tasting glasses.
9. Bread and oil on a table outdoors.

## Components

- **Header**: wordmark and seven section links; a Menu button at 720 px and below.
- **Buy bar**: thumbnail, name, price per bottle and per litre, bottles left, stepper (1 to 12, never
  more than is left), country, total with shipping, ship and arrival dates, one button. States:
  default, after Christmas (outside Greece, in lime ink), limit reached, sold out.
- **Order dialog**: a native `<dialog>` with bottles, shipping, total and dates. It says that nothing
  is charged.
- **Harvest log**: date and terrace, kilos, litres with a bar scaled to the best day, kilos per
  litre, time milled; a rain day keeps its row.
- **Lab rows**: the test in plain words, the value, the legal limit, the share of the limit used.
- **Reviews**: mean and histogram computed from the reviews shown.
- **Shipping table**: price by box size and arrival window per country.
- **Questions**: native `<details>`.

## The data model

Everything is computed in the page script from five arrays: `LOT` (price, bottle size, made, sold,
order limit, ship date), `LOG` (one row per picking day), `LAB` (value and limit per test), `SHIP`
(price tiers and business-day range per country) and `REVIEWS`. Rules that hold:

- the log sums to 920 L at the mill; settling and filtering lose 20 L, so 900 L make 1,800 bottles of
  500 ml, of which 1,228 are sold and 572 left;
- EUR 18 a bottle is EUR 36 a litre;
- the rating is the mean of the reviews on the page (4.5);
- arrival dates count business days after Monday 21 December 2026, skipping weekends, 25 and 26
  December and 1 January;
- the lab values sit under the extra virgin limits of the International Olive Council trade standard
  (COI/T.15/NC No. 3, June 2026), as does EU Regulation 2022/2104.

The grower, the lab values, the reviews and the prices are invented sample data.

## Responsive behaviour

At 1120 px the buy bar takes two rows. At 1100 px the ledgers stack. At 960 px the two-up sections
stack. At 900 px each lab test becomes a small block. At 640 px the bar drops the thumbnail and name,
stays about 150 px tall, the log hides "Milled by" and each shipping country becomes a block.

## Accessibility

One `h1`, landmarks and a skip link. Every control is a native button, input, select, details or
dialog. Visible focus in lime ink. The total and delivery line announce politely. The bar's measured
height is written to `--buy-bar-h`, which pads the page and `scroll-padding`, so focus is never hidden
behind it. Meter bars are decoration beside written values.

## Do and don't

- Do say when something arrives after the date the buyer cares about.
- Do show the three-star review where it falls in time.
- Do keep one button that buys.
- Don't add health claims, "cold pressed" badges, a subscription offer or a discount pop-up.
- Don't put a figure on the page that the data arrays did not produce.
- Don't use lime for text.

## Decisions and what was rejected

| Choice | Runner-up, and why it lost |
|---|---|
| One grove, one harvest | A three-oil range: turns a story into a catalogue |
| Grove photograph edge to edge, bar docked at the foot | Split photo and buy box: the catalog already has two, and the phone loses the buy box |
| White and lime | Olive drab on cream: the first idea for olive oil |
| "The mill", saying there is no press | A "press" section: modern mills use a centrifuge |
| Lab values against legal limits | A polyphenol headline: it invites a health claim |

Reference patterns taken, one each: reMarkable's photograph with a price-and-button row at the foot;
a long product page with a section index (sunday.de); measured value beside the limit (Olivea's lab
page); a histogram with plain written reviews (Brightland).

## Tells table

| The generated version | This one |
|---|---|
| Cream paper, artisan serif, drawn olive branch | White, a calm serif, photographs only |
| Flag blue and a key border | Lime from early-harvest oil, no motifs |
| "Cold pressed", "rich in antioxidants" | Temperature and method stated, no health claim |
| Huge serif over a dark pour photograph | Daylight grove, headline at 64 px at most |
| Three icon cards | A dated log whose rows sum to the bottles sold |
| "Loved by thousands", 4.9 stars | Eight reviews, 4.5, a three-star among them |
| "Fast worldwide shipping" | Leaves Monday; outside Greece it arrives after Christmas, with dates |
