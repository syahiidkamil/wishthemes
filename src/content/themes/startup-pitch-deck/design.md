---
version: alpha
name: Startup Pitch Deck
description: Masten Grid Systems, a seed-round investor presentation deck for an invented substation transformer diagnostics company. Twelve 16:9 slides scaled cleanly on a dark studio stage with a warm bone-paper canvas, Prussian blue accent, live SVG data charts derived from one reconciled financial model, keyboard and touch navigation, overview grid, presenter view with speaker notes and timer, print-to-PDF stylesheet, and a stacked phone reading mode.

colors:
  stage: "#141619"
  on-stage: "#ECEEF2"
  stage-bar: "#1A1D22"
  stage-hover: "#252931"
  stage-line: "#2C313A"
  on-stage-muted: "#9CA4B0"
  canvas: "#F8F7F4"
  on-canvas: "#11151B"
  surface: "#FFFFFF"
  on-surface: "#11151B"
  surface-2: "#F0EFEA"
  on-surface-2: "#11151B"
  line: "#DCD9D0"
  line-strong: "#C2BEB3"
  ink: "#11151B"
  ink-2: "#3D4550"
  ink-3: "#59626E"
  accent: "#1C4E80"
  on-accent: "#FFFFFF"
  accent-hover: "#153C63"
  accent-soft: "#E7F0F7"
  on-accent-soft: "#153C63"
  focus-light: "#1C4E80"
  focus-dark: "#7CB3E8"
  pos: "#186340"
  pos-soft: "#E5F3EC"
  on-pos-soft: "#135034"
  warn: "#994610"
  warn-soft: "#FAECE2"
  on-warn-soft: "#7A370C"
  neg: "#A62222"
  neg-soft: "#FBE9E9"
  on-neg-soft: "#871B1B"
  series-2: "#76808E"
  dark-canvas: "#161C24"
  on-dark: "#F4F6F8"
  dark-surface: "#1F2733"
  dark-line: "#323D4D"
  on-dark-2: "#C4CCD7"
  on-dark-3: "#95A1B0"

typography:
  cover-display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 54px
    fontWeight: 600
    lineHeight: 57px
    letterSpacing: -0.032em
  closing-display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 46px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.03em
  slide-title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 39px
    letterSpacing: -0.025em
  big-figure:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.03em
  kpi-figure:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 31px
    letterSpacing: -0.025em
  lead:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0
  table:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0
  caption:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 17px
    letterSpacing: 0
  kicker:
    fontFamily: "Spline Sans Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.08em
  telemetry:
    fontFamily: "Spline Sans Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  keycap:
    fontFamily: "Spline Sans Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 10px
  lg: 14px

spacing:
  slide-pad-x: 56px
  slide-pad-top: 36px
  slide-pad-bottom: 32px
  stage-pad: 24px
  card-pad: 20px
  gap: 18px
  mobile-pad: 18px

layout:
  slide-w: 1280px
  slide-h: 720px
  control-bar-h: 52px
  phone-reading-below: 768px

components:
  slide-stage:
    backgroundColor: "{colors.stage}"
    borderColor: "{colors.stage-line}"
    rounded: "{rounded.sm}"
  slide-canvas:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
  deck-bar:
    backgroundColor: "{colors.stage-bar}"
    textColor: "{colors.on-stage}"
    borderColor: "{colors.stage-line}"
    height: "{layout.control-bar-h}"
  bar-button:
    backgroundColor: "{colors.stage-bar}"
    hoverBackground: "{colors.stage-hover}"
    textColor: "{colors.on-stage}"
    rounded: "{rounded.sm}"
    height: 34px
  stat-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-pad}"
  status-pill-ok:
    backgroundColor: "{colors.pos-soft}"
    textColor: "{colors.on-pos-soft}"
    rounded: "{rounded.xs}"
  status-pill-warn:
    backgroundColor: "{colors.warn-soft}"
    textColor: "{colors.on-warn-soft}"
    rounded: "{rounded.xs}"
  overview-card:
    backgroundColor: "{colors.stage-bar}"
    borderColor: "{colors.stage-line}"
    activeBorder: "{colors.focus-dark}"
    rounded: "{rounded.md}"
  presenter-notes:
    backgroundColor: "{colors.stage-bar}"
    textColor: "{colors.on-stage}"
    borderColor: "{colors.stage-line}"
    rounded: "{rounded.md}"
  focus-ring-dark:
    color: "{colors.focus-dark}"
    width: 2px
    offset: 2px
---

# design.md: Masten Grid Systems, Startup Pitch Deck

This file explains the startup pitch deck theme: the business behind the slides, the design references studied, why each choice beat its runner-up, how the numbers reconcile across all twelve slides, and how to adapt the deck without breaking its visual calm. `index.html` is the complete presentation in one file; `components.html` displays every slide layout and stage overlay standalone; `PHOTOS.md` credits every photograph with its licence.

## Intent

Masten Grid Systems Inc. (`masten.example`) is an invented Toronto industrial-infrastructure startup building **Masten Node M2**, a non-invasive clamp-on thermal and ultrasonic partial-discharge sensor for 10 to 60 MVA utility substation transformers, paired with **Masten Fleet** diagnostics software. The deck is a **$3.2M Seed Round** presentation dated December 2026.

A founder pitch deck is read twice: once projected or screen-shared live in a 10-minute partner meeting, and once asynchronously as an exported PDF or deep-linked URL (`#traction`) skimmed in 90 seconds. That sets three design priorities over slide decoration:

1. **One thesis per slide.** Every headline states the conclusion ("North America's substation fleet averages 38 years old, and replacements take 112 weeks") rather than a generic topic word.
2. **Arithmetic investors can audit on the spot.** Traction, ARR, market sizing (TAM, SAM, SOM), CAC payback, LTV:CAC, Use of Funds, and the 18-month Series A target all come from one JavaScript object (`DECK_DATA`) and reconcile exactly.
3. **Calm, print-safe legibility.** Slides sit on warm archival paper (`#F8F7F4`) inside a dark neutral studio stage (`#141619`), so they feel commanding on screen and export cleanly to PDF without wasting black toner.

## Design decisions and runner-ups

- **Domain:** Utility distribution transformer monitoring (**Masten Grid Systems**), chosen over municipal water-main acoustic leak detection (runner-up lost because municipal water procurement averages 18 to 24 months, making a 12-month seed ARR curve less credible than electric co-op reliability budgets facing 112-week transformer backlogs). Searched `"Masten" electric grid utility monitoring` on the web with no conflicting product found; utility customer names are invented and unchecked against trademark registers.
- **Canvas polarity:** Warm bone-paper slides (`#F8F7F4`) framed on a charcoal studio stage (`#141619`), with Slide 12 as a dark slate bookend (`#161C24`). Runner-up: dark-mode neon pitch deck (`#0B0E14` slides with bright cyan charts), rejected because dark decks wash out in lit boardrooms, print poorly to PDF, and read as generic AI output.
- **Type:** **Plus Jakarta Sans** (400, 500, 600, 700) paired with **Spline Sans Mono** (400, 500) for slide indices, equations, and telemetry readouts. Runner-up: **Golos Text**, rejected after running `tabular-figures.mjs` showed proportional digits that drift in bold (+2px), whereas Plus Jakarta Sans measured zero drift (`60px` digit width at both 400 and 700 weights).
- **Accent:** Utility Prussian Blue (`#1C4E80`) paired with copper-amber (`#994610`) restricted strictly to thermal-watch data marks and the secondary node trend line. Runner-up: bright cobalt (`#2563EB`), rejected because CRM and coffee themes in the catalog already occupy bright royal blue and a deeper steel blue pairs better with daylight substation steel.
- **One quiet distinctive decision:** A calibrated hairline running header and monospace numeric index (`02` Problem, `05 / 12`) plus a real schematic engineering elevation on Slide 3, giving the deck the feel of a field engineering briefing translated into an executive board deck.

### Machine tells avoided

| What a generated pitch deck would do | What Masten does instead |
|---|---|
| Invent a generic "AI copilot for enterprise workflows" with vague savings claims | Specific hardware + SaaS industrial utility product with IEEE C57.91 thermal modeling and DNP3 SCADA integration |
| Round fake traction ("10,000+ users", "$1M ARR", "99.9% uptime") | Textured monthly series (`16` to `208` units, `$57.6k` to `$748.8k` ARR, `142%` NDR, `7` faults caught) where every total is computed in JS |
| Decorative overlapping TAM/SAM/SOM circles with made-up percentages | Literal bottom-up multiplication equations (`229,400 units x $3,600/yr = $825.8M`) using recurring SaaS ARR only |
| Shrink a 16:9 slide to a microscopic unreadable ribbon on 360px phones | Dedicated Phone Reading Mode below `768px` that reflows the active slide into a readable vertical stack while keeping swipe, overview, and deep links |
| Cartoon vector characters or abstract gradient blobs on the cover | Real daylight electrical switchyard photography paired with a live telemetry plate |

## Research references

| Source | The one pattern taken | How this theme changes it |
|---|---|---|
| Pitch.com Pitch Deck Templates (`https://pitch.com/templates/collections/Pitch-deck`) | Asymmetric cover composition: hairline top brand bar, left-aligned display headline, structured visual block on the right | Replaces violet SaaS gradients and abstract mobile mockups with warm archival paper, real switchyard photography, and an engineering telemetry plate |
| Pitch.com Presentation Gallery (`https://pitch.com/presentations`) | Running slide metadata (company wordmark, section label, slide index) anchored quietly in slide margins | Uses a hairline top rule with monospace section index (`05`) and bottom source footnote without Pitch's web-gallery chrome |
| Reveal.js Demo (`https://revealjs.com/demo/`) | Full keyboard model (`ArrowLeft`/`ArrowRight`, `Space`, `Home`/`End`, `O` overview, `S` speaker view, `F` fullscreen), `#n` deep links, and bottom progress track | Explicitly frames each 16:9 slide as a crisp letterboxed card on a charcoal presentation stage rather than bleeding one background colour across arbitrary screen ratios |
| Y Combinator Seed Pitch Deck Guide (`https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck`) | Declarative conclusion headlines paired with concise factual proof and zero corporate filler | Pairs each declarative conclusion headline with a small monospace kicker so both narrative flow and investor section scanning work simultaneously |
| Slidebean Pitch Deck Templates (`https://slidebean.com/pitch-deck-templates`) | Clean split photography covers with restrained accent framing and calm white slide surfaces | Drops Slidebean's rating badges and marketing card clutter; adds measured scrim + solid plate behind overlaid telemetry text |
| Deckset (`https://www.deckset.com/`) | Single primary grotesque typography with tight display tracking and generous breathing room per slide | Adds monospace `Spline Sans Mono` for telemetry readouts and bottom-up equations; drops saturated tilted card accents |
| Beautiful.ai Startup Pitch Deck (`https://www.beautiful.ai/presentations/startup-pitch-deck`) | Strictly aligned data grids for team cards, unit economics tables, and roadmap steps | Renders inside a deterministic `1280 x 720` CSS grid scaled smoothly via ResizeObserver, with no cyan marketing glow |
| Failory Published Founder Decks: Airbnb, Front, Buffer (`https://www.failory.com/pitch-deck/airbnb`, `/front`, `/buffer`) | Literal bottom-up market equations (Airbnb), live monthly traction chart upfront (Buffer), and honest capability matrix against real alternatives (Front) | Computes every chart bar, KPI, and equation from a single `DECK_DATA` script object so no two slides can ever disagree |

- **Looked at, nothing taken:** Slidesgo (`https://slidesgo.com/pitch-deck`) due to decorative cartoon vectors and ad-heavy layout; Speaker Deck homepage (`https://speakerdeck.com/`) which showed marketing copy and a password prompt rather than public slide views.
- **Could not research:** Gamma (`https://gamma.app/templates`, returned HTTP 403, skipped without workaround) and `https://www.beautiful.ai/templates/pitch-deck` (HTTP 404; studied `https://www.beautiful.ai/presentations/startup-pitch-deck` instead).

## Colour

The deck splits into two clear visual planes: the **stage** (dark neutral charcoal `#141619` with `#1A1D22` control bar) and the **slides** (warm bone paper `#F8F7F4` with crisp `#FFFFFF` data panels and `#DCD9D0` hairline rules). Slide 12 reverses to a deep architectural slate (`#161C24`) as a deliberate closing bookend.

- **Accent (`#1C4E80`)** is spent sparingly: the brand mark, section indices, primary traction ARR bars, the SOM highlight card, the Masten row in the competition table, and the 18-month Series A target dot.
- **Thermal copper (`#994610`)** appears only on data signals: the active-nodes trend line on Slide 5, the watch-state transformer hotspot on Slide 4, and the tooling slice on Slide 11.

### Measured contrast

WCAG 2 contrast ratios measured directly from token hex pairs with `contrast.mjs`:

| Text | Ground | Ratio |
|---|---|---|
| `ink` (`#11151B`) | `canvas` (`#F8F7F4`) | 17.09:1 |
| `ink-2` (`#3D4550`) | `canvas` (`#F8F7F4`) | 9.05:1 |
| `ink-3` (`#59626E`) | `canvas` (`#F8F7F4`) | 5.77:1 |
| `ink` (`#11151B`) | `surface` (`#FFFFFF`) | 18.31:1 |
| `ink-3` (`#59626E`) | `surface` (`#FFFFFF`) | 6.18:1 |
| `ink-3` (`#59626E`) | `surface-2` (`#F0EFEA`) | 5.37:1 |
| `accent` (`#1C4E80`) | `canvas` (`#F8F7F4`) | 8.00:1 |
| `accent` (`#1C4E80`) | `surface` (`#FFFFFF`) | 8.57:1 |
| `on-accent` (`#FFFFFF`) | `accent` (`#1C4E80`) | 8.57:1 |
| `on-accent-soft` (`#153C63`) | `accent-soft` (`#E7F0F7`) | 9.80:1 |
| `on-pos-soft` (`#135034`) | `pos-soft` (`#E5F3EC`) | 8.25:1 |
| `on-warn-soft` (`#7A370C`) | `warn-soft` (`#FAECE2`) | 7.63:1 |
| `warn` (`#994610`) | `surface` (`#FFFFFF`) | 6.49:1 |
| `on-neg-soft` (`#871B1B`) | `neg-soft` (`#FBE9E9`) | 8.14:1 |
| `on-stage` (`#ECEEF2`) | `stage-bar` (`#1A1D22`) | 14.55:1 |
| `on-stage-muted` (`#9CA4B0`) | `stage-bar` (`#1A1D22`) | 6.72:1 |
| `on-dark` (`#F4F6F8`) | `dark-canvas` (`#161C24`) | 15.82:1 |
| `on-dark-2` (`#C4CCD7`) | `dark-canvas` (`#161C24`) | 10.58:1 |
| `on-dark-3` (`#95A1B0`) | `dark-canvas` (`#161C24`) | 6.53:1 |
| `on-dark-3` (`#95A1B0`) | `dark-surface` (`#1F2733`) | 5.73:1 |
| `focus-dark` (`#7CB3E8`) | `dark-canvas` (`#161C24`) | 7.73:1 |

Every measured text pair exceeds 5.37:1. On Slide 1, telemetry text never sits directly on raw photography: it sits inside a `96%` opaque white plate over a dark bottom gradient scrim.

## Typography

**Plus Jakarta Sans** (400, 500, 600, 700) carries all display headlines, narrative copy, and tables. Verified with `tabular-figures.mjs` to have zero digit drift across regular and bold weights (`60px` width at `100px` size) when `font-variant-numeric: tabular-nums lining-nums` is applied. **Spline Sans Mono** (400, 500) is reserved for kickers (`05 TRACTION`), slide counters (`05 / 12`), bottom-up equations, sensor readouts, and keyboard keycaps. Both load via a single Google Fonts stylesheet request.

## Layout and responsive behaviour

- **Desktop & tablet (`>= 768px`):** Every slide renders on a deterministic `1280 x 720` (16:9) coordinate system, centered inside the dark `#141619` stage above a 52px control bar and scaled proportionally via `ResizeObserver` (`--slide-scale`) so the entire slide stays visible and letterboxed at any window ratio without inner scrollbars.
- **Phone Reading Mode (`<= 767px`, verified at 360px and 390px):** Rather than shrinking a 16:9 slide down to a 340 x 191px strip with illegible 4px copy, the deck automatically switches into a **stacked phone reading mode**. The active slide expands to 100% viewport width, multi-column grids stack cleanly into 1 or 2 columns, body copy stays at 14.5 to 15px, SVG charts remain responsive via `viewBox`, and wide tables scroll smoothly inside their own `.table-scroll` / `.pw-table-wrap` containers with zero page-level horizontal overflow. Touch swipe left/right navigates slides (while ignoring swipes inside horizontally scrollable tables), and the control bar pins cleanly at the bottom.
- **Print to PDF (`@media print`):** `@page { size: 1280px 720px; margin: 0; }` (no `landscape` keyword: it is invalid beside explicit lengths and the browser then drops the whole size) hides stage chrome and overlays, resets scaling to 1:1, and outputs all twelve slides one per page (`break-after: page`). **Print with notes** (help overlay or presenter view) gives one page per slide with the slide at 0.62 and its notes beside it; the thumbnail uses `zoom`, because pagination cuts a `transform`-scaled box at the page edge.
- **Type floor on the stage:** 12px for text that is not a label. 11px is kept for tracked uppercase labels, monospace marks and the source line.

## Elevation, shape and motion

Slides sit flat inside a `1px` hairline border (`#2C313A`) with one soft stage shadow (`--shadow-slide`). Cards inside slides are flat white (`#FFFFFF`) with `1px` borders (`#DCD9D0`) and `10px` radii; chips use `4px`, buttons `6px`. Slide changes use a 220ms horizontal fade-and-shift (`14px`) on an ease-out curve. Under `@media (prefers-reduced-motion: reduce)`, all slide transitions, progress-bar easing, and tooltip fades switch off completely.

## Imagery

Six real photographs in WebP format, totaling 462 KB:

- **Infrastructure (2 photos):** Daylight editorial photography of high-voltage substation switchyards and distribution transformers (`photo-substation-hero.webp` at 840 x 1050 on Slide 1; `photo-transformer-yard.webp` at 1080 x 740 on Slide 2), cropped to exclude fence signage or third-party utility logos.
- **Team portraits (4 photos):** Vertical 480 x 540 (8:9) head-and-shoulders stock portraits of adult models (`photo-team-ananya.webp`, `photo-team-piotr.webp`, `photo-team-lena.webp`, `photo-team-gareth.webp`) with a subtle shared CSS grade (`saturate(0.92) contrast(1.03)`) so the team strip reads as a coherent shoot. Every face was checked visually against the full WishThemes catalog portrait sheet so no sitter repeats.

To replace imagery, keep the same aspect ratios (4:5 vertical hero crop, 3:2 transformer shot, 8:9 portraits) and update `PHOTOS.md` with licences and attributions.

## Data and reconciliation

All financial figures derive from `DECK_DATA` in `index.html`:

- **Traction (Slide 5):** 12 monthly records from Jan 2026 (`16` nodes, `2` utilities, `$4,800` MRR, `$57,600` ARR) to Dec 2026 (`208` nodes, `14` utilities, `$62,400` MRR, `$748,800` ARR). Every month's MRR equals `units x $300` and ARR equals `mrr x 12`.
- **Market (Slide 6):** Pure recurring SaaS ARR at `$3,600/yr` per transformer: TAM `1,650,000 x $3,600 = $5.94B`, SAM `229,400 x $3,600 = $825.8M` (`74%` of `310,000` NA substation units), SOM `9,200 x $3,600 = $33.1M` (`4.0%` of SAM). The three tier bars are drawn to scale against TAM, from `DECK_DATA`: TAM full width, SAM `13.9%`. SOM is `0.6%` of TAM and would be invisible, so it takes a minimum width (`3%` of the track or `6px`, whichever is larger) and its card carries a note saying so; the note hides itself if the data ever lifts SOM above the minimum.
- **Unit Economics (Slide 7):** Year-1 blended GM `(720 + 3,204) / 5,400 = 72.7%`; steady-state software GM `89.0%`; current avg utility ARR `$748,800 / 14 = $53,486`; CAC payback `8.5 mo` on initial 8-unit contract and `6.1 mo` at current avg utility ARR (24,000 / (53,486 x 0.89 / 12) = 6.05, rounded once); 5-year LTV:CAC `9.9x`.
- **The Ask (Slide 11):** `$3,200,000` Seed allocated `45%` (`$1,440,000`) Engineering, `30%` (`$960,000`) Utility Sales, `15%` (`$480,000`) Tooling & Inventory, `10%` (`$320,000`) Compliance & Reserve (sum `100%`, `$3,200,000`). Runway `$3,200,000 / $155,000 = 20.6 months`. Series A target `950 nodes x $3,600/yr = $3.42M ARR`.
- **Percentages and speaker notes:** the computed percentages on the slides and the figures in the notes are bound to this data (`data-bind` on a slide, `{{key}}` in a note, one map for both), so a headline, a table cell and a note cannot disagree. Notes are keyed by slide id, so a reordered deck keeps them. The Slide 3 hardware saving is `1 - $1,800 / $42,000 = 95.7%`, shown as `96%`: hardware prices only, before the `$3,600/yr` subscription, and the slide shows both prices beside it. Pilot conversion is `14 / 18 = 78%`. Outside claims that repeat (`91%` manually inspected, `142%` cohort NDR) are single entries in `DECK_DATA.claims`.
- **Verify hook:** `window.__DECK_VERIFY__()` returns `{ reconciles, checks, figures }`. `figures` holds every number the slides show (typed claims live in `DECK_DATA.claims` and `DECK_DATA.sample`); `checks` test the arithmetic and that the headline figures typed into the markup still say what the data says. Change a price or a count and the stale headline fails.
- **Node-hours (Slide 8):** `1,026` node-months in 2026 x `730` hours = `749k`, computed from the traction series.
- **Source lines** name Masten's own analysis, interviews and quotes, never a real organisation: the figures are invented, so no real body may appear to stand behind them. Standards (IEEE C57.91, IEC 61850, DNP3) are named as standards only.

## Components

Every layout and control is demonstrated standalone in `components.html`:

- Ten slide layouts: Title, Section Divider, Big Number, Two Column, Chart, Quote, Team Grid, Comparison Table, Timeline, Closing.
- Interactive stage controls: Prev/Next buttons, tabular counter (`01 / 12`), hairline progress bar, Overview (`O`), Presenter (`S`), Fullscreen (`F`), Keys (`?`), Print PDF.
- Overview grid (`O`): live scaled miniatures of all 12 slides with current-slide indicator and keyboard/click jump.
- Presenter view (`S`): a second window (the same file with `?presenter`) with current and next live slide miniatures, founder speaker notes with pace cues and `A-`/`A+` text scaling, a Pause/Reset timer, the clock and Print with notes. The two windows steer each other with `postMessage` over the window handle, which works from `file://`. On phones, or when pop-ups are blocked, the same view opens in the page.

## Accessibility

- Single `<h1>` on Slide 1 (`<h2>` on Slides 2 to 12), `<main>` and `<nav>` landmarks, skip link, an `aria-live="polite"` slide announcer, and each slide announced as a slide, "5 of 12".
- Complete keyboard support (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`, `Space`/`Shift+Space`, `PageUp`/`PageDown`, `Home`/`End`, a number then `Enter`, `O`, `S`, `F`, `B` or `.`, `?`, `Esc`), with `2px` visible focus rings on every interactive control and chart bar. A typed number shows as a "Go to 12" chip in the bar, expires after 2.5 seconds and is dropped by `Esc` or any other key; `99` on a 12-slide deck announces "No slide 99" and stays put. Keys with `Ctrl`, `Cmd` or `Alt` are never taken from the browser.
- `B` or `.` covers the screen in black and announces it; `B`, `.`, `Esc` or a click returns, and nothing behind the cover moves meanwhile. `?` opens the key list (`#help-modal`). Both are ignored while the overview or presenter view is open, and in the presenter window, which only moves, times and goes full screen.
- Deep links: every slide has an id (`#traction`, `#ask`); `#5` and `#slide-5` also work (out of range clamps to the nearest slide, anything else opens slide 1), and moving through the deck rewrites the address to the slide's id without adding history entries. The shell uses `overflow: clip`, so the browser cannot scroll the slide frame sideways to reach a linked slide.
- All three overlays (`role="dialog"`, `aria-modal="true"`) move focus in on open and restore focus to the trigger button on close.
- Traction SVG bars are keyboard-focusable (`tabindex="0"`) and announce their exact monthly ARR, MRR, nodes, and utility count in a live tooltip.

## Do and don't

- Do state each slide's takeaway in its headline and back it with one primary visual or table. Don't stack three competing charts onto one 16:9 canvas.
- Do edit figures inside `DECK_DATA` so every slide updates together. Don't hardcode mismatched numbers into separate slides.
- Do keep Prussian blue for structure and primary metrics, and copper-amber strictly for warning/secondary data series. Don't introduce extra accent hues or gradient fills.
- Do keep copy free of em dashes and filler hype words. Don't replace the daylight photographs with decorative vectors or illustrations.
