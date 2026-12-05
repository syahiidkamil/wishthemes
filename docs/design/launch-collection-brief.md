# Launch collection: art direction brief

Date: 2026-12-03. Author: art direction for the launch collection.
Covers: the 8 launch themes, the existing `inventory-warehouse-admin`, and the 10-piece SVG asset set.
Not covered: the wave 2 themes, assets and components added to `docs/plans/launch-ready.md` on the same day.
Section 6 lists which territory is still free for them, so they do not collide with what is decided here.

The premise: if the eight themes look like one template in eight colours, the project has disproved itself.
So every theme below gets one direction, one signature idea that lives in its structure (not in its colours),
and a list of things it must not do. Where the research proposed something else, one line says why.

## 0. How to use this brief

- Building a theme: read all of section 1, your theme in section 2, your line in section 4, and the matching
  part of the research. This brief wins over the research where they differ.
- Building assets: read sections 1.2, 1.3 and 3.
- Everything marked "measured" was computed or rendered on 2026-12-03 (section 5 says how). Hex values are
  final. If you need a pair that is not listed, measure it before you use it.
- The fictional content is part of the design. Use the names, numbers and copy given here. Where a detail is
  missing, invent it in the same voice and keep the arithmetic true.

## 1. Collection view

### 1.1 The nine themes on seven axes

| Theme | Brand | Mode and ground | Temp | Display voice | Density | Shape language | Colour strategy | Motion |
|---|---|---|---|---|---|---|---|---|
| `inventory-warehouse-admin` (existing) | Morrow Inventory | light, pale teal grey | cool | geometric sans (DM Sans) | medium | soft, 7 to 16px radii, cards | one teal plus a status trio | almost none |
| `ai-product-landing` | Ibid | light, warm paper | warm | old-style text serif (Newsreader) | airy, book measure | near square, 2px | ink, three highlighter markers, rubric red | marker strokes sweep in |
| `devtool-api-landing` | Platen | light, cool paper | cool neutral | monospace only (IBM Plex Mono) | dense, 80 columns | hard 0px, character grid | black on paper, greenbar band, link blue | line printer stepping |
| `analytics-dashboard` | Standfirst | light, pure white | neutral | news grotesk (Schibsted Grotesk 800) | very dense | 0 to 2px, rules in three weights, no cards | black, greys, one magenta lead | charts draw once, crosshair |
| `crm-dashboard` | Bellows | dark, brown black | warm | quirky grotesk (Bricolage Grotesque) | medium | very soft, 14 to 20px and pills | a heat scale that means something, ember to slate | cards re-warm, drag |
| `developer-portfolio` | Juno Halvard | saturated cobalt field | cool | variable-width display (Anybody) | sparse | extremes only: 0px or full circle | two inks, one field, three permutations | type reacts to the pointer |
| `fashion-storefront` | Calque | light, stone grey | neutral | wide tracked caps (Archivo at width 110 to 125) | airy | sharp 0px, fine drawing lines | no brand colour, only cloth swatches | slow colourway swap |
| `design-agency-site` | Fair Copy | dark, neutral black | neutral | didone with italic (Bodoni Moda) | sparse, large | sharp plates | black stage, six two-colour plates | page floods with plate colour, marquee |
| `pricing-page` | Sundry | saturated golden yellow | warm | Clarendon slab (Besley 800) | medium | 2px ink outlines, perforated edges, no shadows | yellow, black, white receipt, red stamp | receipt prints, digits roll |

Checks the table has to pass, and does:

- No two rows share a combination, and no two share a display typeface.
- Ground value: 5 light (each a different tint), 2 dark (one warm, one neutral), 2 saturated (one cool, one warm).
- No single trend carries the collection. Serif-led themes: 2 of 9 (Ibid, Fair Copy), and the two serifs are
  opposite kinds. Monospace appears in 3 of 9 and plays three different roles (the whole voice in Platen, spec
  labels in Calque, the receipt in Sundry). Dark mode: 2 of 9. Soft rounded cards: 2 of 9 (the existing theme
  and Bellows). Big display type as the hero: 2 of 9 (Juno Halvard, Fair Copy), one sans and one serif.
- Every theme's hero is a different kind of object: an annotated page, a printout, a headline with charts, a
  board that cools, a name that stretches, a technical drawing, a sentence you can edit, a receipt.

### 1.2 Quality bar (each line can be checked)

1. No horizontal overflow at 360, 768 and 1440px wide. `scripts/shot.mjs` reports it; zero is the only pass.
2. Every text pair meets WCAG AA: 4.5:1 for text, 3:1 for text of 24px and up (19px bold) and for control
   borders, icons and focus rings. Use the measured pairs in your palette table.
3. The top 1440x900 holds the brand, the H1 (on the dashboards, the screen title), the primary action and
   the hero artifact, and looks finished 600 ms after load. Demos start in their finished state and replay on interaction.
4. Every control works with the keyboard alone and shows a focus ring (2px, offset 2px, 3:1 against its
   ground). No dead controls. Two exceptions: primary navigation links to screens that are not built, and
   calls to action that would leave the page, which point at a relevant section of the same page.
5. With `prefers-reduced-motion: reduce`, nothing moves: content is in its final state, state changes are
   instant or a fade of 150 ms at most, and nothing loops.
6. Content is true to itself: no lorem ipsum, sums and percentages add up, weekdays match dates ("today" is
   Thursday 3 December 2026 everywhere), and every name comes from this brief.
7. At most three font families, loaded with one Google Fonts `<link>` and `display=swap`, each with a fallback
   stack. The page must still read well with the fonts blocked.
8. Every colour, radius, space and duration is a CSS custom property on `:root`, named by role. `design.md`
   lists the same tokens with the same values. No stray hex values in rules.
9. The signature idea is visible in the thumbnail and still present at 360px. It is never hidden on mobile.
10. The swap test: repaint the page with another theme's fonts and colours. If it could pass for that theme,
    the structure is not distinct enough. The hero artifact must appear in no other theme.

### 1.3 Banned list (the tells of generic AI-made UI)

Not allowed in any theme or asset, however well executed:

- Purple to blue or indigo to pink gradients, gradient text in headlines, glowing blurred blobs behind a hero.
- Glass cards (backdrop blur over colour), noise or grain laid over the whole page.
- A sparkle, wand, brain or robot standing for "AI". Emoji used as icons.
- The stock hero: pill badge, centred two-line H1, grey subhead, two buttons, tilted screenshot with a shadow.
- A screenshot or demo inside a drawn browser window or a terminal with three coloured dots. The catalog card
  already adds a browser frame, so a drawn one nests.
- Three equal feature cards, each with an icon in a tinted rounded square. Bento grids of rounded cards.
- "Trusted by" rows of grey invented logos, star ratings, "10,000+ teams", testimonial carousels with
  circular stock avatars.
- One radius (12 to 16px) and one soft shadow on everything. Hard offset "neo-brutalist" shadows.
- Inter, Roboto, Arial, system-ui or Space Grotesk as the voice of a theme.
- Near-black dark mode with neon green, cyan or violet accents.
- A tiny uppercase tracked label above every section heading. Two themes have their own version of a label
  (Standfirst kickers, Calque spec labels); nobody else uses one.
- Dashboards: four KPI cards with a tinted icon and a green arrow pill, a donut chart, a smooth spline area
  chart with a gradient fill, "Welcome back" with a wave.
- Pricing: three cards with the middle one enlarged and a "Most popular" ribbon, check lists of equal length.
- Fade-up on scroll for every section, parallax, cursor followers, a headline that types and retypes words.
- Round or lazy data: "$10,000", "99.9%", "John Doe", "Acme", a copyright year that is not 2026.
- Real company, product or person names, real logos, real award names, real domains.
- Icons from Lucide. It is a good set and the licence is fine, but it is the default look of generated UI, so
  no theme in this collection uses it. Remix Icon and Solar are excluded on licence grounds (see the research).

### 1.4 Rules every theme shares

- Fonts come from Google Fonts only. The research also offers Fontshare faces; they are not used, because the
  ITF licence is not OFL and its API can be withdrawn, which is the wrong footing for an MIT catalog.
- Icons are inline SVG from the one set assigned to the theme, with a one-line licence comment in the file
  (set, copyright holder, licence). Tell the orchestrator which set you used so the notices file can list it.
- Tabular figures (`font-variant-numeric: tabular-nums`) only where digits stack in columns: tables, axes,
  receipts. Standalone figures such as KPI values stay proportional.
- Email addresses and URLs use the reserved `.example` domain (`hello@fair-copy.example`).
- Navigation to screens that do not exist is allowed as plain links; mark the built screen `aria-current`.
- Running text never runs wider than 70 characters a line, whatever the grid allows.
- Where a palette table names no focus colour, the focus ring is the theme's ink.
- Nothing appears over the page on load: no cookie bar, no modal, no toast.
- `components.html` shows every component in every state (default, hover, focus, active, disabled, error,
  empty) on the theme's own ground.

### 1.5 Name registry (check here before inventing a name)

| Theme | Brand | Names in use |
|---|---|---|
| existing | Morrow Inventory | Maya Chen |
| `ai-product-landing` | Ibid | Teodora Vance, Kofi Brennan; plans Reader, Scholar, Lab; paper authors Aldana and Whitcombe |
| `devtool-api-landing` | Platen | plans Hobby, Team, Scale; job `send-invoice`; no people |
| `analytics-dashboard` | Standfirst | workspace Ferngrid; no people |
| `crm-dashboard` | Bellows | workspace Wrenfield Telemetry; reps Priya, Tomas, Amara, Jonah, Mei; contacts and companies as in the dashboards research, with two renames (section 2.4) |
| `developer-portfolio` | Juno Halvard | projects Skerry, Tidemark, Plumb, Lodestar, Gimbal, Morse; employers Kittiwake Maps, Ostler & Reed |
| `fashion-storefront` | Calque | no people; garment codes CQ-0155 to CQ-0509 |
| `design-agency-site` | Fair Copy | partners Ottoline Reyes, Sem Adeyemi; clients Low Hum Festival, Tin & Leaf Tea, Port Ellery Ferries, Museum of Weights & Measures, Lantern Slide Books, Common Ground Credit Union |
| `pricing-page` | Sundry | plans Stall, Shop, Market, Chain; shops Odd Sock Records, Pilar's Bottle Shop; owner Marguerite Osei |

The research suggested other names (Tallybook, Tern, Plover, Noor Halvorsen, Studio Orrery, MERROW). They are
replaced: MERROW sits too close to Morrow Inventory, and the others collided with each other's subject matter
or with the conceits chosen here. A light web search on 2026-12-03 found no product of the same kind under seven
of the brand names (section 5 lists them); that is not a trademark clearance, and the people and client names
were not searched.

### 1.6 Token names for `design.md`

The theme page prints the front matter of each `design.md` as a visible token sheet: a swatch per colour with
its name (an `on-x` token is not shown alone, it becomes the label colour of `x`), a sample per `typography`
entry, and the `rounded` and `spacing` values. People read these names, so:

- Name colours in the theme's own words, by role, lowercase with hyphens. Every colour that text sits on gets
  an `on-` partner holding the text colour measured for it.
- The CSS custom property in `index.html` has the same name as the token (`paper` is `--paper`).
- Each `typography` entry has `fontFamily` (with its fallback stack), `fontSize` in px (where the CSS uses
  `clamp`, give the upper bound), `fontWeight`, `lineHeight` and `letterSpacing`.
- `rounded` and `spacing` are named by use and written as px.

| Theme | `colors` (the `on-` partner in brackets) | `typography` entries | `rounded` and `spacing` |
|---|---|---|---|
| Ibid | `paper` (`on-paper`), `sheet` (`on-sheet`), `ink` (`on-ink`), `muted`, `hairline`, `field-border`, `rubric` (`on-rubric` `#FFFDF7`), `marker-claim`, `marker-method`, `marker-caveat` (each with an `on-` of the ink) | `display`, `heading`, `subheading`, `body`, `margin-note`, `label` | `sheet` 2px, `control` 2px; `base` 8px, `gutter` 24px, `section` 112px |
| Platen | `paper` (`on-paper`), `greenbar` (`on-greenbar`), `ink` (`on-ink` `#F7F8F3`), `muted`, `muted-on-greenbar`, `rule`, `feed-hole`, `link`, `ok`, `fail`, `warn`, and `ok-on-greenbar`, `fail-on-greenbar`, `warn-on-greenbar` | `name` (48px), `action` (32px), `text` (16px), `text-strong` (16px, 700) | `none` 0px; `line` 24px, `paragraph` 24px, `section` 48px, `indent` 77px |
| Standfirst | `page` (`on-page`), `band` (`on-band`), `ink` (`on-ink`), `muted`, `hairline`, `context`, `previous`, `lead` (`on-lead` `#FFFFFF`), `ramp-1` to `ramp-5` (each with its `on-`), `good`, `bad` | `headline`, `deck`, `chart-headline`, `figure`, `kicker`, `body`, `axis` | `none` 0px, `control` 2px; `row` 32px, `gutter` 24px, `section` 48px |
| Bellows | `ground` (`on-ground`), `panel` (`on-panel`), `muted`, `faint`, `hairline`, `control-border`, `ember` (`on-ember`), `heat-hot`, `heat-warm`, `heat-tepid`, `heat-cool`, `heat-cold` (card surfaces, each with its `on-`), `bar-hot` to `bar-cold`, `won`, `lost` | `forecast`, `title`, `column-sum`, `card-title`, `amount`, `body`, `chip` | `card` 14px, `column` 20px, `pill` 999px; `card-gap` 12px, `gutter` 16px, `panel-pad` 24px |
| Juno Halvard | `field-cobalt` (`on-field-cobalt`), `field-paper` (`on-field-paper`), `field-carbon` (`on-field-carbon`), `muted-on-cobalt`, `muted-on-paper`, `muted-on-carbon`, `rule-on-cobalt`, `rule-on-carbon`, `text-on-paper` | `name`, `project`, `intro`, `body`, `small` | `none` 0px, `circle` 999px; `margin` 32px, `row` 40px, `section` 160px |
| Calque | `studio` (`on-studio`), `tile` (`on-tile`), `paper` (`on-paper`), `ink` (`on-ink` `#F8F7F3`), `muted`, `muted-on-tile`, `hairline`, `field-border`, `cloth-kelp`, `cloth-rust`, `cloth-slate`, `cloth-ink-navy`, `cloth-oat` (each with its `on-`) | `season-title`, `heading`, `product-name`, `body`, `spec-label` | `none` 0px; `gutter` 16px, `tile-pad` 24px, `section` 120px |
| Fair Copy | `stage` (`on-stage`), `surface` (`on-surface`), `muted`, `hairline`, `control-border`, `plate-low-hum`, `plate-weights-measures`, `plate-lantern-slide`, `plate-port-ellery`, `plate-tin-leaf`, `plate-common-ground` (each with its `on-` ink) | `sentence`, `statement`, `case-title`, `body`, `caption` | `none` 0px; `gutter` 24px, `wall-top` 160px, `statement-top` 240px |
| Sundry | `yellow` (`on-yellow`), `receipt` (`on-receipt`), `ink` (`on-ink` `#FFFEFA`), `muted-on-yellow`, `muted-on-receipt`, `leader`, `control-border`, `stamp` (`on-stamp` `#FFFEFA`), `saving` | `headline`, `heading`, `body`, `table`, `label`, `receipt`, `receipt-total` | `control` 4px, `sheet` 0px; `gutter` 24px, `sheet-pad` 40px, `section` 96px |

## 2. The eight themes

### 2.1 `ai-product-landing`: Ibid

**Concept.** A research reading assistant whose landing page is itself an annotated page: it cites its own
claims in the margin, the way the product cites its answers.

**Brand and content.** Ibid (wordmark `ibid.` in lowercase italic with the full stop). You give it papers; it
answers in sentences that each point to a passage, and says "not found in your sources" when there is none.
Audience: graduate students, analysts, policy researchers. Prices in USD.
- H1: "Answers that show their work." The last three words carry a yellow marker stroke.
- Deck: "Ibid reads the papers you give it and answers in sentences that each point to a passage. When it
  cannot find one, it says so."
- Actions: "Start reading, free" (primary), "See a worked example" (scrolls to the demo).
- The page's own claims carry superscript numbers and a margin note. Example: "Reads a 40-page paper in about
  20 seconds.¹" with the note "1. Median over 1,200 PDFs in our test set, November 2026. Scans take longer."
- Sample paper: Aldana, R. and Whitcombe, J. (2024), "Cover crops and nitrate leaching in sandy loam: a
  four-year field trial", Annals of Applied Soil Research 41(2). Invented; do not swap in a real paper.
- Plans: Reader $0 (20 papers), Scholar $12 a month (unlimited papers, BibTeX export), Lab $29 per seat a
  month (shared library, comments).
- Two reader notes set as block quotations with a citation-style credit: Teodora Vance, PhD candidate, soil
  microbiology; Kofi Brennan, policy analyst.

**Signature and hero artifact.** The citation is the design. The hero artifact is a sheet of the sample paper
(`#FFFDF7` on the paper ground) with three highlighted passages, one per marker: the claim ("Winter rye cut
nitrate leaching by 38% against bare fallow"), the method ("randomised blocks, 4 replicates, 16 lysimeter
plots, 2019 to 2023"), the caveat ("one soil type; the dry 2022 season leached little in any plot"). Beside it
an evidence table lists the three passages with page and paragraph. Each highlight and its row are one linked
pair.

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Paper, page ground | `#F4EEE1` | |
| Sheet, raised surface | `#FFFDF7` | |
| Ink, text and primary button | `#1B1814` | 15.3:1 on paper, 17.4:1 on sheet |
| Muted text | `#665E52` | 5.5:1 on paper, 6.3:1 on sheet |
| Hairline | `#CFC4AE` | decorative rules only |
| Field border | `#8C8271` | 3.3:1 on paper |
| Rubric: links, note numbers, focus ring | `#A82A1B` | 6.0:1 on paper, 6.9:1 on sheet |
| Marker yellow, claim | `#FFE14D` | ink on it 13.6:1 |
| Marker blue, method | `#B5DBFF` | ink on it 12.3:1 |
| Marker pink, caveat | `#FFBDCB` | ink on it 11.3:1 |

The markers are the only bright colour, they always sit under ink text, and each keeps its one meaning.

**Typography.** Newsreader for display and body (variable, optical size 6 to 72, weights 300 to 700, true
italics). Instrument Sans 500 and 600 for buttons, table headers and form labels only.
`family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=Instrument+Sans:wdth,wght@75..100,400..700`
- H1 clamp(44px, 6vw, 84px), line 1.02, weight 400, tracking -0.02em. H2 40/1.1. H3 26/1.2.
- Body 19/1.6 at weight 400, measure 62ch. Margin notes 15/1.45 italic. Labels 13/1.2 Instrument Sans 600.
- Gesture: the marker stroke under running text, rubric superscript numbers, and italics used the way a book
  uses them (titles, the wordmark, notes), never for whole headings.
- Fallbacks: `Newsreader, "Iowan Old Style", Georgia, serif` and `"Instrument Sans", "Helvetica Neue", sans-serif`.

**Layout.** 12 columns, 1120px max, 24px gutters. Text runs in columns 2 to 8; the margin (columns 9 to 12)
holds the notes, level with the line they annotate. Vertical rhythm on an 8px base with 96 to 128px between
sections. Order: header, hero with the sheet, "How it reads" (one annotated paragraph whose margin is the
legend of the three markers, not three cards), the worked example, "What it will not do" (a plain list: does
not browse the web, does not answer without a passage, does not train on your library), reader notes, plans
as a ruled table, FAQ, and a footer titled "References" that gathers the page's numbered notes.
At 360px the margin folds away: each note sits under its paragraph with a 2px rubric rule on the left, the
evidence table goes under the sheet, and the highlights stay.

**Imagery.** No illustration. The sheet, the evidence table and the notes are the imagery, all in HTML.

**Interaction and motion.**
1. Linked evidence: hovering or focusing a highlight outlines its table row and the reverse; click or Enter
   pins the pair.
2. Worked example: three questions as a radio list ("What was the effect size?", "How was it measured?",
   "What would weaken this result?"). The answer types out at about 30 characters a second with numbered
   citations; each citation scrolls the sheet to its passage and pulses the marker once. A fourth option, "What
   did it cost per hectare?", returns "Not found in your sources."
3. FAQ with `details` and `summary`.
Motion character: a marker being drawn. Strokes sweep left to right in 500 ms, 120 ms apart, once, on load.
Reduced motion: strokes are already drawn and answers appear whole.

**Icons.** None. Typographic marks only: superscript figures, the pilcrow, the section sign, arrows.

**Anti-goals.** No chat bubbles or prompt box as the hero. No sparkle. No dark variant. No parchment texture,
drop caps or ornaments that would turn it into a vintage skin. No fourth marker colour.

**Against the research.** This is its "Paper and ink" direction, narrowed to one conceit. Its dark "Instrument
panel" was passed over because a running log is Platen's hero, and its bookkeeping product (Tallybook) because
ledgers and receipts belong to Sundry.

### 2.2 `devtool-api-landing`: Platen

**Concept.** A background job and cron API whose landing page is its own manual page, printed on greenbar
paper.

**Brand and content.** Platen: durable background jobs and cron over HTTP. Audience: backend developers.
Prices in USD. The page is headed and footed like a manual: `PLATEN(1)    Platen Manual    PLATEN(1)` and
`Platen 2.4.0    2026-12-03    PLATEN(1)`.
- NAME: `platen - background jobs that finish`. This line is the H1.
- SYNOPSIS: the install command and `platen.enqueue(name, payload, [options])`.
- DESCRIPTION: three short paragraphs and an ASCII diagram (your app, Platen, your endpoint, the retry loop).
- EXAMPLES, OPTIONS (retries up to 25 with backoff, delay, cron, idempotency key), LIMITS (payload 256 KB,
  run time 15 min on Hobby and 6 h on Team, cron resolution 1 minute), PRICING, SEE ALSO, BUGS.
- PRICING as an aligned text table: Hobby $0 (10,000 runs a month, 3 days of logs), Team $25 a month (500,000
  runs, then $1 per 25,000, 30 days of logs), Scale from $250 a month (10 million runs, 90 days, SSO).
- BUGS is honest and short: "Cron schedules are evaluated in UTC only. Named time zones are planned."
- Actions, in brackets: `[ Get an API key ]` (reverse video) and `[ Read the docs ]`.

**Signature and hero artifact.** Structure is the signature: section names in capitals at the left edge, bodies
indented 8 characters, everything on one character grid. The hero artifact is a strip of greenbar printout
(alternating bands, a column of feed holes down each side) that shows one job run:

```
14:02:07.118  enqueue    send-invoice  job_01JF7K2M9Q
14:02:07.131  attempt 1  POST /hooks/invoice  503  2,004 ms
14:02:09.135  retry      backoff 8 s  (1 of 25)
14:02:17.135  attempt 2  POST /hooks/invoice  200  412 ms
14:02:17.547  done       1 retry, 10.4 s
```

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Paper, page ground | `#F7F8F3` | |
| Ink, text, reverse-video fill | `#101410` | 17.4:1 on paper, 15.0:1 on band |
| Muted text | `#566056` | 6.1:1 on paper; on the band use `#4A554A`, 6.3:1 |
| Greenbar band | `#DCEBD9` | alternate rows of the printout and of tables |
| Rule | `#C9CEC4` | decorative; controls use the ink for borders |
| Feed holes | `#8D968B` | decorative |
| Link, focus ring | `#1A3FD0` | 7.4:1 on paper, 6.4:1 on band; always underlined |
| Status ok | `#1B6E2D` | 5.9:1 on paper; on the band `#176227`, 6.0:1 |
| Status fail | `#B42318` | 6.2:1 on paper; on the band `#A51F15`, 6.0:1 |
| Status warn | `#8A5A00` | 5.6:1 on paper; on the band `#7A4F00`, 5.8:1 |

Status colours tint the status word only (`200`, `503`, `retry`), never a whole line or a background.

**Typography.** IBM Plex Mono and nothing else (400, 500, 700, italic 400).
`family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,700;1,400`
- Base 16px/1.5 (14px/1.5 below 480px). Sizes are whole multiples of the base only: 1x for everything, 2x
  for the page footer call to action, 3x for the NAME line. Whole multiples keep every glyph on the grid.
- Hierarchy comes from weight, capitals, underline, reverse video and indentation, never from a new size.
- Gesture: reverse video for the one primary action and for the selected tab.
- Fallback: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace`.

**Layout.** Two tracks measured in characters: an 80ch manual column and a 44ch side column, 4ch apart
(about 1230px at 16px). In the first viewport the side column holds the printout, fed in from the top edge.
Below it the side column holds a sticky index of the section names. Line height is the only vertical unit:
one blank line between paragraphs, two before a section. Section order is the manual order listed above.
At 360px: one column of about 40ch, body indent drops from 8ch to 2ch, every `pre` scrolls inside itself with
a visible "scroll" hint, the diagram switches to a narrow vertical variant, and the printout sits under the
SYNOPSIS at full width.

**Imagery.** The printout, the ASCII diagram and the tables. Diagrams use only `+`, `-`, `|`, `>` and letters
so they stay aligned in any fallback font.

**Interaction and motion.**
1. EXAMPLES has tabs for TypeScript, Python, Go, Ruby and cURL, each written the way that language is really
   written, with arrow-key tab navigation.
2. `[ Run a job ]` prints a new run onto the printout line by line and feeds the paper up one line per step.
   Runs alternate between a clean success and one retry; the job id changes each time.
3. Copy buttons on every code block, plus `[ Copy setup prompt ]`, which copies a ready instruction for a
   coding agent. Each confirms with the word "copied" in an `aria-live` region.
Motion character: a line printer. Changes happen in steps (`steps()` timing, 120 ms a line), never eased.
Reduced motion: all lines of a run appear at once.

**Icons.** None. ASCII marks only: `->`, `[x]`, `*`, `#`.

**Anti-goals.** No dark terminal, no window dots, no neon green, no blinking prompt as the hero, no typing
headline. No scanlines, pixel fonts or other retro costume: this is a plain document, not a CRT. The band is
the only decoration.

**Against the research.** This is its "Terminal-native documentation" direction, given one specific form.
The paper is cool rather than warm because Ibid owns warm paper, and the names Tern and Spool were dropped
for collisions.

### 2.3 `analytics-dashboard`: Standfirst

**Concept.** An analytics dashboard edited like a front page: the title of the screen is what happened this
period, and every chart carries a headline that states its finding.

**Brand and content.** Standfirst is the analytics product; the workspace shown is Ferngrid (scheduling and
invoicing for physiotherapy clinics). Use the Ferngrid data set in `2026-12-references-dashboards.md`, part 1,
section 9, exactly: it is reconciled. Period: last 30 days, 4 November to 3 December 2026, against 5 October
to 3 November. Three changes to that data, to keep real company names out:
- Sources become channels: Organic search 21,680, Direct 14,250, Launch listing 7,430, AI assistants 4,340,
  Social 3,720, Email newsletter 2,480, Other (38 sources) 8,040. Total 61,940.
- The launch is "Launch, Tue 17 Nov". The dip is "Holiday, 26 to 27 Nov".
- The workspace is shown as "Ferngrid", with no domain.
Headlines to use:
- Page: "Launch week doubled trials. The new cohort is leaving faster." Deck: "Visits are up 9.8% on the
  previous 30 days and trial signups up 18.6%. One week in, the launch cohort keeps 48% of its trials, against
  61 to 66% for the cohorts around it."
- Visits: "Visits peaked at 5,860 on launch day and settled about a tenth higher."
- Sources: "Organic search still brings one visit in three."
- Funnel: "Three in four visitors never see the pricing page."
- Retention: "The launch cohort is twice the size and keeps 48% after a week."
- Pages: "One blog guide draws more visitors than any feature page."

**Signature and hero artifact.** Findings before figures. The hero artifact is the top of the screen read as a
front page: masthead, the page headline at display size with its deck, a ruled strip of six figures, then the
lead chart with an annotation flag on 17 November. No cards anywhere: sections are separated by rules in three
weights (3px under the masthead, 2px ink above each section, 1px hairline between rows).

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Page ground | `#FFFFFF` | |
| Band: table header, selected row | `#F3F3EF` | |
| Ink: text, axes, rules | `#111111` | 18.9:1 on white |
| Muted text | `#5F5F5A` | 6.4:1 on white, 5.8:1 on band |
| Hairline | `#D6D6D0` | decorative |
| Control border, context series | `#8A8A83` | 3.5:1 on white |
| Previous period, dashed line | `#77776F` | 4.5:1 on white |
| Lead: the series the headline is about, links, focus | `#BE1E6E` | 5.8:1 on white; white on it 5.8:1 |
| Ramp for the retention grid | `#FBE6EF` `#F2B8D2` `#E284B0` `#D04C8E` `#BE1E6E` | ink text on steps 1 to 4 (4.6:1 at step 4), white on step 5 |
| Good | `#17734A` | 5.9:1 on white |
| Bad | `#B3261E` | 6.5:1 on white |

One hue. In each chart the series the headline talks about is magenta and everything else is grey. A second
hue never appears. Good and bad colour only the delta text, and always come with a sign and a triangle glyph.

**Typography.** Schibsted Grotesk only (400, 500, 700, 800). It has tabular figures.
`family=Schibsted+Grotesk:wght@400..900`
- Page headline clamp(32px, 4.2vw, 60px), line 1.02, weight 800, tracking -0.02em. Deck 20/1.4 at 400.
- Chart headlines 20/1.2 at 700. KPI values 32/1 at 800, proportional figures. Body and tables 13/1.4.
- Kickers above chart headlines: 11px, 700, capitals, tracking 0.06em, in ink ("TRAFFIC", "RETENTION").
- Axis and table figures: 12 to 13px with `tabular-nums`.
- Fallback: `"Schibsted Grotesk", "Helvetica Neue", Arial, sans-serif`.

**Layout.** No sidebar. A 56px masthead: wordmark, workspace name, the period as plain text, "37 online",
and an export button that downloads the Top pages table as CSV. Under it, in-page links to the sections (Traffic, Sources, Funnel, Retention, Pages).
12 columns, 1320px max, 24px gutters, 32px table rows. Order: masthead; page headline and deck; KPI strip
(six columns divided by hairlines: label, value, delta, previous value, an 80x24 sparkline); lead chart in 8
columns with Sources as labelled horizontal bars in the other 4; Funnel as stepped horizontal bars beside the
Retention grid; Top pages table (8 columns) beside Countries and Devices, each a single stacked bar with
direct labels; Events table and the revenue summary; footer.
At 360px: the KPI strip becomes 2 by 3 with hairlines; charts go full width and keep their headlines; the
retention grid and the tables scroll inside their own box with a sticky first column.

**Imagery.** Charts only, as inline SVG generated by the page's script from data arrays. Straight segments,
never splines. Horizontal hairline gridlines only, value labels sitting on them inside the plot, dates every
seventh day, series labelled at their right end instead of a legend. The partial last day is dashed. Load the
`dataviz` skill before drawing.

**Interaction and motion.**
1. Lead chart: a zoom control (7, 14, 30 days) that belongs to the chart; a "Compare with previous period"
   toggle that adds the dashed series (invent 30 daily values that sum to 56,410); a crosshair that follows
   the pointer and the arrow keys, with date and values in a fixed readout line above the plot, not in a
   floating card.
2. Top pages table sorts by visitors, pageviews or share, with `aria-sort`.
3. Retention grid: hovering or focusing a cell marks its row and column and reads out, for example,
   "16 Nov cohort, week 1: 48% of 498".
Motion character: print, then stillness. Lines draw once in 600 ms on load and after a zoom; nothing else
moves. Reduced motion: charts appear drawn.

**Icons.** Radix Icons (MIT), because it is drawn on a 15px grid and stays crisp at this density. About six:
calendar, chevron down, download, sort caret, info, external link.

**Anti-goals.** No KPI cards, no tinted icon squares, no donut or pie, no gradient fills, no sidebar, no dark
variant, no categorical rainbow. No serif masthead and no salmon ground: either would read as the dress of a
real newspaper.

**Against the research.** None of its three directions is used. "Almanac" is serif on cream, which Ibid
owns; "Night Shift" is dark and cool, the default look of this genre; "Treasury" is soft cards, which the
existing admin theme already is.

### 2.4 `crm-dashboard`: Bellows

**Concept.** A pipeline board where attention is heat: deals you touched today glow, and neglected ones cool
towards the dark until someone warms them again.

**Brand and content.** Bellows is the CRM; the workspace is Wrenfield Telemetry (cold-chain sensors). Use the
Wrenfield data set in `2026-12-references-dashboards.md`, part 2, section 9, with two renames: "Marrow & Pike
Provisions" becomes "Harrow & Pike Provisions" (too close to Morrow Inventory) and "Vellum Clinical Labs"
becomes "Vesper Clinical Labs". Today is Thu 3 Dec 2026, Q4 week 10 of 13. Heat comes from the last touch:

| Heat | Rule | Deals today |
|---|---|---|
| Hot | touched today | Harrow & Pike (40m), Saltmarsh (3h), Copperleaf (6h) |
| Warm | 1 day | Kellerby, Vesper |
| Tepid | 2 to 3 days | Brackwater |
| Cool | 4 to 6 days | Ashgrove |
| Cold | 7 days or more | Fennick (9 days, past the 7-day limit) |

Forecast strip: won $182,000 plus weighted $175,720 gives $357,720 against a $380,000 target: 94%, a gap of
$22,280.

**Signature and hero artifact.** Stage is position, heat is colour, and nothing else gets a colour. The hero
artifact is the board itself: five columns (Discovery, Site survey, Pilot, Proposal, Negotiation) of rounded
cards whose surface and left bar run from ember to slate, so the eye lands first on what is alive and then on
the one card going dark. Push the difference harder than feels safe: a hot card and a cold card should be
tellable apart in a 300px thumbnail.

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Page ground | `#151210` | |
| Column, drawer, panels | `#1C1815` | |
| Hairline | `#3A312A` | decorative |
| Control border | `#7A6D62` | 3.5:1 on column |
| Ink | `#F4EDE4` | 16.1:1 on ground, 15.2:1 on column |
| Muted text | `#B3A79A` | 7.9:1 on ground, 7.5:1 on column |
| Faint text (timestamps) | `#8F8478` | 5.1:1 on ground, 4.8:1 on column |
| Ember: primary button, focus ring, hot | `#FF7A2F` | 7.2:1 on ground; text on it `#1E0E04`, 7.2:1 |
| Heat bars, hot to cold | `#FF7A2F` `#F2A65A` `#B9AA98` `#8FA3BF` `#7F9BD1` | each 5.5:1 or more on its card |
| Card surfaces, hot to cold | `#3A2418` `#30231A` `#262019` `#1F1E20` `#1A1B1F` | |
| Card text, hot to cold | `#F4EDE4` `#F4EDE4` `#E6DED4` `#D5D3D6` `#B9BCC6` | 9:1 or more on its card |
| Won | `#7FD6A2` | 10.7:1 on ground |
| Lost, overdue | `#F08A7B` | 7.7:1 on ground |

Cold is slate blue, not red. Red-coral is kept for lost deals and overdue tasks. Heat is never colour alone:
every card also prints its last touch ("9d ago").

**Typography.** Bricolage Grotesque for titles and money (variable: optical size, width 75 to 100, weight).
Figtree for everything else. Both have tabular figures.
`family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Figtree:wght@400..700`
- Forecast figure 44/1 at 800, width 80. Page title 28/1.1 at 700. Column sums 18/1.2 at 600, width 85.
- Card: company 15/1.3 Figtree 600, scope 13/1.4 at 400, amount 18/1 Bricolage 600.
- Body 14/1.45 Figtree. Chips and timestamps 12/1.2 at 500.
- Gesture: money set in condensed Bricolage with the currency sign at 60% size, raised to the cap height.
- Fallbacks: `"Bricolage Grotesque", "Arial Narrow", sans-serif` and `Figtree, "Segoe UI", sans-serif`.

**Layout.** A 56px icon rail on the left (Home, Deals, Contacts, Tasks, Reports), then the page. Top bar:
workspace, the date line, owner chips, a Board and Table switch, and "+ Deal", which opens a short form and
adds the card to Discovery as hot. Under it the forecast strip: one
long rounded bar split into won, weighted and gap. Then the board in five equal columns, each headed by its
name, count, sum and weighted sum, with a 320px "Going cold" panel on the right (cold and cool deals, then
tasks due). Won deals sit in a collapsed pill above the board ("Won this quarter: 4, $182,000"). Radii: 20px
columns and panels, 14px cards, pills for chips, avatars and buttons. 8px grid, 12px between cards.
At 360px: the rail becomes a bottom tab bar; columns become a horizontal snap scroller, one column of 86vw at
a time, with stage tabs above; the forecast strip stacks its three numbers; the drawer becomes a full sheet.

**Imagery.** No illustration and no photos. People are initials in pills. The forecast bar and a 12-week
sparkline of touches in the drawer are the only charts.

**Interaction and motion.**
1. Move a deal: drag between columns, or use the card's "Move to" menu from the keyboard. Column sums,
   weighted sums and the forecast strip recalculate.
2. Log a touch: in the drawer or on the "Going cold" list. The card warms from its current heat to hot over
   900 ms with one soft glow, its stamp becomes "just now", and it leaves the cold list.
3. Owner chips filter the board; the switch swaps the board for a table of the same deals.
Motion character: warm and soft, 200 to 300 ms, ease-out. Hot cards carry a still glow (a 1px ember inner
line and a faint outer bloom). Nothing pulses on its own. Reduced motion: state changes are instant.

**Icons.** Phosphor, regular weight (MIT). Its round, warm drawing suits the soft shapes. About twelve.

**Anti-goals.** No blue-black or violet dark mode, no neon, no glass. No stage colours, no rainbow column
headers. No confetti on a win. No photos for avatars. No red for cold.

**Against the research.** It borrows the typeface of "Field Office" and the darkness of "Night Desk", then
replaces both of their stage-colour schemes with heat, because stage is already shown by position.

### 2.5 `developer-portfolio`: Juno Halvard

**Concept.** A design engineer's portfolio on one field of cobalt, where the name is set in a variable-width
typeface that stretches towards the pointer, and the projects run live in the page.

**Brand and content.** Juno Halvard, design engineer, Bergen. They build the small parts of interfaces.
- Name as H1: "Juno Halvard", on two lines.
- Intro: "I design and build interface details: the 200 milliseconds between a tap and a result."
- Status line: "Design engineer in Bergen. Free for new work from February 2027."
- Three projects with live demos: Plumb (a baseline-grid overlay for the browser, 2026), Skerry (a toast
  library in 2.1 kB, 2025), Tidemark (a drag-to-reorder list that works from the keyboard, 2025).
- Three more as plain rows: Lodestar (a command menu), Gimbal (a number scrubber input), Morse (a set of
  haptic patterns for the web).
- Past roles: design engineer at Kittiwake Maps, 2023 to 2026; interface developer at Ostler & Reed, 2020 to
  2023.
- Contact: `hello@junohalvard.example`, set large.

**Signature and hero artifact.** The hero artifact is the name. "JUNO" and "HALVARD" fill the full width on
two lines: at rest the short word is set wide and the long word narrow, so both lines end flush. As the
pointer moves, each letter's width axis follows it (near letters widen towards 150, far ones narrow towards
50) while the line stays inside the page. The second half of the signature is the field: three modes
(Cobalt, Paper, Carbon) that rearrange the same few colours, so the page has no accent colour at all.

**Palette (measured).**

| Role | Cobalt (default) | Paper | Carbon |
|---|---|---|---|
| Field | `#1F35E0` | `#F7F4EC` | `#0E0F14` |
| Ink | `#F7F4EC`, 7.2:1 | `#1F35E0`, 7.2:1 | `#F7F4EC`, 17.4:1 |
| Muted text | `#C9D0FF`, 5.3:1 | `#565B70`, 6.1:1 | `#A3A7B8`, 8.0:1 |
| Rule, control border | `#8C99F2`, 3.0:1 | `#1F35E0` | `#8E9BFF`, 7.6:1 |
| Inverse panel (demos) | paper with cobalt ink | cobalt with paper ink | `#11131F` with `#8E9BFF` ink |

Body text on the Paper field may use `#11131F` (16.8:1) for long passages. The focus ring is the ink of the
current mode. The rule colour on cobalt sits exactly at 3:1, so never use it for text.

**Typography.** Anybody for the name and project names (variable: width 50 to 150, weight 100 to 900).
Geist for all running text. No monospace anywhere.
`family=Anybody:wdth,wght@50..150,100..900&family=Geist:wght@300..700`
- Name: clamp(72px, 17vw, 260px), line 0.82, weight 800; width set per line so both lines fill the measure.
- Project names: clamp(32px, 4.5vw, 64px), weight 700, width 100, widening to 130 on hover or focus.
- Intro 22/1.4 Geist 400. Body 17/1.55. Small 14/1.4 at 500. Index numbers in Geist with `tabular-nums`.
- Gesture: width as emphasis. Nothing is made bold or coloured to stand out; it is made wider.
- Fallbacks: `Anybody, "Arial Black", Impact, sans-serif` and `Geist, "Helvetica Neue", Arial, sans-serif`.

**Layout.** Full bleed, 12 columns, 32px side margins (16px at 360px), no max width on the name. Shapes are
extremes only: 0px rectangles, 2px full-width rules, and true circles (mode switch, status dot). Order: a top
line with the name small, in-page links and the three-dot mode switch; the name; intro and status; Work, as
full-width rows between rules (index, name, one line, year, role) with a demo region under each of the first
three; the three plain rows; About in two short paragraphs with the roles list; Contact with the address in
Anybody; a one-line footer.
At 360px the name still fills the width on two lines (about 72px), rows stack to name, line, year, and each
demo sits full width under its row.

**Imagery.** None. The demos are the screenshots. No project thumbnails, no device frames.

**Interaction and motion.**
1. The name: width per letter follows the pointer, eased over 200 ms, set through `font-variation-settings`
   on per-letter spans (the visible text stays one accessible name). On touch devices a single slow wave runs
   through the letters on load and then rests.
2. Field mode: a radio group of three dots switches Cobalt, Paper and Carbon. Default is Cobalt on every load.
3. Live demos: Plumb toggles an 8px baseline grid over the whole page (button, and the G key); Skerry fires
   stacked, dismissable toasts in an `aria-live` region; Tidemark reorders a five-item list by drag or with
   move up and move down buttons.
Motion character: elastic but short, like type being pulled. Reduced motion: the name rests in its justified
state, toasts appear without sliding, mode changes are instant.

**Icons.** None. Arrows are typographic, the mode switch is three circles.

**Anti-goals.** No dark terminal look, no monospace, no "Hi, I'm Juno" with a wave, no skill bars, no grid of
technology logos, no contribution graph, no project cards with screenshots, no cursor-following blob. Do not
reproduce the devices the research lists under "avoid reproducing" (a disc with a ruler, a fixed left column
beside a scrolling right one).

**Against the research.** This is its "Colour field" direction with three changes: cobalt instead of acid
yellow (yellow belongs to Sundry here, and yellow with a disc is one reference's look), type instead of a
geometric shape as the reactive object, and no mono for metadata, because Platen and Calque use mono.

### 2.6 `fashion-storefront`: Calque

**Concept.** A clothing label that shows its garments the way a pattern room does: as technical flats with
measurements, fabric codes and cloth swatches, on studio grey.

**Brand and content.** Calque, a small label in Antwerp. Prices in EUR. Season line: "AW26, Drop 03: Outer
layers. Six pieces, cut in Antwerp." Six garments, each with a code, a fabric and colourways:

| Code | Garment | Fabric | Price | Colourways |
|---|---|---|---|---|
| CQ-0412 | Atelier coat | WO-214, boiled wool, 420 g | EUR 640 | kelp, slate, ink navy |
| CQ-0397 | Work jacket | CO-140, cotton moleskin, 340 g | EUR 380 | rust, ink navy |
| CQ-0388 | Field overshirt | CO-118, cotton ripstop, 210 g | EUR 245 | rust, oat, kelp |
| CQ-0509 | Rib knit | ME-032, merino, 7 gauge | EUR 210 | oat, slate |
| CQ-0271 | Pleated trouser | WO-090, wool twill, 310 g | EUR 290 | slate, ink navy |
| CQ-0155 | Poplin shirt | CO-060, cotton poplin, 120 g | EUR 165 | oat, slate |

Sizes run 1 to 5, with a size chart in centimetres (chest, shoulder, sleeve, length). Service line: "Free
returns within 30 days in the EU."

**Signature and hero artifact.** The tech pack is the lookbook. The hero artifact is a large front flat of the
Atelier coat, drawn in fine ink line and filled with its cloth colour, with dimension lines ("Back length
112 cm", "Chest 61 cm", "Sleeve 66 cm"), a fabric code label and a row of swatch chips. The only colour on the
whole page is cloth: there is no brand colour, and buttons are ink.

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Studio, page ground | `#EDEBE6` | |
| Tile, product ground | `#E2DFD8` | |
| Paper: drawer, tables, inputs | `#F8F7F3` | |
| Ink: text, lines, buttons | `#151515` | 15.3:1 on studio, 13.7:1 on tile |
| Muted text | `#5C5953` | 5.9:1 on studio; on tile use `#57544E`, 5.7:1 |
| Hairline | `#BDB9AF` | decorative |
| Field border | `#7A766F` | 3.4:1 on tile |
| Cloth: kelp | `#4E5B3C` | paper text on it 6.8:1 |
| Cloth: rust | `#A4532B` | paper text on it 5.1:1 |
| Cloth: slate | `#56606C` | paper text on it 6.0:1 |
| Cloth: ink navy | `#1E2433` | paper text on it 14.5:1 |
| Cloth: oat | `#CDBE9F` | ink text on it 10.0:1; give oat fills an ink outline, it is close to the tile |

Cloth colours are fills for garments and swatches. They are never used for text, links or buttons.

**Typography.** Archivo for everything except spec labels (variable: width 62 to 125, weight 100 to 900).
Chivo Mono for codes, measurements and prices in spec position.
`family=Archivo:wdth,wght@62..125,300..800&family=Chivo+Mono:wght@300..600`
- Wordmark and headings: capitals, width 125, weight 500, tracking 0.10em. Season title clamp(32px, 4.4vw,
  64px), line 1.05. Section headings 22/1.2. Product names 14/1.3, width 110, tracking 0.06em.
- Body 16/1.5, width 100, weight 400, sentence case, no tracking.
- Spec labels: Chivo Mono 11 to 12px, capitals, tracking 0.04em ("WO-214 / 420 G", "112 CM").
- Gesture: wide, evenly spaced capitals that sit like a woven label. Captions stay on one line and one
  weight; do not stack a bold line over a light, offset one (the research flags that as a reference's layout).
- Fallbacks: `Archivo, "Helvetica Neue", Arial, sans-serif` and `"Chivo Mono", ui-monospace, Menlo, monospace`.

**Layout.** 12 columns, 1360px max, 16px gutters, 0px radii, 1px ink lines. Order: service line; navigation
with the wordmark centred (Shop, Drops, Atelier on the left; search, account, bag on the right); hero, with
the season title in 5 columns and the coat flat in 7; the drop as a grid of six tiles on 4 columns, the coat
tile spanning 2 by 2; the fabric library, five cloth cards with code, composition and weight, their weave
suggested by a CSS line pattern; "How it is cut", one paragraph beside the size chart; a note from the atelier
with a newsletter field; a ruled footer.
At 360px: the grid is 2 columns and the coat tile spans both; the hero stacks, title above flat; the flat
keeps three dimensions and drops the rest; the size chart scrolls inside its box.

**Imagery.** Six garment flats as inline SVG, front view. Rules that make them look drawn by one hand: a
400x500 viewBox; draw the left half and mirror it; outline 1.25, seams 0.75 solid, stitching 0.75 dashed
`3 2`; fill `var(--cloth)`; five to eight construction details each (collar, placket, pockets, cuffs, darts,
vent); dimension lines with tick ends and mono labels. No bodies, no faces, no hangers.

**Interaction and motion.**
1. Colourways: a swatch on a tile sets that garment's `--cloth`, its fabric line and the swatch name; hover
   previews, click keeps.
2. Spec view: one switch in the header shows or hides dimension lines and stitching on every flat at once.
   The default is on.
3. Bag: pick a size, "Add to bag", and a drawer opens with line items, quantity steppers, remove, and a
   subtotal in EUR. The bag count in the navigation follows.
Motion character: slow and even. Cloth crossfades in 600 ms, dimension lines draw in 500 ms, the drawer
slides in 300 ms. Reduced motion: all three are instant.

**Icons.** Iconoir (MIT) at stroke 1, the thinnest of the open sets and the nearest to the drawing line.
About eight: search, user, bag, plus, minus, close, arrow right, ruler.

**Anti-goals.** No beige with a didone ("quiet luxury" by default). No grey photo placeholders, no lifestyle
carousel, no sale stickers, countdowns or star ratings. No fashion-figure sketches. No rounded cards. No
second typeface for "elegance".

**Against the research.** This is its "Tech-pack atelier" direction, with wide Archivo capitals instead of a
neutral grotesk (so the type has a voice of its own) and cool stone instead of warm white (Ibid is the warm
paper). The name MERROW was dropped for its closeness to Morrow Inventory.

### 2.7 `design-agency-site`: Fair Copy

**Concept.** A design studio's site on a black stage, where the headline is a sentence you can rewrite to
filter the work, and each project is a flat two-colour plate that floods the page with its colour.

**Brand and content.** Fair Copy, a studio of nine in Glasgow, founded 2014, working on identities, books and
signs. Partners: Ottoline Reyes (new business) and Sem Adeyemi (design). Six projects:

| Client | Work | Group | Year | Plate ground and ink |
|---|---|---|---|---|
| Low Hum Festival | identity | culture | 2026 | vermilion `#E8432A`, ink `#1A0A06`, cream `#FFF3E0` |
| Museum of Weights & Measures | signs | culture | 2025 | ochre `#E3A72B`, black `#151515` |
| Lantern Slide Books | books | culture | 2025 | lilac `#CBBBF3`, oxblood `#4E141D` |
| Port Ellery Ferries | signs | travel | 2024 | sky `#8CCBF2`, navy `#10204A` |
| Tin & Leaf Tea | identity | commerce | 2024 | forest `#14493A`, pink `#F7BFD0` |
| Common Ground Credit Union | identity | commerce | 2023 | navy `#172A4D`, mint `#C4EAD6` |

Recognition uses invented names only ("Northern Type Annual 2025, shortlist"; "Signage Review 2024, public
wayfinding"). Contact: `hello@fair-copy.example`.

**Signature and hero artifact.** The H1 is the filter. It reads "We design *things* for *people*." The two
italic words are controls: the first steps through things, identities, books, signs; the second through
people, museums and festivals (culture), ferries (travel), shops and banks (commerce). The plate wall under
it answers at once, and a count line says how many projects match. A combination with no project is an honest
empty state: "Books for ferries: not yet. We would like to." The hero artifact is the sentence with the top
edge of the plate wall rising into the first screen.

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Stage, page ground | `#0D0D0D` | |
| Surface: case panel, inputs | `#171717` | |
| Ink | `#F2EFE9` | 16.9:1 on stage, 15.6:1 on surface |
| Muted text | `#A6A29A` | 7.6:1 on stage, 7.1:1 on surface |
| Hairline | `#333333` | decorative |
| Control border | `#77736C` | 4.1:1 on stage |
| Plate pairs | see the table above | ink on ground: 4.8:1 vermilion, 8.6:1 ochre, 8.3:1 lilac, 9.0:1 sky, 6.5:1 forest, 10.9:1 navy |

The stage has no colour of its own. On the vermilion plate, cream is for lettering of 24px and up only
(3.6:1); small text there uses the ink. When the page floods, all stage text takes the plate's ink at full
strength: there is no muted grey on a coloured ground.

**Typography.** Bodoni Moda for the sentence and all display lines (variable: optical size 6 to 96, weight
400 to 900, true italics). Hanken Grotesk for text and captions. Hanken has no tabular figures; this theme has
no figure columns, keep it that way.
`family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Hanken+Grotesk:wght@400..600`
- H1 clamp(48px, 8vw, 132px), line 0.95, weight 500, tracking -0.01em; the control words in italic with a
  1px underline set 0.08em below the baseline.
- Studio statement 36/1.2 at 400. Case titles 28/1.15. Captions 13/1.4 Hanken 500. Body 17/1.55 Hanken 400.
- Gesture: roman and italic of a high-contrast didone side by side in one sentence, the italic always
  meaning "you can change this".
- Fallbacks: `"Bodoni Moda", Didot, "Bodoni 72", Georgia, serif` and `"Hanken Grotesk", "Helvetica Neue", sans-serif`.

**Layout.** 12 columns, 1440px max, 24px gutters, 0px radii. Large, uneven spacing: 160px above the wall,
240px before the studio statement. Order: a top line (wordmark in italic, Work, Studio, Contact); the
sentence and the count; the plate wall, six plates of mixed proportion (4:5, 1:1, 3:2) on a 3-column grid
with staggered tops; the case panel, which opens under the chosen plate's row; the studio statement with
facts; the client line as a marquee; recognition as a ruled list; contact with a large "Say hello" and the
two partners; footer.
At 360px the sentence wraps to four lines and stays a control; plates go to one column at their own
proportions; the case panel opens directly under its plate; the marquee becomes a wrapped list.

**Imagery.** Six plates as inline SVG, each a single flat artefact in its two or three colours: a festival
poster built from concentric sound rings, a tea tin label, a ferry deck sign with pictograms, a museum ticket
with a balance diagram, three book spines and a cover, a savings passbook. Lettering on the plates is real
text in Bodoni Moda or Hanken, not outlines. No mockups on walls, no device frames, no gradients.

**Interaction and motion.**
1. The sentence: each italic word is a button that steps to its next option (arrow keys step both ways); a
   plain pair of labelled selects under the count line offers the same filter for anyone who misses it. The
   count is announced through `aria-live`.
2. Flood: hovering, focusing or opening a plate sets the stage to the plate's ground and its ink in 450 ms;
   leaving returns to black. Other plates gain a 1px outline in the current ink so none dissolves.
3. Case panel: click or Enter opens a panel with three lines of description, the deliverables and a second
   artefact; Escape closes it and returns focus to the plate.
The client marquee moves at a constant slow rate with a visible pause button and stops on hover and focus.
Motion character: stage lighting, slow and total. Reduced motion: colours switch at once and the marquee is a
static list.

**Icons.** None. Arrows are typographic; the pause control is two drawn bars.

**Anti-goals.** No giant studio wordmark as the hero (Juno Halvard already makes a name the hero, and the
research flags that treatment as one studio's). No grey image placeholders, no hover-play video tiles, no
custom cursor, no smooth-scroll hijacking, no preloader, no real award names.

**Against the research.** This is its "Colour-field monograph" direction with the sentence-builder it
mentions made the headline. The fields are plates on a black stage rather than full-bleed sections that change
on scroll, so the colour arrives by the reader's choice, and the serif is a didone rather than the softer
serifs it suggests, to keep it far from Ibid.

### 2.8 `pricing-page`: Sundry

**Concept.** A pricing page for shop software where the price is not a grid of cards but a till receipt that
prints your quote as you choose.

**Brand and content.** Sundry: point of sale and stock for independent shops. Prices in USD.

| Plan | Price | For | Card rate |
|---|---|---|---|
| Stall | $0 | 1 register, up to 100 products | 2.9% + 9c |
| Shop | $39 per register a month | unlimited products, stock counts, staff logins | 2.5% + 9c |
| Market | $79 per register a month | several locations, transfers, purchase orders, API | 2.3% + 9c |
| Chain | custom | 10 registers or more | by agreement |

Add-ons per month: Online store $19, Loyalty $12, Extra location $29 each. Yearly billing: "2 months free,
save 17%" (pay for 10 months). Hardware, one-off: card reader $49, receipt printer $179, cash drawer $89.
- H1: "Pricing you could print on a receipt."
- The default quote, which the thumbnail shows: Shop, 2 registers, Online store, billed yearly.

```
SHOP PLAN       2 x $39.00      $78.00
ONLINE STORE                    $19.00
SUBTOTAL                        $97.00
YEARLY, 2 MONTHS FREE          -$16.17
TOTAL PER MONTH                 $80.83
BILLED YEARLY                  $970.00
```

- One shop owner's line, set as a plain quotation: Marguerite Osei, Odd Sock Records.
- FAQ title: "Questions we get at the counter", answered in the first person plural.

**Signature and hero artifact.** The quote is the page. The hero artifact is a white receipt on the yellow
ground, perforated top and bottom, tilted 1.5 degrees: header ("SUNDRY, QUOTE 0412, THU 3 DEC 2026"), the
lines above, a drawn barcode, and the footer "NO CONTRACT. CANCEL ANY TIME." A red stamp, rotated 8 degrees,
marks the recommended plan with an honest reason: "OUR PICK FOR ONE SHOP". The plan controls sit beside the
receipt, not above a row of cards.

**Palette (measured).**

| Role | Hex | Note |
|---|---|---|
| Yellow, page ground | `#F5C63C` | |
| Receipt and sheets | `#FFFEFA` | |
| Ink: text, 2px outlines, buttons | `#17140C` | 11.4:1 on yellow, 18.2:1 on receipt |
| Muted text on yellow | `#4D4212` | 6.2:1 |
| Muted text on receipt | `#5F5A4C` | 6.8:1 |
| Hairline on receipt | `#DDD6C2` | decorative; dotted leaders |
| Control border on receipt | `#8A836F` | 3.7:1 on receipt; on yellow, controls use the ink |
| Stamp red | `#C3311F` | 5.5:1 on receipt; on yellow it is 3.5:1, large marks only |
| Good (savings) | `#1F6B3A` | 6.5:1 on receipt |

Yellow is the ground, never a fill for small things. Depth comes from ink outlines and paper on colour, not
from shadows.

**Typography.** Besley for headlines (a Clarendon, weights 400 to 900). Figtree for text and tables (tabular
figures). Martian Mono, at width 80, for the receipt only.
`family=Besley:ital,wght@0,400..900;1,400..900&family=Figtree:wght@400..700&family=Martian+Mono:wdth,wght@75..112.5,300..700`
- H1 clamp(40px, 5.6vw, 84px), line 0.98, weight 800, tracking -0.01em. H2 36/1.1 at 700.
- Body 17/1.5 Figtree. Table text 15/1.4 with `tabular-nums`. Labels 14/1.2 at 600.
- Receipt: Martian Mono 13/1.6, capitals for item names; the total line 22px at 600.
- Gesture: the fat slab headline against the thin mono receipt, loud next to exact.
- Fallbacks: `Besley, Rockwell, Georgia, serif`; `Figtree, "Segoe UI", sans-serif`; `"Martian Mono", ui-monospace, monospace`.

**Layout.** 12 columns, 1200px max, 24px gutters. Controls have 2px ink outlines and 4px radii; sheets and
the receipt have 0px radii and perforated or torn edges cut with a CSS mask. Order: header (wordmark,
Features, Pricing, Hardware, Sign in); hero, with the H1 and the quote controls in 7 columns and the receipt
in 5; "What each plan includes", a grouped comparison table on a white sheet with a sticky plan header;
hardware as a short ruled list; the owner's line; the FAQ on a second sheet; a closing strip with "Open the
till" and "Print this quote"; footer.
At 360px the receipt goes straight under the H1 with no tilt, the controls follow it, and a bar pinned to the
bottom repeats the total; the comparison table shows one plan at a time behind a plan switch.

**Imagery.** The receipt, the stamp and the barcode, in HTML and inline SVG. No illustrations of shops,
people or devices.

**Interaction and motion.**
1. The quote: a radio list of plans, a registers slider (1 to 10; at 10 the receipt suggests Chain), the
   yearly switch and three add-on checkboxes. The receipt recalculates on every change and is an `aria-live`
   region that announces the new total.
2. The comparison table marks the column of the chosen plan and keeps its header pinned while scrolling.
3. "Print this quote" calls the print dialog with a print stylesheet that prints the receipt alone. The FAQ
   uses `details` and `summary`.
Motion character: a till. Changed lines print in from the top one after another in 80 ms steps and the
digits of the total roll to their new value in 300 ms. Reduced motion: values swap at once.

**Icons.** Tabler (MIT) at stroke 2, to match the 2px outlines. About eight: check, x, minus, plus, printer,
chevron down, building store, credit card.

**Anti-goals.** No three cards with the middle one raised, no "Most popular" ribbon, no gradient, no check
lists padded to equal length, no hard offset shadows, no faux-crumpled paper texture, no handwriting font.
The stamp is used once.

**Against the research.** This is its "Receipt and ledger" direction, moved off cream paper and monospace
onto a saturated ground with a slab headline, because cream belongs to Ibid and an all-mono page to Platen.
A tomato ground was tried and dropped: at thumbnail size it sat too close to the ember of Bellows.

## 3. The asset set: "Drafting Table"

One art direction for every asset set, so the pieces read as one family wherever they land. It is direction A
of the assets research (`2026-12-assets-icons-fonts-licensing.md`, section C6), adapted to how the site and
real pages show an asset. Direction B, "Kiln", is not used: its grain and soft gradients cost paint time, and
soft glowing forms are the look this catalog is trying not to add to.

**The idea.** Every piece is a technical drawing in blue pencil: one weight of slate-blue line, one flat plate
laid slightly off register behind the main object, and a single vermilion point that says where to look.

**Where an asset is seen, and what that forces.** The asset page shows each file inline, twice, on a light
stage (`#F7F7F9`) and a dark stage (`#141418`), with the same fallback colours on both. The catalog card
shows it through `<img>`, where no page style reaches it, on a surface that is light or dark with the site
theme. So one set of fallback colours has to read on light and on dark, with no background rectangle to hide
behind. That rules out a near-black line and a pale plate. Every default below is a mid-tone, measured at 4:1
or better against both stages.

**Colour model: one vocabulary for all sets.** Five custom properties, always written as
`var(--name, #hex)` with a plain six-digit hex fallback (the site's recolor demo reads them that way: no
`rgb()`, no nested `var()`, no `currentColor` as a fallback). The same name carries the same fallback in every
file of every set.

| Property | Fallback | Role | On light stage | On dark stage |
|---|---|---|---|---|
| `--wt-ink` | `#66779A` | all line work | 4.2:1 | 4.1:1 |
| `--wt-accent` | `#D9482B` | the focal point only, 8% of the area at most | 4.0:1 | 4.3:1 |
| `--wt-accent-2` | `#23867C` | a second data series or secondary mark | 4.1:1 | 4.2:1 |
| `--wt-tint` | `#7E8AA0` | the offset plate, always drawn at `fill-opacity="0.16"` | plate 1.2:1 | plate 1.2:1 |
| `--wt-surface` | `#7E8AA0` | solid fills that stand for a page surface: the area under a wave divider | 3.3:1 | 5.3:1 |

- Line over its own plate still measures 3.6:1 on light and 3.3:1 on dark.
- The purple in the plan's example and in the fixtures is a placeholder and is not used.
- No piece has a background rectangle or a knock-out fill. Overlaps are designed so nothing needs hiding.
- Lighter lines (grids, construction lines, far rings) are the ink at a stated `stroke-opacity`, never a
  second grey.
- The accent is a mark, never lettering.
- `usage.md` for every set shows the five properties, the inline snippet that sets them on a wrapper, and one
  tip: on a page with strong text contrast, set `--wt-ink` to the page's text colour for a crisper drawing.
  For wave dividers it says to set `--wt-surface` to the background of the section below.
- Check every file three ways before delivery: inline on `#F7F7F9`, inline on `#141418`, and as an `<img>` on
  white.

**Backgrounds are overlays.** The four background sets are transparent like everything else and sit on
whatever the host page paints. Blobs and orbs are line and low-opacity work. The grid is ink lines at low
opacity with an accent glow that fades to nothing. Wave dividers are the one place with an opaque area: the
fill under the wave is `--wt-surface`, shown mid-tone on the stages and meant to be set by the host.

**Line, corners, depth.**
- Stroke 2 units (the research said 1.5; a mid-tone line needs the extra weight), round caps and joins,
  `fill="none"` on line work. `vector-effect="non-scaling-stroke"` only on dividers and the grid.
- All coordinates on a 4-unit grid. Rectangles have a corner radius of 4; nothing else is rounded except true
  circles.
- Depth has one device: the main object's silhouette repeated as a `--wt-tint` fill at 16% opacity, offset by
  +6, +6, under its outline. No shadows. No gradients, except the two places named below.
- Things that are absent are drawn dashed (`2 5`): the missing result, the item not yet in the cart.
- Change from the research: the registration crosshair appears only in the two hero scenes and the grid, not
  in every piece. Repeated in every file it turns into a logo, and it is noise in the small variants.
- No people, hands, faces, robots, sparkles, drawn words or numerals. Data is ticks and bars.

**Sizes and detail.**
- Empty states: `viewBox="0 0 320 240"`, 12 to 30 primitives, 2 to 4 KB. Each also ships a `-small` variant
  at `0 0 160 120` with 8 to 12 primitives and a 2.5-unit stroke, redrawn rather than scaled, for use at 96 to
  160px.
- Hero scenes: `0 0 640 480`, up to 60 primitives, 6 KB at most.
- Backgrounds: sizes per piece below. Every file carries a `<title>`; the usage snippet marks decorative use
  `aria-hidden="true"`.

**The first ten pieces.**

| Slug | Files | Depicts |
|---|---|---|
| `empty-state-no-results` | full, small | A magnifier over a 4 by 3 patch of grid cells. Inside the lens the cells are empty and one is a dashed outline. Vermilion dot at the handle joint. |
| `empty-state-empty-cart` | full, small | A basket in front elevation on its plate. A dashed box hangs above on a dashed drop line. The dot marks where it would land. |
| `empty-state-404` | full, small | A three-panel folded map. A dashed route runs off the edge of the sheet and ends at the dot, outside the paper. No "404" numerals. |
| `empty-state-first-run` | full, small | A three-column dashboard frame with ruler ticks along the top. Every card is a dashed outline except one solid card with a plate and a vermilion plus inside a ring. |
| `hero-scene-data-analytics` | one | A field of squared construction lines at 20% ink. An ink line series over its plate, a second series in `--wt-accent-2`, one point ringed in vermilion with a leader to an annotation box holding two bars. Axis ticks, no labels. Crosshairs in two corners. |
| `hero-scene-ai-assistant` | one | A dial: a circle with 24 ticks and the dot at twelve o'clock. Right-angled routing lines lead to three stacked response cards with offset plates, each holding bars for text. No face, no orb, no sparkle. |
| `organic-blob-set` | four blobs, `0 0 240 240` each | Specimen blobs: ink outlines with their curve handles shown as small squares and thin handle lines, each on a plate. The smallest is filled vermilion. |
| `wave-dividers` | three, `0 0 1440 120`, `preserveAspectRatio="none"` | Four parallel contour strokes; one wave with ruler ticks every 24 units; one stepped square wave. The area below each is `--wt-surface`. |
| `gradient-orb-set` | three, `0 0 480 480` each | Contour orbs: concentric rings that tighten towards a vermilion core, ink at 30 to 100% opacity from the outside in, with an optional halftone dot pattern faded by a radial mask. No blur. The mask is the first permitted gradient. |
| `grid-glow-background` | one, `0 0 1440 900`, `preserveAspectRatio="xMidYMid slice"` | A 24-unit grid, minor lines at 18% ink and every fourth at 36%, faded to the edges by a radial mask. One intersection carries a crosshair and a `radialGradient` of the accent from 30% opacity to zero. This is the second permitted gradient. |

## 4. The catalog shelf

The catalog shows each theme as the top 1440x900 of its page, scaled into a 16:10 card inside a browser
frame, three to a row. At that size a card is about 380px wide, so type under 64px on the page is texture, not
words. Each thumbnail therefore has to carry three things that survive the reduction: its ground, one large
type gesture, and its hero artifact.

| Theme | What the card shows |
|---|---|
| Ibid | cream paper, a serif headline with a yellow marker stroke, a white sheet with three coloured highlights |
| Platen | pale paper, a block of monospace with capital section names, a strip of green-banded printout on the right |
| Standfirst | white, a heavy black headline across the top, a ruled row of six figures, one magenta line with a flag |
| Bellows | brown black, five columns of rounded cards running from orange to slate, an orange forecast bar |
| Juno Halvard | solid cobalt, the name in cream filling the width on two lines |
| Calque | stone grey, wide tracked capitals on the left, a coat drawn in ink and filled kelp green with dimension lines |
| Fair Copy | black, a large didone sentence with two italic words, the tops of six coloured plates along the bottom |
| Sundry | golden yellow, a fat slab headline, a tilted white receipt with a red stamp |
| Morrow Inventory | pale teal grey, sidebar, cards and a table |

Recommended order, so no two neighbours share a ground value and the single column on mobile alternates
light with dark or saturated:

| | Column 1 | Column 2 | Column 3 |
|---|---|---|---|
| Row 1 | Ibid | Fair Copy | Standfirst |
| Row 2 | Juno Halvard | Platen | Bellows |
| Row 3 | Calque | Sundry | Morrow Inventory |

Side by side, the shelf should read as nine different publications, not nine skins: two black cards that are
nothing alike (one glowing and rounded, one sharp and typographic), two saturated cards at opposite ends of
the wheel, and five light cards on five different papers with five different kinds of object in the middle.
The order needs a sort key in the catalog; that is a site decision and is not made here. When wave 2 adds
eight more cards, keep the rule and drop the fixed grid: no two neighbours with the same ground value.

Shelf rules for every theme:
- The thumbnail is the default state of the page. Nothing in it depends on hover, focus or a click.
- No theme draws a browser window, a device or a terminal frame around its hero; the card supplies the frame.
- Keep the top 80px quiet and the brand legible in it: on the card, that band is the first thing under the
  frame.
- Before delivery, place your thumbnail in a row with two others at 380px wide and look. If yours could be
  mistaken for a neighbour with your eyes half closed, the structure needs to change, not the colours.

## 5. What was verified, and what was not

- Fonts: all 14 families were found in the Google Fonts metadata on 2026-12-03 with the axes quoted here, and
  every `family=` string above was loaded and rendered in one test page. Tabular figures follow the research
  (present in Schibsted Grotesk, Figtree, Bricolage Grotesque, Newsreader, Archivo, Geist; absent in Hanken
  Grotesk; not checked for Besley, which is why Sundry sets its figures in Figtree and Martian Mono).
- Contrast: every ratio in the palette tables was computed with the WCAG 2 formula from the hex values.
  Pairs that are not listed were not measured.
- Assets: the five fallback colours were measured against the site's two stages (`#F7F7F9` and `#141418`,
  read from `src/components/asset/AssetStage.astro`). No asset has been drawn yet, so the family has not been
  seen rendered; the first piece delivered should be checked on both stages before the rest are drawn.
- Range: a 3 by 3 specimen of the nine grounds, display faces and motifs was rendered and looked at. It
  confirms the range of the shelf. It is a specimen, not a design; the briefs above go further than it did,
  and Bellows in particular should push hot against cold harder than the specimen.
- Names: seven of the wave 1 brand names (Ibid, Platen, Standfirst, Bellows, Sundry, Calque, Fair Copy) were
  searched once each for a product of the same kind; none was found. Juno Halvard and the existing Morrow
  Inventory were not searched. This is not a trademark clearance. Names of people, clients, journals and
  employers were not searched.
- Not verified: IBM Plex Mono's box-drawing glyphs (hence the ASCII-only rule), the paint cost of the name
  animation in `developer-portfolio` on low-end phones, and whether six convincing garment flats fit the size
  budget of a single file. The last is the highest drawing risk in the collection; start that theme with the
  coat.

## 6. Territory still free for wave 2

Not directions, only what the nine above leave open, so the next eight themes can add range instead of
repeating it.

- Taken display faces: DM Sans, Newsreader, IBM Plex Mono, Schibsted Grotesk, Bricolage Grotesque, Anybody,
  Archivo, Bodoni Moda, Besley. Supporting faces in use: Instrument Sans, Figtree, Geist, Chivo Mono, Hanken
  Grotesk, Martian Mono.
- Taken grounds: warm cream, cool paper, pure white, stone grey, pale teal grey, brown black, neutral black,
  cobalt, golden yellow.
- Free modes: dark and cool (nothing here is a cold dark); pastel or tinted light grounds with real colour
  (mint, blush, sky); a saturated red, green or pink field; a two-tone split page.
- Free type voices: condensed sans, rounded sans, humanist sans, a soft or wonky serif, script or brush, blackletter
  or other display faces, stencil, a pixel or dot-matrix face used with restraint.
- Free shape and material ideas: fully rounded and toy-like, cut paper and collage, map or ticket forms,
  stamps and seals as a system, photography-free food and place imagery built from pattern, large numerals as
  structure.
- Still off limits for anyone: everything in section 1.3.

## 7. Wave 2: eight more themes

Written by the orchestrator after the scope grew to one published item per catalog group. Shorter than
section 2 on purpose: each direction gives the idea, the palette and type, the hero artifact, the content and
the interactions. Sections 1.2 (quality bar), 1.3 (banned list) and 1.4 (shared rules) apply unchanged, and a
designer fills gaps in the same voice. Hex values are starting points: measure every text pair and adjust the
lightness, keeping the hue, until it passes AA. "Today" is Thursday 3 December 2026.

### 7.0 Wave 2 at a glance

| Theme | Brand | Ground | Display voice | Shape language | Hero artifact | Icons |
|---|---|---|---|---|---|---|
| `waitlist-page` | Longtable | saturated pink field | rounded sans (Fredoka) | fully rounded, toy-like, 3px ink outlines, no shadows | a take-a-number ticket with your place in the queue | none, numerals do the work |
| `crypto-token-landing` | Tidewater | petrol blue, dark and cool | condensed caps (Sofia Sans Extra Condensed) with dot-matrix figures (Doto) | 0px, dots and hairlines | a 10 by 10 dot grid that is the whole token supply | none |
| `restaurant-site` | Persimmon Hall | deep green field | soft serif (Young Serif) | cut paper: flat shapes, slight rotation, overlap | tonight's menu card pinned to the page | none, cut-paper shapes |
| `conference-site` | Upkeep 2027 | two-tone split, tomato and bone | heavy condensed caps (Big Shoulders Display) | 0px, giant numerals as structure | the dates 13 and 14 as two huge numerals that head the timetable | Tabler |
| `job-board-site` | Benchwork | pistachio, tinted light | humanist grotesk (Familjen Grotesk) | file-folder tabs, 6px, ruled rows | a job list where every row starts with the salary | Phosphor |
| `cart-checkout-flow` | Halfmoon Coffee Roasters | peach blush, tinted light | friendly geometric (Plus Jakarta Sans) | 10px controls, 18px panels, borders not shadows | a packing slip that adds itself up as you change the cart | Iconoir |
| `single-product-store` | Nightjar | aubergine, dark and warm | wide rounded display (Unbounded) | cut paper, circles and cones | a lamp whose paper cone of light reveals what is on the table | none |
| `fleet-logistics-dashboard` | Drayline | pale sky, tinted light | road-sign sans (Overpass, Overpass Mono) | sign forms: roundels and 6px plates | a schematic line map tied to a day timeline | Tabler |

Checks: no display face repeats one of the nine in section 6; no ground repeats; dark themes in the whole
collection of 17 are 4 (warm brown, neutral black, petrol blue, aubergine); saturated fields are 5, all
different hues. Supporting faces: Karla (Persimmon Hall), Public Sans (Upkeep), Sofia Sans (Tidewater), Onest
(Nightjar). The other four themes use one family.

Names in use for wave 2 (none was searched; `.example` domains only): Longtable; Tidewater, token TDW,
auditors Harrow Lane Security and Ostend Labs; Persimmon Hall, chef Inés Aldecoa; Upkeep 2027; Benchwork,
companies in 7.5; Halfmoon Coffee Roasters; Nightjar; Drayline, workspace Pellham Freight, drivers in 7.8.

### 7.1 `waitlist-page`: Longtable

**Product.** Longtable is an app for neighbourhood supper clubs: one host, one long table, eight to twelve
neighbours, the cost split. It opens one neighbourhood at a time, when 300 people there are on the list.

**Idea.** A waitlist is a queue, so the page is a ticket dispenser. Your place in line is the largest thing
on the page, before and after you join.

**Palette and type.** Field `pink` `#FF8DB5`, `ink` `#1E0A14` (text and all outlines), `ticket` `#FFFDF8`,
`butter` `#FFE272` (counters, the active step), `cherry` `#B5123E` (errors and the one link colour, on ticket
only). Fredoka for everything: 700 for display, 500 for labels, 400 for text. The big numeral runs
`clamp(96px, 22vw, 320px)`.

**Hero.** Left: H1 "Dinner with the people on your street." and two lines of text. Right: a rounded dispenser
slot with a ticket hanging from it that reads "Now serving" and "No. 2,418", then the form: email, a
neighbourhood select (Alfama, Graça, Campo de Ourique, Arroios, Benfica), and the button "Take a number".

**Sections.** (1) How it works as three steps whose numerals 1, 2, 3 are 240px tall and sit behind the text;
not three cards. (2) Neighbourhood tally: five rows, each a thick outlined bar towards 300 (Alfama 281,
Graça 244, Campo de Ourique 197, Arroios 163, Benfica 88; total 973) with "19 to go" style remainders.
(3) What a dinner costs: one worked example that adds up (groceries 96.00 split by 8 guests is 12.00 each,
plus a 1.50 Longtable fee, 13.50 a seat). (4) Six questions in an accordion. (5) Footer with the form again.

**Interactions.** Form validation with inline errors (empty, malformed email, no neighbourhood). On submit the
ticket feeds out of the slot and shows the visitor's number (2,419), the chosen neighbourhood's tally rises by
one and its remainder falls, and the form is replaced by a referral row: a link to copy and "Each neighbour
who joins moves you up 10 places". The joined state persists in `localStorage` and can be reset with a small
"Not you?" control. Accordion by keyboard. Reduced motion: the ticket is simply there.

**Tokens.** `pink` (`on-pink`), `ticket` (`on-ticket`), `ink` (`on-ink`), `butter` (`on-butter`), `cherry`
(`on-cherry`), `muted-on-ticket`. Typography `numeral`, `headline`, `heading`, `body`, `label`. Rounded
`control` 999px, `ticket` 28px, `panel` 40px. Spacing `base` 8px, `gutter` 24px, `section` 120px.

**Card.** Pink, a white ticket with a huge black number, heavy round black type.

### 7.2 `crypto-token-landing`: Tidewater

**Product.** Tidewater is a protocol that pays people who run tide-gauge and river-level sensors; its token,
TDW, is what data buyers spend and what operators earn. Fixed supply of 100,000,000.

**Idea.** A token page that reads like a prospectus, not a promise. It shows no price. The supply is drawn as
100 dots, one per million tokens, and the page has a section called "What can go wrong".

**Palette and type.** Ground `petrol` `#0F2C36` (a real colour, not near-black), `panel` `#16404D`, `bone`
`#EDE6D6` (text), `muted` `#9DB4B8`, `brass` `#D9A441` (the one accent: the selected holder, links, focus),
and five dot colours for the holders (`dot-community` bone, `dot-treasury` `#7FB7B2`, `dot-team` `#C98B6B`,
`dot-investors` `#8FA3C8`, `dot-liquidity` brass). No neon, no glow, no gradient. Sofia Sans Extra Condensed
800, uppercase, for headlines; Sofia Sans for text; Doto 700 for figures only (supply, percentages, dates),
never for sentences.

**Hero.** H1 "TDW PAYS FOR WATER-LEVEL DATA. THAT IS ALL IT DOES." Beside it the 10 by 10 dot grid with its
legend: community rewards 42, treasury 21, team 18, investors 14, liquidity 5. Primary action "Read the
paper", secondary "Copy contract address".

**Sections.** (1) What the token does, three plain paragraphs with a flow line: buyer pays TDW, operator
earns TDW, 2% of each payment is burned. (2) Unlock schedule: a stepped line chart (inline SVG, steps not
curves) of unlocked supply from the launch on 1 March 2026 to 1 March 2030, with a range slider that sets a
date and updates five figures. Team and investors: one-year cliff then monthly over three years. Community:
released by the protocol as sensors report, capped at 10.5M a year. The figures must be computed by one
function so the dots, the chart and the numbers agree. (3) What can go wrong: five risks, each a disclosure
(demand may not arrive, sensors can be faked, the team holds 18%, contracts can have bugs, rules where you
live may forbid it). (4) Audits: two rows with the invented auditors, dates and finding counts.
(5) Governance in four lines. (6) Footer with the contract address in full and "This page is not investment
advice."

**Interactions.** Hover or focus a legend row and its dots keep full colour while the rest dim; arrow keys
move through the legend. The unlock slider works with the keyboard and announces its value. Copy address
with a confirmation that is text, not a toast. Risk rows expand. Reduced motion: dots do not animate in.

**Tokens.** `petrol` (`on-petrol`), `panel` (`on-panel`), `muted`, `hairline`, `brass` (`on-brass`),
`dot-*` five. Typography `headline`, `heading`, `figure`, `body`, `small`. Rounded `none` 0px, `dot` 999px.
Spacing `dot-gap` 6px, `gutter` 24px, `section` 128px.

**Card.** Petrol blue, tall condensed bone capitals, a square of 100 dots in five colours.

### 7.3 `restaurant-site`: Persimmon Hall

**Place.** A 28-seat dining room cooking vegetables and fish over wood. Open Thursday to Monday, dinner from
17:30, lunch on Saturday and Sunday from 12:00. Closed Tuesday and Wednesday. Chef Inés Aldecoa.

**Idea.** No photographs. The food is cut paper: flat shapes (a persimmon with its four-leaf calyx, a fish, a
lemon half, a leek, a bowl) in four colours, rotated a few degrees and overlapped like a collage. The hero is
the thing a guest actually wants, tonight's menu, pinned to the page as a card.

**Palette and type.** Field `green` `#1F4A36`, `paper` `#F6EEDC`, `ink` `#1B1A14`, `persimmon` `#F2762E`,
`leaf` `#8DB36B`, `bone` `#E9DFC6`, `muted-on-paper` `#5F5A48`. Young Serif for headings and dish names,
Karla for descriptions, prices and controls. Prices sit in a right-hand column with tabular figures; no
dotted leaders (Sundry owns those).

**Hero.** Left on green: the name, "Vegetables and fish over wood. 28 seats.", today's state ("Open tonight
from 17:30"), and the button "Book a table". Right: the menu card on paper, headed "Thursday 3 December",
with tabs Dinner, Lunch and Drinks and eight to ten dishes each with a one-line description and a price such
as 14.50. Cut-paper shapes overlap the card's corners.

**Sections.** (1) Booking: party size stepper 1 to 8, a strip of the next seven days starting Thursday 3
December (Tuesday 8 and Wednesday 9 marked closed and not selectable), a grid of times from 17:30 to 21:30
every 30 minutes with some marked full, then name and phone, then a confirmation card that repeats the choice
in words ("Table for 2, Saturday 5 December, 19:30"). (2) The room: three short paragraphs and a larger
collage. (3) Hours table with today's row marked, and the address with a small cut-paper street plan.
(4) Larger groups: one paragraph and an email link. (5) Footer.

**Interactions.** Menu tabs (arrow keys, `role="tablist"`). The whole booking flow with validation, full and
closed states, and an edit path back from the confirmation. Lunch times appear only when a Saturday or Sunday
is chosen. Reduced motion: shapes do not drift.

**Tokens.** `green` (`on-green`), `paper` (`on-paper`), `ink` (`on-ink`), `persimmon` (`on-persimmon`),
`leaf`, `bone`, `muted-on-paper`, `muted-on-green`, `field-border`. Typography `name`, `heading`, `dish`,
`body`, `price`. Rounded `card` 4px, `control` 4px, `shape` 999px. Spacing `base` 8px, `card-pad` 40px,
`section` 120px.

**Card.** Deep green, a cream menu card at a slight angle, an orange paper persimmon.

### 7.4 `conference-site`: Upkeep 2027

**Event.** Upkeep is a two-day conference about maintaining software: Thursday 13 and Friday 14 May 2027,
Lisbon, 420 seats, two rooms. 161 days from today.

**Idea.** The page is split down the middle into tomato and bone, and the two dates are the architecture:
"13" and "14" set as tall as the viewport allows, each heading its own day of the timetable. The schedule is
the hero, not a mood film.

**Palette and type.** `tomato` `#E63B22`, `bone` `#F3EDE2`, `ink` `#17110F`, `muted-on-bone` `#5E544C`,
`rule` ink at full strength, `star` `#FFD23F` (a starred session, with ink text). Body text on tomato is ink,
never bone; bone on tomato only at 32px and up. Big Shoulders Display 900 uppercase for numerals, names and
headings (if that family name fails to load from Google Fonts, the current name is Big Shoulders; verify with
`shot.mjs`, which reports failed requests). Public Sans for text.

**Hero.** Left half tomato: "UPKEEP", "Two days on keeping software alive.", "13 and 14 May 2027, Lisbon",
the button "Get a ticket" and "161 days to go". Right half bone: the numerals 13 and 14 stacked, each with its
first three sessions listed beside it. On narrow screens the halves stack and the numerals stay large.

**Sections.** (1) Timetable: day tabs 13 and 14, two tracks (Main hall, Workshop room), rows from 09:00 to
18:00 with breaks and lunch, six talks and two workshops a day. Each session: time, title, speaker, room,
length. Filter by track. A star on each session adds it to "My agenda", kept in `localStorage`, shown as its
own tab with a count and a warning when two starred sessions overlap. (2) Speakers: 12 tiles with no
photographs, each a two-letter monogram on a pattern (stripes, dots, checks, in tomato, ink and bone) with
name, role and talk; the four workshops are led by speakers who also give a talk. Invent twelve varied names
and avoid every name in section 1.5. (3) Tickets: a ruled table, Early 290 (until 31 January), Standard 360,
Student 120, with a quantity stepper per row and a total that adds up. (4) Venue: address, a schematic plan
of the two rooms, how to arrive. (5) Code of conduct summary and contact. (6) Footer.

**Interactions.** Day and track switching, starring, the agenda with clash detection, ticket totals, all by
keyboard. No countdown that ticks; the day count is text.

**Tokens.** `tomato` (`on-tomato`), `bone` (`on-bone`), `ink` (`on-ink`), `muted-on-bone`, `star`
(`on-star`), `rule`. Typography `numeral`, `title`, `heading`, `session`, `body`, `time`. Rounded `none`
0px. Spacing `row` 56px, `gutter` 24px, `section` 144px.

**Card.** Half red, half bone, a giant black 13 and 14.

### 7.5 `job-board-site`: Benchwork

**Product.** A job board for people who build hardware: electrical, mechanical, firmware, test and
manufacturing roles. Its one rule is printed on the page: no salary range, no listing.

**Idea.** Every row starts with the pay. Salary is the first column and the largest type in the row; title
and company follow. The disciplines are folder tabs along the top of the list, as in a filing drawer.

**Palette and type.** Ground `pistachio` `#E2ECC6`, `folder` `#FAFCF2` (the list surface), `ink` `#14281B`,
`muted` `#4F6152`, `rule` `#B9C79B`, `mark` `#2A3FD4` (links, the selected tab's edge, focus), `saved`
`#F2C230`. Familjen Grotesk in 400, 500 and 700. Salaries in 700 at 28px with tabular figures.

**Hero.** H1 "Hardware jobs with the salary on the first line." A search field, and directly below it the
list itself begins inside the first viewport: the folder tabs (All 16, Electrical 4, Mechanical 4, Firmware
3, Test 2, Manufacturing 3) and the first rows.

**Content.** Sixteen jobs at invented companies (for example Quillon Robotics, Ashlar Audio, Tamber
Instruments, Fenwright Motors, Lumen & Lathe, Corvid Avionics, Sedge Medical, Brackwater Marine). Each has a
range such as "€68k to €82k" (ranges uneven, not round to ten), title, company, place, work mode (on site,
hybrid, remote), and days since posting. Tab counts must equal the data.

**Sections.** (1) The list with filters: discipline tabs, a three-way work-mode control, a minimum-salary
slider, the search field, a sort (newest, highest pay) and a live result count; an empty state with a "Clear
filters" action. (2) A job opens in a side sheet: summary facts, description, "What you will build", the
hiring process as numbered steps with durations, and "Apply by email". (3) Saved jobs: a star per row, kept
in `localStorage`, with a "Saved" tab. (4) For employers: "€190 for 30 days. A salary range is required."
and four plain rules. (5) Footer.

**Interactions.** All filters combine and are driven by one data array in the script. The sheet is a dialog
with focus trapped, Escape to close and focus returned to the row. Tabs by arrow keys.

**Tokens.** `pistachio` (`on-pistachio`), `folder` (`on-folder`), `ink` (`on-ink`), `muted`, `rule`, `mark`
(`on-mark`), `saved` (`on-saved`), `field-border`. Typography `headline`, `salary`, `job-title`, `body`,
`meta`. Rounded `tab` 6px, `control` 6px, `sheet` 0px. Spacing `row` 72px, `gutter` 24px, `section` 96px.

**Card.** Pale green, folder tabs, rows that each begin with a large salary figure.

### 7.6 `cart-checkout-flow`: Halfmoon Coffee Roasters

**Product.** A small roastery's cart and checkout: bags of coffee and filter papers, delivered in the
Netherlands and Belgium. One page, four steps: Cart, Delivery, Payment, Done.

**Idea.** The value of this theme is its states, so every one is designed: empty cart, invalid code, free
delivery reached, field errors, card declined, paying, paid. The order summary is a packing slip that stays
beside the steps and adds itself up; a finished step folds into one line with a "Change" link.

**Palette and type.** Ground `blush` `#FBE7DC`, `sheet` `#FFFBF7`, `ink` `#2A1A14`, `muted` `#6E574C`,
`border` `#D9BBAA`, `pay` `#1F6B4A` (the pay button and success only), `error` `#B3261E`, `note` `#F4D58A`
(the free-delivery strip). Plus Jakarta Sans in 400, 600 and 800. Two radii (10px controls, 18px panels),
1.5px borders, no shadows.

**Cart contents.** Kiambu AA washed 250 g at 13.50, quantity 2; Huila decaf 250 g at 12.00, quantity 1;
V60 papers, pack of 100, at 6.90, quantity 1. Subtotal 45.90. Free delivery from 50.00, otherwise 4.95
standard. Code `FIRSTBAG` takes 10% off coffee only (3.90 on this cart). Prices include VAT; the slip states
the VAT included. Every figure is computed by one function from the cart array, so nothing is typed twice.

**Steps.** Cart: quantity steppers, remove with an "Undo" line, the code field, the strip "4.10 from free
delivery". Delivery: email, name, street and number, postcode, city, country (NL, BE), then three delivery
options with real dates (standard, Monday 7 December, 4.95; next day, Friday 4 December, 7.95; collect from
the roastery, free). Payment: card number grouped in fours with a Luhn check, expiry, security code, name; a
printed hint that `4242 4242 4242 4242` succeeds and `4000 0000 0000 0002` is declined. The button reads
"Pay €50.85" on the starting cart with standard delivery and always shows the live total. Done: order number
HM-20418, what happens next with dates, and the slip.

**Interactions.** Everything above, plus: errors appear on blur and on submit, with the first invalid field
focused; the step heading receives focus when a step opens; a declined card returns to Payment with an
error summary; emptying the cart shows the empty state with a way back. Reduced motion: steps switch at once.

**Tokens.** `blush` (`on-blush`), `sheet` (`on-sheet`), `ink` (`on-ink`), `muted`, `border`, `field-border`,
`pay` (`on-pay`), `error` (`on-error`), `error-surface`, `note` (`on-note`). Typography `heading`, `step`,
`body`, `label`, `total`. Rounded `control` 10px, `panel` 18px. Spacing `field-gap` 16px, `gutter` 32px,
`panel-pad` 32px.

**Card.** Peach, a numbered step column on the left, a white packing slip with a total on the right.

### 7.7 `single-product-store`: Nightjar

**Product.** Nightjar is one object: a portable, rechargeable table lamp. €89. Four colours.

**Idea.** A lamp is sold by its light. The page is dusk, and the lamp throws a hard-edged paper cone of
light. Objects on the table (a book, a cup, a plant, a pair of glasses) exist only inside the cone: they are
clipped by it, so turning the dimmer widens the cone and reveals more of the table. Flat cut paper, no glow,
no blur, no gradient.

**Palette and type.** Ground `dusk` `#33203F`, `night` `#241530` (deeper bands), `light` `#FFDB5C` (the cone
and every lit surface), `paper` `#FBF4E4` (text on dusk, and the spec sheet), `ink` `#1F1326` (text on light
and paper), lamp bodies `body-butter` `#F5C84B`, `body-tomato` `#E5533C`, `body-sage` `#8FAE8B`, `body-bone`
`#EDE4D0`, and `muted-on-dusk` `#B9A9C4`. Unbounded 800 for display, Onest for text.

**Hero.** The lamp drawn in SVG, centre right, standing on a table line, with its cone. H1 "A lamp you carry
to where the evening is." Price, the four colour swatches, a switch (On, Off) and a dimmer with four stops,
and "Add to bag". With the lamp off, the page is dusk and only outlines show; the default state is on, at
stop three.

**Sections.** (1) Three facts set large with figures: 40 hours at the lowest stop and 9 at the highest, 1.1
kg, IP44 for the garden. (2) Exploded view: the lamp's parts as paper shapes with leader lines (shade,
diffuser, stem, base with battery, USB-C port). (3) Spec sheet on paper: a ruled table of twelve rows.
(4) In the box, delivery and returns (30 days), care. (5) Five questions. (6) A buy bar that stays at the
bottom on small screens with the chosen colour, price and button.

**Interactions.** Switch and dimmer change the cone and what it reveals (`clip-path` or an SVG `clipPath`
driven by one custom property). Swatches recolour the lamp and the buy bar. Add to bag opens a bag sheet with
quantity, subtotal and a remove control; the count shows in the header. All by keyboard; the dimmer is a
real range input.

**Tokens.** `dusk` (`on-dusk`), `night` (`on-night`), `light` (`on-light`), `paper` (`on-paper`), `ink`
(`on-ink`), `muted-on-dusk`, `rule-on-dusk`, `body-butter`, `body-tomato`, `body-sage`, `body-bone`.
Typography `headline`, `heading`, `figure`, `body`, `small`. Rounded `none` 0px, `circle` 999px, `sheet`
6px. Spacing `base` 8px, `gutter` 24px, `section` 136px.

**Card.** Purple dusk, a paper lamp, a flat yellow triangle of light with objects inside it.

### 7.8 `fleet-logistics-dashboard`: Drayline

**Product.** A dispatcher's screen for one depot and one day: eight vans, 38 drops, Thursday 3 December
2026, the time is 14:20. Workspace Pellham Freight.

**Idea.** A map a dispatcher can read in a second: not a street map but a line diagram, like a transit map.
Routes run at 0, 45 and 90 degrees from the depot, stops are ticks, and each van is a numbered roundel on
its line. Under it, the same day as a timeline: one strip per van, a vertical "now" line at 14:20. Selecting
a van anywhere selects it everywhere.

**Palette and type.** Ground `sky` `#DCE9F3`, `plate` `#F8FBFD`, `ink` `#10243A`, `muted` `#4C6177`, `line`
`#9DB3C6`, `late` `#E8590C` (fills, with ink text; never orange text on sky), `idle` `#8A97A6`, finished
stretches in ink at reduced strength, `select` `#FFD43B`. Overpass 400, 600 and 800; Overpass Mono for times,
plates and counts. Status is never colour alone: late routes are also dashed and labelled.

**First viewport.** A header with the depot, the date and the time, then one sentence in place of KPI cards:
"31 of 38 drops done. Two vans are late and one has been idle for 47 minutes." Below, the line map at left
and the van list at right (van number, driver, drops done of total, next stop and ETA, status in words).
Drivers: Odalys, Bram, Senait, Wojtek, Ilse, Kwabena, Marit, Dev. The per-van counts sum to 31 and 38.

**Sections.** (1) Map and van list. (2) Timeline from 06:00 to 20:00 with planned and actual bars and the
now line. (3) Manifest of the selected van: its stops in order with planned and actual or expected times,
recipient, parcels, and a "Move to van" control on stops not yet made. (4) Alerts: four items (late against
its window, long idle, failed delivery, low charge) with "Acknowledge". (5) Footer line with the data time.

**Interactions.** Select a van from the map, the list or the timeline (arrow keys in the list). Filter All,
On time, Late, Idle. Moving a stop to another van updates both manifests, the counts, the sentence and the
map ticks, all from one data array. Acknowledging an alert removes it from the count in the header. The map
and the timeline are inline SVG drawn by the page's own script, no library.

**Tokens.** `sky` (`on-sky`), `plate` (`on-plate`), `ink` (`on-ink`), `muted`, `line`, `late` (`on-late`),
`idle` (`on-idle`), `select` (`on-select`), `field-border`. Typography `sentence`, `heading`, `body`,
`figure`, `mono`. Rounded `plate` 6px, `roundel` 999px. Spacing `row` 40px, `gutter` 16px, `panel-pad`
20px.

**Card.** Pale blue, a diagram of angled navy lines with numbered roundels, one orange dashed line.

## 8. Wave 2 assets

Six more sets in the "Drafting Table" direction. All of section 3 applies (five properties, same fallbacks,
2-unit stroke, plate at 16%, one vermilion point, no background, no words or numerals), with one stated
exception for the two freehand sets.

| Slug | Kind | Files | Depicts |
|---|---|---|---|
| `spot-inventory-boxes` | scene | one, `0 0 240 180` | Three boxes in front elevation, two stacked and one beside, each on its plate, with a tape line and a label rectangle. A fourth box above is a dashed outline on a dashed drop line. The dot sits on one label. |
| `spot-logistics-route` | scene | one, `0 0 240 180` | A route drawn at 0, 45 and 90 degrees from a depot square to three stop circles, with distance ticks. A van (a rounded rectangle, a cab step and two wheel circles) on its plate sits mid-route. The last stop is the dot. |
| `spot-finance-growth` | scene | one, `0 0 240 180` | Five bars rising on a baseline with ticks, each on its plate, a stepped line above them in `--wt-accent-2`, and the dot on the last step. No currency sign. |
| `success-check-burst` | decorative | full `0 0 160 160`, small `0 0 64 64` | A circle with a check inside and twelve short radial ticks outside it, alternating two lengths. The dot is at the elbow of the check. The small file drops the plate and uses eight ticks and a 2.5 stroke. |
| `hand-drawn-arrows` | decorative | six, `0 0 160 96` each: straight, curve-up, curve-down, loop, u-turn, zigzag | One freehand stroke each, with an open two-line head. `--wt-ink` only, so one property recolours the set. |
| `underline-scribbles` | decorative | six, `0 0 240 24` each, `preserveAspectRatio="none"`: single, double, wavy, zigzag, loop, swash | A mark to sit under a word. Strokes in `--wt-accent`; the swash is the one filled shape, at `fill-opacity="0.35"`. |

Spots: 12 to 24 primitives, 3 KB at most. Freehand exception for the arrows and underlines: paths are cubic
curves that wobble by one or two units like a line drawn without a ruler, off the 4-unit grid on purpose,
stroke 2.5 with round caps and joins, `vector-effect="non-scaling-stroke"` on the underlines, no plate and
no dot. They must still look like the same pencil as the rest. `usage.md` for the underlines shows the
positioning snippet (a word in a `position: relative` span, the SVG absolutely placed under it).

## 9. Standalone components: "Plain Stock"

A standalone component is the opposite of a theme: it has no brand and must disappear into whatever page
adopts it. So the eight components share one deliberately quiet base, and all of their character is in
behaviour, states and care. They are judged on what themes are rarely judged on: every state present,
keyboard behaviour complete, nothing breaking at 360px.

**Tokens.** Each file defines these on `:root` (light) and on `:root[data-theme="dark"]`, and reads nothing
else. A host page overrides them to adopt the component.

| Property | Light | Dark | Role |
|---|---|---|---|
| `--wt-bg` | `#FFFFFF` | `#16171A` | page behind the component |
| `--wt-surface` | `#F6F6F4` | `#1F2125` | panels, table header, menus |
| `--wt-surface-2` | `#ECECE8` | `#2A2D32` | hover and selected rows |
| `--wt-text` | `#1A1B1E` | `#ECEDEE` | text |
| `--wt-muted` | `#5F636B` | `#A3A8B0` | secondary text |
| `--wt-border` | `#D7D8D4` | `#383B42` | dividers |
| `--wt-border-strong` | `#80848C` | `#757A83` | control borders, at least 3:1 on bg, surface and surface-2 |
| `--wt-accent` | `#1F5FBF` | `#7FB0F5` | selection, primary action, links |
| `--wt-on-accent` | `#FFFFFF` | `#0E1A2B` | text on the accent |
| `--wt-danger` | `#B3261E` | `#F2867E` | errors, destructive |
| `--wt-success` | `#1E7A4E` | `#6FCB9A` | positive change |
| `--wt-warning` | `#8A5A00` | `#E3B45A` | caution |
| `--wt-focus` | `#1F5FBF` | `#7FB0F5` | focus ring |
| `--wt-radius` | `6px` | same | controls and panels |
| `--wt-radius-sm` | `3px` | same | chips, checkboxes |
| `--wt-font` | `ui-sans-serif, system-ui, sans-serif` | same | set to `inherit` to take the host's face |
| `--wt-font-mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` | same | figures and code |
| `--wt-space` | `4px` | same | base unit; every gap is a multiple |
| `--wt-duration` | `120ms` | same | state transitions; zero under reduced motion |

The system font stack is right here, though banned as the voice of a theme: a component should take the
host's typeface, and a web font would be noise in a file meant to be pasted. No web requests at all.

**Look.** 1px borders, no shadows except one small one on things that float (menus, popovers, the calendar),
14px text with 20px line height, 36px control height (44px touch targets at narrow widths), tabular figures
in tables and stat values. Focus ring 2px `--wt-focus` with 2px offset. The accent is used for selection and
the primary action only.

**The file.** `index.html` is a specimen page, not only the component: a short heading, the live component in
its main state, then every other state laid out and labelled (empty, loading where it applies, error,
disabled, long content, narrow container), then a small light and dark switch that sets `data-theme` on the
root (default follows `prefers-color-scheme`). The component's own markup, CSS and script are fenced by
comments (`<!-- component: start -->` and `<!-- component: end -->`, and the same idea in the style and
script blocks) so a person or an agent can lift exactly the component and leave the specimen behind.

**Behaviour per component.** Follow the WAI-ARIA Authoring Practices pattern named here.

| Component | Pattern and what must work |
|---|---|
| `multi-select-combobox` | Combobox with a listbox popup, multi-select. Type to filter, arrows, Enter toggles, Backspace removes the last chip, Escape closes, chips removable by button, "No matches" state, a maximum of selections, a disabled state, an error state. |
| `date-range-picker` | A field that opens a dialog with two months. Grid navigation by arrows, Page Up and Page Down by month, Home and End by week, range preview on hover and focus, presets (last 7 days, last 30 days, this month), min and max dates, typed input parsed and validated. Today is 3 December 2026. Weeks start on Monday. |
| `sortable-data-table` | A real `<table>` with `aria-sort` on sortable headers, sort by text, number and date, row selection with a select-all tristate, a sticky header, pagination with a page-size control, an empty state, and a stacked row layout under 560px. Twenty-four realistic rows. |
| `kpi-stat-cards` | Four stats as a ruled row, not four tinted-icon cards: label, value, change in words and sign ("up 4.2% on last month"), an inline SVG sparkline with a text alternative, good and bad shown by sign and word as well as colour, a loading skeleton and a no-data state. |
| `collapsible-sidebar-nav` | Navigation landmark with groups (disclosure pattern), a collapse-to-icons mode with tooltips that are also accessible names, a current page, a badge count, state kept in `localStorage`, and an off-canvas drawer under 720px with focus trap and Escape. Icons from Tabler, with the licence comment. |
| `empty-state-block` | Four variants: first use, no results, error, no permission. Each has an illustration slot filled by one of the catalog's empty-state SVGs pasted inline (so it recolours with the tokens), a title, one sentence, a primary and an optional secondary action. Sizes compact and full. |
| `pricing-table` | Three plans as a comparison table, not three cards with the middle one raised: a monthly and yearly switch that recomputes prices, a feature matrix grouped by area with real differences, the plan columns sticky while scrolling, and a stacked per-plan layout under 640px. |
| `hero-section-variants` | Three hero layouts in one file, switchable: text left with a media slot, centred statement, and split with a form. Each is fluid from 360 to 1440px with `clamp` type and no fixed heights. The media slot is a plain bordered placeholder with its aspect ratio stated, not a fake screenshot. |

`component.md` for each: what it is and when not to use it, anatomy, states, the tokens it reads, keyboard
table, accessibility notes (roles, names, live regions), how to lift it into a page, and known limits.
