---
version: alpha
name: "Boatyard planning landing / Ledig"
description: "Landing page for Ledig, invented planning software for small boatyards. The page is the agenda of one Monday meeting, numbered, with clock times in the margin and a piece of the product under each item. White ground, near-black ink, one lime for actions and for the job not yet accepted, Merriweather over Yantramanav."

colors:
  ground: "#FFFFFF"
  on-ground: "#14181A"
  tint: "#F5F7F0"
  on-tint: "#14181A"
  ink: "#14181A"
  muted: "#586066"
  block: "#E9ECE4"
  on-block: "#14181A"
  line: "#E3E6DF"
  edge: "#848C86"
  lime: "#C8F04A"
  on-lime: "#14181A"
  lime-hover: "#BCE63A"
  lime-ink: "#4A6300"
  lime-tint: "#F6FCDF"
  on-lime-tint: "#14181A"
  over: "#A61B12"
  on-over: "#FFFFFF"
  over-tint: "#FCEBE9"
  on-over-tint: "#A61B12"
  bar: "#C9CEC3"
  track: "#DDE1D8"
  hatch: "#EEF0EA"
  water: "#EAF0F1"
  on-water: "#47565C"

typography:
  h1:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: -0.022em
  h2:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.012em
  verdict:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  stamp:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: 36px
    fontWeight: 300
    lineHeight: 1.1
  price:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: 24px
    fontWeight: 300
    lineHeight: 1.65
  body:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  ui:
    fontFamily: "Yantramanav, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
    fontVariantNumeric: "tabular-nums lining-nums"
  button:
    fontFamily: "Yantramanav, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  caption:
    fontFamily: "Yantramanav, Helvetica Neue, Arial, sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.2

rounded:
  block: 3px
  control: 6px
  panel: 10px

spacing:
  base: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-6: 24px
  item: 88px
  item-mobile: 56px
  section: 112px

layout:
  column: 720px
  wide: 1152px
  gutterMobile: 20px
  headerHeight: 64px
  labelColumn: 176px
  labelColumnMobile: 108px
  weekColumns: 16

components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
    rounded: "{rounded.control}"
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
  panel:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: "{rounded.panel}"
  panel-bar:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
  block-boat:
    backgroundColor: "{colors.block}"
    textColor: "{colors.on-block}"
    rounded: "{rounded.block}"
  block-bench:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.muted}"
    borderColor: "{colors.line}"
  block-proposed:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
  block-no-place:
    backgroundColor: "{colors.over-tint}"
    textColor: "{colors.on-over-tint}"
  load-over:
    backgroundColor: "{colors.over}"
    textColor: "{colors.on-over}"
  request-row:
    backgroundColor: "{colors.lime-tint}"
    textColor: "{colors.on-lime-tint}"
  comment-mention:
    textColor: "{colors.lime-ink}"
---

## Overview and intent

A landing page for planning software used by a yard of nine people. The reader is the person who
answers the phone when an owner asks "can you take her before April?". The page does not describe
the product from outside: it is the agenda of one Monday meeting, and each item holds the screen the
crew would look at while talking about it.

1. Boats this week: a week board, with the open request pinned first.
2. Who is on what: eight people by sixteen weeks, hours under each week.
3. Where they sit: four berths by the same sixteen weeks, and a yard plan for any one week.
4. Can we take it?: the job, a start week, and an answer with reasons.
5. Decided: decisions with owners and dates, comments, sign-off and the drafted reply.

Price by yard size closes it. There is no feature grid, no logo row, no testimonial and no FAQ.

## The one distinctive decision

The clock. Each item is numbered in the margin with the minute the meeting reaches it (07:30, 07:35,
07:45, 07:50, 08:00). An empty berth says "Ledig", which is the product's name and the Norwegian word
for free.

## The demo moment and the data

"Now" is Monday 14 December 2026, ISO week 51. The plan covers weeks 51, 52, 53 and 1 to 13 of 2027.
Everyone, every boat, the yard and every price are invented.

One set of arrays in the page script holds the weeks, the crew, the four berths, each job with its
hours by person and week, and the skipper's job. Every block, total, verdict, reply and meter is
computed from them.

| Rule | Value |
|---|---|
| Hours per person | 7.5 a working day, so 37.5 in a full week |
| Week 52 | 3 working days (closed from the 24th) |
| Week 53 | 0 working days; boats stay in their berths |
| Week 12 | 3 working days (Maundy Thursday, Good Friday) |
| Week 13 | 4 working days (Easter Monday), and only 2 before 1 April |
| Berths | slip to 20 m, two heated sheds to 16 and 13 m, hardstand to 15 m; one boat each |
| The job | 186 hours over four working weeks, in one heated shed |

The job fits from week 7 or 8. Week 6 fails on berths alone, week 9 on the three-day Easter week
alone, week 10 on Easter and the deadline, weeks before 6 on berths and hours.

## Colour

White, near-black ink, grey-green neutrals, and one lime. Lime means "act here" or "not yet agreed":
the primary button, the pinned request, the pencilled job in every view, the yard's own price row.
Lime is never text; links and mentions use the dark lime ink. Red means over a limit and nothing else,
and it always comes with a figure or words.

| Pair | Contrast |
|---|---|
| ink on ground | 17.87 |
| muted on ground | 6.40 |
| muted on tint | 5.93 |
| muted on block | 5.36 |
| muted on closed hatch | 5.58 |
| ink on lime | 13.63 |
| ink on lime hover | 12.35 |
| lime ink on ground | 6.83 |
| muted on lime tint | 6.07 |
| over on ground | 7.54 |
| over on over tint | 6.53 |
| white on over | 7.54 |
| text on water | 6.62 |
| control edge on ground (needs 3) | 3.46 |

## Type

Merriweather for everything that is the document: headings, agenda prose, comments, decisions, the
verdict and prices. Yantramanav for everything that is the product: boards, grids, controls, figures.
Grid figures use tabular numerals. Totals stay in the regular weight because Yantramanav widens bold
digits.

## Layout

A 720px column centred on the page carries the words. Product panels break out to 1152px. Above
1080px the item number and time hang in the left margin; below it they sit above the heading. The
three week grids share their sixteen columns, so the eye reads straight down from people to berths.

## Elevation and shape

No shadows. Depth is a hairline border and a tinted panel bar. Blocks 3px, controls 6px, panels 10px.
Berths are told apart by their border: a heavy line for a heated shed, dashed for the hardstand, two
rails for the slip.

## Motion

Smooth anchor scrolling only, off under `prefers-reduced-motion`. Nothing fades in or loops.

## Imagery

None. The pictures on this page are the product's screens, drawn from the data: the week board, the
two grids, the capacity bars and the yard plan. The hull outlines are scaled from each boat's length,
so they carry a fact. If a fork wants photographs, put them after the price list, never inside an item.

## Components

- Header: four-square mark with one lime square, three links, sign-in, an outlined action.
- Meeting line with the nine attendees as initials, then a five-part agenda index.
- Week board: request row, work, waiting, curing, launch and booked blocks; hours and sheds in the bar.
- People grid: boat, bench and proposed blocks, a load figure per week, a red figure when over, and a
  capacity bar for all eight against the hours open.
- Berth grid with a "sheds free" row and a "no shed" row; yard plan with week chips.
- Start stepper with a select, verdict with reasons by limit, a four-week table of hours.
- Minutes, comment thread with mentions, sign-off chips, reply with a copy button.
- Price list of three rows, with the demo yard marked.
- Demo note: one native dialog behind Sign in and every try button, saying the page is a demo. Esc
  or Close shuts it and focus returns. Replace it with your own sign-in and sign-up.

## Responsive behaviour

- Under 1080px: item stamps move above headings; the yard plan is two by two.
- Under 900px: the job and the verdict stack, and so do minutes and comments.
- Under 760px: a Menu button; the agenda index is a list; each boat on the week board becomes a block
  with one line per day; the week grids scroll sideways inside their own frame with names held in
  place.

## Accessibility

Skip link, one h1, landmarks, a visible 2px focus outline. The timeline blocks are hidden from screen
readers, which get one sentence per person naming their jobs and the weeks they are over. Over is
always a figure or a sentence, never colour alone. The verdict is announced politely. The week grids
are focusable scroll regions.

## Decisions and what lost

- The page as an agenda. Rejected: a headline beside a screenshot of the schedule, which is what
  planning software pages do and gives the screens no order.
- A week board of boats by days. Rejected: a kanban by state, because a yard asks "what happens to
  this boat on Wednesday".
- One lime and neutrals. Rejected: a colour per boat or per trade, which turns sixteen weeks into
  confetti; names on blocks do the job.
- The answer is a sentence with reasons. Rejected: a utilisation percentage, which does not say which
  week or who.
- No photographs. Rejected: a harbour picture at the top, which would push the board out of the first
  view and add nothing a planner can use.

## Do and do not

- Do change the arrays and let every screen follow. Never type a total.
- Do keep the request pinned and marked in lime until someone answers it.
- Do say which limit fails, who and by how much.
- Do not use lime for decoration or red for emphasis.
- Do not add a utilisation score, a mascot, an anchor or a rope.
- Do not turn the items into feature cards: if a feature does not fit an item of a meeting, it does not
  belong on this page.
