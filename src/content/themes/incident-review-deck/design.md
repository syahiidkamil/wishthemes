---
version: alpha
name: Incident Review Deck
description: Cumeada, a thirteen-slide blameless review of a streaming outage during a live match at an invented Portuguese regional broadcaster. Cool off-white, one ink, status colours only, a timeline with computed minutes, a strip of the night on the slides about it, and graphs drawn from one series.

colors:
  ground: "#F7F8FA"
  on-ground: "#14171C"
  panel: "#FFFFFF"
  on-panel: "#14171C"
  line: "#DDE1E8"
  line-strong: "#B9C0CB"
  ink: "#14171C"
  muted: "#4B5361"
  fixed: "#1A7F43"
  on-fixed: "#FFFFFF"
  failed: "#C22A26"
  on-failed: "#FFFFFF"
  degraded: "#8F5A00"
  on-degraded: "#FFFFFF"
  track: "#E4E7EC"
  series: "#868E9B"
  stage: "#E2E5EA"
  on-stage: "#14171C"
  bar: "#FFFFFF"
  on-bar: "#14171C"
  bar-hover: "#EEF0F4"

typography:
  h1:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 62px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.028em
  summary:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 42px
    fontWeight: 400
    lineHeight: 1.28
    letterSpacing: -0.018em
  h2:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
  figure:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
  body:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.45
  table:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
  section:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
  source:
    fontFamily: "Heebo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  time:
    fontFamily: "Fragment Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
  chart-label:
    fontFamily: "Fragment Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px

rounded:
  sm: 6px
  md: 10px

spacing:
  slide-pad-x: 64px
  slide-pad-top: 40px
  slide-pad-bottom: 22px
  head-to-body: 26px

layout:
  slide-w: 1280px
  slide-h: 720px
  control-bar-h: 52px
  night-strip-h: 64px
  phone-reading-below: 768px

components:
  slide:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
  night-strip:
    trackColor: "{colors.track}"
    fillColor: "{colors.failed}"
    bracketColor: "{colors.ink}"
    height: "{layout.night-strip-h}"
  ledger-row:
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
  timeline-row:
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
  flow-node:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.sm}"
  flow-node-overloaded:
    borderColor: "{colors.failed}"
  state-word-done:
    textColor: "{colors.fixed}"
  state-word-doing:
    textColor: "{colors.degraded}"
  state-word-todo:
    textColor: "{colors.muted}"
  added-tag:
    textColor: "{colors.degraded}"
    borderColor: "{colors.degraded}"
  deck-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.on-bar}"
    borderColor: "{colors.line-strong}"
    height: "{layout.control-bar-h}"
  bar-button:
    backgroundColor: "{colors.panel}"
    hoverBackground: "{colors.bar-hover}"
    borderColor: "{colors.line}"
    rounded: "{rounded.sm}"
    height: 32px
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
    rounded: "{rounded.sm}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 3px
---

# design.md: Cumeada, Incident Review Deck

`index.html` is the whole review in one file, `components.html` shows every layout and control on its own, and the figures, dates, tables and charts come from one object, `DECK`, at the top of the script.

## Intent

The business comes first. **Cumeada** (`cumeada.example`) is an invented regional broadcaster in Viseu, Portugal, with a streaming service called Cumeada Direto. On Saturday 12 December 2026 its live stream of a roller hockey district cup semi-final failed from 21:39 to 22:08. Six days later the on-call lead, **Inês Carvalhal**, takes the engineering organisation through it.

The cause is small and ordinary. On Wednesday the playlist cache time at the delivery network was set to 0 to cut the delay behind live. From then on every player's request for the playlist, one every 2 seconds, reached one server, which answers about 900 a second. The first half stayed just under that. The second half did not.

The audience is engineers who will not all have been there, and later someone reading the slides alone. So each headline states a finding, every time can be traced to a log line, and nobody is named except as the owner of a piece of work.

## The one distinctive decision

**The night strip.** One column a minute from 20:40 to 22:25, filled by the share of requests that failed, sits at the foot of the slides about the night, with the minutes under discussion bracketed. It answers "when are we" without a sentence. The cover shows the same strip large. It is a chart drawn from the data, not an ornament.

## Choices and their runners-up

- **Shell of a slide:** headline, body, strip, source line. Runner-up: a left rail with a section index, rejected because it takes width from the timeline and the actions table.
- **Time marker:** the night strip. Runner-up: the clock time set large in each slide's margin, rejected because a big numeral says nothing about where the minute sits.
- **Palette:** off-white, ink and status colours only. Runner-up: a dark on-call look, rejected because the review gets printed and the dark developer talk deck already exists.
- **Type:** Heebo and Fragment Mono, both measured tabular. Runner-up: Sora with Azeret Mono, rejected because the conference talk deck uses them.
- **Cover:** a headline with the duration over the strip. Runner-up: a centred title, rejected because it shows nothing.
- **Brand:** Cumeada. Searched with "television" and "Portugal", nothing found; the five people's names were searched with their trade and Viseu, no match. Trademark registers were not searched.

## What a generated incident deck would do

| Generated | This deck |
|---|---|
| A red siren and "Incident Report" over a stock photo of a team | The headline says what failed and for how long; the picture is the night's data |
| "Human error" with a name beside it | A setting and a system; names appear only as action owners |
| "Lessons learned" as five bullets | Went well, went badly (with the minutes each cost) and got lucky (with what would have happened) |
| Four KPI cards with "+12%" chips | A ledger: figure, what it counts, how it was worked out |
| A row of icon dots as a timeline | Seventeen lines with a state word and minutes since the first failure |
| A fishbone diagram | The request path before and after, and load against audience with the limit drawn |
| "Improve monitoring" | Seven actions with one owner, a weekday date and a state, then four checks with pass lines |

## References looked at

| Source | One pattern taken | What changed |
|---|---|---|
| Google SRE book, example postmortem (`sre.google/sre-book/example-postmortem/`) | Milestones marked in the timeline; lessons split into well, wrong and lucky | A state word per row in a status colour, with minutes computed beside it |
| Cloudflare, outage of 18 November 2025 (`blog.cloudflare.com/18-november-2025-outage/`) | One error-volume chart carries the story | The series repeats as a small strip, bracketed per slide |
| Atlassian postmortem guide (`atlassian.com/incident-management/postmortem/templates`) | Detection asks how the time could have been halved | Answered by running a 2 minute alert rule over the same series |
| incident.io template post (`incident.io/blog/incident-post-mortem-template`) | What caused and what limited the damage are listed apart | Separate slides, and a late finding is marked "Added" |
| PagerDuty postmortem template page (`postmortems.pagerduty.com/resources/post_mortem_template/`) | A review meeting with a date and an owner | Both on the cover; nothing visual taken |

Looked at and took nothing: two Speaker Deck talk pages on post-mortems and SlideTeam's post-incident templates (the generated version above). A Beautiful.ai template page loaded but its preview did not, so its slides were not seen.

## Colour

No accent. Three status colours carry meaning, and each comes with a word: **failed** (red), **fixed** (green) and **degraded** (amber, for in progress and late findings).

| Text | Ground | Ratio |
|---|---|---|
| `ink` `#14171C` | `ground` `#F7F8FA` | 16.90 |
| `muted` `#4B5361` | `ground` | 7.29 |
| `ink` | `panel` `#FFFFFF` | 17.96 |
| `muted` | `panel` | 7.75 |
| `muted` | `stage` `#E2E5EA` | 6.14 |
| `fixed` `#1A7F43` | `ground` | 4.75 |
| `failed` `#C22A26` | `ground` | 5.41 |
| `degraded` `#8F5A00` | `ground` | 5.44 |
| `failed` (data marks) | `track` `#E4E7EC` | 4.64 |
| `series` `#868E9B` (data marks) | `ground` | 3.11 |

`line` and `line-strong` separate rows and panels and never carry data.

## Typography

**Heebo** for everything read, **Fragment Mono** for times and measured values. Fragment Mono ships one weight, so nothing in it is bold, and figures in tables and ledgers are set in 400 because Heebo's bold digits are a little wider. Headlines are sentences in sentence case. On the 1280 x 720 stage nothing is under 12px.

## Layout

A slide is 1280 x 720, scaled as one unit and letterboxed on `stage`. A section label, a headline that states the finding, one object, the night strip where the slide is about the night, then a footer with the source and the page number. No logo repeats in a corner.

## Elevation and shape

No shadows. Rows are separated by 1px lines. Panels have a 1px line and 6px corners.

## Motion

A slide fades in over 180ms and nothing else moves. Under reduced motion nothing fades. There are no step reveals: a review is read all at once.

## Imagery

No photographs. The pictures are the strip, the detection chart, the load chart, the cost bars and the three graphs, all drawn from `DECK`. If you add a photograph of a control room or a venue, it belongs beside the headline on the cover, credited in a `PHOTOS.md`; most reviews are better without.

## Components

- **Night strip:** `<div class="strip" data-chart="strip" data-from="first" data-to="recovered">`. `from` and `to` name events in `DECK.events`; `data-name` prefixes the bracket label.
- **Ledger:** `.ledger li` with `.fig`, `.what` and `.how`.
- **Timeline:** built from `DECK.events` into two ordered lists. `state` is the word, `tone` colours it.
- **Cost bars:** `DECK.costs` names two events; the bar and the minutes are computed.
- **Actions and checks:** real tables, filled from `DECK.actions` and `DECK.checks`; weekdays are computed from the dates.

## Data and checks

`DECK` holds the dates, the system settings, the alert rule, one value a minute from 20:40 to 22:25 for viewers, requests and failures, the events, the costs, the actions, the checks and the notes. `compute()` derives the durations, totals, shares and limits. `window.__DECK_VERIFY__()` returns named checks: the alert time must come out of the series under the 5 minute rule, the first failing minute must be the minute the audience passes the limit, open actions must be due after the review, and every due date must be a working day.

The headline words, the bound numbers, the times, the tables and the charts follow `DECK`. The sentences around them are written by hand: if you change the story, read every slide again.

To use your own incident: replace `DECK`, then the slide text. Keep the slide ids, which are the deep links.

## Controls

Right, Down, Page Down or Space go on; Left, Up, Page Up or Shift and Space go back. Home, End, a number then Enter, `O` overview, `S` presenter window, `F` full screen, `B` or `.` black screen, `?` keys, Esc closes. `#root-cause` or `#6` opens a slide.

`S` opens the same file with `?presenter` in a second window: this slide, the next, the notes, elapsed time with pause and reset, and the clock. The two windows talk with `postMessage` over the window handle and do not check an origin, so it works from a local file. If the popup is blocked, and on phones, the same view opens as a dialog.

The browser's print command gives one slide per page. "Print with notes", in the keys dialog and the presenter view, puts each slide at 0.62 with its notes beside it.

## Responsive behaviour

Below 768px the active slide reflows into a reading column: tables stack with their column names, the flow turns vertical and every chart is redrawn for the width. Swipe changes slide. No page scrolls sideways at 360px.

## Accessibility

A skip link, one `h1`, an `h2` per slide, each slide labelled "5 of 13" with `aria-roledescription="slide"`, a live announcement on every change, dialogs that take focus and give it back, chart peaks that can be focused and read their values, status shown by word as well as colour, and ink focus rings.

## Do and don't

- Do state the finding in the headline, and bind its figure to `DECK`.
- Do write a time for every claim about the night.
- Do mark what was learned after the first draft.
- Don't name a person as a cause. Names go with actions.
- Don't add a fourth colour or use red for emphasis: red means failed.
- Don't turn the timeline into icons, and don't dress the deck as a terminal or a dashboard.
- Don't add entrance animation or step reveals.
