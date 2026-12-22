---
version: alpha
name: Sales Deck with ROI Calculator
description: Relente, a twelve-slide sales deck from an invented refrigeration energy company in Zaragoza to an invented supermarket chain in Murcia, with a working return calculator that can show a deal not paying back. Pale cool ground, one deep teal, a rust used only for money going out.

colors:
  ground: "#F1F4F6"
  on-ground: "#121619"
  panel: "#FFFFFF"
  on-panel: "#121619"
  ink: "#121619"
  muted: "#4A545B"
  line: "#D5DDE1"
  line-strong: "#8B9AA2"
  accent: "#0E5E6B"
  on-accent: "#FFFFFF"
  accent-soft: "#DCEBEC"
  on-accent-soft: "#121619"
  loss: "#9B3A22"
  on-loss: "#FFFFFF"
  loss-soft: "#F3E1DA"
  on-loss-soft: "#121619"
  rest: "#B9C6CC"
  on-rest: "#121619"
  stage: "#0F1518"
  bar: "#171D21"
  on-bar: "#E9EEF0"
  bar-muted: "#9FADB4"
  bar-line: "#2B353B"
  bar-hover: "#232C31"

typography:
  h1:
    fontFamily: "Titillium Web, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 62px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.015em
  h2:
    fontFamily: "Titillium Web, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.005em
  figure:
    fontFamily: "Titillium Web, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
  body:
    fontFamily: "Titillium Web, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: "Titillium Web, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  source:
    fontFamily: "Titillium Web, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px

rounded:
  sm: 4px
  md: 8px

spacing:
  slide-pad-x: 64px
  slide-pad-top: 44px
  slide-pad-bottom: 22px
  head-to-body: 30px
  card-pad: 20px

layout:
  slide-w: 1280px
  slide-h: 720px
  control-bar-h: 52px
  cover-text-w: 604px
  calc-controls-w: 336px
  phone-reading-below: 768px

components:
  slide:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
  ledger-counted-row:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
  results-panel:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
  balance-bar-above-zero:
    backgroundColor: "{colors.accent}"
  balance-bar-below-zero:
    backgroundColor: "{colors.loss}"
  segmented-button-on:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
  proposed-column:
    backgroundColor: "{colors.accent-soft}"
  deck-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.on-bar}"
    borderColor: "{colors.bar-line}"
    height: "{layout.control-bar-h}"
  skip-link:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 3px
---

# design.md: Relente, sales deck with ROI calculator

`index.html` is the whole deck in one file, `components.html` shows its parts on one sheet, and every figure on a slide is computed from one object, `DECK`, at the top of the script.

## Intent

The business comes first. **Relente** (`relente.example`) is an invented company in Zaragoza that meters supermarket refrigeration and sets its controllers. On Tuesday 12 January 2027 its account executive, **Nerea Salanova**, presents for about forty minutes to the head of operations and the finance director of **Supermercados Ontina**, an invented chain of 31 stores in the Region of Murcia.

The data is what a buying committee checks: what the chain paid for electricity in 2026, how much of it cooled food, what one existing customer saved store by store, what the subscription and installation cost, when the money comes back, and what is lost if it does not work.

So each slide makes one claim, the arithmetic sits beside the figure, and the calculator is on the slide, not in a spreadsheet sent afterwards. The case study, the calculator, the prices and the pilot cap all come from the same object and the same function.

## The one quiet decision

The deck says where the deal stops working. The calculator always prints the smallest store that pays back at the current price and saving, the price slide repeats it for the prospect, a preset shows a case that never pays back, and the plan slide states the most the chain can lose.

## Choices and their runners-up

- **Argument:** electricity only in the return and in the cost-of-waiting headline, stated before the fee; stock losses and callouts shown but not counted or added. Runner-up: all three in one total, which gives a larger number a finance director would take apart.
- **Cover:** rooftop plant beside a plain text column. Runner-up: a refrigerated aisle, rejected because the openly licensed ones found showed real product brands and foreign signs.
- **Case study:** a bar for each of 14 stores. Runner-up: one before and after pair, which hides the store that used more.
- **Calculator chart:** one bar per month of running balance with a zero line. Runner-up: a single payback figure, which hides the dip while stores are still being installed.
- **Pilot:** three stores, a gate at 8%, then seven a month. Runner-up: rollout from month one, simpler to draw and harder to buy.
- **Ground:** pale cool grey, the slide of a daytime meeting. Runner-up: white, which two decks on the shelf already use.
- **Type:** Titillium Web alone, tabular figures at every weight. Runner-up: a serif headline face, which reads as a consultancy rather than an equipment firm.
- **Brand:** Relente, Spanish for the damp cool of the night air. Runner-up: Escarcha (frost), a common word in trade names. Searched with "refrigeration monitoring Spain"; no company of that name was found. Customer and person names are invented and searched only as far as a web search goes.

## What a generated sales deck would do

| Generated | This deck |
|---|---|
| "10x ROI" in a badge | Month 16, from a running balance the reader can move |
| A row of real customer logos | Three invented customers, one whose first year fell short |
| A slider that only makes the number grow | A preset where the balance never reaches zero |
| Three icon cards called features | Four changes, each with the MWh it saved on its own meter |
| "Our solution" as a headline | Each headline states the claim with its figure |
| "Thank you" | Dated next steps with a named owner on both sides |

## References looked at

| Source | One pattern taken | What changed |
|---|---|---|
| Pitch, Mutual Action Plan template (`pitch.com/templates/Mutual-Action-Plan--4KwLVx4ad4XD5WWCcf7RVgtU`) | Owners from both companies against dated milestones | One table with the ask shaded, no logo pair |
| Pitch, Simple Sales Deck template (`pitch.com/templates/Simple-Sales-Deck-7TPRBe4bud9z576qVR3RQpVE`) | Problem, problem in numbers, solution, case, next steps | The numbers are the prospect's own bills with the working shown |
| Pitch sales templates gallery (`pitch.com/use-cases/sales-decks`) | A cover that names the buyer | Split cover with a photograph, no giant "Sales Deck" |
| EG Mestro ROI calculator (`egsoftware.com/global/energy-management-sustainability/eg-mestro/roi-calculator`) | Preset starting points, and a first year shown as negative | Presets are the case, the prospect and a failure; months, not percentages |
| Kiconex (`kiconex.com`), a real monitoring product | "Connect what you already have": nothing replaced | A flow of three boxes and where each output goes |
| Axiom Cloud (`axiomcloud.ai`), a real refrigeration software firm | Buyers ask about deployment pace and security | Stores a month on the plan and a page of questions; its round-figure tiles are what this deck avoids |
| AKO (`ako.com/en/`), a controls maker | The calculator as a first-class offer | On the slide itself |

Looked at and took nothing: the Pitch template index. Could not capture: a Danfoss product page (refused the request). Two case study PDFs no longer resolved.

## Colour

One ground, one ink, one accent. Teal marks what Relente changes and money above zero. Rust is a status colour, used only for money going out and the store that used more, always with a sign or a word.

| Text | Ground | Ratio |
|---|---|---|
| `ink` `#121619` | `ground` `#F1F4F6` | 16.47 |
| `muted` `#4A545B` | `ground` | 7.01 |
| `muted` | `panel` `#FFFFFF` | 7.75 |
| `accent` `#0E5E6B` | `ground` | 6.71 |
| `on-accent` `#FFFFFF` | `accent` | 7.42 |
| `loss` `#9B3A22` | `ground` | 6.29 |
| `ink` | `accent-soft` `#DCEBEC` | 14.84 |
| `muted` | `accent-soft` | 6.32 |
| `bar-muted` `#9FADB4` | `bar` `#171D21` | 7.38 |

## Typography

**Titillium Web** for everything, in 400, 600 and 700. Its figures measured tabular and keep the same width in bold, so ledger columns and totals line up. Sentences are sentence case. Nothing on a slide is under 13px at 1280 x 720.

## Layout

A slide is 1280 x 720, scaled as one unit and letterboxed on `stage`. A teal eyebrow naming the part, a headline that states the claim, one object, then a footer with the basis of the figures and the page number. The footer names both companies; no logo repeats in a corner.

## Elevation and shape

No shadows. Panels are a flat fill with a 1px line and 8px corners; controls have 4px corners.

## Motion

A slide fades in over 180ms. Nothing else moves. Under reduced motion nothing fades.

## Imagery

Three real photographs, credited in `PHOTOS.md`: two of a rooftop cooling plant (cover and the cost of waiting) and one of a hand in a control panel. No faces. To use your own, replace each file at the same proportions: cover 1000 x 1064 (portrait), rooftop detail 900 x 740, panel 800 x 920. Keep product labels and maker names out of frame.

## Data and checks

`DECK` holds the dates, price list, rollout rule, the prospect's 2026 figures, the customer's 14 stores (before and saved), the four measures, the failing preset, the references, slider bounds and notes. `roi(input)` is the one function behind the case slide, the calculator and the chart: a store saves and is billed from the month after installation, which is paid when it goes in; payback is the first month, with every store installed, from which the running balance never goes below zero again, so a pilot that is briefly ahead does not count. `smallestStore(input)` finds the break-even size by bisection. `window.__DECK_VERIFY__()` returns fifteen named checks and every figure, including those of the calculator's current state.

To sell your own product: replace `DECK`, then the slide text. The model assumes a saving as a share of one metered use and a flat fee per site per month; a different pricing shape means changing `roi`.

## Controls

Right, Down, Page Down or Space go on; Left, Up, Page Up or Shift and Space go back. Home, End, a number then Enter, `O` overview, `S` presenter window, `F` full screen, `B` or `.` black screen, `?` keys, Esc closes. `#calculator` or `#7` opens a slide.

On the calculator, Tab reaches the controls and arrow keys move a slider; after a mouse or touch change the focus is released so a clicker works again.

`S` opens the same file with `?presenter` in a second window: this slide, the next, notes, a timer with pause and reset and the clock. It follows the calculator as it is changed in the room. The windows talk with `postMessage` over the window handle and never check an origin, so it works from a local file. If the popup is blocked, and on phones, the same view opens as a dialog.

The browser's print command gives one slide per page, with the calculator as it was left and its controls reduced to the chosen values. "Print with notes" puts each slide at 0.62 with its notes beside it.

## Responsive behaviour

Below 768px the active slide reflows into a reading column: grids stack, tables become rows, the calculator puts controls above results and the chart is redrawn for the width. Swipe changes slide, except when it starts on a control. No page scrolls sideways at 360px.

## Accessibility

A skip link, one `h1`, an `h2` per slide, each slide labelled "7 of 12" with `aria-roledescription="slide"`, hidden slides made inert, a live announcement on every slide change and after a calculator change, labelled sliders and pressed states on the segmented buttons, a text description on the chart, and visible focus rings.

## Do and don't

- Do state the claim in the headline and put its figure in `DECK`.
- Do keep the failing preset, and set it to a case that is real for your product.
- Do show the customer site that did worse.
- Don't count in the return anything you cannot meter.
- Don't add a second brand hue; rust is for money out and nothing else.
- Don't add customer logos you have not been given.
