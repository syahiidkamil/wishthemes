---
version: alpha
name: "Product Designer Portfolio / Sekar Wicaksana"
description: "A dark, restrained portfolio for Sekar Wicaksana, an invented product designer in Bandung working on screens for people standing up. Near-black ink ground, warm paper type in Hubot Sans and Azeret Mono, four full-width case panels each owning one mid-tone colour, real Bahasa Indonesia interfaces built in HTML with a Flow, Wireframe, and final fidelity switch, and one shared case-study renderer including NDA and shelved variants."

colors:
  ink: "#0F0F10"
  on-ink: "#F2F0EB"
  paper: "#F2F0EB"
  on-paper: "#0F0F10"
  accent: "#F2F0EB"
  on-accent: "#0F0F10"
  muted: "#A09D96"
  line: "rgba(242, 240, 235, 0.16)"
  line-strong: "rgba(242, 240, 235, 0.36)"
  ui-bg: "#FFFFFF"
  on-ui-bg: "#0F0F10"
  ui-soft: "#F4F2EC"
  on-ui-soft: "#0F0F10"
  ui-line: "#E3E1DA"
  ui-ink: "#0F0F10"
  ui-muted: "#6B6963"
  ui-kiosk-bg: "#1A1A1C"
  on-ui-kiosk-bg: "#F2F0EB"
  ui-kiosk-soft: "#252528"
  ui-kiosk-line: "rgba(242, 240, 235, 0.16)"
  ui-dim-bg: "#262629"
  ui-dim-card: "#323236"
  ui-dim-ink: "#C9C8C3"
  ui-dim-line: "rgba(242, 240, 235, 0.14)"
  panel-line: "rgba(15, 15, 16, 0.22)"
  panel-line-soft: "rgba(15, 15, 16, 0.12)"

panels:
  panel-1: "#DDB955"
  on-panel-1: "#0F0F10"
  panel-2: "#DDA3B0"
  on-panel-2: "#0F0F10"
  panel-3: "#BFC0BC"
  on-panel-3: "#0F0F10"
  panel-4: "#B3C79A"
  on-panel-4: "#0F0F10"

fonts:
  font-sans: '"Hubot Sans", ui-sans-serif, system-ui, sans-serif'
  font-mono: '"Azeret Mono", ui-monospace, "SFMono-Regular", Menlo, monospace'
  font-ui: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

fontSizes:
  fs-statement: "clamp(2.5rem, 6.5vw, 6rem)"
  fs-h1: "clamp(2.25rem, 5vw, 4rem)"
  fs-h2: 34px
  fs-body: 17px
  fs-small: 14px
  fs-mono: 12px
  fs-mono-md: 13px

typography:
  statement:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.fs-statement}"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.025em
  h1:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.fs-h1}"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.025em
  h2:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.fs-h2}"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  decision-title:
    fontFamily: "{fonts.font-sans}"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.015em
  lede:
    fontFamily: "{fonts.font-sans}"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.fs-body}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.fs-small}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.fs-mono}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono-md:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.fs-mono-md}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  client-ui:
    fontFamily: "{fonts.font-ui}"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em

rounded:
  r-panel: 14px
  r-piece: 10px
  r-control: 8px
  r-chip: 999px

spacing:
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 20px
  s-6: 24px
  s-7: 28px
  s-8: 32px
  s-9: 36px
  s-10: 40px
  s-11: 44px
  s-12: 48px
  s-13: 52px
  s-14: 56px
  s-15: 60px
  s-16: 64px
  gutter: "clamp(20px, 5vw, 72px)"

layout:
  page-max: 1296px
  header-h: 72px
  panel-min-h: 672px
  switch-height: 44px
  focus-w: 2px
  focus-offset: 2px
  mobile-breakpoint: 640px
  stack-breakpoint: 1023px
  tablet-stack-breakpoint: 1279px

elevation:
  shadow-piece: "0 1px 0 rgba(15, 15, 16, 0.1), 0 12px 24px rgba(15, 15, 16, 0.08)"

motion:
  d-fast: 140ms
  ease: ease-out

components:
  header:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    linkColor: "{colors.muted}"
    height: "{layout.header-h}"
  case-panel:
    backgroundColor: "{panels.panel-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-panel}"
    padding: "{spacing.s-10}"
    minHeight: "{layout.panel-min-h}"
  fidelity-switch:
    borderColor: "{colors.ink}"
    activeBackground: "{colors.ink}"
    activeTextColor: "{panels.panel-1}"
    rounded: "{rounded.r-chip}"
    height: "{layout.switch-height}"
  screen-piece:
    backgroundColor: "{colors.ui-bg}"
    textColor: "{colors.ui-ink}"
    borderColor: "{colors.ui-line}"
    rounded: "{rounded.r-piece}"
    shadow: "{elevation.shadow-piece}"
  kiosk-piece:
    backgroundColor: "{colors.ui-kiosk-bg}"
    textColor: "{colors.on-ui-kiosk-bg}"
    wireframeBackground: "{panels.panel-4}"
    wireframeTextColor: "{colors.ink}"
    rounded: "{rounded.r-piece}"
  specimen-card:
    backgroundColor: "{colors.ui-bg}"
    textColor: "{colors.ui-ink}"
    rounded: "{rounded.r-piece}"
    shadow: "{elevation.shadow-piece}"
  status-pill:
    borderColor: "{colors.ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-chip}"
---

# Product Designer Portfolio / Sekar Wicaksana

## Overview and intent

A head of design has fifteen portfolios open and forty seconds for each. The only questions that matter in those forty seconds are what the designer shipped and how she thinks.

This theme is the portfolio of Sekar Wicaksana (`sekarwicaksana.example`), an invented product designer in Bandung working on software used standing up, one-handed, often on poor signal: a ferry crossing booking flow (Padangbai to Lembar), a tablet order-taking app for a Bandung food distributor, a pre-approved loan offer inside a national banking app (under NDA), and a counter scale prototype for a neighbourhood waste bank (shelved before release).

The site avoids greetings, portraits, device bezels, skill bars, logo rows, and skeleton placeholder blocks. Its first view puts one factual statement above the top edge of the first coloured case panel so a real Indonesian interface with real figures is already readable inside 1440 x 900. Its single quiet interaction is a three-way fidelity switch (`Flow`, `Wireframe`, and `Shipped` / `Recreated` / `Prototype`) that reveals the very same screen at three stages of work, backed by one data model that reconciles every date, rate, weight, and rupiah total.

## Colour

The page itself is strictly ink (`#0F0F10`), paper (`#F2F0EB`), muted stone (`#A09D96`), and hairline dividers (`rgba(242, 240, 235, 0.16)`). There is **no `--accent` CSS custom property** on `:root` in `index.html`. Instead, each of the four cases owns one mid-tone panel colour (`--panel-1` to `--panel-4`), used for its panel band, its specimen backdrop in the case view, its next-case footer card, and as the sole product accent (`--piece-accent`) inside its own screen.

In the YAML front matter above, `colors.accent` is declared as `"#F2F0EB"` (the neutral paper value) and the four case colours are listed under a separate top-level `panels:` key rather than under `colors` or `accent`. The catalog's `census.mjs` script reads `accent:`; declaring neutral paper keeps the catalog allocation accurate. On the catalog shelf thumbnail (1440 x 900), Panel 1's saffron (`#DDB955`, about 66% saturated) occupies the lower half of the frame and will read as yellow; that is accepted because the direction specifies one colour per case and putting Panel 1 in the first view avoids a text-only black card.

Inside every client screen, only neutrals (`--ui-bg`, `--ui-soft`, `--ui-line`, `--ui-ink`, `--ui-muted`, or dark `--ui-kiosk-bg` on the waste bank counter) and that case's single panel colour appear. No red or green status colours are used anywhere; active and delta states use ink, weight, border contrast, and the case's panel colour. Case 3 (NDA) uses putty grey (`#BFC0BC`) because the client identity is withheld; Case 4 (shelved) uses quiet leaf (`#B3C79A`).

Measured WCAG 2.x contrast ratios (all text pairs pass AA, and all primary pairs pass AAA):

| Pair | Foreground | Background | Ratio | Usage |
|---|---|---|---|---|
| Paper on ink | `#F2F0EB` | `#0F0F10` | 16.8:1 | Statement, headings, prose, active nav |
| Muted on ink | `#A09D96` | `#0F0F10` | 7.1:1 | Mono captions, dates, labels, inactive nav |
| Ink on Panel 1 (saffron) | `#0F0F10` | `#DDB955` | 10.17:1 | Ferry panel text, switch, wireframe skin |
| Ink on Panel 2 (rose) | `#0F0F10` | `#DDA3B0` | 9.07:1 | Distributor panel text, switch, wireframe skin |
| Ink on Panel 3 (putty grey) | `#0F0F10` | `#BFC0BC` | 10.47:1 | Bank NDA panel text, switch, wireframe skin |
| Ink on Panel 4 (leaf) | `#0F0F10` | `#B3C79A` | 10.54:1 | Waste bank panel text, switch, wireframe skin |
| UI ink on UI white | `#0F0F10` | `#FFFFFF` | 19.2:1 | Client screen primary text and figures |
| UI muted on UI white | `#6B6963` | `#FFFFFF` | 5.5:1 | Client screen secondary labels and hints |
| UI muted on UI soft | `#6B6963` | `#F4F2EC` | 4.9:1 | Secondary labels inside tinted rows and cards |
| Paper on kiosk dark | `#F2F0EB` | `#1A1A1C` | 15.4:1 | Waste bank counter primary text and reading |
| Leaf on kiosk dark | `#B3C79A` | `#1A1A1C` | 9.4:1 | Waste bank new balance emphasis |
| Dim ink on bank backdrop | `#C9C8C3` | `#262629` | 8.9:1 | Dimmed home offer behind bank bottom sheet |
| Wireframe backdrop text | `rgba(15, 15, 16, 0.78)` | `#BFC0BC` | 7.2:1 | Dimmed offer text in bank wireframe state |

## Typography

Two Google Fonts are loaded through a single stylesheet `<link>`, paired with the platform UI stack for client screens:

- **Hubot Sans** (`wdth` 75..125, `wght` 200..900; used at `wdth` 100 to 102 and weights 400, 500, 600, never above 700): statement, case headings, panel titles, and English prose. Fallback: `ui-sans-serif, system-ui, sans-serif`.
- **Azeret Mono** (weights 400, 500, 600): eyebrow rows, dates, clock times, CV periods, metadata sublines, pin numerals, flow indices, and measurement windows (`12px` to `13px`). Fallback: `ui-monospace, "SFMono-Regular", Menlo, monospace`.
- **Platform UI stack** (`--font-ui: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`): every client screen inside `.screen` and every `.specimen` card.

**Why client interfaces do not use Hubot Sans:** Hubot Sans draws its numeral zero as a barred oval, and no OpenType feature turns that off in the served webfont. On Indonesian rupiah figures (`Rp 231.000`, `Rp 3.000.000`) a barred zero reads like a developer terminal rather than consumer or counter software, and an Android warung tablet runs Roboto anyway. For the same reason, every date and figure in running prose (a panel note, a result line, a fact, a CV title, the working hours) is wrapped once, by a single `prose()` helper in the page script, in the `mono-inline` span set in Azeret Mono, whose zero is plain; the text is escaped piece by piece, so nothing is typed twice. Azeret Mono also draws `fi` as a ligature with a dotless i, so every rule that sets `--font-mono` also sets `font-variant-ligatures: none`. The large result numerals (`6.4%` to `2.1%`, `6:40` to `2:15`, capped at `68px`) are set in the same platform stack at weight 600 with tabular figures, because `6:40` has a zero, and a mono face spaces the decimal point too widely. They are data, so they take the data face.

**Tabular figures:** `font-variant-numeric: tabular-nums` is set on every figure, money column, date, counter reading, and result block so columns align vertically and rupiah amounts right-align cleanly.

**Catalog font-pool note:** Mona Sans (used by Millrace) and Hubot Sans belong to the same superfamily and are now used by 2 catalog themes as the heading face. **The Mona Sans plus Hubot Sans pair is closed for headings** in the catalog font pool from this theme onward.

## Layout

Content sits inside a single `1296px` maximum column (`--page-max`) with fluid side margins (`--gutter: clamp(20px, 5vw, 72px)`), yielding `72px` side margins at 1440px and `20px` at 360px.

**First view geometry (1440 x 900):**
- Header: `72px` tall. Name (`Sekar Wicaksana`, Hubot 500, `15px`) left; four links (`Work`, `About`, `CV`, `Contact`, `14px`) right.
- Statement: starts at `y = 120` (`48px` top padding below header). `clamp(2.5rem, 6.5vw, 6rem)` (`93.6px` at 1440, `83.2px` at 1280, capped at `96px`), line-height `1.02`, tracking `-0.025em`, `text-wrap: balance`. Breaks into three lines at 1440px and 1280px, and up to five lines at 360px.
- Mono subline: `24px` under the statement, Azeret Mono `13px` in `--muted`.
- Panel 1 (Ferry, saffron): starts at `y <= 520` (well within the `540px` ceiling), placing the panel colour, eyebrow, title, pitch, and the top `~360px` of the ferry screen (app bar, Padangbai to Lembar route card, and both passenger rows) inside the first 1440 x 900 viewport.

**The home panels:** Four full-width panels stacked with `24px` gaps, `14px` radius, `40px` padding, `min-height: 672px` at 1440px, split `5fr / 7fr` from 1024px up. Left column holds eyebrow, linked title, pitch, meta, fidelity switch with live note, and "Open the case" link. Right column anchors `.piece` at the panel's `40px` top padding. The phone (case 1) and the bank sheet (case 3) are cropped by the panel's bottom edge on wide screens and shown whole below 1024px, because the total and the button are the evidence. The distributor tablet (case 2) is designed at 820px: its panel is split `4fr / 8fr` from 1280px up and the tablet is scaled to fit between 1280 and 1440 (script `fitTablets`), so no money column is ever cut by the panel's right edge. Between 1024 and 1279 that panel stacks, and below that the tablet is scaled when it can keep three quarters of its size and otherwise scrolls in its own focusable region. The waste bank kiosk (case 4) is shown whole.

**Home sections below Work:** About, CV, and Contact each use a 12-column grid (3 columns for the mono section label on the left, 7 columns for content) separated by `1px` `--line` rules and `64px` vertical padding. Footer closes with copyright, type colophon, and "Back to top".

**The case view (`#/work/<id>`):** Top shelved banner (Case 4 only), back bar ("All work", `01 of 04`, Previous/Next), title (`h1`, `clamp(2.25rem, 5vw, 4rem)`), 4-column meta row (Role, Team, Timeline, Client), full-width panel-coloured hero band reusing the exact same `.piece` and switch, `20px` lede, then 12-column sections: The problem (prose + 3 facts), NDA boundary (Case 3 only: What I may say / What I may not), Three decisions (each with side-by-side before/after specimens on the panel colour), Result (`#case-result`), What I would do differently (`20px`, narrow measure), and Next case panel card + All work.

## Elevation and borders

The portfolio page itself is completely flat: sections separate by `1px solid var(--line)` hairlines and whitespace, never cards or drop shadows. Inside a panel, each client screen carries a `1px` border (`rgba(15, 15, 16, 0.14)`) and one quiet shadow (`--shadow-piece: 0 1px 0 rgba(15, 15, 16, 0.1), 0 12px 24px rgba(15, 15, 16, 0.08)`) to seat the white or dark interface cleanly against the coloured panel. Wireframe state strips all shadows.

## Shape

Four radii cover the entire system:
- `--r-panel: 14px` for case panels, case hero bands, specimen bands, and next-case link blocks.
- `--r-piece: 10px` for `.screen` containers, active Flow cards, and `.specimen` cards.
- `--r-control: 8px` for internal UI buttons, inputs, option cards, steppers, and the shelved banner.
- `--r-chip: 999px` for the segmented fidelity switch, status pills (`Confidential`, `Shelved`), pin circles, and tags.

No device bezels, notches, speaker slits, or hardware frames are drawn around any screen.

## Motion

Motion is limited to two micro-transitions at `--d-fast: 140ms ease-out`:
1. Switching fidelity crossfades `.flow` and `.screen` on `opacity` only.
2. Nav link colour changes, switch active fill, and a `3px` to `4px` horizontal arrow nudge on case-link hover.

There are **no scroll reveals**, no entrance animations, no counters, no parallax, and no looping effects. Under `@media (prefers-reduced-motion: reduce)`, all transitions and animations drop to `0.01ms` and fidelity switches swap instantaneously.

## Imagery

**There are no photographs, illustrations, portraits, or external image files in this theme.** Arrows and minimal interface marks (back chevron, route arrow, flow connectors, QR finder tile) are hand-drawn inline SVG paths.

Real HTML/CSS pieces of interface replace photographs because a product designer's evidence is the structure, wording, and arithmetic of the screens she shipped. Showing real screens built from data avoids stock photographs and avoids claiming another designer's visual work.

**How to replace or add a case:**
1. Add or edit an entry in `DATA.cases` inside `<script id="model">`, preserving the required fields (`id`, `n`, `status`, `panel`, `title`, `product`, `client`, `role`, `team`/`teamSize`, `start`, `shipped`/`stopped`, `pitch`, `problem`, `facts`, `decisions` with 3 before/after specimen pairs, `states`, `pins` of length 3, `flow` with one `here: true` node, `outcome`, `differently`, and `screen`).
2. Add a panel colour token if needed (maintaining `>= 7:1` ink contrast) and ensure every date, total, and rate is derived via helper functions rather than hardcoded in copy.
3. Add a screen renderer matching `screen.kind`, attach `data-pin="1"`, `data-pin="2"`, `data-pin="3"` to the three key areas, and add the matching wireframe CSS overrides so fills turn to dashed ink outlines with zero layout shift.

## Components

- **Panel (`article.panel[data-case]`):** Two-column coloured band holding case metadata, fidelity switch, live note, case link, and `.piece`. Title and "Open the case" both navigate to `#/work/<id>`.
- **Fidelity switch (`fieldset.fid-switch`):** Native radio group with visually hidden `<legend>` ("Fidelity of this screen"), `44px` tall, `1.5px` ink pill track. Options are `Flow`, `Wireframe`, and `case.states.final.label` (`Shipped` for ferry and distributor, `Recreated` for bank NDA, `Prototype` for waste bank). Defaults to `final`. Arrow keys navigate natively. State is stored in one JS map (`fidelityState`) so home panel and case hero stay synced.
- **Live note (`[aria-live="polite"]`):** Displays `fmt(case.states[state].note, case)`. In `wire`, appends the numbered pin legend from `case.pins` (`1 Class by name  2 Total moves  3 Ticket offline`).
- **Flow (`.flow`):** Generic vertical list rendered from `case.flow`. Each row shows a mono index, Hubot 500 `16px` label, and mono `12px` sub-label, joined by `1px` ink arrow connectors. The active `here` node renders as a white bordered card tagged `This screen`, plus a two-way fork card when `branch` is defined. A `dim` node renders with a dashed ink border tagged `Never drawn`.
- **The four screens (`.screen`) and the wireframe skin rule:** `wire` and `final` share the exact same DOM nodes inside `.screen`. Toggling `[data-state="wire"]` applies a CSS skin that changes **only** surfaces to transparent, boxes to `1px dashed` ink outlines (single hairline dividers stay solid ink lines), shadows to none, accent fills to none, UI text to ink, icons to hidden (`visibility: hidden`), the ferry QR SVG to a dashed box reading `QR tiket`, the bank dimmed backdrop to a `40%` ink dashed outline, and the dark kiosk surface to ink text on leaf (`#B3C79A`, 10.54:1). Font family (`--font-ui`), font sizes, every word, every rupiah total, and layout geometry never change. Three `22px` ink pin circles (`1`, `2`, `3` in Azeret Mono `11px` coloured with `--panel-bg`) appear on `[data-pin="1|2|3"]` only in `wire`.
- **Specimens (`.specimen[lang="id"]`):** Before and after pairs rendered verbatim from `decision.before.html` and `decision.after.html` inside white cards seated on the case's panel colour, using the 23 defined `.sp-*` classes, with mono captions beneath each card.
- **Result block (`#case-result`):** Adapts to `outcome.kind`:
  - `rate` (ferry): `6.4%` -> `2.1%`, `4.3 points lower`, label, two mono 8-week windows with raw counts (`238 of 3,718`, `83 of 3,951`), Source, and Caveat.
  - `median` (distributor): `6:40` -> `2:15`, `66% less time`, label, two mono 8-week windows with order counts (`1,812`, `1,947`), Source, and Caveat.
  - `direction` (bank NDA): heading `"Result, direction only"` and plain prose with zero numbers.
  - `none` (waste bank shelved): `"Not released."` stop explanation followed by the three numbered field findings.

## The data model

Every date, weekday, duration, rate, median, percentage point change, weight, instalment, rupiah total, and template note lives in `DATA` and its pure helpers inside `<script id="model">` (between `MODEL:START` and `MODEL:END`), pasted unchanged from `model.js`. Nothing is typed twice in HTML or application code.

Invariants enforced by `check-invariants.mjs`:
- **Weekday honesty:** All project start dates, release dates, availability (`Monday 4 January 2027`), career start, and studio start fall on Mondays. Studio contract end (`31 December 2026`) is a Thursday. Shelved stop date (`24 January 2025`) is a Friday. Waste bank pilot sessions (`7 Dec` and `14 Dec 2024`) are Saturdays. Ferry travel date (`8 Nov 2025`) is a Saturday (arriving `02:00 WITA` on `Minggu`). Warung route date (`10 Sep 2024`) and all three prior order dates are Tuesdays.
- **8-week windows leaving the release week out:** Every `before` and `after` measurement window runs Monday to Sunday for exactly 56 days, with the 7-day release week excluded from both windows.
- **Rates and differences computed from counts:** `238 / 3,718 = 6.4%` and `83 / 3,951 = 2.1%`, reported as `4.3 points lower` (percentage points, not percent). Medians `400 s` (`6:40`) to `135 s` (`2:15`) compute to `66% less time`.
- **Totals are exact sums:**
  - Ferry (`ferryTotals`): 1 paying adult pillion passenger (`Rp 62.000`, rider travels on vehicle ticket) + Motor Gol. II (`Rp 164.000`) + service fee (`Rp 5.000`) = `Rp 231.000`.
  - Distributor (`warungTotals`): 7 line items sum to `Rp 1.167.900`; plus `Rp 640.000` old bon = `Rp 1.807.900` (`60%` of `Rp 3.000.000` limit, `Rp 1.192.100` remaining). Two lines (`Gula pasir`, `Telur ayam`) differ from the `Rutin` column (`+2`, `-1`).
  - Bank (`bankTotals`): `Rp 12.000.000` at `0,85%` flat per month yields `Rp 2.102.000` / `Rp 12.612.000` (6 mo), `Rp 1.102.000` / `Rp 13.224.000` (12 mo), and `Rp 602.000` / `Rp 14.448.000` (24 mo), with `monthly * n === total` on every option.
  - Waste bank (`sampahTotals`): 3 saved rows + active `0,40 kg` aluminium cans (`Rp 4.000 + Rp 6.800 + Rp 3.000 + Rp 3.600`) = `Rp 17.400`; added to `Rp 83.150` prior balance = `Rp 100.550`. Used cooking oil (`Jelantah`) is priced per litre (`/ L`); all others per kilo (`/ kg`).
- **Specimen parity:** Before/after HTML snippets quote the exact computed totals (`Rp 231.000`, `60%`, `Rp 1.807.900`, `Rp 13.224.000`, `Rp 12.000.000`, `Rp 100.550`).
- **Honesty bounds:** The shelved case has `shipped: null` and no outcome metric; the NDA case has `client.name: null`, `team: null`, no figures in its outcome text, and an explicit `Data contoh, bukan data klien` chip on the recreated screen.

## Responsive behaviour

Tested from `360px` to `1920px` with zero page-level horizontal overflow:
- **1024px to 1920px:** Two-column `5/12` and `7/12` home panels, 4-column case meta, 12-column editorial grid, side-by-side specimens.
- **641px to 1023px:** Panels stack vertically (text above piece; phones and sheets shown whole), 2-column case meta, single-column editorial grid and specimens. The tablet is scaled to fit down to three quarters of its size.
- **360px to 640px:** Header switches to brand name left + `Menu` button (`44px` tap target) opening a compact vertical nav list; fidelity switch spans full width with equal columns; ferry phone and bank sheet reflow cleanly to available width (`min-width: 280px`) so right-aligned rupiah figures never clip; distributor tablet and waste bank kiosk sit inside focusable horizontal scrollers (`tabindex="0"`, `role="region"`, descriptive `aria-label`) accompanied by a mono `"Scroll the screen sideways"` hint; contact email scales via `clamp()` with `overflow-wrap: anywhere`.

## Accessibility

- Document uses `lang="en"`; every `.piece` and every Indonesian `.specimen` carries `lang="id"` (with `.flow` marked `lang="en"` for English step names).
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`, plus `<section>` and `<article>`.
- Skip link (`.skip-link`) jumps directly to `#main`.
- Exactly one visible `<h1>` per view (`#home-heading` in `#view-home`, `#case-heading` in `#view-case`); inactive view carries `hidden` and `#view-case` clears when home is active.
- Hash router (`#/`, `#/work`, `#/about`, `#/cv`, `#/contact`, `#/work/<id>`) updates `document.title`, restores `window.scrollY` when returning from a case to `#/`, and moves keyboard focus to the active heading (`tabindex="-1"`).
- Visible `2px` focus rings with `2px` offset: paper (`#F2F0EB`) on the dark page ground, ink (`#0F0F10`) inside coloured panels.
- Fidelity switch is a native radio `<fieldset>` navigable by arrow keys; updates announce via `aria-live="polite"`.
- Mobile menu closes on `Escape` and returns focus to the `Menu` button.

## Do and don't

- **Do** keep every figure, date, percentage, and total computed from `<script id="model">`.
- **Do** keep `Wireframe` and the final screen on the exact same DOM so text, figures, and geometry never drift apart.
- **Do** keep all client screen copy in `--font-ui` with `tabular-nums`, and all dates/times in running prose in Azeret Mono.
- **Do** show real caveats, NDA boundaries, and shelved work alongside shipped wins.
- **Don't** add a `--accent` CSS variable, gradients, glows, glass blur, phone bezels, portraits, tool logos, skill bars, or scroll reveals.
- **Don't** introduce red or green status badges inside the client interfaces; keep every piece restricted to neutrals plus its own panel colour.
- **Don't** replace real screen copy with grey skeleton bars or placeholder lorem text.
- **Don't** use em dashes anywhere in visible copy or documentation.

## Tells

| The generated version | This page |
|---|---|
| "Hi, I'm Name. A designer." with sparkles and a gradient sky | No greeting. One factual sentence, ink and paper only |
| Panels with grey bars where content should be | Every state carries real words and figures: Flow has real step names, Wireframe keeps every label and number, Shipped is the full piece. Only fills, borders and icons change |
| Phone bezels and device mockups | Bare screen crops cut by the panel's edge |
| Four neon pastel cards | Four mid-tones on near-black, each used for nothing else |
| A row of tool logos, skill bars | Tools as one plain sentence |
| Case study that says "increased engagement by 40%" | One number, its two windows, the counts, the source, and the caveat that weakens it |
| Every project a success | One is under NDA and says so, one was shelved and says why |
| "Passionate about crafting" | Specific verbs: weighed, timed, tested at one unit on two Saturdays |
| Lorem and round numbers | 238 of 3,718, 6:40 to 2:15, Rp 231.000 that adds up |

## Sources and honesty notes

**Design references:**
- **Case study anatomy** (Client / Role / Timeframe row, wide coloured hero band cropping the interface, lede beneath the hero, Problem, structured walkthrough, Results, next work): adapted from Jon Yablonski's Mixpanel Insights Tables case study (Seen).
- **Coloured work panels cropping interfaces and narrow prose with wide figures:** adapted from Seán Halpin's portfolio cards and `/work/ai` layout (Seen), changed from two-up pastel cards with skeleton bars and bezels into full-width mid-tone panels on a dark ground carrying real HTML screens. Seán's case page has Timeline, Team, Role, and a hero, but no problem statement or results section, so the content anatomy follows Jon's page.
- **Confidential pill:** adapted from Jon Yablonski's `/work` index (Seen).
- **Single-sentence typographic opening and plain CV list:** informed by Rauno Freiberg, Frank Chimero, and Ariel Verber (Seen), combined with Panel 1 inside the first view so the fold shows real work.
- **"What I would do differently":** drawn from practitioner portfolio advice (Agent search summary, not a page opened directly); neither Seán Halpin's nor Jon Yablonski's page includes that section.
- **Before and after specimen pairs:** specified by the catalog direction.
- **Real figures in bare HTML screens:** informed by the catalog's own `mobile-app-landing` (Lacet) thumbnail (Seen), without its bezels or background photograph.
- **Indonesian domain vocabulary:** ferry booking labels from the first view of a public Indonesian ferry booking site (Seen; vocabulary only, zero layout or branding; the site is named in the lane's brief.md); bank sampah and distributor order-taking terms from two domain searches (Agent).

**Honesty notes and unverified items:**
- **Invented data:** The ferry golongan class table, ticket fares, check-in cut-off, flat monthly loan tenor rate (`0,85%`), waste bank prices, and every rupiah figure across all four screens are invented. The national rule on whether a Gol. II motorbike ticket includes the rider across all Indonesian ferry routes is not verified against that booking site directly. A review search (Agent) found that the Nusa Tenggara Timur regional rule (Pergub NTT 108/2022) says Gol. I to III tariffs include the driver, and that the invented fares are within 5% of the real 2025 Padangbai tariffs; both are treated here as invented domain fixtures.
- **Names:** `Sekar Wicaksana` was searched once with "product designer" (no matching profile found; searched, not cleared). Collaborator and sample passenger full names are invented common Javanese/Sundanese names verified not to appear in any other theme in `src/content`. Three names were replaced after the gate because they belong to well-known people; each replacement (`Ilham Maulidan`, `Laras Wijayanti`, `Rangga Permadi`) was searched once and matched no public figure (only near names and an academic author page). The other team names were not searched. Client and studio names (`Tirta Selat`, `Pangan Priangan`, `Bank Sampah Cimaung Asri`, `Lumpang Studio`) were not searched (unchecked). Product brand names on the distributor screen (`Pandan Mulia`, `Sri Pagi`, `Bintang Timur`, `Tiga Lembah`, `Saung`) were each searched once and not found as active food brands (searched, not cleared). All domains end in `.example`.
- **Language:** Bahasa Indonesia interface strings were written and reviewed by an AI model, not checked by a native Indonesian speaker outside the catalog owner's review.
- **NDA recreation:** Recreating an NDA screen with invented data and an explicit disclosure chip follows portfolio advice (Agent), not an observed live page.
