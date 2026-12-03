# Assets, icons, fonts and licensing: research for Wish Themes

Researched 2026-12-03 for the launch-ready branch. Scope: (A) icon sets we may inline into MIT themes, (B) web fonts and 15 pairings, (C) SVG illustration practice and two art directions for a 10-piece set, (D) how comparable catalogs license and position themselves.

Evidence tags used throughout: **[fetched]** = read on a page, file or API response I loaded; **[search-snippet]** = from search result text only; **[second-hand]** = a third party describing the source; **[judgment]** = our own design or engineering call. Licence statements come from the source project's own LICENSE or terms file wherever it could be read; where it could not, the text says "unverified". Nothing here is legal advice. No artwork or site text is reproduced.

## Headlines

1. **Default icon set: Lucide** (ISC, plus an MIT notice for icons derived from Feather). Needs a one-line notice, nothing else. Stroke width is tunable per theme through one CSS variable.
2. **Remix Icon is no longer Apache 2.0.** Since January 2026 it ships under a custom "Remix Icon License v1.0" that keeps the icons under that licence even inside MIT projects, and Iconify still labels it Apache (stale). Avoid it in the MIT catalog.
3. **Solar's author repo has no licence file**; CC BY 4.0 is reported only second-hand. Avoid unless verified with the author.
4. **Google Fonts (OFL) is the safe default.** All 24 Google families in the pairings are OFL in the google/fonts repo. The OFL FAQ explicitly welcomes themes and templates that use OFL fonts, and linking is "explicitly allowed".
5. **Fontshare is now under "ITF Free Font License v2.0, 17 Aug 2026"**: free for commercial use and self-hosting, but no redistribution, the API is revocable at ITF's discretion, and a clause bars offering the font to third parties via a template editor or similar service. Link only, one `<link>` per family (multi-family API requests misbehaved in tests), never commit the files.
6. **15 pairings are listed with working link URLs.** Fonts without `tnum` (Hanken Grotesk, Fraunces, General Sans and others) are flagged so dashboard themes avoid them for aligned numbers.
7. **No open illustration library can be bundled into MIT themes as-is** (unDraw forbids packs and AI training, Storyset needs attribution, Blush forbids redistribution; the rest unverified). The reusable part is the parametric model for blobs and waves. Two art directions ("Drafting Table" duotone line-and-grid, "Kiln" soft grain-gradient) are specified with palettes, rules and per-piece briefs.
8. **Positioning:** free AND MIT for the whole catalog is true and distinctive against paid or mixed-licence catalogs, but shadcn/ui, HyperUI, daisyUI and others are also MIT and already ship llms.txt or MCP, so "first agent-readable catalog" would be false. Section D ends with five claims and the risk attached to each.

## A. Icon sets we may inline into MIT-licensed themes

Method (2026-12-03): the licence text was read from each project's own `LICENSE` file on raw.githubusercontent.com; GitHub's licence detection and the Iconify catalogue API were used only as cross-checks and are tagged [second-hand]. Sample SVGs were downloaded from each repo to read the real stroke attributes. "Attribution" below means what the licence text demands, not legal advice; for MIT and ISC the demand is that the copyright and permission notice travel with copies ("in all copies or substantial portions" in the MIT text). Practical rule [judgment]: whenever a theme inlines icons from a set, put one comment line in the file (set, copyright holder, licence) and list the set in a root `THIRD_PARTY_NOTICES.md`.

Two traps found:
- **Remix Icon changed licence in January 2026.** Its repo `License` file is now "Remix Icon License v1.0" (custom, not OSI), and GitHub reports it as NOASSERTION. Iconify's catalogue still says Apache 2.0 for it [second-hand, stale]. Do not trust older "Remix is Apache" notes.
- **Solar's author repo has no licence file.** The repo tree is `README.md`, `icons`, `src` only. CC BY 4.0 is stated by Iconify's metadata and by a third-party wrapper's docs [second-hand], not by the author's repo.

| Set | Licence (from project's own repo) | Attribution demanded | Style and character [fetched samples] | Size |
|---|---|---|---|---|
| **Lucide** | ISC, "Copyright (c) 2026 Lucide Icons and Contributors". The same LICENSE file also carries an MIT notice (Cole Bemis) for a listed set of Feather-derived icons (airplay, arrow-*, calendar, check, chevron-*, and so on). GitHub detection says NOASSERTION because of the two licences | Yes, notice must appear in copies (ISC). Add the Feather MIT notice if you inline one of the listed Feather-derived icons | 24x24, `fill="none"`, `stroke="currentColor"`, stroke-width 2, round caps and joins. Neutral, friendly, slightly rounded 2px line; instantly recognisable as "the shadcn look" [judgment] | repo description says 2000+ icons |
| **Phosphor** | MIT, "Copyright (c) 2023 Phosphor Icons" (core repo; homepage repo also MIT) | Yes (MIT notice) | 256x256 viewBox, `fill="currentColor"` outlines (strokes are pre-expanded into paths), so stroke width cannot be changed in CSS. Six weights are separate files: thin, light, regular, bold, fill, duotone. Duotone is a second path at `opacity="0.2"` under the main glyph. Warm, geometric, with the widest tonal range of any set here | six weights per icon; Iconify counts 9,072 glyphs in total [second-hand] |
| **Tabler Icons** | MIT, "Copyright (c) 2020-2026 Paweł Kuna" | Yes (MIT notice) | 24x24 grid, stroke-width 2, round caps and joins, `currentColor`. Each source file starts with an XML comment block (tags, category, unicode): strip it when inlining. Slightly technical and angular, the most complete for charts, finance, devices | README: 6,898 icons (5,525 outline, 1,373 filled) |
| **Heroicons** | MIT, "Copyright (c) Tailwind Labs, Inc." | Yes (MIT notice) | Outline 24 (stroke 1.5), solid 24, mini 20 solid, micro 16 solid. Use the `optimized/` folder: the `src/` sample hard-codes `stroke="#0F172A"`, the optimized one uses `currentColor`. Calm, rounded, "Tailwind default". README says no new icon contributions are being accepted | about 320 icons per 24px style (324 files in `src/24/outline`) |
| **Remix Icon** | **Remix Icon License v1.0, January 2026, custom** | Optional (clause 2.4 and the README). Distributing the full library needs a notice | 24x24, filled paths (`fill="currentColor"`), outlined and filled pairs. Neutral "system" look | README: 3,200+ icons |
| **Iconoir** | MIT, "Copyright (c) 2021 Luca Burgio" | Yes (MIT notice) | 24x24, `stroke-width="1.5"`, `stroke="currentColor"`, round caps and joins. Thinner and a little more humanist than Lucide; some icons are quirky and hand-drawn in feel [judgment] | 1,383 icons (1,671 SVGs with 288 solid variants) per README |
| **Feather** | MIT, "Copyright (c) 2013-2023 Cole Bemis" | Yes (MIT notice) | 24x24, stroke 2, round caps and joins. The reference minimal line set, now dated and small. Last push 2025-03-11 (GitHub API); Lucide is its maintained fork | 287 icons (counted in the repo `icons/` folder) |
| **Radix Icons** | MIT, "Copyright (c) 2022 WorkOS" | Yes (MIT notice) | 15x15 grid, `fill="currentColor"` paths (the sample is a filled outline, not a stroke). Crisp and pixel-fitted for 14 to 16px UI. Small, utilitarian set | about 330 SVG files (332 in the icons folder) |
| **Material Symbols** | Apache-2.0 (repo LICENSE, README, and Google's developer guide all say Apache 2.0) | Apache 4(a): pass on a copy of the licence to recipients; 4(c): keep copyright notices. The README says credit in an "about" screen is appreciated, not required | Single filled path per SVG, `viewBox="0 -960 960 960"`, no `currentColor` by default (add `fill="currentColor"`). Variable font has 4 axes (fill, weight 100 to 700, grade, optical size); the downloadable SVGs are static per weight. Three styles: outlined, rounded, sharp. "Android" look | Google's guide: over 2,500 icons |
| **Solar** | **Not stated in the author's repo** (README says "free", offers no terms). CC BY 4.0 per Iconify and a third-party wrapper site [second-hand] | If CC BY 4.0 is right: yes, credit plus link to the licence | Rounded, "corner smoothing" look; six styles: Linear, Line Duotone, Bold, Bold Duotone, Broken, Outline (README). The "Broken" and duotone styles are the distinctive part | README claims 7,479; wrapper docs say 1,692 icons x 6 styles = 10,152 [second-hand]; counts disagree |

Inlining notes [judgment]: stroke sets (Lucide, Tabler, Heroicons, Iconoir, Feather) can have `stroke-width` tuned per theme with one CSS variable (1.25 for editorial, 2 for dashboards), which is the cheapest way to make the same set look different. Fill-based sets (Phosphor, Remix, Radix, Material) cannot; Phosphor compensates with its separate weight files. Add `aria-hidden="true"` to decorative icons and a text label next to meaningful ones.

### Recommendation table

| Theme kind | Primary | Runner-up | Why |
|---|---|---|---|
| Dashboard, admin, analytics (dense, 14 to 16px) | Tabler (stroke 1.75 or 2) | Radix Icons | Broadest chart, finance and device coverage; Radix is pixel-fitted at small size |
| CRM, productivity app | Lucide (stroke 1.75) | Tabler | Neutral, complete, easy to keep consistent |
| Dev tool, docs, AI infra | Lucide | Radix Icons | The expected vocabulary for the audience |
| AI landing, SaaS marketing | Heroicons (outline) | Lucide | Calm, fewer icons means less temptation to decorate; recognisably Tailwind, so tint it |
| Editorial, portfolio, fashion | Phosphor thin or light | Iconoir (1.5) | Weight range lets the icons match a thin serif; Iconoir is the least generic stroke set |
| Playful consumer, pricing | Phosphor duotone or bold | Lucide | Duotone gives colour without extra assets |
| Brutalist, agency | Phosphor bold or fill | Tabler filled | Heavy forms match heavy type |
| Avoid in the MIT catalog | Remix Icon (custom licence, icons stay under it even inside MIT projects: clause 9), Solar (no licence in author's repo; verify with the author or use only with credit) | Material Symbols only if a theme truly wants the Android look; carry the Apache notice | The catalog's promise is "MIT, nothing to carry"; these break it |

Default pick for most themes: **Lucide** (ISC, one notice line, 2,000+ icons, stroke tunable). Choose per theme, never mix two sets in one file.

## B. Web fonts we may link from Google Fonts or Fontshare

### B1. Licences

**Google Fonts.** The google/fonts repo README says the top-level directory indicates the licence of everything under it; most families are SIL OFL 1.1, some Apache 2, the Ubuntu fonts use the Ubuntu Font License [fetched]. For this research each family below was looked up in the repo and in `fonts.google.com/metadata/fonts` on 2026-12-03: all 24 families in the pairings sit in `ofl/` with `license: "OFL"` in their METADATA.pb [fetched]. OFL FAQ (openfontlicense.org/ofl-faq/) [fetched]:
- 2.1: making webpages with OFL fonts is fine; loading via `@font-face`, "hosted on the same server as other site assets", or "loaded from a separate webfont service" is "recommended and explicitly allowed".
- 1.22: publishing CMS themes or templates that use OFL fonts, even including the font files, is welcome (you may not sell the fonts alone).
- Using a font in a design needs no credit (the FAQ says the author "may appreciate" a mention, "but that is not required").
- Bundling the files (self-hosting copies inside a distributed package) means carrying the copyright statement and licence text. Linking the Google Fonts CSS carries nothing into the theme.
So: link, do not bundle, and the theme needs no notice.

**Fontshare (Indian Type Foundry).** The terms page is JS-rendered, so the licence was read from `Satoshi_Complete/License/FFL.txt` inside the official zip from `api.fontshare.com/v2/fonts/download/satoshi` [fetched, 2026-12-03]: "ITF Free Font License (FFL) Version 2.0 - 17 Aug 2026". The API's `license_type` field says `itf_ffl` for 64 of its 100 families and `sil_ofl` for 36 (those are mostly Google-origin families such as Manrope, Public Sans, Work Sans; use Google Fonts for them). All seven Fontshare picks below are `itf_ffl` [fetched, API]. Key terms [fetched, paraphrased]:
- Free for personal and commercial use, any media, unlimited period; self-hosting for your own sites is allowed; credit optional (clause 01).
- Using the Fontshare API is optional; ITF may restrict, suspend or discontinue it at any time without notice, and API use is at the licensee's own risk (notice and clause 06).
- No modifying files, no redistribution, no giving the files to others (clauses 02, 05).
- Clause 02 also bars making the font available "for use by third parties through any website, application, online service, SaaS platform, design tool, template editor or similar service", including as a selectable font in which third parties create their own content.

What this means for Wish Themes [judgment, not legal advice]:
1. Never commit Fontshare font files to the repo, registry or a theme's base64. Link only.
2. A theme that links Fontshare CSS is a licensee's own site using the font, which the licence grants. A future in-browser theme customiser that lets visitors choose Fontshare fonts would fall under the clause 02 wording above.
3. The licence is dated 17 Aug 2026 and the API is revocable, so descriptions found elsewhere (search results disagreed on attribution and redistribution) may be stale. Treat Fontshare as an opt-in extra, flag it in each theme's design.md, and keep a Google (OFL) fallback stack in the CSS.
4. 36 percent of Fontshare's catalogue is OFL anyway; prefer those via Google.

### B2. Pairings (headline + body, exact family names)

All Google Fonts `<link>` URLs below were fetched with a browser user agent and returned HTTP 200 with the expected families [fetched, 2026-12-03]. Axis ranges come from `fonts.google.com/metadata/fonts`. "tnum" means the font file has an OpenType `tnum` feature, checked by opening the variable TTF from the google/fonts repo with fontTools (it matters for tables and KPI columns). Mood and fit are [judgment].

| # | Headline | Body / UI | Mood | Suits | Notes |
|---|---|---|---|---|---|
| 1 | Instrument Serif (400, 400 italic) | Geist (wght 100..900; tnum) | Editorial calm meets engineered precision | AI landing, newsletter, SaaS | Instrument Serif has one weight: never bold it. Both are now fashionable in AI landings, so expect others to look similar |
| 2 | Fraunces (opsz 9..144, wght 100..900, SOFT, WONK) | Figtree (wght 300..900; tnum) | Warm, characterful, friendly-premium; SOFT and WONK axes tune the "wonk" | Pricing, consumer SaaS, agency | Fraunces has no `tnum` (checked): keep tables and KPI columns in Figtree |
| 3 | Bricolage Grotesque (opsz 12..96, wdth 75..100, wght 200..800; tnum) | Newsreader (opsz 6..72, wght 200..800; tnum) | Quirky grotesk headline over bookish text | Agency, portfolio, studio | Use the wdth axis for a condensed hero and normal width for UI |
| 4 | Martian Mono (wdth 75..112.5, wght 100..800) | Schibsted Grotesk (wght 400..900; tnum, zero) | Technical, wide, poster-like | Dev tool, open-source, hackathon | Monospace headlines get long fast: keep them to 4 or 5 words |
| 5 | Mona Sans (wdth 75..125, wght 200..900; tnum) | JetBrains Mono (wght 100..800; zero) | Sturdy, confident, GitHub-adjacent | Dev tool, AI infrastructure | Mona Sans and Hubot Sans both exist on Google Fonts (OFL), by GitHub and Degarism Studio |
| 6 | Instrument Sans (wdth 75..100, wght 400..700; tnum) | Geist Mono (wght 100..900) | Calm, precise, quiet | Analytics dashboard | Use Instrument Sans for both headline and UI, Geist Mono for IDs and axis ticks |
| 7 | Reddit Sans (wght 200..900; tnum, pnum, lnum, onum, zero, cv01) | Reddit Mono (wght 200..900) | Neutral, dense, a little friendly | CRM, dense tables | Widest numeral feature set of all fonts checked |
| 8 | Bodoni Moda (opsz 6..96, wght 400..900) | Jost (wght 100..900; tnum) | High-contrast didone plus Futura-like geometric | Fashion, luxury, magazine | Needs large sizes: at small sizes the hairlines break up (use the opsz axis) |
| 9 | Gloock (400) | Familjen Grotesk (wght 400..700; tnum, zero) | Dramatic high-contrast serif, slightly offbeat grotesk | Portfolio, editorial | Gloock is single-weight |
| 10 | Funnel Display (wght 300..800) | Funnel Sans (wght 300..800; tnum) | One superfamily by NORD ID, contemporary and a little playful | Agency, startup | Same designers in both families, so metrics match |
| 11 | Archivo (wdth 62..125, wght 100..900; tnum) | Chivo Mono (wght 100..900; tnum) | Brutalist, grotesque, Omnibus-Type pair | Brutalist dev tool, agency | Wide axis gives a strong headline; condensed for labels |
| 12 | Caprasimo (400) | Hanken Grotesk (wght 100..900) | Chunky, friendly display serif with clean body | Playful consumer, pricing | Hanken has no `tnum` (checked); do not use it for aligned numerals |
| 13 | Sentient (Fontshare, ITF FFL) | General Sans (Fontshare, ITF FFL) | Robust serif plus orderly "rationalist" sans; the foundry calls General Sans "orderly, but also a bit spritely" | AI landing, portfolio | Foundry describes Sentient as a text serif with wide, sturdy capitals [fetched] |
| 14 | Boska (Fontshare, ITF FFL; tnum) | Switzer (Fontshare, ITF FFL) | Didone with calligraphic flourish plus classic neo-grotesk | Fashion, luxury, editorial | Foundry: Boska is for headlines and large editorial type [fetched] |
| 15 | Cabinet Grotesk (Fontshare, ITF FFL) | Satoshi (Fontshare, ITF FFL; tnum) | Stroke-contrast sans over a modernist grotesk | Agency, pricing | Satoshi is very widespread, so it signals "indie template" [judgment]; swap for Switzer to be quieter |

Honourable mentions, verified to exist on Google Fonts (OFL): Onest + Spline Sans Mono (dashboard; Onest has tnum; link also tested), Hubot Sans, Gabarito, Parkinsans, Funnel family, Anybody, Unbounded, Doto (dot-matrix), Kode Mono, Azeret Mono. Not used as headline answers, though they exist: Inter, Roboto, Poppins, Space Grotesk (all OFL on Google Fonts, per the repo check).

### B3. Link snippets (tested)

Google Fonts, one `<link>` per pairing (add the two `preconnect` lines before it):
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```
```text
1  https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300..700&display=swap
2  https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Figtree:wght@400..700&display=swap
3  https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&display=swap
4  https://fonts.googleapis.com/css2?family=Martian+Mono:wdth,wght@75..112.5,300..700&family=Schibsted+Grotesk:wght@400..800&display=swap
5  https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,300..900&family=JetBrains+Mono:wght@400..700&display=swap
6  https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=Geist+Mono:wght@400..700&display=swap
7  https://fonts.googleapis.com/css2?family=Reddit+Sans:wght@300..800&family=Reddit+Mono:wght@400..700&display=swap
8  https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Jost:wght@300..600&display=swap
9  https://fonts.googleapis.com/css2?family=Gloock&family=Familjen+Grotesk:wght@400..700&display=swap
10 https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:wght@300..800&display=swap
11 https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Chivo+Mono:wght@300..700&display=swap
12 https://fonts.googleapis.com/css2?family=Caprasimo&family=Hanken+Grotesk:wght@300..800&display=swap
alt https://fonts.googleapis.com/css2?family=Onest:wght@300..800&family=Spline+Sans+Mono:wght@400..700&display=swap
```
Fontshare, one `<link>` per family (see the quirk below):
```text
13 https://api.fontshare.com/v2/css?f[]=sentient@1&display=swap
   https://api.fontshare.com/v2/css?f[]=general-sans@1&display=swap
14 https://api.fontshare.com/v2/css?f[]=boska@1&display=swap
   https://api.fontshare.com/v2/css?f[]=switzer@1&display=swap
15 https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@1&display=swap
   https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap
```
Fontshare API quirk observed on 2026-12-03 [fetched, my tests]: `f[]=<slug>@1` requests the variable build and, sent alone, returned exactly that one family with its weight range (Sentient 200 to 700, General Sans 200 to 700, Boska 200 to 900, Switzer 100 to 900, Cabinet Grotesk 100 to 900, Satoshi 300 to 900). Requests naming two families at once returned inconsistent sets (a family dropped, or an unrequested family such as Clash Display added), so use one `<link>` per family and check the response. Gambarino has no variable build (`@1` returned no faces; `@400` works). Static weights work as `f[]=general-sans@400,500,600`. Because the API is revocable (clause 06 above), keep `font-family` stacks with a system fallback.

### B4. Numerals check for dashboard themes (fonts opened with fontTools)

| Has `tnum` | Lacks `tnum` (digits are proportional unless the font is mono) |
|---|---|
| Geist, Onest, Instrument Sans, Schibsted Grotesk, Figtree, Funnel Sans, Familjen Grotesk, Reddit Sans, Mona Sans, Bricolage Grotesque, Newsreader, Jost, Public Sans, Manrope, Archivo, Chivo Mono, Satoshi, Boska | Hanken Grotesk, Albert Sans, Host Grotesk, Rethink Sans, Fraunces, Instrument Serif, General Sans, Switzer, Supreme, Cabinet Grotesk, Sentient, Zodiak, Gambetta, Erode, Tabular, Synonym |

Monospace families (Geist Mono, JetBrains Mono, Martian Mono, Reddit Mono, Spline Sans Mono) align digits by design. The file checked is the default upright variable TTF in the repo (Google) or the Variable TTF in the official zip (Fontshare), on 2026-12-03.

## C. SVG illustration references and two art directions


Researched 2026-12-03. Tags: [fetched] = read on the page itself; [search-snippet] = from search result text only; [second-hand] = a third party describing the source; [judgment] = my own design call. "Measured" means I downloaded the files and counted bytes.
Blocked or thin: Material's empty-states page is JS-rendered (returned only the words "Material Design", archive copy too). polaris.shopify.com now redirects to shopify.dev, so the old guidance was read from a 2024 web.archive.org snapshot. w3.org/TR and lists.w3.org returned a Cloudflare 403 (I used the svgwg.org SVG 2 draft instead). illustrations.co did not respond. Codrops returned 403. Linear, Stripe and Notion product UIs sit behind login, so I describe them from public docs or screenshot catalogues. An SVGO test run was blocked by tool permissions, so the SVGO risks in section 5 come from the docs plus my judgment and were not run.

### 1. How respected sources do it

#### 1a. Product empty states

| Source | What the graphic is | Copy and actions | Stance on illustration |
|---|---|---|---|
| Shopify Polaris (archived v12 docs) | Spot image above heading, ~40px white space above it inside a card or modal [fetched] | Action-oriented single-sentence title ("Create orders and send invoices", not "Orders and invoices"), conversational body, exactly one primary CTA, optional "Learn more" secondary [fetched] | Component is for "a full page in the admin", not small areas [fetched]. Illustrations are decorative, alt="" [search-snippet, shopify.dev migration guide] |
| Polaris illustration principles (archived) | Flat 2D, whites and greys plus 2 to 3 colours per piece, less saturated than the UI, rounded geometric shapes, organic people, smooth untextured lines, "fine details are rarely smaller than 4px", subtle drop shadow only when needed, negative space so all pieces carry equal visual weight [fetched] | n/a | Four principles: always useful, keep it in the family, be considerate, stay focused (one idea each) [fetched] |
| Shopify app-home `s-empty-state` (current) | Optional graphic slot, "a single icon or image" [fetched] | Name the cause, not just the absence; word "truly empty" differently from "filter matched nothing"; one primary plus one secondary button [fetched] | "Use the graphic sparingly"; skip it in dense contexts [fetched] |
| GitHub Primer (Blankslate + Empty states pattern) | Default graphic is a GitHub marketing icon; illustrations only for first-time experiences; error states use the alert icon and "should not be playful"; code blocks for getting-started commands [fetched] | Welcoming, human primary text; brief non-redundant secondary text; one primary action; secondary is a text link like "Learn more about X"; errors rarely get a secondary action [fetched] | If a graphic carries meaning, put that meaning in the text or give it alt text [fetched]. GitHub's 404 pages are costumed Octocat parallax scenes illustrated by Cameron McEfee from 2011 [search-snippet] |
| Atlassian | "Spot illustrations, not large heroes"; never resize or squash to fit; neutral or humorous tone, never negative; metaphors may not translate across cultures [fetched] | Heading is the only required part; one primary CTA; imperative verbs (Try, Create); containers 464px wide (default) or 304px (narrow) [fetched] | Optional; drop it when other visuals compete or space is tight; alt text only if informative [fetched]. Foundations name three kinds: spot, low-fidelity UI ("basic shapes, sharp corners, and mostly gray tones"), ambient pattern; no collage or purely decorative art in product; no real screenshots in product [fetched] |
| Vercel Geist | Page text names no illustration at all; variants are blank slate, informational, educational, guide [fetched] | One primary CTA, one secondary only when two paths are equally valid, "Three CTAs is a smell"; quote the typed query; `aria-live="polite"` after async filter changes; CTA labels are verb + noun, never "Get Started" [fetched] | Text-first [fetched] |
| Stripe | Stripe Apps: the doc's section-level example is a dashed-border box holding text, with no image [fetched]. Dashboard: small icon or illustration (Payment links shows a product illustration) with an action headline and one button [second-hand, saasui.design]. A teardown says the Payments empty state shows an API code snippet [search-snippet] | Title states what is missing as a short phrase with a period; description under 14 words; the action mirrors the title ("No customers yet." / "Add customer"); never show a create CTA when filters merely hide items [fetched] | Mostly icon or text [second-hand] |
| Linear | "Deliberately quiet: a single icon or checkmark and one short line", plus a text link [second-hand, saasui.design] | "No issues", "No active or planned projects" [second-hand] | Avoids the empty first run by pre-populating demo data [search-snippet, Candu teardown] |
| Notion | Brand art by Roman Muradov: minimal, gestural drawings that he contrasts with the vector style most companies adopted; newer work moves closer in on figures [fetched, notion.com blog]. Original brand art was all black and white [search-snippet] | n/a | Third parties describe Notion's empty states as "friendly illustrations" [search-snippet]; I found no source confirming which empty-state art is Muradov's |
| Mailchimp | Mostly black-and-white imagery with Cavendish Yellow accents, described as "rough, almost childlike" [search-snippet, Design Week / InVision] | n/a | Strong brand art; its brand-assets page restricts reuse [search-snippet] |

Pattern [judgment from the table]: the more tool-like the product, the less art. No-results states are almost always icon or text only (Linear, Stripe, Geist). Errors are never playful (Primer). Illustration concentrates in first-run and onboarding states (Primer, Polaris) and on marketing pages. Five of the eight sources make the graphic optional or skip it (Shopify's current component, Atlassian, Geist, Stripe, Linear); old Polaris required an image prop [fetched]. For Wish Themes this means: spot size, a documented "no art" variant for every empty state, and no-results as the quietest piece.

#### 1b. Open libraries and generators

| Library | Format | Licence (from the project's own page) | Recolouring | Known for |
|---|---|---|---|---|
| unDraw | SVG, PNG | Free for commercial use, no attribution. Forbids compiling assets "to replicate a similar or competing service", distributing them "in packs", and any AI/ML training or fine-tuning [fetched undraw.co/license] | Pick one main colour on the site, regenerated "on-the-fly" [fetched] | Flat, minimal people and objects with subtle shadows. Wikipedia names unDraw among the sites that spread Corporate Memphis [fetched]. Measured 12 SVGs: 2.9 to 30.8 KB raw (median about 7.4 KB), 1.2 to 9.9 KB gzip; hard-coded hex fills, one accent `#6c63ff`, greys `#e6e6e6`, near-blacks `#090814` / `#3f3d56`, skin `#ed9da0` [fetched, measured] |
| Open Peeps (Pablo Stanley) | SVG, PNG, Figma/Sketch parts | CC0 public domain [fetched openpeeps.com] | Ships black and white; "starting point, you can customize them" [fetched] | Hand-drawn line people built from mix-and-match parts (claims 584,688 combinations) [fetched] |
| Humaaans (Pablo Stanley) | SVG, design library | CC0 [fetched humaaans.com] | Swap parts and colours in a design tool | Flat mix-and-match people for empty, error and success states [fetched] |
| Storyset (Freepik) | SVG, PNG, animated HTML | Free only with attribution to Storyset; attribution-free use needs a Flaticon Premium subscription; no resale or sublicensing [fetched terms + FAQ] | Colour picker; background Hidden / Simple / Detailed [fetched] | Five house styles: Rafiki, Bro, Amico, Pana, Cuate [fetched] |
| Blush | SVG, PNG (plugins) | Free commercial use, no credit needed; no reselling or redistributing, no merchandise, no compiling into a competing service; the artist keeps ownership [fetched blush.design/license] | In-app editor | Many artists' collections in one tool (Open Peeps and Humaaans offered "with Blush") [fetched] |
| Illustrations.co (Vijay Verma) | PNG, SVG [search-snippet] | Unverified (site did not respond; secondary sources say free for commercial use) | n/a | 100-day illustration challenge set [search-snippet] |
| Haikei | SVG, PNG | Designs you make are usable commercially for you or clients; credit not required; you may not use them to offer a similar generator [fetched haikei.app/pricing FAQ] | Brand colours set per generator | Layered waves, blob scene, low-poly grid, circle scatter, blurry gradient; "dice" button for new random seeds [fetched] |
| Blobmaker (z creative labs) | SVG code or file | Not stated on the page: unverified (page says it is "now a part of Haikei.app") [fetched] | n/a | Random organic blobs driven by two controls: complexity (point count) and contrast (radial jitter) [fetched] |
| getwaves.io (z creative labs) | SVG | Not stated on the page: unverified; also "now a part of Haikei.app" [fetched] | n/a | Single SVG wave transitions between sections [fetched] |

Takeaway [judgment]: none of these can be bundled into MIT themes as-is (unDraw forbids packs, Storyset needs attribution, Blush forbids redistribution, the rest are unverified or generator output). What carries over is the parameter model: blob = N points on a circle with radial jitter and a seed; wave = amplitude, frequency, phase, layer count. Hand-code with those parameters, never trace an output.

### 2. What makes a good one

Rules for every piece: one idea per piece (Polaris "stay focused") [fetched]; nothing finer than ~4px at display size [fetched Polaris], so a 320-unit viewBox shown at 160px needs details of 8 units or more; colours quieter than the UI's primary button so the CTA wins [fetched Polaris: less saturated than the UI]; never stretch a figurative piece [fetched Atlassian]. Everything below is [judgment] unless tagged.

- **Empty search results.** Composition: one object (lens, empty tray, sieve) centred with slight tilt, generous margin. Focal point: the emptiness itself (an empty lens, one dashed cell). Scale: the smallest of the set, shown at 96 to 160px, or replaced by an icon. Text-like detail: none; at most two ghost bars, never fake result rows. Relation to UI: sits above "No results for "query"" plus a clear-filters link (Geist and Stripe both stress this) [fetched]; neutral tone, not an error (Atlassian) [fetched]. Typical failures: question marks, sad faces, implying user fault, art taller than the results area it replaces.
- **Empty cart.** Focal point: the container's empty interior, with one dashed "ghost" item that hints at what belongs there. Tone: light and inviting, never guilt. Relation: a single CTA back to shopping. Failures: sale tags, fake prices, tumbleweed jokes, a cart drawn in perspective that clashes with flat UI icons.
- **404.** The one piece allowed some personality (GitHub's Octocat is the canonical example) [search-snippet], but still one gesture: something has left the map or path. Pair with search and home links in HTML. Failures: giant "404" numerals drawn as art (text inside SVG), astronauts, UFOs, broken robots, unplugged cables (all heavily used).
- **First-run dashboard.** Preview the populated state as low-fidelity UI: basic shapes, mostly grey (Atlassian) [fetched]; one accent "start here" element; welcoming tone (Primer) [fetched]. Failures: detailed fake charts that read as real data, screenshots inside the product (Atlassian forbids) [fetched], more than 6 widgets.
- **Hero: data analytics.** Abstract over literal: one dominant chart form plus one supporting mark, with plausible data (irregular, not a perfect exponential). Leave 40 to 50% of the canvas as quiet space so the headline owns the left or top. No axis labels or numbers. Crop-safe: the focal point stays inside the central 60%. Failures: stacked floating dashboards, a giant phone, pie + bar + coin collage, every series a different saturated hue.
- **Hero: AI assistant.** Show an exchange (a presence plus 2 or 3 response blocks), not a creature. Failures: robot heads, glowing circuit brains, sparkle glyphs everywhere, blue-to-violet gradient by default, chat bubbles full of grey lorem lines.
- **Organic blob set.** 3 to 5 blobs from one generation rule (same point count, different seeds and scales) so they feel related; partly off-canvas; low contrast against paper. Failures: a lone blob placed behind a laptop or person, near-circles, a random hue per blob, saturation that fights body text.
- **Layered wave dividers.** 2 to 4 layers, amplitude under ~15% of divider height, phase offsets between layers, colours stepping from section A to section B, and the final layer exactly the next section's background token. Failures: tall waves eating content, perfectly regular sine, 1px seams at the join, colour mismatch in dark mode.
- **Gradient orbs.** 2 or 3 orbs, large (25 to 60% of the viewport width), each fading to transparent, placed on thirds rather than dead centre behind the headline. Body text over them must still pass 4.5:1 on its worst pixel. Failures: muddy midpoints, banding, animated blur jank.
- **Grid and glow (developer background).** Minor grid lines at 4 to 8% ink, major every 4 cells, the grid fading out toward the edges, a glow anchored at one point (top centre or behind the CTA). Failures: grid dark enough to compete with text, moire from non-integer cell sizes, a blur filter over the whole viewport, glows on every section.

### 3. Common visual styles

| Style | Strengths | Suits themes | Hand/code SVG difficulty | File-size impact |
|---|---|---|---|---|
| Line (monoline) | Crisp at any size, recolours through `currentColor`, survives dark and forced-colors modes | Docs, dev tools, editorial, minimal | Low to medium: needs strict geometry and consistent caps and joins | Smallest, ~1 to 4 KB |
| Flat geometric | Bold and readable small; easy to keep consistent | SaaS, education, playful marketing | Low | ~2 to 6 KB |
| Isometric | Depth, "systems" feel | Infrastructure, data, dev | High: 30-degree projection and three shaded faces per object | ~5 to 15 KB |
| Duotone / two-tone | Strong family feel; theming needs only 2 tokens | Editorial, brand, portfolio | Low | ~2 to 5 KB |
| Grain / noise gradients | Warmth, premium feel, hides gradient banding | Lifestyle, AI, creative, wellness | Medium: one `feTurbulence` filter plus gradients | +~0.3 KB markup, real paint cost at runtime |
| 3D clay | Tactile and friendly | Consumer, fintech, kids | Very high by hand: many gradients per form; usually shipped as raster | 20 KB+ as SVG, or a PNG |
| Brutalist / outlined | Honest, high contrast, distinctive | Dev, indie, portfolio, zine | Low | ~1 to 4 KB |
| Hand-drawn | Human and unmistakably authored | Notes, education, journaling | High to fake in code (jittered paths, many nodes) | ~4 to 20 KB |

All size figures in this table are [judgment], anchored on the measured unDraw range above.

What looks dated or generic, and why:
- **Corporate Memphis**: flat cartoon figures with long elastic limbs, small heads and purple or blue skin, high-fiving or watering plants; popularised by Facebook in 2017 and spread through libraries including unDraw; criticised as sanitising corporate communication [fetched Wikipedia]. Now it reads as "template", not "designed" [judgment].
- Floating dashboard cards around a giant phone with a coin and a pie chart [judgment].
- A plain blob behind a laptop or person: the blob does no compositional work [judgment].
- Isometric server cubes with glowing lines for "cloud" [judgment].
- Blue-to-violet gradient plus a four-point sparkle as shorthand for AI [judgment].
- 404 astronauts, UFOs and unplugged cables [judgment].
- Glass cards with heavy backdrop blur stacked over an aurora mesh [judgment].
- Grey lorem lines inside every card and bubble [judgment].
- Smooth multi-stop gradients with no grain, which band on 8-bit screens [judgment].

### 4. Making SVGs recolourable and robust

- **Inline SVG is page DOM.** Page CSS and custom properties apply directly. Custom properties "inherit their value from their parent" unless registered with `@property { inherits: false }` [fetched MDN].
- **`<use>` / `<symbol>` boundary.** Elements in a use shadow tree "inherit styles from its host use element, but style rules defined in the outer document do not match the elements in the shadow tree" [fetched SVG 2 draft, svgwg.org]. So class selectors from the page cannot reach cloned content, but inherited values (including `--tokens`, `fill`, `color`) can. Custom properties cross the boundary and support is solid in current browsers [fetched Smashing 2025]. Exceptions: a WebKit bug report about custom properties not reaching *external* files used via `<use>` [search-snippet]; MDN says browsers may refuse cross-origin `<use>` href and that data: URIs in `href` are deprecated [fetched]. Rule: same-document `<use>` only.
- **`var()` inside presentation attributes** (`fill="var(--x)"`) works in engines, but SVG 2 never mentions it [search-snippet, July 2025 SVG WG issue]; the WPT test comments "This is not directly specified in the spec but should work" [fetched]. A Nov 2025 SVG WG issue reports Chromium not accepting `var()` in length attributes such as `r` and `width` [search-snippet]. A WebKit bug notes an invalid `var()` in `style` does not fall back to the `fill` attribute [search-snippet]. Rule [judgment]: put colour in class rules or `style=""`, never `var()` in geometry attributes, and always give a fallback `var(--accent, #D9482B)`.

```html
<style>.wt-ink{fill:none;stroke:var(--ink);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.wt-tint{fill:var(--tint)} .wt-acc{fill:var(--accent)} .wt-ghost{stroke-dasharray:2 4}</style>
<svg viewBox="0 0 320 240" aria-hidden="true" focusable="false">
  <rect class="wt-tint" x="86" y="86" width="140" height="92" rx="4"/>
  <rect class="wt-ink" x="80" y="80" width="140" height="92" rx="4"/></svg>
```

- **Light and dark.** Define the five tokens on `:root`; override in `@media (prefers-color-scheme: dark)` and on `[data-theme="dark"]` (with `:root:not([data-theme="light"])` inside the media query so a manual toggle wins). The SVG never needs its own media query because it only reads tokens [judgment].
- **`currentColor`.** Draw the essential outline with `stroke: currentColor` (or `var(--ink)` set via `color`). In forced-colors mode the CSS Color Adjust spec expects UAs to apply `svg|svg { forced-color-adjust: preserve-parent-color }`, so SVGs keep their own colours "as forced colors mode can't generally be usefully applied to illustrations", while parts using inherited `color` follow the forced text colour [fetched drafts.csswg.org]. MDN lists `fill` and `stroke` among forced properties and forces `box-shadow` to none [fetched]. Net effect [judgment]: currentColor outlines stay visible in high contrast and token fills keep their colours, which is the behaviour we want.
- **Gradients.** Colour stops through CSS: `style="stop-color:var(--accent);stop-opacity:.5"` on each `<stop>`. Fades work best as one hue going to `stop-opacity:0`. Gradients between complementary hues go grey at the midpoint, so add a middle stop [judgment]. IDs must be unique per page: prefix `wt-<piece>-`. Do not hide a defs-holding SVG with `display:none`: the spec says paint servers stay referenceable, but WebKit bug 243341 and Stack Overflow reports show gradients failing there; use `width:0;height:0;position:absolute;visibility:hidden` [search-snippet].
- **Filters.** Grain: CSS-Tricks' grainy-gradient recipe uses `feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"` [fetched]. Blur is a convolution and costs most when animated (Chrome's animated-blur article) [search-snippet]. A WebKit report measured >500ms renders on an iPhone 7 Plus "largely the gaussian blur" [search-snippet]. Rules [judgment]: one grain filter per piece, `numOctaves` of 2, a tight filter region, orbs built from `radialGradient` instead of `feGaussianBlur`, and never animate anything under a filter.

```html
<filter id="wt-orb-grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>
  <feColorMatrix type="saturate" values="0"/></filter>
<rect width="100%" height="100%" filter="url(#wt-orb-grain)" opacity=".15" clip-path="url(#wt-orb-shapes)"/>
```

- **`vector-effect: non-scaling-stroke`** keeps stroke width constant under transforms and non-uniform scaling; Baseline widely available since July 2020; usable as a CSS property; the other values (`non-scaling-size`, `non-rotation`, `fixed-position`) "have no implementations" [fetched MDN].
- **`preserveAspectRatio`.** `none` scales non-uniformly so the viewBox exactly fills the viewport; `meet` letterboxes, `slice` crops; it has no effect without a `viewBox` [fetched MDN]. Use `none` for wave dividers (plus non-scaling strokes) and `xMidYMid slice` for grids and orbs so cells and circles never distort [judgment].

```html
<svg class="wt-wave" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path d="M0 56C240 24 480 88 720 56S1200 24 1440 56V96H0Z" style="fill:var(--next-paper,var(--paper))"/>
  <path d="M0 48C240 16 480 80 720 48S1200 16 1440 48" fill="none" style="stroke:var(--ink)" vector-effect="non-scaling-stroke"/></svg>
<!-- CSS: .wt-wave{display:block;width:100%;height:clamp(40px,7vw,96px);margin-block:-1px} -->
```

- **Motion.** MDN: scaling or panning large objects can trigger vestibular discomfort [fetched]. Animate only opacity or small transforms, inside `@media (prefers-reduced-motion: no-preference)`. Avoid SMIL `<animate>` for decorative loops because CSS media queries cannot pause it [judgment].

### 5. File size and accessibility norms

- **Budgets.** I found no authoritative KB budget for inline SVG [search-snippet]. Reference points: unDraw's measured median of ~7.4 KB raw, gzip at 26 to 41% of raw across 12 files [measured]. Frontend Checklist advises moving large non-interactive illustrations to an external `<img>`, because inline SVG adds to HTML weight [search-snippet]. Proposed budgets [judgment]: spot empty states 2 to 5 KB raw; heroes 4 to 6 KB (the brief's cap); waves, orbs and grids 0.5 to 2.5 KB. Byte savers: integer or 1-decimal coordinates, relative path commands, `<pattern>` for grids, same-document `<use>` for repeats.
- **SVGO.** Current `preset-default` runs, among others, `inlineStyles`, `minifyStyles`, `cleanupIds`, `convertColors`, `removeUnknownsAndDefaults`, `mergePaths`, `removeDesc`; `removeViewBox` and `removeTitle` are not in the default list [fetched svgo.dev]. `cleanupIds` minifies IDs and "has been known to cause problems when inlining multiple SVGs" (clashing IDs); use `prefixIds` [fetched]. `removeDesc` only removes empty or editor-credit `<desc>` [fetched]. `convertColors` with `currentColor: true` turns every colour into `currentColor`, which flattens multi-tone art [fetched]. Risks [judgment, not test-run]: `inlineStyles` moves `<style>` rules into `style` attributes and drops matched selectors, which removes the class hooks page CSS retargets; `minifyStyles` passes usage data to CSSO and may prune selectors for classes not present in the file; `mergePaths` can fuse shapes you meant to colour or animate separately. Safe config [judgment]: `preset-default` with `inlineStyles`, `minifyStyles`, `mergePaths` and `cleanupIds` set to false, plus `prefixIds`. For hand-written 6 KB pieces, hand minification is enough.
- **Decorative vs meaningful.** Decorative: `<svg aria-hidden="true" focusable="false">` with no role; without `aria-hidden` some screen readers announce an unnamed "group" [fetched, Scott O'Hara]. Polaris implements empty-state art as decorative [search-snippet]; Atlassian gives alt text only when the image informs [fetched]; Primer requires meaning to live in text or alt [fetched]. Meaningful: `role="img"` with a `<title>` child (shows a native tooltip on hover) or `aria-label` (no tooltip); add `aria-hidden="true"` to inner `<use>` [fetched O'Hara]. `aria-labelledby` pointing at the `<title>` and `<desc>` ids is a common belt-and-braces pattern [judgment; O'Hara lists it but does not test it]. Default for all ten pieces: decorative, because the HTML heading carries the meaning.
- **Contrast (WCAG 2.2 SC 1.4.11).** Graphical objects "required to understand the content" need 3:1 against adjacent colours; decorative graphics are excluded, and so are graphics whose information is also given in text; for gradients, test the least contrasting area [fetched w3.org/WAI Understanding page]. Our pieces are decorative, but the palettes below still hold ink and accents at 3:1 or more so a piece can turn meaningful without a redraw.
- **No text inside SVG.** Words in art do not reflow, translate or follow the theme font; put headings and numbers in HTML [judgment]. Atlassian also warns that visual metaphors may not translate across cultures [fetched].
- **Forced colors and reduced motion.** See section 4. Test by emulating `forced-colors: active` and `prefers-reduced-motion: reduce` in devtools [judgment].

### 6. Two art directions for a coherent 10-piece set

Both use the same five token slots so a theme can swap direction without renaming anything. Contrast ratios against `--paper` were computed with the WCAG formula [measured].

#### Direction A: "Drafting Table" (precise duotone line and grid)

Idea: each piece reads as a technical drawing on squared paper: one-weight ink lines, a flat tint plate printed slightly off-register, and a single vermilion point that tells you where to look.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#F6F4EE` | `#11161C` | Background |
| `--ink` | `#1C232C` (14.4:1) | `#E4DED2` (13.6:1) | All lines |
| `--accent` | `#D9482B` (3.9:1) | `#FF6B4A` (6.5:1) | The focal point only, 8% of area at most |
| `--accent-2` | `#1F6E68` (5.5:1) | `#4FB8AC` (7.6:1) | Second data series, secondary marks |
| `--tint` | `#E6E0D2` (1.2:1) | `#1F2730` (1.2:1) | Offset plate, decorative only |

Shared rules: viewBox 320x240 for spot pieces, 640x480 for heroes; every coordinate on a 4-unit grid with 16-unit construction cells. Stroke 1.5 units, round caps and joins, `fill:none` on line work; `non-scaling-stroke` only on dividers and grids. Rect corner radius 4, nothing else rounded except true circles. Depth comes from one device: the focal object's silhouette repeated as a `--tint` fill offset (+6, +6) behind its ink outline. No shadows and no gradients, except in the orb and glow pieces. Signature motifs: a registration crosshair (8-unit plus inside a 5-unit circle) in one corner of every piece; dashed construction lines (`2 4`) for anything absent or "ghost"; the single vermilion dot. Detail: 12 to 30 primitives per spot piece, no fake text, data drawn as ticks and bars. Typical weight: 2 to 4 KB per spot piece, 4 to 5.5 KB per hero.

1. **Empty search:** a magnifier outline over a 4x3 patch of grid cells; inside the lens the cells are empty and one cell is a dashed outline; vermilion dot at the handle joint.
2. **Empty cart:** a front-elevation basket (trapezoid, two wheel circles) on its tint plate; a dashed ghost box hangs above on a dashed drop line; vermilion dot marks the landing point at the basket mouth.
3. **404:** a flat three-panel folded map with fold lines; a dashed route runs off the sheet edge and ends at the vermilion dot outside the sheet; a crosshair at the sheet corner.
4. **First-run dashboard:** a three-column dashboard frame with ruler ticks along its top edge; every card is a dashed outline except one solid card with tint plate and a vermilion "+" ring.
5. **Hero, data analytics:** squared-paper field; an ink line series, an `--accent-2` second series, tint plate under the first; one point circled with a leader line to an empty annotation box (two bars, no text); axis ticks without labels; crosshairs at two corners.
6. **Hero, AI assistant:** a dial ring (circle with 24 ticks, vermilion dot at 12 o'clock as "listening") linked by right-angled routing lines to three stacked response cards with offset plates; one card ends in a caret that may blink under the reduced-motion guard.
7. **Blob set:** four "specimen" blobs as ink outlines with their Bezier control points shown (2-unit squares, handle lines at 40% ink), each on a tint plate; the smallest blob filled vermilion.
8. **Wave dividers:** three variants: four parallel contour strokes with 12-unit phase steps; one wave with ruler ticks every 24 units; one stepped square wave. Fill below each is the next section's paper.
9. **Gradient orbs (as contour orbs):** concentric rings with tightening spacing like a topographic peak, ink at 15 to 40% opacity, a vermilion core; optional halftone dot `<pattern>` faded outward by a radial mask. No blur.
10. **Grid and glow:** 24-unit grid (minor lines 6% ink, major every 4 cells at 12%) faded to the edges by a radial mask; the glow is a `radialGradient` of `--accent` peaking at 18% opacity on one intersection, marked by a crosshair; `xMidYMid slice`.

#### Direction B: "Kiln" (soft grain-gradient shape system)

Idea: soft pebble-like forms lit from the top left and dusted with fine grain, like glazed ceramic tokens resting on warm paper.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#FBF6EF` | `#16121C` | Background |
| `--ink` | `#2A2236` (14.2:1) | `#F2EAE0` (15.5:1) | Halo rings, tiny details, shadows at low opacity |
| `--accent` | `#DD5B2C` (3.5:1) | `#FF8660` (7.8:1) | Focal forms (persimmon) |
| `--accent-2` | `#7C69E8` (3.9:1) | `#A898FF` (7.6:1) | Secondary forms (lilac) |
| `--tint` | `#F2E3D6` (1.2:1) | `#2A2233` (1.2:1) | Horizon, inactive forms |

Shared rules: no strokes except the halo ring (1.5 units, ink at 35%) and one dashed orbit in the 404. Shapes are circles, "pebble rects" (corner radius at least 25% of the short side) and blobs from one 6-point rule; no sharp corners anywhere. Every solid form has a linear gradient from top left (its colour at `stop-opacity:.55` over tint) to bottom right (full colour), plus one small white highlight ellipse at 35% opacity top left, the signature specular. Depth: a ground-shadow ellipse below each object (radial gradient of `--ink` from 12% to 0); no filter shadows. Grain: one filter per piece (`fractalNoise`, `baseFrequency .9`, `numOctaves 2`, desaturated), on a single overlay clipped to the main shapes, opacity .15 light and .10 dark. Signature motifs: the halo ring around the focal form and the horizon, a wide soft `--tint` ellipse everything rests on. Detail: 6 to 18 shapes per spot piece, at most 3 gradients plus 1 filter. Typical weight: 2 to 3.5 KB per spot piece, 3.5 to 5 KB per hero.

1. **Empty search:** a thick ring lens (two concentric circles, gradient) resting on the horizon; through it, only paper and one tiny pebble; halo around the lens.
2. **Empty cart:** an open-top pebble-rect tote on the horizon with a darker interior gradient; one glossy persimmon orb hovers above, its shadow already on the tote rim.
3. **404:** a pebble planet that has slipped its orbit: a dashed ellipse (ink 25%) with a gap, the pebble just outside the gap with its halo, two pin-dot stars.
4. **First-run dashboard:** three pebble tiles fanned slightly; the top tile carries the accent gradient and a small glowing seed orb with a halo; the others are tint.
5. **Hero, data analytics:** five pill columns rising from the horizon, tint to `--accent-2`, the tallest capped by a persimmon orb with a halo; a smooth area curve behind at 25% accent; grain over the group.
6. **Hero, AI assistant:** a large presence orb (radial persimmon to lilac with a rose middle stop), one full and one partial halo ring, three speech pills drifting right at falling opacity; no face, no sparkles.
7. **Blob set:** five blobs from the 6-point rule at different seeds and scales, each with gradient, specular and grain; overlapping pairs at `fill-opacity:.85`.
8. **Wave dividers:** three variants: three filled layers (tint, accent at 25%, accent-2 at 20%) with phase offsets ending on the next section's paper, grain on the top layer only; a single soft hill; a steep two-layer swell.
9. **Gradient orbs:** three single-hue radial orbs fading to transparent (accent, accent-2, tint), sized 40%, 28% and 18% of the width, sitting on thirds; grain overlay to stop banding.
10. **Grid and glow:** a dot grid (`<pattern>` of 24 units, dots r=1 at ink 14%) faded at the edges by a mask; the glow is two offset radial gradients (accent, then accent-2) with a halo ring at the centre; grain on the glow region only.

Feasibility [judgment]: both directions fit the ~6 KB cap per piece. In A the weight goes into tick marks (use `<pattern>` and `<use>`); in B it goes into gradient definitions (share one `<defs>` per piece). A survives print and forced-colors mode best and suits dev, docs and data themes. B suits consumer, AI and wellness themes but costs paint time for the grain, so its grain must stay small and static.

### Sources

polaris archive: web.archive.org/web/2024/https://polaris.shopify.com/design/illustrations and /components/layout-and-structure/empty-state; shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/empty-state.md; unpkg.com/@shopify/polaris@1.7.0/docs/components/EmptyState/README.md; primer.style/product/ui-patterns/empty-states; primer.style/product/components/blankslate/guidelines; atlassian.design/components/empty-state/usage; atlassian.design/foundations/illustrations; vercel.com/design/empty-state; docs.stripe.com/stripe-apps/patterns/empty-state.md; saasui.design/pattern/empty-state/linear and /stripe; notion.com/blog/the-thinking-behind-our-latest-brand-campaign; undraw.co/license; undraw.co; cdn.undraw.co/illustration/*.svg (measured); openpeeps.com; humaaans.com; storyset.com/terms; storyset.com/faqs; blush.design/license; haikei.app; haikei.app/pricing; blobmaker.app; getwaves.io; en.wikipedia.org/wiki/Corporate_Memphis; developer.mozilla.org (use, vector-effect, preserveAspectRatio, feTurbulence, forced-colors, forced-color-adjust, prefers-reduced-motion, Using custom properties); svgwg.org/svg2-draft/struct.html; drafts.csswg.org/css-color-adjust-1; github.com/web-platform-tests/wpt css/css-variables/variable-presentation-attribute.html; smashingmagazine.com/2025/11/smashing-animations-part-6-svgs-css-custom-properties; css-tricks.com/grainy-gradients; scottohara.me/blog/2019/05/22/contextual-images-svgs-and-a11y.html; w3.org/WAI/WCAG22/Understanding/non-text-contrast.html; svgo.dev/docs/preset-default and plugin pages.

## D. Positioning: how comparable catalogs present and license their work


Seen 2026-12-03. Tags: [fetched] = read on the source page or file; [search-snippet] = from a search result summary only; [second-hand] = third-party page. "Unverified" = could not confirm from the source. Prices are USD and may be sale prices.

### Comparables

**shadcn/ui** (registry and blocks)
- Copy-in React + Tailwind components; a CLI installs "registry items". MIT, copyright 2023 shadcn [fetched: raw LICENSE.md]. Free.
- Third parties publish by hosting a registry.json plus registry-item.json files; the shadcn MCP server lets agents list and install from any shadcn-compatible registry [fetched: ui.shadcn.com/docs/registry, /docs/registry/mcp].
- No licence field: the official JSON schemas (ui.shadcn.com/schema/registry.json and registry-item.json) define no `license` property. registry.json has name, homepage, include, items, pagination; registry-item has author, categories, meta (free-form) and others [fetched: schemas parsed]. Licensing a third-party item is therefore by convention (repo LICENSE, or `meta`), not by schema.

**Tailwind Plus** (formerly Tailwind UI)
- Paid UI blocks, site templates and the Catalyst kit. Official blog (2025-03-04): one-time purchase, lifetime access, no subscription; plain-HTML versions of templates were "about to be prototyped" then [fetched]. Product, pricing and licence pages sit behind a login wall for my fetcher.
- Price: $299 one-time single licence; team licence $779 for 25 seats (checkout pages, may include a Black Friday deal) [search-snippet; unverified on the live pricing page].
- Licence: one licensee, unlimited end products (even open source or sold to clients); you may not ship products that let end users build their own from the components, nor repackage them as themes or UI kits [search-snippet quoting the official licence page; unverified directly].

**HyperUI**
- Free Tailwind v4 components and templates as plain HTML, "nothing to install". MIT, Mark Mead [fetched: LICENSE, llms.txt].
- Notable: already has an agent surface: llms.txt, llms-full.txt, a .md copy of every page, and an MCP server (search_components, get_component) [fetched: hyperui.dev/llms.txt]. Components and page templates, not complete themes with a design spec.

**Flowbite**
- Tailwind component library with JS plugins. Released code MIT (Bergside Inc), docs CC BY 3.0, Pro under a separate EULA [fetched: flowbite.com/docs/getting-started/license]. Docs have MCP and LLM pages [fetched: nav]; the MCP server's Pro blocks need a Pro licence [search-snippet].
- Pro price: unverified (pricing page returned 403/404 to me; one aggregator says $289 one-time, [second-hand]).

**daisyUI**
- Free Tailwind plugin of pure-CSS component classes, framework-agnostic. MIT, Pouya Saadeghi [fetched: LICENSE]. Site advertises llms.txt, an MCP server (Blueprint), an agent skill and Claude Code/Cursor/Codex plugins [fetched: daisyui.com].
- Also sells templates, charts and a Figma library in a store; prices not seen [fetched].

**v0 (Vercel)**
- Not a catalog: an AI app generator. Free $0 (7 messages/day); Plus listed $30/user/month (page also shows $90, probably struck through); Business $100/user/month; Enterprise custom [fetched: v0.app/pricing]. Output-ownership terms are not on that page: unverified.

**Magic UI**
- Free: 150+ animated React/TS/Tailwind/Motion components, pitched as a companion to shadcn/ui [fetched: magicui.design]. MIT per GitHub licence detection [fetched: api.github.com/repos/magicuidesign/magicui/license; raw LICENSE path 404'd].
- Pro: templates and 50+ sections, lifetime one-time purchase; price not seen (unverified). Licence: personal or commercial use, no redistribution, no competing products, $10,000 per-instance liquidated damages clause [fetched: pro.magicui.design/license].

**Aceternity UI**
- Free tier: 100+ copy-paste components, free for personal and commercial use [fetched]. All-Access, one-time: 1-year $169 (list $249), lifetime $199 (list $299), team of 10 $1,590 (list $1,990) [fetched: ui.aceternity.com/pricing, sale prices].
- Licence: unlimited end products incl. for clients; no redistribution of source files; no themes or templates sold on any marketplace [fetched: ui.aceternity.com/licence]. Agent angle: MCP via the shadcn registry, plus "AI-ready prompts" for Claude Code, Cursor, v0 [fetched]. Stack: Next.js, React, Tailwind, Motion.

**Once UI**
- React design system. Core and 100+ blocks are MIT and free; the three free templates are personal-use only (CC BY-NC); Pro is $128/year (list $160) and adds commercial use of its templates and "Stack" [fetched: once-ui.com/pricing]. MIT for the starter repo confirmed by GitHub API [fetched].
- Presents itself as "the agentic design system" with a scaffolder that hands a first prompt to your coding agent [fetched: once-ui.com].

### Up to three more

**getdesign.md** (with its open sibling awesome-design-md)
- Catalog of 500+ DESIGN.md files that analyse the look of existing company sites (Airbnb, Apple and others in the listing), 122 website templates, MCP access [fetched: getdesign.md, /pricing]. Pro Individual $29/month (personal and open-source use only), Team $39/seat/month (commercial); reselling as templates is excluded on both [fetched, 2026-12-03].
- awesome-design-md (VoltAgent): free curated DESIGN.md set, README badge says 134 files, repo is MIT [fetched]. The MIT covers the repo; rights in the brands it describes: unverified.

**Google DESIGN.md spec**
- A format, not a catalog: YAML front-matter tokens plus markdown rationale, with `npx @google/design.md lint` [fetched: README]. Repo licence Apache-2.0 [fetched: GitHub API]; "alpha" status and a 2026-04-21 release date come from search snippets only.

**HTML5 UP**
- Free static HTML site templates under CC BY 3.0 (credit required); attribution-free versions via the author's Pixelarity for $19 [fetched: html5up.net/license]. Closest old-school analogue to single-file HTML themes, but attribution-bound.

### Licence-notice norms (for bundled third-party assets)
The MIT text itself is the anchor: the copyright and permission notice "shall be included in all copies or substantial portions of the Software" (raw.githubusercontent.com/shadcn-ui/ui/main/LICENSE.md) [fetched]. Which file carries it (NOTICE, THIRD_PARTY, a header comment in the HTML) is convention I did not verify from a fetched source; one catalog does it by identifying third-party components in the item description or downloaded files, governed by their own licences (Aceternity licence page) [fetched]. For fonts, the SIL OFL FAQ (openfontlicense.org/ofl-faq/, entries 1.10 to 1.13 and 2.1) says loading fonts via CSS @font-face, hosted on your server or a font service, is allowed, and that bundling or redistributing the font files means carrying the copyright notice and licence text [fetched]. My inference, not the FAQ's wording: base64 inside the HTML is easy to extract, so treat it as redistribution (carry the notice) rather than "embedding".

### What Wish Themes can honestly say is different
1. Every theme is free AND MIT, with no paid tier (contrasts Tailwind Plus, Aceternity All-Access, Magic UI Pro, Flowbite Pro, Once UI Pro, getdesign.md Pro). RISK: shadcn/ui, HyperUI, daisyUI and the Magic UI, Flowbite and Once UI cores are also MIT, so never say "the only MIT option"; say "the whole catalog, no paid tier or mixed licence".
2. Each theme is one self-contained HTML file with no build step or framework (contrasts shadcn, Magic UI, Aceternity, Once UI, which are React/Next/Tailwind). RISK: HyperUI is plain HTML but needs Tailwind, and HTML5 UP is static HTML; qualify as "a complete themed page in one file", not "the only HTML source".
3. Each theme ships its own design.md that an agent can rebuild the theme from (contrasts component libraries, which have no per-theme design spec). RISK: DESIGN.md is Google's format and getdesign.md sells such files; do not imply invention, and claim spec compatibility only if the files pass `@google/design.md lint`.
4. A registry.json plus llms.txt surface lists whole themes, not components, for agents (contrasts Tailwind Plus, Magic UI, v0, where I saw no agent catalog). RISK: shadcn registries, HyperUI, daisyUI, Aceternity and Flowbite already offer llms.txt or MCP; never say "first agent-readable catalog". Minor real edge: shadcn's schema has no licence field, so a per-theme `license` entry is distinctive if the registry has one.
5. The themes are originals, not clones of real brands (contrasts getdesign.md and awesome-design-md, which document existing company sites). RISK: state only if true for every theme, and only once any bundled fonts or icons carry their own notices as described above.
