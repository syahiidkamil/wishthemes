---
version: alpha
name: Conference Talk Deck
description: Raamaturing, a fourteen-slide developer conference talk by a search engineer at an invented Estonian library consortium, about moving Estonian grammar from search time to index time. Graphite ground, one green, code with stepped highlights, a strip chart of every timed search, and a speaker window with a timer.

colors:
  ground: "#16191D"
  on-ground: "#E8EAED"
  panel: "#1C2025"
  on-panel: "#E8EAED"
  line: "#2C3239"
  line-strong: "#454D57"
  ink: "#E8EAED"
  muted: "#A3AAB4"
  accent: "#6CCB8F"
  on-accent: "#101512"
  highlight: "#1F3A2B"
  on-highlight: "#E8EAED"
  data-grey: "#7D8591"
  stage: "#0B0C0E"
  on-stage: "#E8EAED"
  bar: "#101215"
  on-bar: "#E8EAED"
  bar-hover: "#20242A"

typography:
  h1:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 76px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.035em
  closer:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: -0.025em
  h2:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: -0.015em
  takeaway:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 27px
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
  eyebrow:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
  source:
    fontFamily: "Sora, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  code:
    fontFamily: "Azeret Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 32px
  big-figure:
    fontFamily: "Azeret Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 64px

rounded:
  sm: 6px
  md: 10px

spacing:
  slide-pad-x: 64px
  slide-pad-top: 44px
  slide-pad-bottom: 24px
  head-to-body: 30px
  card-pad: 20px

layout:
  slide-w: 1280px
  slide-h: 720px
  control-bar-h: 52px
  code-panel-w: 790px
  phone-reading-below: 768px

components:
  slide:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
  code-panel:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
  code-line-highlighted:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.on-highlight}"
    borderColor: "{colors.accent}"
  margin-note:
    textColor: "{colors.ink}"
    borderColor: "{colors.accent}"
  log-card:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
  diagram-box:
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.md}"
  index-band:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.on-highlight}"
    rounded: "{rounded.md}"
  deck-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.on-bar}"
    borderColor: "{colors.line}"
    height: "{layout.control-bar-h}"
  bar-button:
    textColor: "{colors.on-bar}"
    hoverBackground: "{colors.bar-hover}"
    borderColor: "{colors.line}"
    rounded: "{rounded.sm}"
    height: 32px
  skip-link:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 3px
---

# design.md: Raamaturing, Conference Talk Deck

`index.html` is the whole talk in one file, `components.html` shows every slide layout and control on its own, and everything a slide states is computed from one object, `DECK`, at the top of the script.

## Intent

The business comes first. **Raamaturing** (`raamaturing.example`) is an invented consortium of Estonian public libraries with one shared catalogue. Its search engineer, **Triin Haavakivi**, speaks for thirty minutes at an invented regional developer conference (Lõunakaar, Tartu, Friday 16 April 2027).

The data is what a talk like this has to defend: one slow search from the log (5,180 ms live, 4,212 ms in the replay), the two builds of the query code, 300 replayed searches with a timing for each, and the minutes of each part of the talk.

The audience is developers in a room, then the same people reading the slides later. So each slide makes one claim, code is text and not a picture, a figure can be traced to a run, and the speaker can see where they are in time.

The subject is real grammar. Estonian nouns take 14 cases in two numbers, and the stem changes: the garden word `aed` becomes `aia`, so 13 of its 28 standard forms do not begin with `aed`. The old search wrote those forms out on every query and added a wildcard for compounds. The new one stores base forms when a record is catalogued.

## The one distinctive decision

One search is followed through the whole talk. It opens as a log entry, its two words run through the diagram and the code, its forms fill the cover, and its dot is ringed on the results chart. Nothing about the slides is a skin.

## Choices and their runners-up

- **Topic:** grammar at search time. Runner-up: typo tolerance with fuzzy matching, which is a common talk and would not have used the Estonian setting.
- **Cover:** the full declension table of one word. Runner-up: the log line of the slow search, kept for slide 2, where it is the point.
- **Agenda:** seven bars on a thirty-minute scale. Runner-up: a numbered list, which hides that the code takes a third of the talk.
- **Results:** every timing as a dot on a log axis, with p50 and p95. Runner-up: paired bars on a linear axis, where a 1.5 ms loss on ISBN lookups would be invisible.
- **Ground:** graphite, for code projected in a half-lit room. Runner-up: white, which the other decks on the shelf already use. Print keeps the dark ground.
- **Brand:** Raamaturing. Runner-up: Sirvik, which reads like the name of a browser. Searched with "library consortium Estonia"; nothing by that name was found. Person and conference names are invented and not checked against any register.

## What a generated talk deck would do

| Generated | This deck |
|---|---|
| Neon syntax colours on a code screenshot | Ink, green strings, grey comments, set as selectable text |
| A meme slide to wake the room | A real homonym that filed sea books under pigs |
| "Results: 40x faster" | Every run plotted, percentiles computed, and the kind of search that got slower |
| Cloud logos joined by arrows | Parts named by their job: analyser, index, query builder |
| "Thank you. Questions?" | A question back to the room, where to find the speaker, and the address |

## References looked at

| Source | One pattern taken | What changed |
|---|---|---|
| Scott Laird, "The Search for Speed", SREcon25 Americas (`usenix.org/system/files/sre25amer_slides-laird.pdf`) | One claim per slide, and a part about what did not work | Claims carry their figures; no memes, no product logos |
| Jimmy Angelakos, "The State of (Full) Text Search", FOSDEM 2020 | The timing sits with the code that caused it | A margin note beside the line, not a bullet under a console dump |
| Oliveira and Akkoyun, "How to Reliably Measure Software Performance", FOSDEM 2026 | Show the individual measurements, say how long you warmed up | One row per kind of search, both builds on one axis |
| reveal.js, presenting code (`revealjs.com/code`) | Highlights that advance on a key press | At most three steps, each with a note, all shown in print |
| Slidev, line highlighting (`sli.dev/features/line-highlighting`) | A highlight is stated per step, not animated | Steps are cumulative, so the final state is the printed state |
| reveal.js demo (`revealjs.com/demo`) | Keys, overview, speaker view, deep links | Number then Enter, blackout, and a plan line per section |

Looked at and took nothing: a Speaker Deck talk page (the player around the slides), the Slidev theme gallery (decorative covers). Could not capture: a public database benchmark page, which crashed the capture browser.

## Colour

One ground, one ink, one accent, a green. It marks the thing being talked about (the line, the base form, the after runs) and never decorates.

| Text | Ground | Ratio |
|---|---|---|
| `ink` `#E8EAED` | `ground` `#16191D` | 14.63 |
| `muted` `#A3AAB4` | `ground` | 7.53 |
| `accent` `#6CCB8F` | `ground` | 8.88 |
| `ink` | `panel` `#1C2025` | 13.58 |
| `muted` | `panel` | 6.99 |
| `ink` | `highlight` `#1F3A2B` | 10.26 |
| `muted` | `highlight` | 5.28 |
| `accent` | `highlight` | 6.23 |
| `muted` | `bar` `#101215` | 8.01 |
| `on-accent` `#101512` | `accent` | 9.29 |
| `data-grey` `#7D8591` (data marks) | `ground` | 4.73 |

`line-strong` (2.06) edges boxes whose text carries the meaning, so it is never used for a data mark.

## Typography

**Sora** for everything that is read, **Azeret Mono** for code, forms and timings. Both measured tabular. Ligatures are off in mono, because Azeret joins "fi" and `field` then reads wrongly. Sentences are sentence case. Nothing on a slide is under 13px at 1280 x 720.

## Layout

A slide is 1280 x 720, scaled as one unit and letterboxed on `stage`. Eyebrow naming the part, a headline that states the claim, one object, then a footer with the source of the figures and the page number. No logo repeats in a corner.

## Elevation and shape

No shadows. Panels are a flat fill with a 1px line and 10px corners; controls have 6px corners.

## Motion

A slide fades in over 180ms. A step appears at once. Under reduced motion nothing fades.

## Imagery

No photographs. The pictures are the paradigm table, the diagram, the code and the chart, all drawn from `DECK` or set as text. To add a speaker portrait or a venue photograph, place it in the right half of the cover in place of the table and credit it in a `PHOTOS.md`.

## Data and checks

`DECK` holds the sections and their minutes, the paradigm, the logged search, the two sets of 300 timings (one value per search, the median of five runs, in the same order in both builds), the counts for what broke and the notes. `compute()` derives every figure; `[data-fig]` elements take their text from it. p50 and p95 are nearest rank. `window.__DECK_VERIFY__()` returns sixteen named checks and every figure.

To use your own talk: replace `DECK`, then the slide text. Slide ids are the deep links, and `DECK.sections` must list them in order.

## Controls

Right, Down, Page Down or Space go on; Left, Up, Page Up or Shift and Space go back. Home, End, a number then Enter, `O` overview, `S` speaker window, `F` full screen, `B` or `.` black screen, `?` keys, Esc closes. `#results` or `#10` opens a slide with its steps shown.

`S` opens the same file with `?presenter` in a second window: this slide, the next step or slide, notes, elapsed time with pause and reset, the clock and the planned minutes of the current part. The two windows talk with `postMessage` over the window handle and never check an origin, so it works from a local file. If the popup is blocked, and on phones, the same view opens as a dialog.

The browser's print command gives one slide per page. "Print with notes", in the keys dialog and the speaker view, puts each slide at 0.62 with its notes beside it.

## Responsive behaviour

Below 768px the active slide reflows into a reading column, steps are shown, grids stack, code scrolls inside its own panel and the chart is redrawn for the width. Swipe changes slide, except across code. No page scrolls sideways at 360px.

## Accessibility

A skip link, one `h1`, an `h2` per slide, each slide labelled "5 of 14" with `aria-roledescription="slide"`, a live announcement on every change, dialogs that take focus and give it back, p50 and p95 marks that can be focused and read their values, Estonian marked with `lang="et"`, and green focus rings.

## Do and don't

- Do state the claim in the headline and put its figure in `DECK`.
- Do keep a highlighted line and its note on the same step.
- Do show the result that got worse.
- Don't add a second hue. A third build in the chart should be a shape, not a colour.
- Don't paste code as an image, and don't shrink it under 16px on the stage.
- Don't add entrance animation. A step is the only thing that arrives.
- Don't use a figure on a slide without a source line.
