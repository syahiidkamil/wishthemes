# Dashboard references: analytics and CRM, for two Wish Themes dashboard themes

Researched 2026-12-03. Two parts: (1) analytics / BI dashboards, (2) CRM dashboards and app screens. Each part has the same nine sections: references, screen anatomy, density norms, charts in inline SVG, colour for data, empty/loading/error states, what looks generic or AI-generated, three aesthetic directions, and realistic fictional content with internally consistent numbers.

Evidence tags: **[fetched]** = read or measured on a page, screenshot, computed CSS, source file or docs I loaded; **[search-snippet]** = search result text only; **[second-hand]** = a third party describing the product; **[judgment]** = a design opinion or general norm. Product UIs behind a login (Stripe, PostHog app, Salesforce, HubSpot) are described from official docs, public demos, source code and official screenshots, as each part says. All company names, people and numbers in the content sections are invented. No site text or artwork is reproduced; these are descriptions of patterns.

## What the two parts agree on (read this first)

1. **Calm dashboards put the numbers first and the chrome last.** The best analytics references (Plausible, Fathom, Simple Analytics, Umami) use one hue for data, hairline structure and 1 to 2 modules above the fold; the dense ones (PostHog, Twenty, Pipedrive) earn density with 28 to 36px rows, not with more colour.
2. **Joined or cardless KPI strips beat a row of four identical cards**, in both domains. Hero metric plus compact tiles (forecast vs target) is the CRM equivalent.
3. **Delta colour follows good/bad, not up/down**, and percent-metrics need "pts" deltas (bounce rate, win rate). Lower-is-better metrics (bounce, cycle days, LCP) invert.
4. **Hand-drawn SVG is enough:** line/area, step, bars, sparkline, ring, horizontal bars and stage funnels are all easy; heat grids and tag lists are better as HTML/CSS grid; skip maps, brushing and multi-axis charts.
5. **Content realism is most of the "not AI" feel:** odd numbers that reconcile (stage sums equal the pipeline total; funnel steps fall), weekday seasonality, one launch spike and one holiday dip, named deals with scope, relative times.

## Cross-check on fonts named in the directions (added after the research)

Aesthetic directions below name fonts; I checked that each family exists on Google Fonts (all do, OFL) and whether its variable font file has an OpenType `tnum` feature (needed for aligned KPI and table columns). Result [fetched, fontTools on the files from the google/fonts repo, 2026-12-03]:

| Direction | Font | Exists on Google Fonts | `tnum` |
|---|---|---|---|
| Analytics A, CRM A | Newsreader | yes | yes |
| Analytics A, CRM B | Instrument Sans | yes | yes |
| Analytics B | Archivo | yes | yes |
| Analytics C | **Hanken Grotesk** | yes | **no** (the section flags "check tnum": it fails. Swap to Instrument Sans, Figtree, Onest or Public Sans for the numeric columns, or set figures in DM Mono) |
| CRM A | IBM Plex Sans | yes | no `tnum` or `pnum` feature found in the variable file (check by rendering before relying on it) |
| CRM B | Geist | yes | yes (Geist Mono is monospace) |
| CRM C | Bricolage Grotesque, Public Sans | yes | yes, yes |
| mono faces | IBM Plex Mono, DM Mono, JetBrains Mono, Geist Mono | yes | monospace, aligned by design |

Link URLs for the assets side (icons, fonts, illustration) are in `2026-12-assets-icons-fonts-licensing.md`.

---

## Part 1. Analytics / BI dashboards


Evidence tags: **[fetched]** = seen on a page I loaded (live demo screenshot at 1440x900, computed CSS read from the live DOM, source file, or docs page). **[search-snippet]** = search result text only. **[second-hand]** = a third party describing the product. **[judgment]** = my design opinion or general norm, not tied to one page. Research date: 2026-12-03.

### 1. References

| # | Product | URL visited | Type | Evidence |
|---|---|---|---|---|
| 1 | Plausible (live demo, its own site) | plausible.io/plausible.io | calm / minimal | [fetched] screenshots light + dark + compare mode, computed CSS |
| 2 | Fathom (live demo "Hilarious Platypus") | app.usefathom.com/demo (redirects to a /share/ URL) | calm, bold numbers | [fetched] screenshots, computed CSS |
| 3 | Umami (public share of umami.is) | cloud.umami.is/share/LGazGOecbDtaIwDr/umami.is | calm with sidebar | [fetched] overview, retention, funnels, computed CSS, en-US strings from GitHub |
| 4 | Simple Analytics (public dashboard) | dashboard.simpleanalytics.com/simpleanalytics.com | calm, cardless | [fetched] screenshot, computed CSS |
| 5 | PostHog web analytics | posthog.com/web-analytics (product screenshots), posthog/frontend/src/lib/colors.ts | dense / pro | [fetched] official product screenshots (2024-10 image) + source palette; app itself needs login |
| 6 | Stripe Dashboard home | support.stripe.com/questions/dashboard-home-charts-overview (official screenshots) | polished fintech | [fetched] official screenshots; dashboard itself needs login |
| 7 | Metabase dashboards | metabase.com/docs/latest/dashboards/introduction | BI / dense | [fetched] docs text + official example images |

Not used: Mixpanel, Amplitude, Linear Insights, Tinybird (no public demo reached; only search snippets). Vercel Analytics docs fetched but show only a panel header crop (tabs "Pages / Routes / Hostnames", uppercase "VISITORS" column label) [fetched]; noted where relevant.

**1. Plausible.** One centered column, 1088px wide [fetched]. Header row: site name + green dot "176 current visitors", then Filter, date range ("Last 28 days"), kebab menu; this row becomes sticky on scroll [fetched]. KPI strip and chart share ONE white card: six KPI cells (Unique visitors, Total visits, Total pageviews, Views per visit, Bounce rate, Visit duration) separated by thin vertical rules; the selected KPI cell gets a pale grey 6px-radius fill and drives the chart [fetched]. Labels 12px/600 uppercase, values 19.2px/600, delta beside the value as a small arrow glyph + percent (no pill) [fetched]. Chart is SVG, not canvas: a single thin (about 2px) indigo line with a vertical gradient area fill (stop colour #4f46e5 at opacity 0.15, 0.05, 0) [fetched]. Light gridlines (rgb 236,236,238), y labels left, 6 x labels [fetched]. Below: 2-up panels (Sources | Top pages, Map | Browsers) and a full-width Goals panel; each list row has a horizontal share bar drawn behind the label, tinted per panel (blue-50 for sources, orange-50 for pages, emerald-50 for browsers, red-50 for goals in Tailwind v4 oklch) [fetched]. Compare mode turns each KPI cell into two stacked values (current + date range, previous in grey + date range) and draws the previous period as a paler area behind the current one [fetched]. System UI font stack, zinc neutrals, page bg oklch(0.985 0 0) [fetched].

**2. Fathom.** 1280px container, page bg #f7f8f7, ink #181b19 (a greenish near-black) [fetched]. Signature move: the KPI row is a solid black band (radius 8px, 117px tall) with six huge numbers at 48px and font weight 220 (variable font named "int", white), tiny 12.8px labels under each [fetched]. A small purple dot after "Site visitors" and "Pageviews" doubles as the chart legend [fetched]. Chart card: two overlapping areas in one hue family (#6a4cfe visitors, #947fff pageviews), dotted horizontal gridlines, y-axis labels on the RIGHT inside small white chips, a "UTC" timezone label top-left, and "Area" + "Auto" (chart type, granularity) toggles top-right [fetched]. Tables: 37px rows, 14.8px weight 380, label + two numeric columns, lavender share bars behind rows; 10 rows then expand / search icon buttons and a "Next" pager [fetched]. Events table adds Uniques, Completions, Conv. Rate, Value [fetched].

**3. Umami.** 240px left sidebar grouped under bold section labels (Traffic, Behavior, Growth, Monitoring) with outline icons; theme / language / settings icons pinned bottom [fetched]. Large bold site name as the page title, "29 Online" with green dot top-right [fetched]. KPI row: five joined cells in one bordered box, 36px/700 Inter values, delta as a tinted pill with arrow (green up, red for bad) [fetched]. Cards: 1px border, radius 6px, no shadow, 24px padding [fetched]. Main chart is canvas: hourly bars where visitors (dark blue) are drawn inside views (light blue), centered dot legend under the chart [fetched]. Tables: bold value, thin vertical divider, grey share % (e.g. "4.63k | 79%"); 10 rows then a centered "More" button [fetched]. Extra modules: choropleth map (blue ramp from #e1edfc to #2680eb), a weekday x hour dot-matrix "Traffic" heat grid, retention grid, vertical funnel [fetched].

**4. Simple Analytics.** No cards at all: content floats on white under a pale-blue header band [fetched]. Space Grotesk throughout; KPIs at 40px weight 400 with -1.6px tracking in slate-teal ink #415659 [fetched]. Deltas are rounded pills "-9%" in #cc2135 on a 12.5%-alpha tint of the same red [fetched]. The date range itself is set as a giant "30d" with chevrons, matching KPI size [fetched]. Chart: cyan line (#00c5e5) with flat light-cyan fill, both vertical and horizontal gridlines, dashed final segment for the unfinished day, checkbox toggles under the chart ("Trend lines", "Pageviews", "Visitors") [fetched]. Lists put the number FIRST (cyan bold) then the label; country rows use flag + share bar [fetched].

**5. PostHog web analytics.** Warm beige canvas, white tiles with 1px border [fetched image]. Six centered KPI tiles (VISITORS, PAGE VIEWS, SESSIONS, SESSION DURATION, BOUNCE RATE, LCP SCORE) with uppercase label, large value, delta with a trend-arrow icon underneath [fetched image]. Toolbar: date range, "+ Add filter", "Add conversion goal", "Reload", a broadcast icon with "360 currently online" [fetched image]. Chart: current period saturated blue, previous period the same blue paler, dashed segment for the incomplete day, annotation badges ("9+") sitting on the x-axis, "Group by Day" dropdown, Visitors / Views / Sessions segmented toggle, "Open as new Insight" [fetched image]. Source palette: 15 categorical colours starting #1d4aff, #621da6, #42827e, #ce0e74, #f14f58; previous-period series = same hex + "80" alpha; series fill = hex + "30" alpha [fetched colors.ts]. Their own blog: the app has 236 pages but ten get over half of pageviews; Nov 2026 redesign cuts the nav to five question-based items [fetched]; an earlier post argues for "fixed panels and panes", data density and smaller text [fetched].

**6. Stripe Dashboard home.** Two zones [fetched image]. "Today": Gross volume value with the current time under it, "Yesterday" value in grey beside it, an intraday line from 12:00 AM to 11:59 PM with hourly vertical gridlines and a dot at "now"; right column with USD balance and Payouts, each with a "View" link. "Your overview": a pill bar of segmented filters ("Date range | Last 7 days", "Daily", "Compare | Previous period", with values in accent purple), Add / Edit on the right, then a 3-column grid of chart cards. Each card: title + info icon, value, "$0.00 previous period" in grey, a line chart with y labels on the right ($1.5K, $1.0K, $500, $0), only first and last x labels (Sep 30, Oct 6), a grey dashed comparison line, footer "Updated 3:28 PM" + "View more" [fetched image]. Compare menu: Previous period / week / month / year / Custom [fetched image].

**7. Metabase.** Dashboard = tabs + filter widgets ("Date Range", "Date Grouping") + markdown section headings and prose ("Overall Business Health") between card groups [fetched image]. Example shows the BI-typical mix: combo bar+line with dual y-axes and value labels on every bar, a big-number card with two delta lines ("vs. previous quarter", "vs. Q1 2025"), a goal progress bar, a donut with total in the centre, stacked bars [fetched image]. Layout templates: "KPI Grid", "Large chart with KPIs to the right", "KPIs with large chart below" (4 KPI cells over one wide chart); edit grid shows about 24 columns; width Fixed (default, centered) or Full; auto-refresh 1, 5, 10, 15, 30, 60 min [fetched docs]. Useful as a catalogue of what to NOT overdo (dual axes, labels on everything).

### 2. Screen anatomy

**Shell.** Two patterns observed. (a) No sidebar, centered container 1088 to 1280px, header row of controls above content: Plausible, Fathom, Simple Analytics [fetched]. (b) Left sidebar about 240px with grouped nav: Umami, PostHog, Stripe [fetched]. For a one-site product, (a) reads calmer; for a multi-report tool, (b) [judgment].

**Header controls, in the order seen left to right** [fetched across refs]:
- Site / property picker with live count ("176 current visitors", "29 Online", "360 currently online"), green dot or broadcast icon.
- Filter button (Plausible, Umami) or "+ Add filter" (PostHog); segment chips appear after a filter is set [judgment].
- Date range: preset dropdown + custom calendar, often with prev / next period chevrons (Plausible, Umami, Simple Analytics).
- Compare: "vs Previous period" (Plausible), "+ Add comparison" (Fathom), "Compare | Previous period" (Stripe).
- Granularity: "Auto" (Fathom), "Group by Day" (PostHog), "Daily" (Stripe). Timezone label "UTC" (Fathom). Environment dropdown Production / Preview (Vercel docs) [fetched].
- Refresh: "Reload" button (PostHog), auto-refresh interval (Metabase). Overflow kebab for export, CSV (Vercel exports up to 250 rows per panel) [fetched].
- Sticky: the control row pins to the top on scroll (Plausible) [fetched].

**Main screen modules, typical order** [fetched, order as in Plausible / Fathom / Umami]:
1. KPI row: 4 to 6 metrics; clicking a KPI swaps the chart metric (Plausible, PostHog toggles).
2. Primary time series, full width, 300 to 400px plot, with comparison series and incomplete-period dash.
3. Two-up breakdowns: Sources | Pages (tabs inside each panel: Channels / Sources / Campaigns; Top / Entry / Exit pages).
4. Two- or three-up: Locations (map or country list) | Devices (Browsers / OS / Devices tabs).
5. Full width: Goals / Events with conversion rate columns; UTM campaigns.
6. Deeper reports on their own pages: funnel, retention grid, journeys, realtime (Umami sidebar, PostHog nav).

Mixpanel's docs say its line charts come with a sortable table of values below the chart [search-snippet]: a good pattern for the "pro" theme.

```
+--------------------------------------------------------------------------------------+
| [logo] ferngrid.app v   * 37 online        [Filter] [< Last 30 days >] [vs prev] [:] |
+--------------------------------------------------------------------------------------+
| VISITORS    | VISITS      | BOUNCE RATE  | VISIT DUR.  | TRIAL SIGNUPS | MRR         |
| 48.2k +12.4%| 61.9k +9.8% | 41.8% -3.2pt | 2m47s +5.0% | 1,284 +18.6%  | $86.4k +4.3%|
| ~~~/\~~~~   | ~~~/\~~~~   | ~~\__~~~     | ~~~~~/~     | __/----       | ___/--      |
+--------------------------------------------------------------------------------------+
| Visits  [Visitors|Visits|Signups]                       [Day v] [Line|Bar]    UTC    |
|  6k |              /\                                                                |
|  4k |             /  \                                                             . |
|  2k |  /\/\_/\/\_/    \_/\/\_/\/\_/\/\__/\/\_/\/\___/\/\                        ...: |
|   0 +-----------------------------------------------------------------------------   |
|      Nov 4         Nov 11         Nov 18         Nov 25         Dec 2    (- - prev)  |
+------------------------------------------+-------------------------------------------+
| SOURCES  Channels  Campaigns      [] (o) | PAGES  Entry  Exit                [] (o)  |
| Source                          Visits   | Path                     Views     Share  |
| [####################] Google   21.7k    | [##########] /           38.9k     20.8%  |
| [##############] Direct          14.3k   | [######] /pricing        21.6k     11.5%  |
| ...6 rows                    View all -> | ...8 rows                     View all -> |
+------------------------------------------+---------------------+---------------------+
| COUNTRIES (list + flag + bar)            | DEVICES (3 bars)    | FUNNEL (5 steps)    |
+------------------------------------------+---------------------+---------------------+
| RETENTION  weekly cohorts x W0..W5 heat grid                                         |
+--------------------------------------------------------------------------------------+
```

### 3. Data density norms

| Measure | Observed | Recommendation [judgment] |
|---|---|---|
| Container | 1088px Plausible, 1280px Fathom, 1152px content in Umami next to a 240px sidebar [fetched] | 1120 to 1280px, or fluid with 24px side padding for the dense theme |
| KPI count | 6 Plausible, Fathom, PostHog; 5 Umami; 3 live + 1 realtime Simple Analytics; 3 per row Stripe [fetched] | 4 to 6; 6 only if each cell keeps 160px+ |
| KPI value size | 19.2px/600 Plausible, 36px/700 Umami, 40px/400 Simple Analytics, 48px/220 Fathom [fetched] | Pick one: small-and-many (20 to 24px) or few-and-huge (40 to 48px light weight) |
| KPI label | 12px/600 uppercase (Plausible), 12.8px (Fathom), 14px/700 (Umami) [fetched] | 11 to 12px uppercase with 0.04em tracking, or 13px sentence case |
| KPI cell height | 65px (Plausible), 85px inside a 117px band (Fathom), about 137px (Umami) [fetched] | 72 to 120px |
| Chart plot height | about 320px (Plausible), about 330px (Fathom), about 360px (Umami) [fetched, measured on screenshots] | 280 to 360px main, 160 to 200px in small cards, 24 to 32px sparkline |
| List row height | 32px Plausible, 34px Umami, 37px Fathom [fetched] | 32px calm, 28px dense |
| List text | 14px (Plausible, Umami), 14.8px (Fathom), 16px (Simple Analytics) [fetched] | 13 to 14px; 12px only in the dense theme |
| Card padding / gaps | 20px padding + 20px gap (Plausible), 24px padding + 12px gap (Umami), 4px gaps (Fathom) [fetched] | 20 to 24px padding; 16 to 20px gap calm, 8 to 12px dense |
| Rows before "view all" | 9 (Plausible), 10 + "Next" (Fathom), 10 + "More" (Umami) [fetched] | 6 to 10; equalise row count across a 2-up pair so cards align |
| Radius / elevation | 6px + small shadow (Plausible), 6px + 1px border (Umami), 8px (Fathom), 1px border tiles (PostHog) [fetched] | One radius for all panels; border OR shadow, not both |

**Number formatting** (observed: "485k", "2.2M", "3.12", "53%", "5m 57s", "00:33", "$1,260.00", "$1.5K", "4.63k") [fetched]:
- Abbreviate in KPIs and lists (48.2k, 1.2M), full precision in tooltips and tables you can sort [judgment].
- One decimal for compact numbers under 100k (48.2k), none above (187k) [judgment].
- Percent-of-percent metrics (bounce rate, conversion) need "pts" deltas: 45.0% to 41.8% is "-3.2 pts", not "-7.1%". Plausible shows relative % even for bounce rate [fetched], which confuses readers [judgment].
- Currency: cents on the hero value ($86,420.00 or $86,420), abbreviated on axes ($80K) as Stripe does [fetched]. Durations as "2m 47s" not "167s".
- Always `font-variant-numeric: tabular-nums` and right-align numeric columns. None of the observed light refs set it explicitly (computed "normal") [fetched]; it matters more once numbers update live [judgment].

### 4. Charts in inline SVG (no library)

General setup [judgment]: one `<svg viewBox="0 0 600 240">` per chart; draw the plot in its own nested `<svg>` or `<g>` with `preserveAspectRatio="none"` and `vector-effect="non-scaling-stroke"` on lines so strokes stay 1.5px when stretched; keep axis text in a separate non-stretched layer (or in HTML around the SVG) so letters do not distort. Precompute coordinates: `x = i * W/(n-1)`, `y = H - v/max * H`, with max rounded up to a "nice" tick (1, 2, 2.5, 5 x 10^k). Plausible and Fathom draw their main charts in SVG; Umami and Simple Analytics use canvas [fetched DOM]. So SVG is a production-grade choice, not a toy.

| Chart | Technique | Notes |
|---|---|---|
| Line | `<path d="M0 180 L20 150 L40 162 ...">`, `fill="none"`, `stroke-width="1.75"`, `stroke-linejoin="round"` | Straight segments are honest for daily data (Plausible, Fathom, PostHog all use straight segments [fetched]) |
| Smooth line | Catmull-Rom to cubic `C` commands, tension 0.5; or monotone cubic to avoid overshoot below zero | Only for dense series (60+ points); smoothing invents peaks on sparse data [judgment] |
| Step line | `M0 180 H20 V150 H40 V162 ...` | Good for counts that change at discrete times (MRR, plan counts) |
| Area | Reuse the line path, then `L600 240 L0 240 Z`; `fill="url(#g)"` with `<linearGradient x1="0" y1="0" x2="0" y2="1">` stops at 0.15 / 0.05 / 0 opacity | Exactly Plausible's stops [fetched]; draw the line on top as a separate path |
| Comparison | Second path, same hue at 40 to 50% opacity or neutral grey, `stroke-dasharray="4 3"` | PostHog uses same hex + 50% alpha [fetched]; Stripe uses grey dashes [fetched] |
| Incomplete period | Split the last segment into its own path with `stroke-dasharray="2 3"` and no area fill under it | Seen in Plausible, Fathom, Simple Analytics, PostHog [fetched] |
| Gaps / nulls | Start a new subpath (`M`) after a null; never draw nulls as 0 | Zero-drops read as outages [judgment] |
| Gridlines | 4 to 5 `<line>` at nice ticks, 1px, `shape-rendering="crispEdges"`, very light (rgb 236,236,238 in Plausible [fetched]); dotted `stroke-dasharray="1 3"` for the Fathom look | No vertical gridlines except for intraday charts (Stripe hourly) |
| Axis ticks | Y: 4 to 5 labels, right-aligned at the left edge or on the right edge (Fathom, Stripe [fetched]). X: 5 to 7 dates; first + last only in small cards (Stripe [fetched]) | `font-size` 11 to 12px, muted ink, tabular figures |
| Hover without JS | Per-point `<g class="pt">` holding a transparent full-height `<rect>` + hidden rule `<line>` + dot `<circle>` + label `<text>`; CSS `.pt:hover line, .pt:hover circle, .pt:hover text {opacity:1}`; add `<title>` for a native tooltip and accessibility | Rects need `fill="transparent"` (not `none`) to catch the pointer |
| Bars | `<rect>` per bucket, width = 60 to 70% of the slot; top-only rounding via a `path` with arcs, or `rx="2"` and let the baseline overlap the axis | Overlaid bars (Umami: visitors inside views [fetched]) beat side-by-side for 2 related series |
| Sparkline | `viewBox="0 0 100 28"`, `preserveAspectRatio="none"`, non-scaling 1.25px stroke, end dot `r=2`, optional faint previous-period average as a 1px dashed baseline | Give it a baseline or a min/max range; a free-floating squiggle has no scale |
| Donut / ring | `<circle r="15.915" cx="18" cy="18">` (circumference 100), `stroke-width="4"`, `stroke-dasharray="64.8 35.2"`, `stroke-dashoffset="25"` to start at 12 o'clock; subtract 0.6 from each segment for a hairline gap | Only for true parts of a whole with 2 to 4 parts (device split) |
| Funnel | Horizontal bars per step, width = count / step1; drop-off label between steps; or Umami's vertical numbered steps with thin progress bars and a red "down 129" pill [fetched] | Avoid trapezoid funnels: the slanted shapes distort ratios |
| Heat / cohort grid | Use an HTML `<table>` or CSS grid, not SVG; 5 to 7 colour buckets; flip text to white above about 60% fill; future cells as empty light-grey cells (Umami [fetched]) | Dot-matrix variant: circle radius scaled by value (Umami weekday x hour [fetched]) |
| Horizontal bar list | HTML row with a positioned background bar `width: 64.8%` behind label text, value right-aligned | The house style of Plausible, Fathom, Simple Analytics [fetched]; cheap, readable, accessible |

**Not worth doing by hand** [judgment]: brush-to-zoom and pan, animated morphs between datasets, collision-aware tick thinning for every width, real geographic maps (projection + country paths are a 100 KB+ asset; use a ranked country list with flags and bars, or a coarse tile grid), Sankey / journeys, multi-axis charts, legends that toggle series (needs JS state). A static theme can fake one toggle with a CSS radio-hack, but keep it to one.

### 5. Colour usage for data

**What the references do** [fetched]:
- Single-hue charts dominate. Plausible: one indigo series, comparison as a paler area of the same hue. Fathom: two purples (#6a4cfe, #947fff) for two related metrics. Umami: two blues (dark visitors inside light views). Simple Analytics: one cyan. Stripe: one purple line + grey dashed comparison.
- Categorical colour is reserved for breakdown charts: PostHog ships 15 hues (#1d4aff, #621da6, #42827e, #ce0e74, #f14f58, #7c440e, #529a0a, #0476fb, #fe729e, #35416b, ...); Metabase's example mixes muted purple, lilac, pale teal, blue, green on one screen (busy).
- Plausible assigns a different pale tint per panel to the row bars (blue, orange, emerald, red at the "50" step) so panels are distinguishable without a legend; in dark mode the tints collapse to neutral grey [fetched].

**Rules** [judgment]:
- One accent hue for the primary series; lighter step of the same hue for the second series; grey or 45% alpha dashed for "previous period".
- Categorical palette: max 5 to 6 hues on a screen, plus a neutral grey for "Other". Order them by lightness contrast, not rainbow order. Never encode the same category in different colours across charts.
- Sequential ramp for heat grids and maps: one hue, 5 to 7 steps from near-surface to full accent (Umami map: #e1edfc to #2680eb [fetched]). Do not use red-to-green ramps.

**Delta semantics** (the point most themes get wrong):
- Observed correct handling: Plausible shows bounce rate down 12% with a green arrow [fetched]; Umami shows bounce rate up 9% in a red pill and visit duration down 3% in red [fetched]; PostHog shows bounce rate up 5% and LCP up 1% in red [fetched image]. Simple Analytics shows every negative number in a red pill [fetched].
- Rule: colour follows "good / bad", arrow follows "up / down". Metrics where down is good: bounce rate, churn, refund rate, LCP / INP / page load, cost per acquisition, error rate, time to first response. Flat (abs change under 0.5% or under the noise band) gets neutral grey, not green [judgment].
- Pair colour with arrow glyph and sign so it survives colour blindness. Prefer red/green tuned toward vermilion and teal; Umami's computed delta colours were lab(70.6 -66.5 45.8) green and lab(55.5 75.1 48.9) red [fetched].

**Status colours** [judgment]: live / online = green dot (all refs [fetched]); warning amber; error red; "estimated / partial" = dashed line + muted text (Stripe "Excludes payment record data" note [fetched]).

**Dark mode** [fetched Plausible dark]: near-black page, panels one step lighter, chart line lightened (indigo-400 range) and area fill lowered further; tinted row bars become neutral grey; deltas keep red/green. [judgment] Raise accent lightness about 10 to 15 L in OKLCH for dark, keep gridlines at 6 to 8% white, never pure #000 behind charts.

**Contrast** [judgment]: axis and muted labels at least 4.5:1 for 12px text (Fathom's axis grey #888f8b on white is about 3.3:1, below AA for small text); chart strokes, including a dashed comparison line, need 3:1 against the surface; share bars can be low contrast because the number carries the data.

### 6. Empty, loading and error states

| State | Observed | Recommendation [judgment] |
|---|---|---|
| First run / no data | Plausible: dashboard opens immediately with a banner showing the installation check; redirects to stats when the first pageview arrives; failed check offers check again, try another URL, instructions, manual verify [search-snippet, plausible.io docs]. Umami copy: "Tracking code", "No data available.", "Your dashboard is empty. Click Design to add your first component." [fetched en-US.json] | Show the real layout with a ghosted sample chart, a copyable `<script>` snippet card, and a "Waiting for first event" status with a pulsing dot |
| Loading | Plausible: below-fold panels keep their full height (430px) and show a centered ring spinner [fetched]. Fathom: lazy panels are blank white cards until scrolled in [fetched]. Stripe Apps ships a Spinner component [fetched docs] | Skeletons for KPI cells and list rows (fixed heights, no layout shift); spinner only for charts; never shift card heights |
| Incomplete period | Dashed / dotted last segment in Plausible, Fathom, Simple Analytics, PostHog [fetched] | Dash + no area fill + "Today (partial)" in tooltip; never compare a partial day to a full one |
| Comparison with no prior data | Stripe: "$0.00 previous period" in grey [fetched] | Show "No prior data" instead of "+infinity%"; hide the delta |
| Empty value | Stripe Payouts: a single dash glyph [fetched] | Dash in muted ink, not "0" |
| Future cells | Umami retention: light-grey empty cells for days not reached yet [fetched] | Distinct from 0%: hatched or empty, with no number |
| Error | Umami copy: "Something went wrong." [fetched] | Inline in the failed card only: muted icon, one line of cause, "Retry" button; rest of dashboard stays live |
| Freshness | Stripe: "Updated 3:28 PM" per card [fetched]; Metabase auto-refresh 1 to 60 min [fetched] | Footer timestamp or a header "Live" pill; show the timezone |
| Permission / plan limit | Not observed | Blurred chart under a lock card ("Funnels are on the Team plan"), keep the frame so layout does not jump |

### 7. What makes analytics dashboards look generic or AI-generated

| Tell | Fix |
|---|---|
| Four identical rounded white cards with soft drop shadows, icon in a coloured circle top-left, arrow pill bottom-right | Join KPIs into one strip with hairline dividers (Plausible, Umami) or a single solid band (Fathom); no icons; delta as text + glyph |
| Purple-to-blue gradients on cards, headers or chart fills | Flat surfaces; gradient only as a 15% to 0% vertical fade under a line |
| Chart.js / Recharts defaults: legend box on top, 10 vertical gridlines, every point a circle, rainbow series | 4 to 5 horizontal gridlines, no point markers until hover, one hue + one comparison, legend dot next to the KPI (Fathom) |
| Fake round numbers (10,000 users, 50% growth, $100k) and sparklines that all rise smoothly | Odd, internally consistent numbers (48,210 / 1,284), weekly seasonality, a spike with a reason, a dip with a reason |
| Lorem metric names ("Metric A", "Total Data", "Engagement Score") | Domain metrics with definitions: Trial signups, Visit duration, Bounce rate, MRR |
| Emoji as icons; mixed icon sets | One stroke icon set at 1.5px, or none; favicons and flags in lists are the only colour images |
| Inconsistent radii (24px cards, 8px buttons, 12px pills) | One radius token for panels, one for controls (e.g. 6 / 4) |
| Sparkline with no baseline, axis or comparison | Add a faint previous-period average line or min/max labels |
| Donut charts for non-parts-of-whole (traffic over time, top pages) | Bars or bar-lists; donut only for 2 to 4 shares summing to 100% |
| Gridlines darker than the data | Gridlines at about 8% ink or lighter than every series |
| Legends far from the data, at the bottom of a tall chart | Direct labels at line ends, or legend inline with the title |
| Green for every increase (bounce rate up shown green) | Polarity per metric (see section 5) |
| Bars labelled on every value plus dual y-axes (the Metabase example does both [fetched]) | Label only the max, the last, and the hovered value; split dual-axis charts into two |
| Uniform 12-column grid of equal cards, no hierarchy | One hero chart full width, then 2-up, then 3-up; vary card size by importance |
| No date range, timezone or "updated at" | Always show period, comparison period and freshness |

### 8. Three aesthetic directions

**A. "Almanac" (calm editorial, light).** A printed field almanac: quiet paper, the numbers are the headline.
- Type: Newsreader (headings and the big KPI numbers, opsz axis, weight 400); Instrument Sans (UI, labels 12px uppercase +0.06em); IBM Plex Mono (table figures, axis ticks).
- Colour: surface #F6F3EC, panel #FFFDF8, ink #1F1D1A, muted #6E685E, hairline #E4DED2, accent #1F5F5B (deep teal ink), comparison #918979 dashed (3.4:1 on panel). Up good #2F7D4F, down bad #B0412E, neutral #8C857A. Data palette: #1F5F5B teal, #C08A2B ochre, #A6492E brick, #4E5D6C slate, #7E9A72 sage. Heat ramp: #EEF3F1, #CFE0DB, #9EC2B9, #5F9389, #1F5F5B.
- Shape: radius 2px, 1px hairline rules, zero shadows; sections divided by rules, not boxed cards (closest to Simple Analytics' cardless page).
- Charts: 1.5px teal line, 12% to 0% area fade, dotted gridlines, y labels on the right (Fathom), first/last x labels in small cards, bar-lists with paper-tinted bars.
- Nearest: Simple Analytics + Fathom.

**B. "Night Shift" (dense pro, dark).** An ops console at 2 AM: everything visible at once, nothing decorative.
- Type: Archivo (variable width; 87.5% width for labels and table headers, 100% for titles); JetBrains Mono for all numbers.
- Colour: surface #0E1013, panel #15181D, raised #1C2027, hairline #262A31, ink #E6E8EB, muted #8A919C, accent amber #F2B33D (focus, selection, live pill). Data palette tuned for dark: #5AA9FF, #F2B33D, #4FD1A5, #FF7A6B, #B48CFF, other #6B7480. Up good #4FD1A5, down bad #FF7A6B. Heat ramp: #1A2230, #1E3550, #24507E, #3478BE, #5AA9FF.
- Shape: radius 4px panels / 3px controls, 1px borders, no shadows, 8px gutters, 28px rows, 12px table text, KPI values 22px mono.
- Charts: step lines for counts, previous period same hue at 45% dashed, CSS crosshair hover, annotation pins on the x-axis (PostHog "9+" badges), sortable value table under the main chart (Mixpanel pattern).
- Nearest: PostHog (density, annotations) with Plausible's dark-mode restraint.

**C. "Treasury" (polished fintech, light, cool).** A private-bank statement: precise, quiet, expensive.
- Type: Hanken Grotesk (UI and headings, 600 for values); DM Mono for figures in tables and axes (check tnum in Hanken; fall back to DM Mono wherever columns must align).
- Colour: surface #F7F8FA, card #FFFFFF, ink #0B1B2B (navy ink), muted #5B6B7C, hairline #E3E8EE, accent #0E7C66 (evergreen, for links, active filter values, primary series), comparison #848E9D dashed (3.3:1 on white). Up good #0E7C66, down bad #C2412D. Data palette: #1C3A5E navy, #0E7C66 evergreen, #B7892E gold, #B5573B clay, #6B7F96 steel. Heat ramp: #EAF4F1, #C4E2DA, #8CC4B6, #4A9C89, #0E7C66.
- Shape: radius 10px cards with 1px #E3E8EE border and a 0 1px 2px rgba(11,27,43,.04) shadow; 999px pill filter bar ("Date range | Last 30 days", "Compare | Previous period"); 3-column grid of chart cards.
- Charts: thin 1.75px lines, y labels on the right, first/last x labels, grey dashed comparison, "Updated 2:41 PM" + "View more" card footers, a "Today" intraday strip with a dot at now; cents on hero values.
- Nearest: Stripe Dashboard home.

### 9. Realistic content (fictional)

**Company:** Ferngrid (ferngrid.app), scheduling, reminders and invoicing for independent physiotherapy clinics. Fictional; not a real brand. Period: Last 30 days, Nov 4 to Dec 3, 2026 (Dec 3 partial), compared with Oct 5 to Nov 3. Launch: Product Hunt launch on Tue Nov 17. Dip: US Thanksgiving Thu Nov 26 to Fri Nov 27. Realtime: "37 online now"; last event "trial_created, Leeds UK, 2 min ago".

| KPI | Value | Previous | Delta | Sparkline shape |
|---|---|---|---|---|
| Visitors | 48,210 (48.2k) | 42,890 | +12.4% (good) | weekly comb, tall spike day 14, settles slightly higher |
| Visits | 61,940 (61.9k) | 56,410 | +9.8% (good) | same as visitors |
| Bounce rate | 41.8% | 45.0% | -3.2 pts (good, green) | jumps to about 52% on launch day, then drifts down to 39% |
| Visit duration | 2m 47s | 2m 39s | +5.0% (good) | flat with a launch-day dip (drive-by traffic) |
| Trial signups | 1,284 | 1,083 | +18.6% (good) | step up after launch, weekend troughs |
| MRR | $86,420 | $82,860 | +4.3% (good) | slow climb, small dip Nov 30 (month-end churn) |

Derived: pageviews 187,300 (3.02 views per visit); visitor to trial 2.66%; 1,213 paying clinics, ARPU $71.24.

**Daily visits (sum 61,940; weekdays about 2,000 to 2,400, weekends about 1,200 to 1,300):**
Nov 4 2,160 / Nov 5 2,030 / Nov 6 1,850 / Nov 7 1,270 / Nov 8 1,180 / Nov 9 2,110 / Nov 10 2,290 / Nov 11 2,170 / Nov 12 2,130 / Nov 13 1,950 / Nov 14 1,170 / Nov 15 1,330 / Nov 16 2,200 / **Nov 17 5,860 (launch)** / Nov 18 3,940 / Nov 19 2,980 / Nov 20 1,960 / Nov 21 1,200 / Nov 22 1,300 / Nov 23 2,230 / Nov 24 2,420 / Nov 25 2,370 / **Nov 26 1,180 (holiday)** / Nov 27 1,420 / Nov 28 1,250 / Nov 29 1,330 / Nov 30 2,420 / Dec 1 2,470 / Dec 2 2,460 / **Dec 3 1,310 (partial, draw dashed)**.

**Top pages** (share of 187,300 pageviews; top 8 = 72.1%, other 214 pages 52,260 = 27.9%):

| Path | Visitors | Pageviews | Share |
|---|---|---|---|
| / | 29,870 | 38,940 | 20.8% |
| /pricing | 11,420 | 21,610 | 11.5% |
| /features/scheduling | 8,930 | 16,880 | 9.0% |
| /blog/no-show-fees-guide | 12,760 | 15,230 | 8.1% |
| /signup | 4,210 | 13,470 | 7.2% |
| /features/invoicing | 6,140 | 11,050 | 5.9% |
| /launch | 7,880 | 9,720 | 5.2% |
| /docs/calendar-sync | 2,960 | 8,140 | 4.3% |

**Sources** (visits, sums to 61,940): Google 21,680 (35.0%) / Direct 14,250 (23.0%) / Product Hunt 7,430 (12.0%) / ChatGPT and AI assistants 4,340 (7.0%) / LinkedIn 3,720 (6.0%) / Newsletter, utm_medium=email 2,480 (4.0%) / Other, 38 sources 8,040 (13.0%).

**Countries** (visitors, sums to 48,210): United States 15,430 (32.0%) / United Kingdom 6,750 (14.0%) / Germany 4,340 (9.0%) / Canada 3,370 (7.0%) / Australia 2,890 (6.0%) / Netherlands 1,930 (4.0%) / Other, 71 countries 13,500 (28.0%).

**Devices** (visitors): Desktop 31,240 (64.8%) / Mobile 15,960 (33.1%) / Tablet 1,010 (2.1%).

**Funnel** (unique visitors, 30 days): Visited site 48,210 -> Viewed /pricing 11,420 (23.7%) -> Started signup 3,560 (31.2%) -> Created trial 1,284 (36.1%) -> Upgraded to paid 168 (13.1%). Overall 0.35%; from pricing 1.47%.

**Weekly retention** (trial cohorts by Monday signup week, % still active; Week 0 = 100%):

| Cohort | Size | W0 | W1 | W2 | W3 | W4 | W5 |
|---|---|---|---|---|---|---|---|
| Oct 26 | 262 | 100% | 64% | 52% | 47% | 44% | 42% |
| Nov 2 | 241 | 100% | 61% | 50% | 45% | 43% | |
| Nov 9 | 255 | 100% | 66% | 55% | 49% | | |
| Nov 16 (launch) | 498 | 100% | 48% | 37% | | | |
| Nov 23 | 219 | 100% | 63% | | | | |
| Nov 30 (in progress) | 142 | 100% | | | | | |

Story the grid tells: the launch cohort is twice as big and retains worse. In-window trials: 170 of the Nov 2 cohort + 255 + 498 + 219 + 142 = 1,284.

**Events** (30 days, total / unique): pageview 187,300 / 48,210; outbound_link_click 6,270 / 3,880; pricing_toggle_annual 4,910 / 3,020; signup_started 4,120 / 3,560; docs_search 2,830 / 1,140; trial_created 1,284 / 1,284; calendar_connected 702 / 702; first_invoice_sent 455 / 455; plan_upgraded 168 / 168; demo_booked 96 / 94.

**Revenue side panel:** new MRR +$9,912 (168 upgrades, about $59 avg first plan), churn and contraction -$6,352, net +$3,560. Failed payments 23 ($1,640), recovered 17.

---

## Part 2. CRM dashboards and app screens


Tags: [fetched] = page, CSS, source or served screenshot actually read; [search-snippet] = search results only; [second-hand] = reviews; [judgment] = general design norm. Sources: Attio, Pipedrive and Close help `.md` pages plus their screenshots; Twenty source on GitHub; SLDS 2.24.5 CSS on unpkg; HubSpot KB text (no HubSpot screenshots viewed). Nothing useful came back from: the Trailhead Home tour (nav text only), the SLDS empty-state guideline (25 chars), Attio's academy record-pages `.md` (404), the Folk help article (title and TOC only).

### 1. References

**Attio** (spreadsheet-like modern) [fetched: help pages plus 4 screenshots viewed]
URLs: attio.com/help/reference/managing-your-data/views/create-and-manage-table-views, .../create-and-manage-kanban-views, .../attio-101/attios-data-model/understanding-records
- Table: checkbox column, then the record column (logo or avatar plus an underlined name), and every header carries a small grey type icon. Hairlines run both ways. A footer row shows the record count under the first column and "+ Add calculation" under each other column, so every column can aggregate.
- Values: select options are tinted pills with darker text in the same hue. Status is a coloured dot plus plain text, not a pill. Dates are absolute ("Nov 17, 2025"), and any date column can switch to relative ("in 3 days"). Currency columns toggle label, decimals and grouping.
- Toolbar has two rows. Row 1: view switcher dropdown (icon plus view name), View settings, then Import/Export and a solid blue "+ Add <object>" on the right. Row 2: Sort and Filter as dashed-outline ghost chips. Enriched columns get a small sparkle icon.
- Kanban: column header is a colour dot, the stage name and a grey count chip, with no sum in the screenshot. On a card, every attribute row starts with a grey type icon and values show as chips (person chip with avatar, tinted select, blue outlined domain pill). The card footer has note, task and comment icons on the left and a clock with days in stage ("3d") on the right. Columns collapse to colour, name and count; cards collapse to name only.
- Record page: the left panel is about 32% of the 1829px capture. It holds name and logo, an action row ("Add to list" plus icon buttons), then attribute rows: icon and grey label on the left, value on the right, "No values" in grey when empty. Below that is a Lists section showing each list membership with a status dot. On the right are tabs with counts (Emails 12, Notes 4, Tasks 6). The Overview tab opens with a Highlights grid of up to 6 widget cards (3 by 2), then Activity, Emails and Notes lists with timestamps right-aligned ("6 hours ago", "Yesterday", "Nov 23").
- Filter groups use And/Or toggles. An edited view offers Save for everyone, Save as new view or Discard changes.

**Twenty** (open source, spreadsheet-like) [fetched: source plus README screenshot]
URLs: github.com/twentyhq/twenty, `packages/twenty-ui/src/theme/constants/`, `packages/twenty-front/src/modules/object-record/record-table/constants/`
- Hard numbers: table row 32px, column min width 104px, checkbox column 28px (theme token says 32px), drag handle 12px, cell padding 8px, board column 200px, record side panel 500px. Icons are 14/16/20/24px with strokes 1.6/2/2.5. Radius scale is 2/4/8px plus pill. Fonts are Inter and DM Mono.
- Neutrals are a 12-step grey ramp in display-p3. Text is 0.2/0.4/0.6 (about #333/#666/#999) and borders are 0.922/0.945 (about #EBEBEB/#F1F1F1). The accent is a single blue.
- There are 25 named hues (Radix-style names such as tomato, jade, iris, plum, bronze). In light mode a tag is a step-3 tint background with step-11 text. Dark mode swaps to a deep tinted background with light tinted text.
- In the screenshot, kanban column headers are tinted pill labels plus a count. A card starts with a company chip, then icon-prefixed rows (amount, owner chip, star rating, date, contact chip), and "+ New" sits at the foot of each column. The view switcher shows a count ("All Companies · 9").

**Pipedrive** (sales-pipeline classic) [fetched: KB plus 4 screenshots viewed]
URLs: support.pipedrive.com/en/article/the-rotting-feature, /deal-detail-view, /insights-reports-deal-conversion
- Board: column headers have chevron-notched right edges, so the row reads as a process. Line 1 is the stage name in bold; line 2 is a balance-scale icon, the sum and "· 3 deals". The toolbar has a view toggle group (pipeline, list, forecast, archive), a green split "+ Deal" button, a "13 deals" total, a pipeline selector, a pencil to edit stages, Filter, and "Sort by: Next activity".
- Card: bold title (up to 2 lines), grey truncated "org, person" subtitle, and a footer with owner glyph, a red "23d" idle pill when rotting, and the value. A status glyph sits on the right: yellow warning triangle, red circle-arrow or grey chevron. The glyphs are observed; that they encode next-activity state is my [judgment]. An optional short colour label stripe sits on top, and a rotten card gets a pink-red tinted fill.
- Rotting threshold is set per stage, in days. Finished activities, notes and emails reset the timer; a scheduled future activity does not.
- Deal page: title, owner, followers, and solid green Won and red Lost buttons. Below them a full-width chevron progress bar shows days spent per completed stage. The left sidebar (about 33%) holds Summary (label pill, value, products, person, org) and Details with right-aligned labels. The right side stacks composer tabs, then "Focus" (upcoming), then "History" with count chips and Changelog, on a timeline rail with icon nodes. Stage changes appear inline as "Stage: A → B" with actor and time.
- Insights: the funnel report draws one column per stage, shows the % of deals that reached it, and puts the win rate on top. Goals track deals added, progressed or won by count or value. The filter builder uses rows of [entity][field][operator][value] on a dotted rail, with uppercase summary crumbs.

**HubSpot** (pipeline classic, mid-market) [fetched KB text; record layout is search-snippet]
URLs: knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view, /records/use-the-updated-board-view
- Lanes show Total and Weighted amount. Lane summary takes up to 3 metrics and can sit at the bottom of the lane, and currency can be abbreviated ($2K). Lane colours are editable. A "No [property]" lane is optional and lanes collapse.
- A card holds up to 15 display items (example: 9 properties, 4 associations, 1 section). Empty properties can show or hide. Quick actions (note, task) sit bottom-left and an activity hover (previous and next) sits bottom-right.
- Record page has 3 zones: left properties and actions, middle tabs (timeline, overview), right association cards (Companies, Deals, Tickets) [search-snippet].

**Salesforce Lightning** (enterprise) [fetched: SLDS CSS, path blueprint, Trailhead path/kanban unit]
URLs: lightningdesignsystem.com/components/path/, trailhead.salesforce.com (leads_opportunities_lightning_experience)
- Path: each step is a chevron built from two skewed halves (about 28 to 30 degrees), 2rem tall. State colours from CSS: incomplete #F3F3F3, complete #3BA755 (label swaps to a check), current white with a #014486 inset edge, active #014486, lost #EA001E, won (current) #2E844A.
- An expandable coaching panel sits under the path: Key Fields (max 5 per step), Guidance (max 1,000 chars) and "Mark Status as Complete". The record page stacks the Highlights panel above the Path [search-snippet].
- Table: body 13px. Header row is #F3F3F3 with bold #444 text and is 2rem tall when fixed. Cells are padded 4px 8px, with 24px buffers on the first and last columns. Avatars are 20/24/32px with a 4px radius. Brand blue is #0176D3.
- Kanban groups by Stage, and each column summary is the sum of Amount (any field, or None), rounded to "7.4M" [search-snippet]. Home has a Performance chart (quarterly goal, Closed plus Open >70% line), an Assistant to-do list and Top Deals [search-snippet].

**Close** (inside sales, action-first) [fetched: help.close.com/docs/opportunity-pipeline-view.md]
- Value basis switches between one-time, monthly and annual. Expected value = Value × Confidence. Value display has 3 modes (minimal, all actual, all expected).
- Dragging a card into the drop zones at the bottom of the board marks it Won or Lost. The board filters by Smart View (a saved search pinned in the left nav) and by close or created date.

**Folk** (relationship-light, Notion-like) [search-snippet; second-hand reviews]
- Groups hold People and Companies tabs, each with table or pipeline views. Pipeline columns come from a chosen "Group by" field, and dragging a card rewrites that tag. Shift-click multi-selects cards for merge or add-to-group. Reviewers call it clean and Notion-like.

### 2. Screen anatomy

- **Shell** [judgment, informed by Attio/Twenty]: a workspace switcher (logo, name, chevron) on top. Then search (Cmd K), a Home/Inbox/Tasks block with unread counts, an Objects list (Deals, Companies, People, each a small coloured glyph square), a FAVORITES section (pinned records and views) and settings at the bottom. The sidebar is a quiet grey, one step off the canvas.
- **Page header**: object icon and title, a view switcher showing a count, and view type tabs (Board | Table | Forecast). On the right: Import/Export and the primary "+ Deal". A second row holds Filter and Sort chips, active filter chips (`Owner: Me ×`), and a dirty-view bar (Save / Save as new / Discard).
- **(a) Home**: a KPI strip of 4 to 5 tiles (open pipeline, won this quarter, win rate, cycle days, forecast vs target), then deals-by-stage bars, a tasks-due list (overdue first, in red), an activity feed, and a leaderboard with quota bars. Salesforce's take on Home: performance vs goal chart, an assistant to-do list, top deals [search-snippet].
- **(b) Kanban**: the column header shows stage, probability, count, sum and weighted sum. A card shows name, company, amount, owner initials, close date and an idle-days badge. Rotting is a red tint plus an "Nd" pill. Won/Lost drop zones sit at the bottom of the board (Close). Cards tilt slightly and lift on drag [judgment].
- **(c) Table**: sticky header and sticky first column, checkbox column, and right-aligned money in tabular figures. Stage shows as dot plus label. Inline edit opens a cell popover. An aggregation footer and a bulk bar appear on selection (`3 selected · Edit · Assign · Move stage · Delete`).
- **(d) Record page**: about one third properties and two thirds tabs and timeline (Attio and Pipedrive measured). Under the header sits a stage path. Composer tabs sit above the timeline, and upcoming items are pinned above history.
- **(e) Filters**: each chip reads [field][operator][value] with a ×. The advanced builder stacks rows on a rail with an And/Or toggle per group, and a summary line counts the active filters.

Home dashboard (low-fi):
```
+---------------+------------------------------------------------------------------------------+
| (W)Wrenfield v| Home   Thu 3 Dec · Q4 wk 10 of 13   [This quarter v] [Team v] [+ Deal]       |
| Search  Cmd K +------------------------------------------------------------------------------+
| Home          | OPEN PIPELINE | WON THIS QTR | WIN RATE | AVG CYCLE | FORECAST VS TARGET     |
| Inbox       3 | $546.6K  ~~~  | 4 · $182.0K  | 31%      | 65 days   | $357.7K/$380K [####|]  |
| My tasks    5 | +9.7% vs 30d  | +1 vs Q3     | +4 pts   | -6 days   | 94% · gap $22.3K       |
| Deals         +-----------------------------------------+------------------------------------+
| Companies     | PIPELINE BY STAGE        sum   weighted | TASKS DUE                       5  |
| People        | Discovery    ##          54.5K    5.5K  | ! Wed 2  Re-book Fennick survey    |
| Reports       | Site survey  ########   166.0K   41.5K  | o Today  MSA redlines to Ines      |
| ------------- | Pilot        ######     133.7K   53.5K  | o Today  Review Saltmarsh report   |
| FAVORITES     | Proposal     ###         63.8K   38.3K  | o Fri 4  Vellum proposal v2        |
| * Marrow&Pike | Negotiation  ######     128.6K  102.9K  +------------------------------------+
| * Closing Dec +-----------------------------------------+ LEADERBOARD  won this qtr  quota   |
|               | ACTIVITY                        All v   | 1 (PR) Priya $110.1K [######] 145% |
|               | 40m  Jonah   call  Marrow & Pike        | 2 (ME) Mei    $42.0K [###   ]  55% |
| (JO) Jonah  v | 3h   Priya   email Saltmarsh Pharmacy   | 3 (TO) Tomas  $29.9K [##    ]  39% |
+---------------+-----------------------------------------+------------------------------------+
```

Pipeline kanban (low-fi):
```
Deals  [New business v] [Board|Table|Forecast]  Filter  Sort: Close date        [Import] [+ Deal]
Owner: Any x   Close: Any x   + Add filter                8 open · $546,550 · weighted $241,570
+---------------+---------------+---------------+---------------+---------------+---------------+
|Discovery  10% |Site survey 25%|Pilot      40% |Proposal   60% |Negotiation 80%|Won (Q4)  100% |
| 2 · $54,500   | 2 · $166,000  | 2 · $133,650  | 1 · $63,800   | 1 · $128,600  | 4 · $182,000  |
+---------------+---------------+---------------+---------------+---------------+---------------+
|Brackwater Sea.|Kellerby Regio.|Saltmarsh Phar.|Vellum Clinical|Marrow & Pike  |Quarryhill Vet |
|3 warehouses   |pharmacy fridge|38 sites       |freezer audit  |renewal + 240  |9 branches     |
|(PR) $36,000   |(AM) $112,000  |(PR) $86,400   |(AM) $63,800   |(JO) $128,600  |(PR) $38,600   |
|Feb 27  ·  2d  |Jan 30  ·  1d  |Dec 19  ·  3h  |Dec 22  ·  1d  |Dec 12  ·  40m |Won Dec 1      |
|---------------|---------------|---------------|               |               | ...3 more     |
|Copperleaf Flo.|!Fennick Meal K|Ashgrove Dairy |               |               |               |
|(TO) $18,500   |(JO) $54,000   |(ME) $47,250   |               |               |               |
|Mar 13  ·  6h  |Jan 16 [9d] red|Jan 9   ·  4d  | + New         | + New         |               |
+---------------+---------------+---------------+---------------+---------------+---------------+
   [ drop: Lost ]          (! = rotting card: red tint + "9d" pill)    [ drop: Won ]   (board foot)
```

Deal record page (low-fi):
```
< Deals / Marrow & Pike · renewal + 240 sensors          (JO) Jonah v  [Won] [Lost]  Follow ...
[ Discovery 4d > Site survey 12d > Pilot 21d > Proposal 9d > NEGOTIATION 6d > Closed ]
+-----------------------------+----------------------------------------------------------------+
| (MP) Marrow & Pike          | Overview  Activity 23  Emails 14  Notes 5  Tasks 2  Files 3    |
| [+ Task] [Note] [Email] ... | +------------+------------+------------+                       |
| DEAL                        | | Amount     | Close date | Weighted   |   highlights, max 6   |
| Amount       $128,600       | | $128,600   | Dec 12     | $102,880   |                       |
| Stage        o Negotiation  | +------------+------------+------------+                       |
| Probability  80%  [####- ]  | UP NEXT                                                        |
| Close date   Dec 12, 2026   |  o Today   Send MSA redlines back to Ines           (JO)       |
| Owner        (JO) Jonah     | HISTORY                    All  Calls 6  Emails 14  Changelog  |
| Term         36 months      |  |-(c) 40m   Call, 18 min · Jonah with Ines Calloway           |
| PEOPLE  3                   |  |-(e) 2d    Email from Ines · redlines attached (1)           |
| (IC) Ines Calloway, VP Ops  |  |-(s) 6d    Stage: Proposal → Negotiation · Jonah             |
| COMPANY                     |  |-(n) 9d    Note · pricing approved by their CFO              |
| Marrow & Pike Provisions    |                                                                |
+-----------------------------+----------------------------------------------------------------+
```

### 3. Data density norms

| Item | Observed | Recommendation for the theme |
|---|---|---|
| Table row | Twenty 32px [fetched]; Attio pitch about 36px if the capture is 2x [judgment] | 32 compact / 36 default / 44 comfortable |
| Table text | SLDS body 13px, header bold #444 on #F3F3F3 [fetched] | 13px cells, 12px header (medium weight, muted) |
| Cell padding | Twenty 8px horizontal, SLDS 4px 8px, SLDS first/last 24px [fetched] | 8 to 10px, 16px gutter on the first column |
| Column widths | Twenty min 104px, checkbox 28 to 32px [fetched] | name 240 to 280, money 112, stage 140, owner 140, date 112 |
| Kanban column | Twenty 200px [fetched]; Pipedrive about 185px in a 1000px capture | 232 to 260px for 6 stages on 1440 wide |
| Card | Pipedrive 3 lines, about 80px; Attio 6 icon rows; HubSpot max 15 items [fetched] | 4 rows: name, company, owner plus amount, date plus idle |
| Card padding | Pipedrive about 10px, Attio about 12px (screenshots) | 10 to 12px, 6 to 8px gap between cards |
| Avatars | SLDS 20/24/32px [fetched] | 20 in rows, 24 on cards, 40 to 48 on the record header |
| Icons | Twenty 14/16/20/24px, stroke 1.6 to 2 [fetched] | 14px in tables, 16px in nav |
| KPIs | Attio max 6 highlights, HubSpot max 3 lane metrics, SF max 5 key fields [fetched] | 4 to 5 KPI tiles; 1 hero plus 4 compact also works |
| Sidebar | Twenty side panel 500px [fetched]; nav width not seen | nav 232px (56 collapsed); preview drawer 480 to 520px |
| Record split | Attio about 32/68, Pipedrive about 33/67 (measured) | 320 to 360px fixed properties column, timeline fluid |

- **Numerals** [judgment]: `font-variant-numeric: tabular-nums` on every money, count and percent. Amounts are right-aligned in tables and left-aligned on cards.
- **Currency**: full in tables ($128,600). Abbreviate in KPI tiles and lane headers ($546.6K, $1.2M) like HubSpot's toggle and Salesforce's 7.4M. Do not show cents on deal values.
- **Dates**: absolute short ("Dec 12") for close dates. Relative ("40m", "3h", "Yesterday", "4d") for activity under 7 days, then absolute ("Nov 23"), as Attio does [fetched]. Overdue tasks get red text plus the weekday. Days in stage as "6d" chips (Attio "3d", Pipedrive "23d"); cycle time spelled out ("65 days").

### 4. Charts in inline SVG (no library)

- **Funnel / stage bars**: one `<rect>` per stage, width = value / max × W, stacked vertically. Centre each with x = (W - w) / 2 for a funnel silhouette, or draw trapezoids with `<polygon>`. Put the conversion % in the gap between stages.
- **Deals by stage (horizontal bars)**: rows 24 to 28px tall. Stage label in HTML on the left, then the bar track plus fill. Use a darker inner `<rect>` for the weighted part and a tabular value on the right. Direct labels, no axis.
- **Pipeline over time (area)**: precompute points into `M x,y L ...`. Close the area path to the baseline and fill it with a `linearGradient` from 24% to 0% opacity, with a 1.5px stroke line on top. Draw 3 dashed gridlines and label only the last point.
- **Win/loss donut**: two `<circle r="40" pathLength="100">` with `stroke-dasharray="31 69"` and `stroke-dashoffset`, rotated -90. Leave a 1-unit gap between arcs. Put the centre label in HTML.
- **Forecast vs target**: a stacked rect (won solid + weighted forecast with a `<pattern>` hatch) and the target as a dashed `<line>` with a small label. One bar per month or per rep.
- **Sparklines**: `viewBox="0 0 100 24" preserveAspectRatio="none"`, a polyline with `vector-effect="non-scaling-stroke"`, and an end dot as a `<circle>` (HTML if it must stay round).
- **Activity heat grid**: 7 × 13 `<rect>` cells (one quarter), 4 opacity buckets of the accent. CSS grid divs work equally well.
- **Avatar stacks**: HTML, not SVG (24px circles, -6px overlap, 2px surface-colour ring, "+3" chip). **Probability meter**: 5-segment bar or a 4px track. **Score ring**: one circle with dasharray and `pathLength=100`.
- **Not worth hand-rolling**: smart tooltip collision, zoom or brush, animated data transitions, auto tick generation with label collision, Sankey stage flows, maps, and anything with more than 2 axes.

### 5. Colour usage

- **Tag/pill styles**: Attio and Twenty tint the background and use darker text in the same hue (Twenty: step-3 bg, step-11 text); Attio shows status as dot plus label [fetched]. Pipedrive uses a small solid label chip (yellow "TOP CLIENT") and a colour stripe on cards; Salesforce fills path steps solid [fetched]. Rule [judgment]: tint pills for categories, dot plus label for stage in tables, solid only for Won/Lost and the current path step.
- **Stage colours**: Salesforce goes neutral to green (grey #F3F3F3, complete #3BA755, current navy #014486, lost #EA001E) [fetched CSS]; HubSpot and Attio let users colour each stage [fetched]. For a theme [judgment]: open stages as one hue ramping light to dark, or 5 muted hues of equal lightness. Keep green for Won and red for Lost or rotting only.
- **Deltas**: green up and red down, except metrics where lower is better (cycle days, cost) which invert. Always name the comparison period. Use a neutral grey for "flat" (under 1%).
- **Washes** seen as alpha hex in Twenty: success #00A43319, danger #F3000D14, warning #FF9C0029, info #0047F112 [fetched]. These are good for banners and tinted rows (a rotting card tint).
- **Owner colours**: Attio shows initials on coloured circles (orange D, red T, amber R) [fetched screenshot]. Hash the user id to one of 8 hues at fixed lightness, and keep initials dark on light tint so they read without colour.
- **Hue budget** [judgment]: 1 brand accent, 3 semantics (success, warning, danger), plus the stage ramp. Category tags (industry, source) are where a rainbow creeps in (Attio's demo already uses about 7 hues across one table); cap them at 6 muted hues.
- **Dark mode**: Twenty surfaces are about #171717 / #1B1B1B / #1D1D1D, never pure black, and text is about #EBEBEB [fetched, converted from p3]. Tags flip to a deep tinted bg with light tinted text, and borders do the work shadows did in light mode.

### 6. Empty, loading and error states

- **First-run pipeline**: draw all stage columns with probabilities and zero sums, so the structure teaches the process. One primary "add deal", a secondary "import CSV", and a one-line hint that cards drag between stages [judgment].
- **Empty table**: Twenty titles it as an imperative naming the object type, with a subtitle offering two ways in (API or manual entry) [fetched source]. Attio keeps Import/Export permanently in the header [fetched].
- **Empty fields and timeline**: empty attributes show "No values" or "Not set" in grey inline (Attio) [fetched]. Pipedrive puts an inline composer placeholder above an empty history [fetched]. Twenty ships dedicated light and dark empty-timeline illustrations [fetched file names].
- **No search results**: SLDS treats empty search, unconfigured features and some errors as empty states: a message is required, a CTA and illustration are optional, and the headline starts with a verb [search-snippet]. Echo the query, then offer "clear filters" and "search all objects".
- **Loading** [judgment]: skeleton rows at the exact row height (32 to 36px) with a widths pattern per column. Kanban shows 2 to 3 grey cards per column, with header sums as grey bars. No spinners inside tables, and respect `prefers-reduced-motion`.
- **Sync errors**: Pipedrive warns that some email actions reset rotting while staying invisible in the changelog [fetched]. That argues for a "last synced 4m ago" stamp and a scoped banner on the timeline (reconnect inbox, retry).
- **Permissions**: Twenty has separate states for a view or object that is not shared, no access, and not allowed to create [fetched]. Show a lock icon on read-only fields rather than hiding them.
- **Duplicates** [judgment]: an inline warning on create matched by email domain or company name, with Merge and Keep both actions. Folk offers merge from multi-select [search-snippet].

### 7. What makes CRM dashboards look generic or AI-generated (and the fix)

- **Indigo-to-violet gradient sidebar with a Lucide icon on every nav row.** Fix: a sidebar one grey step off the canvas, with icons only for objects (small coloured squares, as Attio's orange Deals glyph does).
- **Four identical stat cards**, each with a huge number, a green "+12.5%" pill and a sparkline. Fix: one hero metric (forecast vs target with a bar) plus compact tiles. Name the comparison period and invert colours for lower-is-better metrics.
- **"John Doe, Acme Corp, Jane Smith"** and round numbers ($50,000). Fix: one fictional vertical with uneven amounts ($47,250) and products in the deal names.
- **Pie chart of lead sources.** Fix: a funnel or stage conversion is the CRM chart. Show sources, if at all, as sorted horizontal bars.
- **Kanban with identical cards, stock photo avatars and no sums.** Fix: column count + sum + weighted, cards whose height follows their content, initials avatars, idle-days badges and rotting tint.
- **Every status a saturated solid badge.** Fix: tinted pills and dot plus label; solid only for Won/Lost.
- **Scrolling tables with no sticky header or first column, and no totals.** Fix: sticky both, an aggregation footer, and a selection bulk bar.
- **Airy padding** (56 to 64px rows, 24px card padding, 32px gaps). Fix: 32 to 36px rows, 10 to 12px card padding.
- **Shadows and glass on every card.** Fix: hairline borders at rest; shadow only on things that float (dragged card, popover, drawer).
- **Greeting headers with a waving-hand emoji, and emoji in stage names.** Fix: date, quarter progress ("Q4 wk 10 of 13") and last-sync time; coloured dots instead of emoji. Also derive every KPI, lane sum and table total from one deal list so they reconcile (see section 9).
- **Chart defaults** (legend on top, 6 gridlines, rainbow series). Fix: direct labels, 3 gridlines, at most 2 hues per chart.

### 8. Three aesthetic directions

**A. Ledger** (nearest: Attio's restraint plus Salesforce's path)
- Mood: a well-kept accounting ledger, warm paper, ink rules and confident numbers.
- Type: Newsreader for page titles and KPI numerals, IBM Plex Sans for UI, IBM Plex Mono for amounts and dates.
- Colour (proposed): surface #F6F3EC, panel #FFFDF8, rule #E2DCCF, ink #1D2330, muted #6B6F78, accent oxblood #8E2C3A. Open stages run one ink-blue ramp: #D7DEE9, #B2C0D5, #8CA1C0, #6783AB, #3F6292. Won #2E6B4E, lost or rotting #B3362F.
- Shape: radius 4px, 1px rules, no shadows. Tables have ruled horizontals only, uppercase 11px column labels and serif totals in the footer. Kanban columns are ruled ledgers with sums in serif. The record page header carries a stage path drawn as underlined steps, not chevrons.

**B. Night Desk** (nearest: Twenty dark theme, Close)
- Mood: a sales-floor operations console at 7 pm, calm graphite with one live signal colour.
- Type: Geist for UI, Geist Mono for every number, and Instrument Sans at 600 for page titles.
- Colour (proposed): surface #111315, panel #181B1F, raised #1F2328, line #2A2F36, ink #E6E8EB, muted #8A919B, accent signal lime #C8F169 (used sparingly: active filter, primary button, today marker). Stages are dots only: #6E7C91, #5E9FB8, #63B7A0, #D7B25A, #E0895C. Won #5FD39A, lost #F06A5F.
- Shape: radius 6px, borders not shadows, 32px rows, zebra at 2% white. Kanban cards are dark panels with a 2px left rail in the stage colour; rotting shifts the rail to amber with an "Nd" mono pill. The record timeline uses a mono timestamp gutter.

**C. Field Office** (nearest: Pipedrive)
- Mood: a friendly, tactile pipeline board a field sales team actually likes opening.
- Type: Bricolage Grotesque for titles and KPI numbers, Public Sans for UI (tabular figures on).
- Colour (proposed): surface #EEF1EC, card #FFFFFF, line #D9DED6, ink #1B2A22, muted #5F6B63, accent forest #1F7A4D. Stages are muted and equally light: slate #7C8DA6, teal #3C9A9A, ochre #C79A2E, terracotta #C46A3C, plum #8A4F7D. Won is the accent green, lost #B83A32.
- Shape: radius 10px on cards and 6px on chips, a soft 1px shadow on cards. Stage headers are chevron tabs tinted with the stage colour (count and sum on line 2). Cards carry a 3px colour stripe on top. The record page has a full-width chevron progress bar with days per stage, plus solid Won/Lost buttons.

### 9. Realistic content: Wrenfield Telemetry (fictional)

Wrenfield sells cold-chain temperature sensors plus an annual monitoring subscription to food distributors, pharmacies, labs and fleets. Deal amounts are first-year contract value in USD. The demo "today" is Thu 3 Dec 2026, Q4 week 10 of 13. All names are invented; check for collisions before shipping.

Stages (open pipeline: 8 deals, $546,550, weighted $241,570):

| Stage | Prob. | Deals | Sum | Weighted |
|---|---|---|---|---|
| Discovery | 10% | 2 | $54,500 | $5,450 |
| Site survey | 25% | 2 | $166,000 | $41,500 |
| Pilot | 40% | 2 | $133,650 | $53,460 |
| Proposal | 60% | 1 | $63,800 | $38,280 |
| Negotiation | 80% | 1 | $128,600 | $102,880 |
| Closed won (Q4) | 100% | 4 | $182,000 | n/a |

Deals (name pattern: `Company · scope`):

| Deal | Company | Amount | Stage | Owner | Close | Last activity |
|---|---|---|---|---|---|---|
| Brackwater · 3 warehouses | Brackwater Seafood Exchange | $36,000 | Discovery | Priya | Feb 27, 2027 | 2d ago |
| Copperleaf · trial fleet | Copperleaf Floral Wholesale | $18,500 | Discovery | Tomas | Mar 13, 2027 | 6h ago |
| Kellerby · pharmacy fridges | Kellerby Regional Health | $112,000 | Site survey | Amara | Jan 30, 2027 | Yesterday |
| Fennick · 60 vans | Fennick Meal Kits | $54,000 | Site survey | Jonah | Jan 16, 2027 | 9d ago (rotting, 7d limit) |
| Saltmarsh · 38 sites | Saltmarsh Pharmacy Group | $86,400 | Pilot | Priya | Dec 19, 2026 | 3h ago |
| Ashgrove · tanker telemetry | Ashgrove Dairy Co-op | $47,250 | Pilot | Mei | Jan 9, 2027 | 4d ago |
| Vellum · freezer audit | Vellum Clinical Labs | $63,800 | Proposal | Amara | Dec 22, 2026 | Yesterday |
| Marrow & Pike · renewal + 240 sensors | Marrow & Pike Provisions | $128,600 | Negotiation | Jonah | Dec 12, 2026 | 40m ago |
| Tamsin · 2 cold rooms | Tamsin Biologics | $42,000 | Won | Mei | Oct 21, 2026 | Oct 21 |
| Orchard Lane · 14 stores | Orchard Lane Grocers | $71,500 | Won | Priya | Nov 6, 2026 | Nov 6 |
| Hollins · dock sensors | Hollins Cold Storage | $29,900 | Won | Tomas | Nov 18, 2026 | Nov 18 |
| Quarryhill · 9 branches | Quarryhill Vet Supply | $38,600 | Won | Priya | Dec 1, 2026 | 2d ago |

KPIs:
- Open pipeline: $546,550 (8 deals), up 9.7% vs 30 days ago ($498,200).
- Won this quarter: 4 deals, $182,000. Q3 had 3 at the same point.
- Win rate: 31% (4 won, 9 lost this quarter), up 4 pts vs Q3's 27%.
- Average cycle: 65 days (won deals took 74, 58, 41 and 87 days), 6 days faster than Q3's 71. Show the drop in green, since lower is better here.
- Forecast vs target: won $182,000 plus weighted value of the 3 deals closing this quarter ($34,560 + $38,280 + $102,880 = $175,720) gives a forecast of $357,720 against a $380,000 target. That is 94% of target, a gap of $22,280; won to date is 48% of target.

Contacts: Ines Calloway, VP Operations, Marrow & Pike Provisions (champion, Negotiation) · Rafael Lindqvist, Director of Pharmacy, Kellerby Regional Health · Hana Sato, Head of Quality Assurance, Vellum Clinical Labs · Desmond Achebe, Fleet Manager, Fennick Meal Kits · Lucia Ferreira, Procurement Lead, Saltmarsh Pharmacy Group.

Activity timeline (newest first):
1. 40m ago · Call (18 min) · Jonah with Ines Calloway: 3-year term agreed, their legal is redlining the MSA.
2. 3h ago · Email sent · Priya to Lucia Ferreira: week-2 pilot readings and one excursion report.
3. 6h ago · Deal created · Tomas: Copperleaf · trial fleet, in Discovery.
4. Yesterday 16:20 · Stage change · Amara: Kellerby, Discovery → Site survey.
5. Yesterday 11:05 · Meeting note · Amara with Hana Sato: freezer audit scope; they need an audit trail export.
6. 2d ago · Deal won · Priya: Quarryhill · 9 branches, $38,600.
7. 2d ago · Task completed · Priya: sent Brackwater the 3-site sensor placement map.
8. 4d ago · Call · Mei with Ashgrove: sensor dropout on pilot tanker 2; gateway swap booked.

Tasks due:
- Overdue (Wed 2 Dec): Jonah, re-book the Fennick site survey with Desmond Achebe.
- Today: Jonah, send MSA redlines back to Ines (Marrow & Pike).
- Today: Priya, review the Saltmarsh excursion report before Friday's call.
- Fri 4 Dec: Amara, draft Vellum proposal v2 with the audit-trail add-on.
- Mon 7 Dec: Mei, collect pilot sign-off from Ashgrove.

Leaderboard (won this quarter; quota $76,000 each, i.e. $380,000 / 5):

| # | Rep | Won Q4 | Deals | Quota | Open pipeline | Activities this week |
|---|---|---|---|---|---|---|
| 1 | Priya | $110,100 | 2 | 145% | $122,400 | 31 |
| 2 | Mei | $42,000 | 1 | 55% | $47,250 | 22 |
| 3 | Tomas | $29,900 | 1 | 39% | $18,500 | 19 |
| 4 | Jonah | $0 | 0 | 0% | $182,600 | 44 |
| 5 | Amara | $0 | 0 | 0% | $175,800 | 38 |

Reconciliation: rep won amounts sum to $182,000 and rep open pipelines sum to $546,550, both matching the stage table. Jonah ranks above Amara on open pipeline (the tie-break). Every deal's last activity matches the timeline, and the overdue task explains Fennick's rotting badge.
