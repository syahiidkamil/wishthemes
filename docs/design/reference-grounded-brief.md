# Design direction 2: themes grounded in real templates

Date: 2026-12-03. This replaces the art direction in `launch-collection-brief.md` (parts 1.2, 1.3, 2
and 7 of that file no longer apply). The bundle contract and the token names from that file still
apply and are repeated here.

## 1. Why this exists

The first seventeen themes were designed from an internal brief whose goal was "do not look like
generic AI output". They came out as posters built on one clever idea each: a pricing page drawn as
a till receipt, a devtool page as a Unix man page, a restaurant in cut paper, a waitlist as a ticket
dispenser, speakers as patterned tiles. Drawn shapes stood in for photographs. The owner's verdict
on all of them: "AI slop designs", "slop shapes or cartoonish". He is right about the market: nobody
shops for a template like that, and a gimmick reads as machine-made just as surely as a purple
gradient does.

What he asked for instead: look at real templates, think, and synthesise something original; real
photos are welcome. The sources he named are Tailwind Plus templates, HeroUI examples, cruip.com and
library.veloxthemes.com/templates, on top of Framer, ThemeForest, Webflow, Dribbble and ThemeWagon.

So the bar is now: **put our theme next to a Cruip or Tailwind Plus template of the same category
and a designer should not be able to tell which one is the free one.** Original in brand, product,
copy, composition and detail. Conventional in anatomy, because the anatomy is what makes a template
usable.

## 2. The references (look before you design)

Screenshots are in `misc/screenshots/refs/shots/` (local study material, not committed):
`<name>-top.png` is the first 1440x900 viewport, `<name>-full.png` the whole page. Open the ones for
your category with the Read tool before writing any CSS, and open two or three of the live pages in
Playwright to see hover and scroll behaviour.

| Kind | Screenshot names | Live |
|---|---|---|
| Product and SaaS landing | `cr-path`, `cr-strand`, `cr-nook`, `cr-halden`, `cr-argon`, `cr-flux`, `cr-cadence`, `cr-kestrel`, `cr-clause`, `tw-salient`, `tw-radiant`, `tw-pocket`, `tw-commit` | `https://<name>-nextjs-template.vercel.app/` for the `cr-` ones (path, strand, nook, halden, argon, flux, cadence, kestrel, clause), `https://<name>.tailwindui.com/` for the `tw-` ones |
| Agency, studio, portfolio | `tw-studio`, `tw-spotlight`, `cr-maren`, `cr-felix`, `cr-creative`, `cr-devfolio`, `vx-kurawa`, `vx-mandala`, `vx-shinta`, `vx-lesmana` | `https://studio.tailwindui.com/`, `https://maren-nextjs-template.vercel.app/`, `https://library.veloxthemes.com/templates` |
| Ecommerce | `vx-batavia`, `vx-blockhaus` (listing pages with template screenshots) | `https://library.veloxthemes.com/templates/batavia` |
| Dashboard and app | `cr-mosaic`, `cr-artifact`, `hero-dash`, `hero-bank`, `tw-catalyst`, `tw-protocol` | `https://mosaic-nextjs-template.vercel.app/dashboard`, `https://template-dashboard.heroui.pro/`, `https://agent-demos.heroui.pro/banking` |
| Event, content, other | `tw-keynote`, `tw-primer`, `tw-transmit`, `tw-compass`, `cr-waitlist`, `cr-jobboard`, `cr-podcast`, `cr-fintech`, `cr-community` | same URL patterns |

More study material from the marketplace benchmark may be in `misc/screenshots/benchmark/<source>/`.

These are for studying finish, anatomy and proportion. Do not copy any template's layout section for
section, its text, its images, its illustrations or its code. The test: if a reader who knows the
reference would say "that is the X template with the words changed", start the composition again.

## 3. What the real ones do (measured on nine of them at 1440 wide)

**Page.** Off-white or near-black ground, almost never pure white on pure black (`#FBF9F4`,
`#F4F4F2`, `#FAFAFA`; dark `#0B0D12`, `#0A1F1C`). One content column 1216 to 1296px wide with 72 to
112px side margins at 1440. Sections separated by space, not by boxes: 112 to 144px of vertical
padding per section, 64 to 96px on mobile. Pages run 5,500 to 11,000px with 7 to 10 sections.

**Type.** One neutral grotesque for everything (Inter, Inter Tight, Instrument Sans, Geist, Hanken
Grotesk, Switzer class), sometimes paired with one text serif for headlines (Newsreader class).
Body 16/24, weight 400. Lead paragraph 17 to 20px with 1.6 line height in a muted ink. Hero headline
64 to 100px, weight 400 to 500 (not black, not condensed), line height 1.0 to 1.1, letter spacing
-0.02 to -0.04em. Section headings 34 to 60px, same weight and tracking. Small labels 11 to 13px,
sometimes mono, sometimes uppercase with +0.08em. Nav links 14 to 15px. Sentence case everywhere.

**Controls.** Buttons are small: 32 to 48px tall, 13 to 16px text at weight 500, pill or 8 to 20px
radius, primary is solid ink (or one accent), secondary is a hairline outline or a tint. Header 64
to 73px tall, logo left, 4 to 6 links, one or two buttons right. Inputs 40 to 44px tall, 1px border.

**Surface.** Hairline borders (1px at 8 to 12% ink), radii 8 to 16px on cards and 16 to 24px on
large media, soft low shadows only where something floats (a UI card over a photo). One accent
colour, used sparingly; the rest is ink, two or three greys and the ground. Tinted panels (a pale
green, a pale yellow, a pale pink) carry bento cells.

**Hero.** Headline, one supporting sentence, two buttons, a line of reassurance (trial, platform,
compliance), and then a real visual: a product interface built in HTML, usually floating over or
beside a real photograph, or a full-bleed photograph with one interface card laid on it. The visual
is cropped by the fold so the page invites the scroll.

**Body sections, in the order they usually come.** Logo row of customers. A three or four step "how
it works" with a thin connecting line. A feature bento: 3 to 6 cells of unequal size, each with a
small working piece of interface inside it, not an icon and a sentence. A big customer proof block
(a logo, a result, two or three numbers). Testimonials with a face, a name, a role and a company.
Pricing or a closing call to action with a small interface vignette. A footer with 3 to 4 link
columns, a small logo, legal links.

**Imagery.** 14 to 26 images a page, 3 to 9 of them large. Real photographs: people at work, places,
objects, materials. Cropped into rounded rectangles, never floating cut-outs. Paintings and textures
appear as backdrops behind interface cards. Portraits in testimonials.

**Dashboards.** Sidebar 240 to 280px with grouped links and a workspace switcher, a 56 to 64px top
bar with search, period picker and avatar, a pale grey canvas with white cards (radius 12 to 16px,
hairline border), 13 to 14px interface type with tabular figures, KPI cards with a delta chip and a
sparkline, one large chart and one secondary chart, a filterable table with avatars, status badges
and row actions, light and dark mode. Charts are thin lines, soft area fills and rounded bars in one
accent with a grey comparison series.

**Motion.** Quiet. Sections fade and rise 12 to 20px once as they enter, 400 to 600ms. Cards lift
or their image scales a few percent on hover. A logo row may scroll slowly. Numbers may count up
once. Nothing loops in the reader's face; everything stops under `prefers-reduced-motion`.

## 4. What makes ours original

- **A specific business, not "a SaaS".** A named product for a named kind of customer, with real
  numbers, real feature names and copy that a person in that trade would recognise. Specific beats
  clever.
- **Its own interface.** The product mockups inside the page are designed for this product: they
  show plausible data that reconciles (totals add up, dates fall on the right weekdays).
- **Its own photography direction.** A shot list with a point of view (light, distance, palette,
  subject), written into `design.md` so someone can replace the photos and keep the look.
- **One distinctive decision, quietly made.** A headline serif, an unusual accent, a hero crop, a
  way the interface card sits on the photo. One, not five, and never at the cost of usability.

## 5. What is banned

The old collection's habits:
- a page built around a single metaphor (receipt, ticket, man page, blueprint, newspaper, terminal)
- drawn or cut-paper illustration standing in for photographs; pattern tiles standing in for people
- giant numerals or words as the hero image; condensed display type at poster sizes
- thick ink outlines, hard offset shadows, sticker and stamp shapes
- flat saturated colour fields as the identity of the page
- monospace as the main typeface (mono is for code and small labels)

And the usual machine tells:
- purple to blue gradients on everything, glowing blobs, glass cards everywhere
- emoji as icons; three identical icon cards in a row, repeated section after section
- centred everything; hero with no visual; vague copy ("Unlock the power of...", "Seamless",
  "Supercharge", "Elevate")
- lorem ipsum, "John Doe", round fake numbers (10,000+ users, 99.9%)
- em dashes anywhere in visible text or in the docs

## 6. Photography

Real photographs go wherever a real template would have them, and the first viewport must contain
at least one (dashboards: avatars and product thumbnails).

**Finding them.** `node scripts/photo-search.mjs "<query>" --n=40 --sheet=misc/screenshots/photo/<slug>/<name>.png`
searches Openverse (stock-style providers: add `--provider=stocksnap,rawpixel,nappy`; museums and
Flickr are in the default pool) and, with `--source=commons`, Wikimedia Commons. It asks only for
CC0, Public Domain Mark and CC BY, prints the licence, creator, landing page and file URL for each
result, and writes a numbered contact sheet. Read the sheet, shortlist, download the originals to
`misc/screenshots/photo/<slug>/src/` and look at each one at size before using it. Run many queries;
expect to reject nine in ten. Unsplash, Pexels and Pixabay block automated browsers: do not use
them and do not try to get around the block.

**Accepted licences:** CC0, Public Domain Mark, CC BY (any version). Nothing with NC, ND or SA,
nothing whose licence you cannot name.

**Choosing.** A set must look like one shoot: similar light, colour temperature, distance and
grain. A mild shared grade in CSS (`filter`, written as a token) is fine; a duotone or anything
that hides that it is a photograph is not. Four excellent photographs beat ten uneven ones. No
visible brand logos or trademarks, no recognisable private individuals from Flickr or Commons
candid and event photos, no minors, no celebrities. Portraits used as avatars or testimonial faces
come only from stock providers (StockSnap, nappy, rawpixel), where posing for stock use is the
context, and never in a sensitive setting (health, debt, dating, politics, crime).

**Shipping.** Save as `photo-<slot>.webp` flat in the theme folder (no subfolder), longest edge
1600px (2000px for a full-bleed hero), WebP quality about 78, under 220 KB each, at most 14 photos
and 2.2 MB per theme. Convert with sharp from the worktree root, for example:
`node -e "require('sharp')('in.jpg').resize({width:1600,withoutEnlargement:true}).webp({quality:78}).toFile('src/content/themes/<slug>/photo-hero.webp')"`.
Reference them by relative path (`<img src="photo-hero.webp" width="1600" height="1067" alt="...">`),
with real `alt` text, `loading="lazy"` below the fold, and a background colour behind each image so
the layout holds before it loads.

**Crediting.** `PHOTOS.md` in the theme folder: one table row per file with what it shows, the
creator, the licence and version, the landing page URL, and what was changed (cropped, resized,
converted). State at the top that the photographs carry their own licences and are not covered by
the project's MIT licence.

## 7. Other materials

- **Fonts:** one Google Fonts `<link>`, at most two families (three if one is a mono for code).
  Name fallbacks.
- **Icons:** inline SVG from Lucide, Tabler or Phosphor (all MIT or ISC), with the one-line licence
  comment the existing themes use. No icon fonts, no emoji.
- **Logos of customers and press:** invented wordmarks drawn as inline SVG or set in type, in grey.
  Never a real company's logo or name.
- **Names:** invented brand, people and companies. No real people.
- **Charts and product interfaces:** HTML, CSS and inline SVG, drawn from data in the page.
- **No frameworks, no build step, no CDN scripts.** Vanilla JS for interactions.

## 8. The bundle (unchanged contract)

`src/content/themes/<slug>/`:
- `index.html`: the whole page in one file, inline `<style>` and `<script>`. `<title>`, meta
  description, `lang`, landmarks, one `<h1>`, a skip link. Responsive from 360 to 1920 with no
  horizontal overflow. Keyboard reachable with visible focus. WCAG AA text contrast, including text
  over photographs (put a scrim or a solid plate behind it and measure the worst case).
- `components.html`: the theme's components standalone on one sheet, same tokens and class names.
- `design.md`: YAML front matter (`version: alpha`, `name`, `description`, `colors` with `on-*`
  pairs, `typography`, `rounded`, `spacing`, `layout`, `components`) then prose: intent, colour,
  type, layout, elevation, shape, motion, **imagery** (the shot list and how to replace it),
  components, responsive behaviour, accessibility, do and don't. Token values must equal the CSS
  custom properties in `index.html`. Quote every hex colour; invalid YAML breaks the site build.
- `photo-*.webp` and `PHOTOS.md` as in section 6.
- `thumbnail.png`: the first 1440x900 viewport.
- `index.md`: metadata, written last by the orchestrator; a theme is published once it exists.
  Its body opens with one who-it-suits paragraph starting "For " (200 characters at most). Its
  front matter carries an `inside` block (required: the build fails without it), written after
  walking the finished page in a browser:
  - `unit`: views, screens, sections, slides or scenes; `scheme`: light, dark or both.
  - `parts`: 3 to 12, each a `name` (24 characters at most) and a `what` (120 at most). Parts are
    content units only (views, screens, sections, slides, scenes). App-wide controls such as an
    overview, presenter view, full screen, print, theme switch or command palette go in the lede
    or the description, never in `parts`. The name is the theme's own label for that part, as it
    appears in `index.html`: the nav label first, else the section's eyebrow or heading when it fits
    in 24 characters; for an unlabelled hero, the brand name. Never a generic word like "Hero" or
    "Features". The `what` says what you can see or do there with testable verbs: no praise, no
    em dashes.
  - `notIncluded` (200 at most): what the page fakes or leaves out (backend, sign-in, export,
    placeholder links), so nobody is surprised later.
  `npm run check` fails when a part name is missing from `index.html`, when `scheme: both` has no
  dark mode, or when the card's What is inside section passes 900 bytes. Extending a theme (a new
  view, slide or section) updates `inside` in the same commit.

Working interactions are expected where a real template has them: mobile menu, tabs, accordions,
pricing toggle, cart drawer, filters, table sort, theme switch. They do not need to be a showpiece.

## 9. How to judge your own work

After each pass, screenshot the page (`node scripts/shot.mjs "file://$PWD/src/content/themes/<slug>" misc/screenshots/themes/<slug> 'top|/index.html|1440|900' 'full|/index.html|1440|900|1' 'mobile|/index.html|360|800|1'`),
then build a side by side with two references of the same kind:
`node misc/screenshots/refs/sheet.mjs misc/screenshots/themes/<slug>/versus.png 3 720 450 misc/screenshots/refs/shots/<ref1>-top.png misc/screenshots/themes/<slug>/top.png misc/screenshots/refs/shots/<ref2>-top.png`
and read it. Ask of yours, honestly: is the type as calm and as well spaced, is the visual as real,
is anything shouting, would this get picked? Then do the same for a mid-page section. Fix and
repeat; three rounds at least. Stop when it holds its own in that line-up, not when it passes
checks.
