# Reference research: developer portfolio, design agency, fashion storefront

Date: 2026-12-03. Purpose: give the designers of three new Wish Themes (single-file HTML, no photographs, design.md spec) real, current references instead of generic memory.

## How this was gathered (read this first)

Evidence tags used on every reference:

- **[F]** fetched the live page (raw HTML plus linked CSS with curl) AND looked at a 1440x900 screenshot taken with a real browser on 2026-12-03.
- **[F-text]** fetched HTML/CSS only (fonts, colours, headings, nav, copy structure); no screenshot viewed.
- **[S]** second-hand: only search results were available. Treat as unverified.
- **[B]** blocked: the site refused automated access.

Limits that matter:

- Screenshots are the first viewport at load. Several sites were mid-animation (Rauno's headline, Lochie's text morph, Brian Lovin's reveal, Bruno Simon's loader) and several showed a consent banner or a first-visit modal (Ganni, Noah, Everlane, Studio Nicholson). I say so where it limits a claim.
- Font names come from `@font-face` and `font-family` declarations in the fetched CSS. "Identified" means the name appears in the CSS; I did not verify licensing or the exact cut.
- Blocked or unreadable: **COS** (Akamai "Access Denied"), **Arket** (same), **SSENSE** (Cloudflare human check), **Jacquemus** (served a maintenance page), **Toteme** (connection refused for scripted clients, redirects to toteme.com). For these, everything is [S] and marked.
- Awwwards, Godly, Land-book and the other galleries are JS-heavy; I used Awwwards search listings only for second-hand leads (listed at the end of Part 2). The roundup articles that came back for "best developer portfolios" were SEO listicles; I did not rely on them.
- The "cliches" sections are my synthesis from what I saw plus general knowledge of the genre. They are labelled as opinion, not as observations of a specific site.
- Nothing here is meant to be copied. Short labels are quoted only to describe structure.

---

# PART 1: Developer portfolio

## 1.1 What the genre looks like in 2026 (the headline finding)

The sites that get shared are not "dark theme plus gradient hero plus project cards". They split into four families:

1. **The quiet text page** (Paco Coursey, Emil Kowalski, Jakub Krehel, Benji Taylor, Delba, Julien Thibeaut, Cassidy Williams, Lee Robinson). One narrow column, 13 to 16px type, the name set as plain text, lists instead of cards. Quality lives in micro-typography and small live details.
2. **The one-gesture showpiece** (Rauno Freiberg, Lochie Axon, Dennis Snellenberg, Bruno Simon). One strong visual idea owns the first screen: a flat disc, a morphing line, a giant name behind a cut-out portrait, a drivable 3D world.
3. **The personal publication** (Maggie Appleton, Lynn Fisher, Tonsky, Josh Comeau). The page is an editorial object with a strong, specific voice and a serif or illustrated identity.
4. **The CV timeline** (Brittany Chiang). A sticky name column plus a scrolling experience list. Excellent execution, but also the most cloned layout, so copying it reads generic.

The design-engineer sub-genre (Rauno, Paco, Emil, Benji, Jakub, Samuel Kraft, Lochie, Julien) is almost entirely type and motion, with zero stock imagery. That is good news for a theme that cannot ship photographs: the genre's best work does not use any.

## 1.2 References

### Rauno Freiberg, https://rauno.me [F]
Hero is a headline set in a large custom grotesk (font registered as `X`, visually a neo-grotesque; the mono is JetBrains Mono, serif fallback Georgia) with each line animating in and offset by an indent, beside one solid yellow circle, all inside a white card on a light grey canvas (the grey scale in CSS is a 12-step HSL ramp, `gray1` hsl(0 0% 8.5%) to `gray12` hsl(0 0% 93%), so it has a full dark mode). A ruler-like row of thin tick marks sits above the card (its function was not tested). Below: Devouring Details, Craft, Projects, Field Notes, Twitter, GitHub, Email, and a closing line made of "Make it ..." affirmations. Container max-width is 960px; type sizes seen are 14, 16, 24 and 75 to 85px; text selection colour is the same yellow as the disc.
Why it works: one flat primitive plus type carries the entire identity, and the instrument-like ruler signals "interaction designer" without a single image.

### Paco Coursey, https://paco.me [F]
A 640px-ish column on white (dark `#1c1c1c` via `theme-color`). The name is just text. Intro line sets "Crafting interfaces" in an italic serif inside a sans paragraph (Inter, Sohne and Newsreader are all loaded; which sans carries the body was not isolated). Then a three-column index (Building / Projects / Writing), each entry a link plus one muted line; external links carry a small arrow glyph. Ends with "Now". Fonts: Inter, Sohne, Newsreader, all subsetted and preloaded. Sizes: 13 and 14px dominate, line-height 22 to 28px, weight 500 for emphasis, `letter-spacing: -.05em` on display bits. 12-step grey ramp (`#fcfcfc` to `#646464`).
Why it works: restraint. The only ornament is an italic serif phrase and arrow glyphs; the hierarchy is carried by grey steps and spacing.

### Emil Kowalski, https://emilkowal.ski [F]
Single 640px column, warm off-white. A dismissible slim banner on top (a product waitlist notice), then "Emil Kowalski / Design Engineer" as two plain lines, then Today, Projects (each is a name plus one muted line: aiforui.dev, Sonner, animations.dev, Vaul), Writing (titles such as "You Don't Need Animations", "Agents with Taste", "The Magic of Clip Path"). Custom Sans/Mono/Serif/serifInline faces; sizes 13, 15, 16, 30px.
Why it works: the projects ARE the credentials (named open-source components), so the page needs no screenshots. The banner is a believable, human detail.

### Benji Taylor, https://benji.org [F]
Column about 582px (36.375rem), background `#fdfdfc`, ink `#111`, link/accent `#3e9fff` (with a display-p3 variant). Bio paragraphs, then "Writing" as a table: year in a left column, title, then date as dd/mm right-aligned, rows separated by `rgba(0,0,0,.08)` hairlines. A hand-drawn pink ellipse circles a "New" tag. "Updated Aug 22, 2026" under the name; footer shows the local time in Los Angeles next to a small line-drawn glyph. Fonts: Inter, Newsreader, plus custom sans/script faces. Dominant size 14px (.875rem), weight 460 (a tuned variable-font weight), tiny negative tracking.
Why it works: live, specific details (timestamp, local time, hand-drawn mark) make a plain page feel inhabited.

### Jakub Krehel, https://jakub.kr [F]
560px column, `#fcfcfc`. Name, a one-sentence role with the company mark inline, underlined link row (Email, GitHub, X, LinkedIn, Ask), then Projects as "Name + muted descriptor" rows and Writing as plain title rows. Fonts: Inter, Open Runde, Libre Baskerville, Heldane, Berkeley Mono.
Why it works: the "bold name, grey descriptor" pairing in one line is the cleanest list pattern in the set.

### Lochie Axon, https://lochie.me [F]
Near-black (`theme-color #000000`). One centred line ("Building interactions.") where one word scrambles and morphs (caught mid-animation in the screenshot). Name and role bottom-left, four project links bottom-right. No scroll. Inter at weight 300, display-p3 colours, 960px max width in CSS.
Why it works: the whole portfolio is one viewport and one motion idea; the project names (Easing Graphs, Torph, Video for Web, Haptics) tell you what he does.

### Dennis Snellenberg, https://dennissnellenberg.com [F]
Loud freelance-creative pole. The HTML carries a list of "Hello" greetings in many languages (presumably an intro sequence; not watched), then a grey hero with a cut-out portrait and the name set at `clamp(3.25em, 7vw, 8em)` scrolling behind the figure; a dark pill with a globe icon ("located in ...") hangs off the left edge; nav is Work / About / Contact. Custom "Dennis Sans" at weight 450. Palette: `#1C1D20` dark, `#455CE9` blue, `#999D9E` grey, borders at 17.5% alpha. Project list uses client names and "TM" marks.
Why it works: the type is bigger than the viewport on purpose, and the pill is a memorable, specific UI object. It does depend on a real portrait photo, which our themes cannot ship.

### Delba, https://delba.dev [F]
Warm off-white, serif-first (Fraunces headings, Radley, Geist Sans/Mono/Pixel faces loaded too). Two columns: left "Portfolio" with a hiring line and a dark "Let's talk" button, then a bulleted Work list with bold lead-ins; right "About me" with a circular avatar and wrapped text, hairline rule, social links.
Why it works: a serif, a CV-style list and a single button make it read as a person's document rather than a template. Not interactive; proves a page can be good with almost no design.

### Maggie Appleton, https://maggieappleton.com [F]
Cream ground (`#f6f5f1`, lighter `#fcfbf7`), black `#353534`, crimson accent `#960462` / `#5f023e`. Canela Deck/Text serif for a 4-line hero sentence ("makes visual essays about ..."), Lato for UI. The nav labels the site's own structure: The Garden, Essays, Notes, Patterns, Smidgeons, Talks, Podcasts, Library, Antilibrary, Now, About.
Why it works: the information architecture itself is the personality (a "digital garden" taxonomy).

### Lynn Fisher, https://lynnandtonic.com [F]
Beige paper with visible grain, a hand-made display typeface (registered as Sydonia Atramentiqua, plus Hubano Rough), centred stack: name in ornamental caps, then a table-of-contents menu with dot leaders and roman numerals (About I, Work II, Thoughts III, Archive IV, RSS V, Gifs VI), "v. XIX" (nineteenth redesign), and a sun icon for light/dark (`light-dark()` flips beige to a red scheme). Only 3.7KB of HTML.
Why it works: it is unmistakably one person's craft. A TOC with dot leaders is a pure-CSS idea we can reuse.

### Brittany Chiang, https://brittanychiang.com [F]
The CV-timeline reference. `theme-color #0f172a` (slate-900), Inter, left column with name, role, a three-link nav (About, Experience, Projects) with line-and-label indicators, social icons pinned bottom-left; right column scrolls a timeline: date range in small caps on the left, role and company with an arrow, description, teal tag pills. A soft blue radial glow sits at the top-left of the dark ground.
Why it matters: it shows the most imitated layout of the last years. Study it, do not rebuild it.

### Josh W. Comeau, https://www.joshwcomeau.com [F]
The playful/educator pole: sky-blue cloud illustration header, 3D-rendered mascot, dashed-border announcement card with a yellow "JOY" lettermark, pink small-caps section labels (Browse by Category, Popular Content, Articles and Tutorials), pill category chips. Fonts: Wotfard (body), Cartograph CF (mono). Accent in code theme: `hsl(50deg 100% 50%)`.
Why it matters: shows that "portfolio" can be a publication/storefront for courses; illustration carries the brand.

### Honourable mentions
- **Lee Robinson, https://leerob.com [F]**: Geist Sans for UI, Iowan Old Style for reading, Caveat for a handwritten touch; two columns, bio with Default/Long toggle, a two-column bulleted Notes list, dated Blogs rows, and a tall rounded flat-illustration skyline poster on the right. Illustration, not photo.
- **Bruno Simon, https://bruno-simon.com [F-text + loader screenshot]**: the portfolio is a drivable 3D world (WebGPU option, keyboard/gamepad controls). Loader is a glowing ring on a purple-cross grid. Fonts Amatic SC, Nunito, Pally.
- **Tonsky, https://tonsky.me [F-text]**: entire page is saturated yellow (`#FDDB29`), IBM Plex Sans/Mono, year-grouped post list with short dates. A whole-page colour field is a legitimate identity.
- **Samuel Kraft, https://samuelkraft.com [F-text]**: Inter, a "sand" neutral ramp, projects with small thumbnails. **Julien Thibeaut, https://ibelick.com [F-text]**: Inter plus JetBrains Mono, sections Building / Writing / Everyday (a life log: runs, monthly playlists). **Cassidy Williams, https://cassidoo.co [F-text]**: everything in iA Writer Mono; recent posts plus "read a random one".

## 1.3 Section-by-section anatomy shared by the best ones

Order, and what each part must contain to feel real:

1. **Identity line**: name as plain text (not a giant H1 unless it is the showpiece type), role and current employer in one sentence, "previously at X and Y". A date stamp ("Updated ...") or local time makes it live. One inline company mark is enough.
2. **Contact row**: 3 to 5 underlined text links (Email, GitHub, X, LinkedIn), optionally a keyboard hint. No form.
3. **Projects**: 4 to 7 named things, each "Name" plus one muted descriptor line. Names sound like real libraries or tools (single evocative word). External links get an arrow glyph. Optional mono tag for year or language.
4. **Writing**: 5 to 10 dated titles, titles written as claims or lessons, grouped by year, short dates (dd/mm) right-aligned, hairline row separators.
5. **Now / Elsewhere**: one short paragraph, or a life-log (playlists, runs, what is being read).
6. **Quiet footer**: copyright optional; a local-time or build-info detail. A theme toggle (light, dark, system).

Things that signal "real person": dismissible announcement banner, "Updated" date, last-commit or listening info, RSS link, a visible `:focus-visible` ring, selection colour matched to the accent, dark mode that is designed (not inverted), `theme-color` meta, `prefers-reduced-motion` honoured.

## 1.4 Typography and colour patterns

Observed font pairings (identified from CSS):

- **Grotesk sans body**: Inter (Brian Lovin, Samuel Kraft, Julien, Brittany, Jakub, Lochie, Benji), Geist Sans (Lee Robinson, Delba), Sohne (Paco), Wotfard (Josh), Lato (Maggie), custom neo-grotesks at Rauno and Dennis.
- **Serif for emphasis or reading**: Newsreader (Paco, Benji), Source Serif 4 (Brian Lovin), Iowan Old Style (Lee Robinson), Fraunces (Delba), Canela (Maggie), Libre Baskerville (Jakub). The pattern is "sans UI, serif for one phrase or for long reading".
- **Mono accents**: JetBrains Mono, Berkeley Mono, Geist Mono, IBM Plex Mono, iA Writer Mono, Cartograph CF.
- Scale: small. Body 13 to 16px is the norm for the quiet pages (Benji 14px, Paco 13/14px, Emil 13/15/16px); only the showpieces go to 75 to 130px. Line-height roughly 1.4 to 1.7; weights 400/500 (Benji uses 460); tracking slightly negative (-0.01em or tighter).
- Column widths: 560 to 640px for quiet pages; 960px for showpieces.

Colour:

- Near-white, often warm (`#fdfdfc`, `#fcfcfc`, cream `#f6f5f1`) with near-black ink (`#111`), and a 12-step grey ramp (Radix-style) for hierarchy. Hierarchy comes from grey steps, not from colour.
- One accent, used rarely: sky blue `#3e9fff`, crimson `#960462`, yellow (`hsl(50 100% 50%)`, Rauno's disc, Tonsky's page), blue `#455CE9`. Several define display-p3 variants.
- Dark mode is first-class (Paco `#1c1c1c`, Rauno gray1 hsl(0 0% 8.5%), Lochie pure black).
- Rule colour: black at 8% alpha.

## 1.5 Cliches to avoid (synthesis and opinion, plus the Brittany Chiang observation)

- "Hi, I'm Name. I build things for the web" with an emoji wave, a typewriter effect, or a gradient on the name.
- The slate-900 plus teal-accent plus sticky-left-nav plus timeline-with-tag-pills layout. It is the single most cloned portfolio layout; observed in its original form above.
- Skill bars with percentages, tech-logo grids, "What I do" three-card rows with line icons.
- Purple-to-blue gradients, blurred glow blobs, glassmorphism cards, floating geometric confetti.
- Project cards that are identical rounded rectangles with laptop or phone mockups and "View project" buttons.
- A pulsing green "Available for work" dot, "Let's work together" CTA bands, fake testimonials.
- Inter on everything with no secondary voice; Space Grotesk plus neon accent on black.
- Fake metrics ("50+ projects delivered") on a personal site.
- Lorem ipsum projects named "Project One". Real-sounding single-word names are half the believability.

## 1.6 Imagery, and how a no-photo theme stands in

How the best handle it: most do not use photos at all. Quiet pages use none; Rauno uses a flat yellow disc; Lee Robinson uses a flat illustration; Josh uses 3D-rendered illustration; Dennis is the exception (a cut-out portrait). The "work" is shown as text, motion and live demos.

Stand-ins that are native to this genre:

- **One flat primitive as the hero** (disc, square, bar) in a single saturated colour on a neutral card, Rauno-style, animated with CSS transforms.
- **Instrument UI as decoration**: a ruler or tick scrubber made from a repeating `linear-gradient`; a keyboard-hint chip (`⌘K`); a tabular-nums clock.
- **Project "thumbnails" generated in CSS/SVG**: each project gets a 56px tile made from `conic-gradient`, `radial-gradient` halftone dots, dither via repeating gradients, or a tiny inline SVG glyph (an easing curve, a spring, a grid, a toast).
- **Inline live micro-demos** of the author's components (a toast stack, a drawer, a command menu, a toggle) built in plain HTML/CSS/JS. For a design engineer the interaction is the portfolio.
- **SVG data art**: easing curve plots, a contribution-style grid of CSS cells, a waveform for "now playing".
- **Illustration as vector**: a single geometric flat scene (Lee Robinson-style skyline) drawn with SVG shapes.

## 1.7 Three distinct aesthetic directions

1. **Instrument panel (dark graphite, one phosphor accent).** The page is a calm control surface: 1px grid, mono labels at 11 to 12px, a ruler scrubber, projects listed as rows with live inline micro-demos, `⌘K` palette, tabular numerals. Graphite `#121212`, text `#e8e8e6`, one accent such as `#c8ff3d` or amber `#ffb000`. Fonts: Geist or Inter Tight plus JetBrains Mono. Why it stands out: it is the product, not a description of it, and it is the one direction where no-photo is a feature.
2. **Paper and margin notes (warm serif).** A literary, slow page: paper `#f4efe6`, ink `#1d1b18`, 18 to 20px serif body (Newsreader, Fraunces, or Source Serif 4), margin notes and footnote-style project entries, dot-leader contents list with roman numerals (Lynn Fisher lineage), a single rust accent. Why: almost every design-engineer page is Inter on white; a serif voice reads as a person with taste, and it is trivially achievable with free fonts.
3. **Colour field (one saturated page, one big shape).** Tonsky's insight plus Rauno's disc: the entire page is one saturated ground (acid yellow `#F5D90A`, cobalt, or signal orange) with black type and one geometric shape that responds to the cursor; an off-white card holds the list. Fonts: a heavy grotesk display (Archivo at wdth 62 to 125 and weight 800+, or Bricolage Grotesque) with a mono for metadata. Why: instantly recognisable as a thumbnail and share card, and needs no imagery.

## 1.8 Believable fictional content (all invented; check names for collisions before shipping)

Person: **Noor Halvorsen**, design engineer in Stockholm. "Design engineer at Plinth (design tools). Before: Lantern Health, Kiosk."
Projects (name plus descriptor, 4 to 6):
- Sundial: date-range picker for React, 2.1 kB.
- Larch: command menu with fuzzy search and nested pages.
- Tern: toast stack with spring physics and swipe to dismiss.
- easing.garden: a curve explorer with copy-as-CSS.
- Ruler: CSS grid and baseline overlay for the browser.
- Bearing: lint rules that flag motion over 400ms.
Writing (claim-style titles with dates): "Springs are not curves" (14/10), "A toast should leave quietly" (02/09), "Fourteen pixels" (21/06), "Notes on pressing a button" (11/03), "Why my drawer has no handle" (2025).
Now: building a layout debugger; learning letterpress; reading Bringhurst.
Live details to include: "Updated 2 Dec 2026", local time in Stockholm, RSS, a design-token swatch row.

---

# PART 2: Design agency / studio

## 2.1 What the genre looks like in 2026 (the headline finding)

Large and small studios converge on a **neutral stage with the work doing the colouring**: an off-white or near-black frame, a grotesk (often Neue Haas or Helvetica-descended) for everything, a serif or mono as the one accent voice, and project imagery that is full-bleed and cropped hard. Recurring 2026 moves seen: wordmark scaled to the full viewport width (Instrument), productised "programs" instead of vague services (Collins), the studio as publisher with side channels (Koto, Locomotive's Store and Culture), an AI-native positioning line (Fantasy), parenthesised counters and copyright-year labels on projects (BASIC/DEPT), and hairline ruled layouts with mono metadata (OddCommon, Order).

## 2.2 References

### Pentagram, https://www.pentagram.com [F]
Partner-owned (meta says 24 partners), founded 1972 (footer: 1972 to 2026). Header: serif wordmark left, Work / About / News / Contact / search / Archive right, in a Neue Haas/"Plain" grotesk. The hero is a full-bleed flat colour field carrying the current project's custom lettering (coral ground with maroon letterforms for a biennial identity; title, dates and a one-line caption sit at the edges). A pill floats over it with a sentence-builder filter: "We design [Brand Identity] for [Arts & Culture]". Below, a dark band with a large project title, then sections per discipline ("8 latest Brand Identity projects", Motion Graphics & Film, Data Driven Experiences, Industrial/Product Design, Signage & Environmental Graphics) and a sector menu (Arts & Culture, Civic & Public, Climate & Sustainability, Consumer Brands, Education, Entertainment, Fashion & Beauty, Finance, Food & Drink, Health, Hospitality & Travel, ...).
Why it works: the sentence-builder is the navigation and a piece of voice at once, and the hero proves the idea that colour plus lettering can be the imagery.

### Collins, https://wearecollins.com [F]
Off-white `#f8f8f7`, off-black `#140700`, an orange variable `#ff7600`. COLLINS Graphik for UI and COLLINS Portrait Text (a serif) for the one-line centred hero statement, set large on an almost empty screen. Directly below, a row of tiny laurel-wreath award badges (AdAge Agency of the Year multiple years, a D&AD entry), then a rounded dark media panel. Sections: Programs (eleven named offers such as Brand Refresh, Reposition, Expansion, Turnaround), Case Studies (named brands), Arts & Culture.
Why it works: the empty hero with one serif sentence is confident, and "programs" turn services into products with names and outcomes.

### Instrument, https://www.instrument.com [F]
Top: small grey pill buttons for Work / Services / About on the left and Careers / Latest / Contact on the right, a centred announcement line between them (an agency-of-the-year notice). Then the wordmark itself in an ultra-heavy extended black sans stretched edge to edge. Hero below is a rounded-top panel showing a project (floating cut-out objects on a pale ground, centred title, play button). Section order from the HTML: Recent work (filterable all / brand / marketing / product), Client Roster (a comma-separated list of household names), Services, Recent Recognition, Our Purpose, News & Noteworthy (a quarterly newsletter), Get in touch. In-house typefaces: Instrument Sans, Instrument Serif (with italic), Instrument Mono. Sections switch theme via CSS variables (`--theme-background` / `--theme-foreground`, black or white).
Why it works: the loudest typographic gesture in the set, balanced by small pills and mono; the three-face system (sans, serif, mono) is clean and ownable.

### Order, https://order.design [F]
Near-black ground, tiny lowercase mono navigation (work, contact, index, otf, change) in Pitch Sans with a custom "order" logotype and glyph. Each project is a row: name in mono, then underlined tag links (Identity, Packaging, Website), followed by a full-width image strip. The first project shown is packaging for tea: square boxes with flat coloured borders (zigzag, diamond, dot and stripe patterns) and centred small-caps flavour names with an italic descriptor line. Project names include Chapter, Sonny's Corner, Groove, Knoll, AidKit, Plot; there are also Index and OTF (type) sections.
Why it works: the interface recedes to 11px mono so the work is the whole page; the packaging system proves flat, pattern-based art can be a hero.

### Locomotive, https://locomotive.ca/en [F]
Full-bleed colour-treated hero (saturated blue duotone portrait with a pixelated bar over the eyes), headline in a custom light display face with ligatures in cream/gold, mini menu centred, "Let's talk" at the right. Colour themes per section from CSS variables: black/white, red `#DA382E`, blue `#312DFB`. Sections: Featured work (Lightship, Wolverine Worldwide, The Drake Hotel, Dulcedo, Scout Motors), Extras (13), Articles, Culture, Store (merchandise: a white tee, a sand hat). H1 carries emoji, EN/FR toggle, "Seven Years Running" achievement line. Type: LocomotiveNew plus Helvetica Now Display.
Why it works: personality. A store and culture section make the agency feel like a place, and section-level colour themes change the page's mood without imagery.

### Studio Dumbar / DEPT, https://studiodumbar.com [F]
First screen is a macro crop of a project (what appears to be a football kit, going by the Feyenoord caption: green and white fabric with an enormous black numeral cut off by the frame), with only a tiny caption bottom-right and a five-link nav top-right (Work, Services, About, Jobs, Contact). Client list in the HTML: NextStep 22, North Sea Jazz Festival, DEMO, INTO, PostNL, Feyenoord, Entropy, Modyfi, Utah Jazz, MTV VMAs, Google Sans Flex, League of Legends, OpenAI. Fonts: Haas, Haas Display, Graphik.
Why it works: the crop is brave; the work is bigger than the frame and the UI barely exists.

### Wolff Olins, https://www.wolffolins.com [F]
White header with wordmark and 4 links; the hero is a full-bleed film frame carrying the client's own logo, a slide counter (01/12), caption bottom-left. Sections: Our Ambition, Selected Work (each with a one-line teaser: "Adding a spark to the coffee run"), Featured News (trend essays on mascots, taglines, luxury). Monument Grotesk plus Untitled Serif.
Why it works: one-line teasers per project are a pattern worth stealing (client plus a phrase of outcome, not a category).

### Build in Amsterdam, https://www.buildinamsterdam.com [F]
All-caps, tight-leading Neue Haas headline stacked five lines high, with a light serif (Reckless Neue) sub-line and two bordered buttons, set beside a left panel of dot-matrix lettering in red LED-style dots. Rotated vertical "Menu", a "Certified Shopify Plus partner" label, a showreel play control. Palette variables: `#000`, `#F2EFE6` off-white, terracotta `#C38133`, blue `#3C4CC7`.
Why it works: the dot-matrix type panel is an image made entirely from type, and the sans/serif split in the hero is crisp.

### OddCommon, https://www.oddcommon.com [F]
Off-white with visible 1px grid rules and a grain overlay (`--noise-bg-color`), small-caps mono navigation, a rotating-headline band ("Creating belief ... through digital experience"), light/dark toggle, yellow accent variable, "Commoners" for the team, B Corp badge. Fonts: Roobert, GT Flexa, plus a mono.
Why it works: ruled grid and mono metadata read as architectural and precise without any image.

### Hello Monday / DEPT, https://www.hellomonday.com [F]
White page, a hand-drawn line illustration of two figures as the hero, a centred rotating word in a light Clarendon ("We make digital (and magical)... Products"), and a playful top-right element counting the days until Monday. Fonts: Clarendon Light, nb International.
Why it works: illustration plus a witty micro-detail sells the studio's tone.

### Ueno, https://www.ueno.co [F]
Serif headline "Hi. We're a strategic design and innovation studio." over a scrolling collage of product-UI cards. The HTML reveals a marquee of client names separated by open-circle bullets and a history note (the studio joined a social network in 2021 and relaunched as a boutique in 2025; the nav says "Neweno"). Built on Squarespace.
Why it matters: shows the marquee-of-names pattern and a serif-led, conversational voice.

### Also fetched (text and CSS only) [F-text]
- **Fantasy, https://fantasy.co**: dark, tilted-phone UI hero, "Lead by Design", three numbered disciplines (01 Intelligent Systems, 02 Digital Products, 03 Brand Experiences), tagline line "AI-Native Digital Product Design Agency" in the title tag, a featured sportswear collaboration. Custom sans and condensed faces.
- **BASIC/DEPT, https://www.basicagency.com**: SctoGrotesk, `#f4f4f4` ground with `#252422` text and a pink `#f9cdcd`; project labels use parenthesised counters ("Initiatives ( 5 )") and copyright-year marks.
- **Koto, https://koto.com**: GT Kotoheim sans, condensed and mono; "Channels" nav (Instagram, Off.Live, Off.Brand, Seasoned, EV report) positions the studio as a publisher; five offices.

### Second-hand leads [S] (from Awwwards "design agencies" listings, not opened)
Noomo Agency (SOTD 8 Jun 2026), Aino (20 May 2026), KVS Studio (17 May 2026), Studio375 (30 Apr 2026), Studio X (17 Apr 2026). Typography-honour winners also listed: sakazuki (Shun Kudo), Planetoño (Tubik), Just Phil (Mike Kus). I did not verify any of these.

## 2.3 Section-by-section anatomy shared by the best ones

1. **Header**: wordmark (or full-width wordmark), 4 to 6 links (Work, Services or Programs, About, News or Thinking, Careers, Contact). Often a pill, small caps or mono. A one-line announcement (award, new office) is common.
2. **Hero**: either a full-bleed project (film or still) with caption, or a single statement sentence. Never both heavy. A caption names the client and a short line of outcome.
3. **Positioning sentence**: one or two sentences, often set big in the serif voice.
4. **Selected work**: 6 to 12 items as a grid or list. Each item: client name, a discipline tag set (Identity, Packaging, Website), optionally a year or copyright mark, optionally a one-line outcome teaser. Filters by discipline and sector.
5. **Services / programs / disciplines**: numbered (01 to 04) or named offers with short outcome copy.
6. **Client roster**: a marquee or plain list of names (typed, no logos needed).
7. **Recognition**: a row of award badges or a list (year plus award).
8. **Thinking / news / journal**: 3 to 6 dated pieces; sometimes a newsletter name.
9. **Studio details**: offices (city, address, a time), team count, careers link, a "Culture" or "Store" side-project block.
10. **Contact and footer**: oversized email or "Let's talk" link, new-business and press addresses, socials, newsletter, legal and cookie notice.

Details that make it feel real: a project counter (01/12), copyright years on projects, a cookie notice styled in brand, a language toggle (EN/FR), an office clock, a side shop.

## 2.4 Typography and colour patterns

- **Grotesk first**: Neue Haas / Helvetica Now / Monument Grotesk / Graphik / Haas Display / Instrument Sans / SctoGrotesk / Roobert / GT Kotoheim. Display sizes are enormous (a full-width wordmark, or 5-line stacked headlines) with tight leading (about 0.85 to 1.0) and negative tracking.
- **Serif as the second voice**: Instrument Serif, Untitled Serif, COLLINS Portrait Text, Reckless Neue, Clarendon, Bitter/Castoro. Used for the positioning sentence, sub-heads, or one italic word.
- **Mono for metadata**: Pitch Sans, Instrument Mono, GT Kotoheim Mono, GT-style monos at 10 to 12px, uppercase or lowercase, for nav, tags, years, counters.
- **Case**: sentence case or lowercase for UI; ALL CAPS only for one loud headline (Build in Amsterdam) or for tags and nav at small sizes.
- **Colour**: neutral stage (`#f8f8f7`, `#f4f4f4`, `#F2EFE6`, `#060606`, `#141414`). Colour appears via (a) the project itself (Pentagram coral, Dumbar green) or (b) one bold section-level pair (Locomotive `#312DFB` / `#DA382E`). Accent variables are named but rarely used (Collins orange, OddCommon yellow). Frames use rounded top corners (Instrument, Collins) or none (Order).

## 2.5 Cliches to avoid (synthesis and opinion)

- "We craft digital experiences that elevate brands" and any variant of "creative agency for bold brands".
- A centred hero with a gradient on one headline word and a "New: ..." pill above it.
- Three equal service cards with line icons, then a "Trusted by" row of grey logo placeholders.
- Stat counters (150+ projects, 98% satisfaction), testimonial carousels, "Let's build something great together" CTA bands.
- Purple-blue gradient meshes, blurred blobs, neon on black; every card the same rounded rectangle with a tilt-on-hover.
- Stock photography of people at whiteboards; laptop or phone mockups floating at an angle for every project.
- Parallax or horizontal-scroll hijacking, custom cursors with a "View" bubble on everything, preloaders that delay content by 3 seconds.
- Giving a fictional studio real award names (AdAge, D&AD, Cannes). Invent the awards.

## 2.6 Imagery, and how a no-photo theme stands in

How the best handle it: full-bleed, hard-cropped project imagery with a tiny caption (Dumbar, Wolff Olins, Locomotive); or typography as image (Pentagram's lettering field, Build in Amsterdam's LED-dot type, Instrument's wordmark); or illustration (Hello Monday). Two sites above show that **flat designed artefacts need no photograph**: Pentagram's hero is lettering on a colour field, and Order's packaging is flat border patterns.

Stand-ins:

- **Typographic covers**: each case study is a poster composed of the client's name in a distinct face, scaled to bleed off the frame, on a flat colour field. Vary the typeface and the colour pair per project so the grid reads as 8 different identities.
- **Draw the artefacts flat**: tea-style boxes with pattern borders, festival posters, tickets, wayfinding signs, book spines, business cards, stamps, tram timetables, all as SVG rectangles with `<pattern>` borders and small-caps labels. This is the Order approach, and it is entirely vector.
- **Pattern generation**: SVG `<pattern>` for zigzags, diamonds, dots and stripes; `repeating-linear-gradient` for ruling; `radial-gradient` halftone.
- **Duotone blocks**: two-colour fields with `mix-blend-mode: multiply` and a grain overlay (SVG `feTurbulence` as an inline data URI) for a printed feel.
- **LED-dot type**: letters built from circles in an SVG grid (the Build in Amsterdam gesture).
- **Marquee of client names** (Ueno pattern), a full-width wordmark (Instrument), an award-laurel row (Collins), a project counter (Wolff Olins).
- **Consistent frames**: 4:5 for covers, 16:9 for reels, rounded top corners on the main panel.

## 2.7 Three distinct aesthetic directions

1. **Ruled ledger (OddCommon and Order lineage).** Warm paper `#f3f1ec` or ink `#131313`, visible 1px grid lines, 11px mono metadata, projects as rows (name, tags, year, one-line teaser) that reveal a generated pattern strip on hover, flat artefact tiles. Fonts: Hanken Grotesk or Inter Tight plus JetBrains Mono or Martian Mono. Why: it is the honest, no-photo-native look and reads as an editorial index.
2. **Wordmark as hero (Instrument lineage).** The studio name set edge-to-edge in an ultra-heavy extended sans (Archivo with width axis 100+ at weight 900), pill nav, a rounded-top feature panel, then a calm sans/serif/mono system (Instrument Sans and Instrument Serif are free on Google Fonts; pair them with JetBrains Mono or Martian Mono, because "Instrument Mono" did not resolve there). Why: the first screen is unmistakable and costs zero imagery.
3. **Colour-field monograph (Pentagram and Dumbar lineage).** Every project is a full-bleed flat colour field with enormous custom lettering and a tiny caption; the page background changes per project as you scroll (section-level theme variables, as Locomotive does). Fonts: a grotesk for captions, a display serif (Instrument Serif or Fraunces) for project titles. Why: colour does the job photography would, and the sentence-builder filter ("We design [x] for [y]") adds a memorable interaction.

## 2.8 Believable fictional content (all invented; check for collisions before shipping)

Studio: **Studio Orrery**, identity and editorial studio in Rotterdam and Lisbon, founded 2014, 14 people. Tagline: "Identity, editorial and type for places that people actually visit."
Selected work (client, tags, year, one-line teaser):
- Calder Sound Festival: Identity, Posters, 2025, "An identity that plays at 33 and 45 rpm."
- Museum of Small Things: Wayfinding, Website, 2025, "Signage at the scale of a thumbnail."
- Halcyon Tea Co: Packaging, 2024, "Twelve blends, twelve borders."
- Nordhaven Tram Authority: Timetables, Wayfinding, 2024, "A timetable people read on purpose."
- Lumen Credit Union: Identity, Website, 2023.
- Harbour Press: Editorial, Type, 2023, "A house typeface cut for small print."
- Bureau of Soil (non-profit): Campaign, 2022.
- Okra (restaurant group): Identity, Menus, 2022.
Services: Identity, Editorial, Type design, Wayfinding, Websites. Programs (Collins-style): Rename, Refresh, Launch, Type for Hire.
Recognition (invented): "Grand Prix, Lowlands Design Prize 2025", "Shortlist, Nordic Identity Awards 2024".
Thinking: "Why we draw every sign twice", "A short history of the dotted line".
Studio details: Rotterdam and Lisbon offices with local times, "Jobs: 2 open", a small shop (type specimens, riso posters), newsletter named "Proof".

---

# PART 3: Fashion storefront home page

## 3.1 What the genre looks like in 2026 (the headline finding)

Three real models coexist:

1. **Image-led and nearly wordless** (Our Legacy, Lemaire, Norse Projects, Studio Nicholson): the homepage is a few full-bleed campaign chapters with a two-word caption; products are one click away. Our Legacy's home is only four chapters (Mens, Womens, Store, Work Shop).
2. **Commerce-led with editorial rows** (Ganni, Noah, Everlane, Kith, Aimé Leon Dore): announcement bar, mega-nav, hero, then product rows with swatches, then lookbook and category tiles, then newsletter.
3. **Editorial-first** (SSENSE, [S]): products removed from the home entirely in 2017 and replaced by articles, per third-party commentary; I could not verify the current page.

Common 2026 details: a first-visit email modal with a discount (seen at Ganni, Noah, Everlane, Studio Nicholson), a country/currency selector shown before content (Aimé Leon Dore), prices shown in the visitor's local currency based on geolocation (Ganni did this), and still-life or macro photography as the hero (Norse Projects' leaf).

## 3.2 References

### Our Legacy, https://www.ourlegacy.com [F]
62KB page, Neue Haas Unica only. Four stacked full-bleed photo chapters, each with a bold two-line caption: a bold uppercase word (MENS) with the second line (New Arrivals) in light weight and indented about 60px below it. The chapters: Mens New Arrivals, Womens New Arrivals, Store Locations (a Tokyo store interior with mannequins), Work Shop (Sport Fall 26). Header: hamburger at left, search / globe / account / bag icons at right, no wordmark bar, no prices on the home. Cookie bar at the bottom.
Why it works: the offset bold-plus-light caption is a complete typographic idea, and four chapters is all a home page needs.

### Studio Nicholson, https://www.studionicholson.com [F]
Black announcement bar with close (a seasonal "Gifts" notice), header with WOMAN / MAN / LOOKS / JOURNAL at left, a wide-tracked slab-serif caps wordmark centred, and a right cluster of GB / £, search, wishlist, account, bag. Hero is a 50/50 split of two full-height portraits; further down, two inset images with generous gutters. Section order from the HTML: product pair (lambswool knit polos, prices such as £150), "Visit our Stores", "Explore the Journal" (10 items mixing collaboration launches, a music series titled Modular Sounds / Press Play, store openings, collection launches), Loyalty System, "Try before you buy" (three steps: add to basket, select service, try at home), Secure payment, footer with newsletter. First-visit modal offers 10% off with a portrait. Font: neue-haas-grotesk-text; warm off-white `#f1f1eb` as a secondary background.
Why it works: the journal mixes music and openings, so the brand feels like a world, and "try before you buy" is a believable service module.

### Lemaire, https://www.lemaire.fr [F]
Navigation is five small uppercase text columns laid across the top (new arrivals and a collaboration; women, men, gifts; bags, shoes, accessories, objects; shows, projects, stores, about; cart, search, account), wordmark wide-tracked at left. Hero is a 2-up split of street-cast photography with a bottom-left caption (AFTER HOURS) and a serif italic sub-line plus "DISCOVER >". Then a row of named bag families (Helmet, Croissant, Fortune Croissant, Filt, Belted, Quiver, Gear, Scarf, Soft Game, Molded), a single product module (Care bag in nappa lambskin), and a stores section with image tiles per city (Paris Elzevir, Palais Royal, Place des Vosges, Tokyo Ebisu, Seoul Hannam, London Dover Street Market, and others). Fonts: BrownStd sans plus Garamond Premier Pro serif.
Why it works: nav as a typographic grid, and naming product families like a collection of objects.

### Norse Projects, https://norseprojects.com [F]
Full-bleed macro photograph (a single yellow leaf on blue felt) with "AW26 Knitwear: Colour Studies" and a small Explore link bottom-left; wordmark centred in a condensed caps; left nav Shop / Brand; right cluster: country, account, search, cart. Below: a Brand Journal run (Projects, Materials, a knitwear colour story, campaigns, "Core" introductions, a field study) and a collaboration (a shoe brand) with named products ("The Staer", "The Fasan"). Helvetica Neue LT Std with `letter-spacing: .055em` on body.
Why it works: colour studies as a campaign idea, and still-life/object photography as the hero.

### Ganni, https://www.ganni.com [F]
Announcement for a first-purchase discount, then a header with a large wordmark and 8 nav items inline (New Arrivals, Bags, Ready-to-Wear, Shoes, Accessories, Gifts, Private Sale, GANNI World) and a search field in the bar. Below the hero, a **4-up product row on a light grey ground**: image, name ("Mini Kat Bag in Black Tinsel"), price, then a row of small square colour swatches with a "+2" or "+42" overflow count and a black underline under the active swatch; a square "+" quick-add button sits bottom-right of each image. Section headers are plain ("Fall/Winter Collection" with "Discover" and an arrow). Then model tiles with category titles (Winter layers, Signature Knitwear, T-shirt bar, Party outfit), an icon-product tile (The Iconic Bou Bag), a Gift Guide, a capsule, and a footer newsletter promising 15% off plus a B Corp mark. Font: Helvetica Neue (custom cut).
Why it works: the product card anatomy (name, price, swatches with count, quick add) is the most complete and reusable pattern I saw. Product names follow "Item in Material, Colour".

### Noah, https://noahny.com [F]
Black announcement bar (free shipping threshold), header with SHOP / LOOKBOOKS / FABRICS / EXPLORE / BLOG at left, wordmark, and a "Shipping to US" pill with account, mail, search, bag at right. Hero is a black-and-white campaign image with "New Arrivals" and a Playfair Display serif season title. Modules: The November Edit, Shop by Category (tiles: Fall Sweaters, Rugby Shirts, Pants, Hats & Beanies), A/W lookbook. Product cards show 3 to 6 colour variants as swatches; names are plain descriptive ("Core Classic Crewneck"). Prices (from the HTML): tee $58, crewneck $158, hoodie $168, whipcord jacket $368, wool jacket $498, a footwear collaboration $110, candle $48, lighter $48, tote $28 to $38. Fonts: Archivo plus Playfair Display. First-visit modal offers 10% off.
Why it works: honest, believable price ladder and accessories (candle, lighter, hair paste) that make a brand feel like a world.

### Everlane, https://www.everlane.com [F]
Announcement (free shipping over $75), Women / Men toggle, centred spaced-caps wordmark, secondary nav row (PRICED BETTER, GIFT GUIDE, NEW, CULT FAVORITES, CLOTHING, SWEATERS, DENIM, TEES, SHOES, ACCESSORIES, SALE in red). Hero is a looping video with a headline and two text links (SHOP WOMEN, SHOP MEN). Then price-led promos ("$48 & Up Cashmere"), a user-photo strip (#EverlaneOnYou), a first-visit modal for 20% off with a style preference question. Font: Maison Neue.
Why it matters: shows the mass-market pole; only the red SALE link carries colour.

### Aimé Leon Dore, https://www.aimeleondore.com [F, partial]
A country/currency selector appears first over a blurred photo of paintings on a wall. Declared fonts: Sohne, DIN W01 Regular, Financier Display (serif) and Pitch (mono). Mega-nav lists Tees & Polos, Sweatshirts, Shirting, Sweaters, Pants, Sweatpants, Shorts, Outerwear, Suiting, Footwear, Headwear, Jewelry, Bags & Leather Goods, Accessories, Gift Cards. Recommendations and Recently Viewed rows. The home is mostly client-rendered, so I could not read section order; treat everything beyond fonts and nav as unverified.
Why it matters: the four-font system (grotesk, DIN, serif display, mono) is a precise recipe for "heritage but modern".

### Also fetched (text and CSS only) [F-text]
- **Kith, https://kith.com**: very dense. 14+ campaign tiles with H2 titles (Shop the Look, collaborations, team collabs, women/kids lines, holiday gift guide), mega-nav sub-brands (Classics, Palette, Records), many font families (Proxima Nova, Didot, Garamond Premier, Sweet Sans).
- **Acne Studios, https://www.acnestudios.com**: lands on a location chooser; Helvetica Now Text, Helvetica Now Micro and Helvetica Monospaced Pro. A grotesk plus matching mono is its signature.

### Second-hand only [S] and blocked [B]
- **SSENSE [B, S]**: third-party commentary says the home became editorial-only in 2017; custom type from Dinamo (Favorit SSENSE) plus a Times-like serif (JHA Times Now); monochrome, square corners, three-column editorial tiles. One source is an auto-generated token file; treat specifics as unverified.
- **Jacquemus [B (maintenance page), S]**: a third-party style summary calls it black on white, sparse, stark; the Awwwards listing shows a Site of the Day score of 7.46. Typeface claim (Futura-like) comes from an auto-generated spec made while the site showed a maintenance page; unverified.
- **Arket [B, S]**: third-party summary says light, high-contrast, contained rather than full-bleed; a custom Arket Sans exists per the brand's own design editorial. COS: nothing usable. Toteme: blocked.

## 3.3 Section-by-section anatomy shared by the best ones

1. **Announcement bar** (28 to 40px): one line, rotating or static (free shipping above a threshold, a first-order discount, a seasonal notice), dismissible, sometimes a language switch. Black or off-white ground.
2. **Header and mega-nav**: wordmark centred or left, 5 to 9 nav items in uppercase 11 to 13px with +0.05 to +0.1em tracking, or a five-column text nav (Lemaire). Utility cluster: country and currency, search, wishlist, account, bag with count. Sticky, shrinks on scroll.
3. **Hero**: full-bleed campaign image or a 50/50 split; caption bottom-left with the collection name and one text link ("Explore", "Discover"). Rarely a filled button.
4. **New arrivals row**: 4-up (or 3-up) product cards on light grey `#f5f5f5`: name, price (no decimals: £150, $58), colour swatches with a "+N" overflow, a quick-add "+" in the image corner, second-image swap on hover.
5. **Editorial or campaign modules**: a collection story, a capsule, a collaboration (brand x brand), a gift guide.
6. **Category tiles** or named product families (Lemaire's bag families; Noah's Shop by Category): 3 to 6 tiles, each with one noun.
7. **Lookbook or journal**: 3 to 8 cards (image, category label, title, date). Mix music, store openings, collaborations, interviews.
8. **Service and store strip**: stores with city names, try before you buy, free returns, loyalty, secure payment.
9. **Newsletter**: one line with an incentive (10% to 20% off), email field.
10. **Footer**: Help, Delivery and returns, Size guide, Care, Stores, About, Careers, Press, legal links, socials, country selector, payment marks, sustainability or B Corp mark, copyright.

Overlays that make it feel real: a cookie bar, a first-visit email modal, a country selector. Recommendation: include them as optional, off-by-default components in the theme.

## 3.4 Typography and colour patterns

- **Grotesk dominance**: Neue Haas Unica (Our Legacy), neue-haas-grotesk-text (Studio Nicholson), Helvetica Neue LT (Norse), a custom Helvetica Neue (Ganni), Helvetica Now (Acne), Maison Neue (Everlane), Archivo (Noah), Sohne plus DIN (Aimé Leon Dore), BrownStd (Lemaire).
- **Serif as the second voice**: Financier Display (ALD), Garamond Premier Pro (Lemaire, Kith), Playfair Display (Noah's season title), a wide-tracked slab-serif caps wordmark (Studio Nicholson), Didot (Kith).
- **Case and tracking**: UI labels, nav, captions and chapter titles in uppercase with +0.05 to +0.1em tracking at 11 to 13px; product names in sentence case at 12 to 14px; display captions up to about 56px (Our Legacy) and sometimes bold plus light on two lines. Body tracking +0.055em at Norse.
- **Colour**: white or warm off-white (`#f1f1eb`, `#f5f5f5` product ground) and black; there is no brand colour. Colour comes only from photography, swatches and a single red SALE link. Buttons are black rectangles with white small-caps text, square corners. Rounded corners are rare.
- **Prices**: no decimals; currency symbol first; shown in the visitor's currency.

## 3.5 Cliches to avoid (synthesis and opinion)

- A centred "NEW COLLECTION" over a gradient scrim with a filled black "SHOP NOW" button.
- Oatmeal-beige "quiet luxury" plus a high-contrast serif on everything, and the stock Playfair Display plus Inter pairing.
- Brand names like LUXE, MODA, ELEGANCE, "Maison ...", "Atelier No. 5"; copy like "Elevate your wardrobe".
- Three identical rounded category cards with soft shadows (a SaaS look), a trio of line icons for shipping, returns and support, star ratings on the home.
- Auto-advancing carousels with dot pagination; countdown timers; emoji.
- Visible full-width "Add to cart" buttons on every card (that belongs on the product page); prices like $99.99; "20% OFF" badges everywhere.
- A purple-pink gradient hero; floating product PNGs with drop shadows at random angles.

## 3.6 Imagery, and how a no-photo theme stands in

How the best handle it: full-bleed campaign photography with a two-word caption; still-life or macro (Norse's leaf), street casting (Lemaire), black-and-white (Noah), interiors (Our Legacy's store); products shot on a light grey ground (Ganni) so the grid reads as a catalogue.

Stand-ins native to fashion:

- **Garment silhouettes drawn as flat SVG** (coat, knit, trouser, tote, shoe) on a tonal ground. Fashion has its own flat-drawing convention (the technical flat), so line drawings read as intent.
- **Fabric swatch fields**: large rectangles with CSS texture (`repeating-linear-gradient` for rib knit, twill diagonal, a fine SVG `feTurbulence` grain for wool). A campaign called "colour studies" is a real thing here (Norse), so a layout of chips with codes reads as authentic.
- **Typographic campaign covers**: flat colour field with an Our Legacy-style caption (bold uppercase word, light indented second line).
- **Product tiles on `#f5f5f5`** with a soft elliptical ground shadow beneath the silhouette; hover swaps to a second colourway or a detail crop (CSS only).
- **Lookbook as contact sheet**: numbered frames with sprocket-style borders or frame numbers, each frame a colour field plus silhouette.
- **Studio-backdrop gradients** (soft radial `#dedbd5` to `#bcb8b0`) behind a silhouette give a photo-studio feel without a photo.
- **Swatches as the products**: Ganni-style square colour chips with "+N" counts do much of the work of making a grid feel commercial.

## 3.7 Three distinct aesthetic directions

1. **Tech-pack atelier.** Warm white `#f6f4ef`, black ink, product imagery as precise line-drawn flats with thin measurement callouts and a fabric code label (for example "WO-214, boiled wool, 420 g"), mono labels, swatch chips with composition. Fonts: a neo-grotesk (Hanken Grotesk or Inter Tight) plus JetBrains Mono. Why: it is fashion-native, fully vector, and differentiated from both the beige-serif and the SaaS-grid clones.
2. **Colour studies (swatch-led, loud).** Every module is a flat colour field with a fabric-weave texture and a giant two-line caption in the Our Legacy manner; a tight 3-colour seasonal palette (ochre `#C99A2E`, felt blue `#8C9CC4`, oxblood `#5B1F24`), minimal nav, black square buttons. Fonts: Archivo (condensed to normal width) plus a small serif italic caption (Instrument Serif). Why: bold, gender-neutral, and anti-beige, with no imagery needed.
3. **Newsprint editorial (the issue, then the shop).** Editorial-first like the SSENSE model [S]: a two-colour newsprint look, column rules, issue numbers and drop caps, a serif headline voice (Instrument Serif or Newsreader), and products embedded inside articles as small flat plates with a price in the margin ("Plate 3, £240"). Why: it breaks the catalogue-grid sameness, suits a "lookbook and journal" content type, and gives real copy room to carry the page.

## 3.8 Believable fictional content (invented; check for collisions before shipping)

Brand: **MERROW** (a merrow is an overlock edge stitch), London design, made in Portugal, since 2011. Menswear-leaning, unisex fits. Placeholder name; confirm it is clear before shipping.
Season and story names: "AW26: Low Tide" (palette: wet sand, kelp, oyster, ink, rust), "Issue 07: The Mill".
Products (name in material and colour, price, swatch counts):
- Single-Breasted Coat in Brushed Wool, Charcoal: £595 (3 colours).
- Boiled Wool Overshirt, Kelp: £265 (4).
- Cable Crew in Lambswool, Oat Marl: £145 (6).
- Wide Pleat Trouser in Cotton Twill, Slate: £165 (5).
- Poplin Shirt, Oyster: £110 (3).
- Quilted Liner Vest, Ink: £210 (2).
- Merino Scarf, Rust: £75; Rib Beanie, Oyster: £45; Waxed Cotton Tote, Kelp: £95.
- Derby Shoe in Calf Leather, Black: £320.
Announcement: "Free UK delivery over £150. Free returns within 30 days." Newsletter incentive: "10% off your first order."
Category tiles: Outerwear, Knitwear, Trousers, Shirting, Accessories, Footwear.
Journal (card, label, title, date): "In the studio: Ines Salgado, our knitter, 12/11", "Issue 07: The Mill in Guimaraes, 28/10", "Playlist: Sunday Mending, 03/10", "Stores: Calvert Avenue, London opens, 15/09".
Service strip: Try before you buy (London only), Repairs for life, Care guide.
Stores: London (Calvert Avenue), Copenhagen (Kronprinsessegade), Porto (atelier visits by appointment).
Footer columns: Help (Delivery and returns, Size guide, Care, Contact), Merrow (About, Journal, Stockists, Careers), Stores, Legal; country and currency selector (GBP, EUR, USD); payment marks.

---

# PART 4: Cross-cutting notes for single-file, no-photo themes

1. **The three genres tolerate no photos differently.** Portfolio: not a problem (the genre uses almost none). Agency: manageable if you draw artefacts and typographic covers (Pentagram, Order). Fashion: the hardest; commit to a flat-drawing or swatch idea rather than faking campaign photography.
2. **Free fonts that cover every direction above (all return HTTP 200 on Google Fonts as of today):** Instrument Sans, Instrument Serif, Archivo (variable width and weight), Bricolage Grotesque (opsz, wdth, wght), Fraunces (opsz, wght, SOFT, WONK), Newsreader (italic and opsz), Hanken Grotesk, Inter Tight, Geist, Geist Mono, JetBrains Mono, IBM Plex Mono, Martian Mono, Source Serif 4, Libre Caslon Text, EB Garamond, Young Serif, Gloock, Bodoni Moda, Familjen Grotesk, Schibsted Grotesk. Instrument Mono and Commit Mono did not resolve under those names (400).
3. **Details that cost almost nothing and make pages feel real:** announcement bar; "Updated" date; local time; counters like 01/12; swatch "+N" overflow; quick-add "+"; project copyright years; cookie notice and first-visit modal as optional components; a theme toggle; `theme-color`; `prefers-reduced-motion`; `:focus-visible`.
4. **Motion that appears across the best sites and is CSS-only friendly:** per-line headline reveal with indent offsets (Rauno), one-word text morph (Lochie), marquee (Ueno, Instrument), second-image hover swap (fashion), section-level theme change on scroll (Locomotive, Instrument).
5. **Sentence-builder navigation** ("We design [x] for [y]", Pentagram) is a strong, original interaction for the agency theme and needs about 30 lines of JS.
6. **Avoid reproducing**: Rauno's disc-plus-ruler composition, Brittany Chiang's layout, Instrument's exact wordmark treatment, Our Legacy's caption layout, or any site's copy. Use them as structure and as proof that a technique works, then express it in an original system.

---

## Appendix: method notes

- Tooling: curl for raw HTML and CSS (user-agent set to a desktop browser), a small script to extract title, headings, nav, font-face and font-family declarations, CSS custom properties and size/tracking frequencies; a real browser (Playwright CLI, 1440x900) for screenshots. No credentials or accounts were used. Cookie banners were declined or closed where possible; fashion sites with modals (Noah, Everlane, ALD, Ganni initially) were examined from HTML as well as screenshots.
- Search was used for second-hand leads only (Awwwards listings, commentary on SSENSE, Jacquemus, Arket and Aimé Leon Dore). Auto-generated "design token" pages that turned up in results (shadcn.io and similar) were treated as unreliable.
- A helper agent was asked to fetch the blocked fashion sites; it returned nothing usable, so none of its output is used here.
- Fonts or sizes not listed here were not verified.
