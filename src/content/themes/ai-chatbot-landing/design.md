---
version: alpha
name: "AI Chatbot Landing / Custode"
description: "A landing page for Custode, an invented website chat for museums and visitor attractions. Pure white ground, rose reserved for source provenance, the single primary action in view and the logo mark, Funnel Display and Funnel Sans with no monospace, a live 640px cited chat in the hero, and four quiet museum photographs below the fold."

colors:
  ground: "#FFFFFF"
  on-ground: "#16181D"
  ground-2: "#F6F4F5"
  on-ground-2: "#16181D"
  ink: "#16181D"
  ink-hover: "#2A2E38"
  on-ink: "#FFFFFF"
  ink-2: "#444A55"
  ink-3: "#5C6370"
  rose: "#C2255C"
  accent: "#C2255C"
  rose-hover: "#A91E4F"
  on-rose: "#FFFFFF"
  rose-tint: "#FBE9F0"
  on-rose-tint: "#16181D"
  bot: "#F4F2F3"
  on-bot: "#16181D"
  line: "#E4E1E3"
  line-strong: "#7F848E"
  error: "#B3261E"
  bar-passed: "#B9BDC6"
  photo-bg: "#EBE8E9"

fonts:
  font-display: '"Funnel Display", "Funnel Sans", ui-sans-serif, system-ui, sans-serif'
  font-sans: '"Funnel Sans", ui-sans-serif, system-ui, sans-serif'

fontSizes:
  text-h1: "clamp(32px, 3.7vw, 52px)"
  text-h2: "clamp(28px, 3vw, 40px)"
  text-h3: 20px
  text-wordmark: 20px
  text-lead: 18px
  text-body: 17px
  text-chat: 16px
  text-ui: 15px
  text-sm: 14px
  text-small: 13.5px
  text-xs: 13px
  text-meta: 12.5px

typography:
  h1:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.02em
  h2:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.015em
  h3:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-h3}"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "{fonts.font-display}"
    fontSize: "{fontSizes.text-wordmark}"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  lead:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-lead}"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  chat:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-chat}"
    fontWeight: 400
    lineHeight: 1.48
    letterSpacing: 0em
  ui:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-ui}"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0em
  sm:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-small}"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  xs:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-xs}"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: 0em
  meta:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-meta}"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em

rounded:
  radius-sm: 8px
  radius-md: 12px
  radius-lg: 14px
  radius-chat: 16px
  radius-pill: 999px

spacing:
  space-1: 4px
  space-1-5: 6px
  space-2: 8px
  space-2-5: 10px
  space-3: 12px
  space-3-5: 14px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-7: 28px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-14: 56px
  space-16: 64px
  space-26: 104px
  gutter: 32px
  section-pad: 104px

layout:
  container-max: 1120px
  header-h: 64px
  chat-max: 640px
  border-w: 1px
  focus-w: 2px
  focus-offset: 2px
  control-h: 48px
  control-h-md: 44px
  control-h-sm: 36px

motion:
  dur-fast: 120ms
  dur: 220ms
  ease: ease-out

imagery:
  photo-filter: "saturate(0.92)"

elevation:
  shadow-chat: "0 1px 2px rgba(22, 24, 29, 0.06), 0 14px 36px rgba(22, 24, 29, 0.10)"

components:
  header:
    backgroundColor: "{colors.ground}"
    borderBottom: "{colors.line}"
    height: "{layout.header-h}"
  button-rose:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.on-rose}"
    hoverBackground: "{colors.rose-hover}"
    rounded: "{rounded.radius-md}"
    height: "{layout.control-h}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-hover}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-h-md}"
  button-outline-ink:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    hoverBackground: "{colors.ground-2}"
    rounded: "{rounded.radius-md}"
    height: "{layout.control-h-md}"
  chat-card:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-chat}"
    shadow: "{elevation.shadow-chat}"
    maxWidth: "{layout.chat-max}"
  citation-chip:
    backgroundColor: "{colors.rose-tint}"
    textColor: "{colors.rose}"
    borderColor: "{colors.rose}"
    rounded: "{rounded.radius-pill}"
  quote-box:
    backgroundColor: "{colors.rose-tint}"
    textColor: "{colors.on-rose-tint}"
    ruleColor: "{colors.rose}"
    ruleWidth: 3px
  suggest-chip:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    hoverBorder: "{colors.rose}"
    hoverText: "{colors.rose}"
    rounded: "{rounded.radius-pill}"
    height: "{layout.control-h-sm}"
  handoff-card:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-md}"
    actionButton: "{colors.ink}"
  source-card:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-lg}"
    newLineBackground: "{colors.rose-tint}"
    newLineRule: "{colors.rose}"
  month-table:
    backgroundColor: "{colors.ground}"
    totalBackground: "{colors.ground-2}"
    barAnswered: "{colors.ink}"
    barPassed: "{colors.bar-passed}"
    rounded: "{rounded.radius-lg}"
  calculator:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    presetSelectedBackground: "{colors.ink}"
    presetSelectedText: "{colors.on-ink}"
    rounded: "{rounded.radius-lg}"
  faq-item:
    borderColor: "{colors.line}"
    textColor: "{colors.ink}"
    hoverColor: "{colors.rose}"
  input:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line-strong}"
    invalidBorderColor: "{colors.error}"
    rounded: "{rounded.radius-md}"
    height: "{layout.control-h-md}"
  focus-ring:
    color: "{colors.ink}"
    width: "{layout.focus-w}"
    offset: "{layout.focus-offset}"
---

# design.md: AI Chatbot Landing / Custode

## Overview and intent

Custode (`custode.example`, operated by Custode S.r.l., Bologna, Italy) is an invented website chat built specifically for museums and visitor attractions with 15 to 120 staff. Its visitor is the head of visitor services or digital lead whose week is filled with the same practical questions over email, telephone and the front desk: opening hours, tickets, accessibility, getting there and group tours. Their central concern about putting a chatbot on the museum website is concrete: that it will invent an opening time and leave a visitor standing at a closed door on a public holiday.

The page answers that concern immediately in the first viewport. Instead of a marketing claim above the fold, the hero places a live 640px chat directly under a centred headline, already opened on the hardest case: Sunday evening, 6 December 2026 at 20:41, when a visitor asks whether the museum is open on Monday 7 December. The museum is usually closed on Mondays, yet a newer notice from 1 December opens it for the bridge day. The chat answers yes, notes that it used the newer line rather than the usual Monday closure, and displays that exact quoted line open underneath.

### One quiet decision: rose means provenance

Every colour choice follows one rule: rose (`#C2255C`) marks where an answer came from, the single primary action in view, and the logo mark. Nothing else.

- The logo: the keyhole mark in the header and footer is drawn in rose (`.brand-mark { color: var(--rose) }`), the one place the colour names the brand rather than a source. It gives a thumbnail a hue to remember; the wordmark beside it stays ink.
- Provenance in rose: citation chips, the 3px left rule and rose-tint ground behind quoted lines, the "New" and "New on 1 December" marks, the circular outlines on anatomy callouts A to D, and inline links.
- Primary action in rose: only one solid rose button appears in view at a time ("Send" in the hero chat, "Ask for a call" in the closing form).
- Everything else in ink: the header's "Book a demo" button, the visitor's chat bubble, the hand-off's "Send to visitor services" button, the active pricing preset, checkboxes, focus rings and the answered share of the monthly table bars.

### Section order

1. **Header**: sticky 64px white bar with the Custode keyhole mark and wordmark, five navigation links (How it answers, What it has read, Hand-off, Pricing, FAQ), Sign in link and an ink "Book a demo" button.
2. **Hero (centred)**: eyebrow, H1, lead sentence and the 640px working chat card directly beneath, with nothing sitting under it in the first view.
3. **How it answers**: left-aligned anatomy of the hero's own hours answer drawn large on a `ground-2` panel with lettered markers A to D and a definition-list legend, followed by the full-width gallery hall photograph.
4. **What it has read**: four native `<details>` source cards for the invented Valdoria Civic Museum pages (Italian titles, English glosses, last changed and last read timestamps, line lists with the "New on 1 December" rose mark), paired with the display-case photograph.
5. **Hand-off**: plain explanation and an outlined ink button ("Try the group question") beside the staff summary card ("Question from the website"), with the museum lobby photograph as a full-width band underneath both.
6. **A month of questions**: November 2026 conversation breakdown table for the Valdoria Civic Museum (3,412 conversations, 2,840 answered, 572 passed to staff, 16.8%) with stacked bars and a quote from Beatrice Ardizzone (initials only, no portrait).
7. **Pricing**: single transparent plan (€120.00 a month with 1,000 answered conversations included, €0.12 per extra answered conversation, hand-offs never charged) beside a live euro calculator with presets, multiplication (`×`) and 22% IVA.
8. **FAQ**: seven native `<details>` disclosures answering practical visitor-services and procurement questions.
9. **Tell us which website to read**: validated request form (website address first, museum name, full name, work email, six page-topic checkboxes and the rose "Ask for a call" button) beside the stone loggia photograph.
10. **Footer**: white surface with top hairline, keyhole mark and wordmark, company location, contact email and three link columns (Product, Company, Legal).

## Colour

The ground alternates cleanly between pure white (`--ground`, `#FFFFFF`) and a cool pale grey-rose tint (`--ground-2`, `#F6F4F5`) separated by 1px `--line` (`#E4E1E3`) hairlines. There are no gradients, no dark hero panels, no glowing blurs and no second accent hue.

Validation red (`--error`, `#B3261E`) is kept strictly to the alert icon glyph and invalid field borders, while error sentences stay in `--ink` (`#16181D`) so red never competes visually with provenance rose.

### Measured WCAG 2 contrast pairs

| Token / Foreground | Background | Ratio | Use |
|---|---|---|---|
| `--ink` (`#16181D`) | `--ground` (`#FFFFFF`) | 17.76:1 | Body copy, headings, wordmark |
| `--ink` (`#16181D`) | `--ground-2` (`#F6F4F5`) | 16.22:1 | Alternate section copy and table totals |
| `--on-ink` (`#FFFFFF`) | `--ink` (`#16181D`) | 17.76:1 | Visitor chat bubble, ink buttons |
| `--ink-2` (`#444A55`) | `--ground` (`#FFFFFF`) | 8.91:1 | Secondary copy and navigation links |
| `--ink-2` (`#444A55`) | `--ground-2` (`#F6F4F5`) | 8.14:1 | Secondary copy on alternate bands |
| `--ink-3` (`#5C6370`) | `--ground` (`#FFFFFF`) | 6.05:1 | Meta lines, captions, placeholders |
| `--ink-3` (`#5C6370`) | `--ground-2` (`#F6F4F5`) | 5.52:1 | Labels and captions on alternate bands |
| `--ink-3` (`#5C6370`) | `--bot` (`#F4F2F3`) | 5.42:1 | Metadata alongside bot answers |
| `--ink-3` (`#5C6370`) | `--rose-tint` (`#FBE9F0`) | 5.19:1 | Source path and date under quoted lines |
| `--ink` (`#16181D`) | `--rose-tint` (`#FBE9F0`) | 15.24:1 | Quoted source lines |
| `--ink` (`#16181D`) | `--bot` (`#F4F2F3`) | 15.93:1 | Bot answer text |
| `--rose` (`#C2255C`) | `--ground` (`#FFFFFF`) | 5.66:1 | Links, "New" marks, chip hover |
| `--rose` (`#C2255C`) | `--ground-2` (`#F6F4F5`) | 5.16:1 | Links on alternate bands |
| `--rose` (`#C2255C`) | `--bot` (`#F4F2F3`) | 5.07:1 | Provenance accents near bot bubbles |
| `--rose` (`#C2255C`) | `--rose-tint` (`#FBE9F0`) | 4.85:1 | Citation chip labels and borders |
| `--on-rose` (`#FFFFFF`) | `--rose` (`#C2255C`) | 5.66:1 | "Send" and "Ask for a call" buttons |
| `--on-rose` (`#FFFFFF`) | `--rose-hover` (`#A91E4F`) | 7.03:1 | Rose button hover state |
| `--line-strong` (`#7F848E`) | `--ground` (`#FFFFFF`) | 3.75:1 | Input, chip and checkbox borders |
| `--line-strong` (`#7F848E`) | `--ground-2` (`#F6F4F5`) | 3.43:1 | Control edges on alternate bands |
| `--line-strong` (`#7F848E`) | `--bot` (`#F4F2F3`) | 3.37:1 | Control edges beside bot surfaces |
| `--error` (`#B3261E`) | `--ground` (`#FFFFFF`) | 6.54:1 | Validation glyph and invalid field edge |

`--line` (`#E4E1E3`) is strictly decorative (section hairlines, table rules, card edges) and is never used for text or interactive control outlines. `--bar-passed` (`#B9BDC6`) is non-text; the adjacent tabular numbers carry the meaning.

## Typography

One Google Fonts stylesheet loads **Funnel Display** (weights 400, 500, 600, 700) and **Funnel Sans** (weights 400, 500, 600, 700), with system sans-serif fallbacks. No monospace font is loaded or used: source lines come from a museum's visitor pages, not source code, so a monospace register would misread the trade and echo the catalog's workflow sibling.

### Where Funnel Display may and may not go

- **Funnel Display** sets `h1`, `h2`, `h3` editorial headings and the `Custode` wordmark only.
- **Funnel Display never carries a number.** It has not been verified for tabular figure alignment, so no heading or display element contains digits.
- **Funnel Sans** carries every paragraph, button, chip, source line, quote, table cell, date, timestamp and calculator figure, with `font-variant-numeric: tabular-nums` applied wherever numbers appear.

### Scale

- `--text-h1`: `clamp(32px, 3.7vw, 52px)`, weight 600, line-height 1.06, letter-spacing -0.02em (capped at 52px on desktop so the entire hero chat card fits above the 900px fold).
- `--text-h2`: `clamp(28px, 3vw, 40px)`, weight 600, line-height 1.12, letter-spacing -0.015em.
- `--text-h3`: `20px`, weight 600, line-height 1.25, letter-spacing -0.01em.
- `--text-lead`: `18px` desktop (`16px` phone), line-height 1.45, `--ink-2`.
- `--text-body`: `17px` desktop (`16px` phone), line-height 1.55.
- `--text-chat`: `16px`, line-height 1.48 for bot replies.
- `--text-ui`: `15px`, `--text-sm`: `14px`, `--text-small`: `13.5px`, `--text-xs`: `13px`, `--text-meta`: `12.5px`.

## Layout

- Container max-width: `1120px` (`--container-max`), horizontal gutter `32px` on desktop (`20px` at 640px and below).
- Section vertical padding: `104px` on desktop (`64px` at 640px and below).
- Alignment: only the hero (`#top`) is centred on the page axis to anchor the 640px chat card. Every section from section 3 down is left aligned on a 12-column CSS grid.

### First-view counted budget (1440 x 900)

The entire chat card, including its text input row and "Send" button, fits inside `1440 x 900` with nothing placed beneath it in the first viewport:

- Header: `64px`
- The lead paragraph is `max-width: 44em` so it sets on two lines at 1440. Hero top padding (`24px`), eyebrow (`20px` + `6px` gap), two-line H1 (`110px` + `10px` gap), lead paragraph (`52px` to `78px` + `20px` gap): chat begins around `y = 306px` to `332px`.
- Chat card (`~513px` total at 1440 x 900): header (`56px`), transcript (`clamp(260px, calc(100svh - 576px), 336px)`, `324px` at 900px height), suggested questions row (`53px`: "Ask next" and one row of four `36px` chips, labels short enough that all four fit on one line at 640px; they wrap to two rows on a phone), input row (`72px`).
- Bottom of chat card sits near `y = 819px`, leaving clear space before the fold. Inside the `324px` transcript, the opening exchange (visitor question, bot answer, meta line, two citation chips and one open quote block) measures about `280px`, fitting cleanly with zero scrollbar at load.

### Short-viewport degradation

When viewport height drops below `760px` on laptop screens (such as `1280 x 720`), elements yield in order: the eyebrow and lead paragraph hide first, then the H1 steps down to `clamp(32px, 3.2vw, 38px)` (and `32px` below `680px` height). The transcript stays at least `260px` tall so the opening question, answer and quoted line remain visible above the fold. On a phone (640px and below) the transcript is a fixed `520px` so the opening quote is not cut off; the suggested questions then sit below the fold, which is the accepted cost on a short screen.

## Elevation and borders

- **One shadow token only**: `--shadow-chat` (`0 1px 2px rgba(22, 24, 29, 0.06), 0 14px 36px rgba(22, 24, 29, 0.10)`), applied exclusively to the hero chat card so it sits gently above the white ground. Every section card below is flat with a 1px `--line` border.
- **Two border weights in colour**: `--line` (`#E4E1E3`) separates sections, cards, table rows and header chrome; `--line-strong` (`#7F848E`) outlines interactive inputs, chips, preset buttons and checkboxes to guarantee at least 3:1 non-text contrast.

## Shape

Five radius tokens give the chat a calm, approachable softness while keeping structural sections disciplined:

- `--radius-sm` (`8px`): header CTA, monogram square, initials badge, quote box right corners, small buttons, checkboxes.
- `--radius-md` (`12px`): primary buttons, text inputs, inner hand-off card, anatomy stage frame.
- `--radius-lg` (`14px`): section cards (sources, staff summary, month table, calculator, demo form) and all four photographs.
- `--radius-chat` (`16px`): chat container and message bubbles (with a `4px` tail corner on the speaking side).
- `--radius-pill` (`999px`): strictly for suggested-question chips, citation chips, status pill, stacked bar ends and anatomy callout circles.

## Motion

- Tokens: `--dur-fast: 120ms`, `--dur: 220ms`, `--ease: ease-out`.
- **No typing dots**: when a visitor sends a question, the chat displays a plain status line ("Reading 4 pages" for 300ms, then "Found it in N lines" or "Searched 4 pages, 18 lines" until 500ms), then renders the answer and gently reveals its citation chips 220ms later.
- **Quote disclosures**: citation quotes expand and collapse smoothly via CSS Grid `grid-template-rows` (`0fr` to `1fr`) over `220ms`.
- **Scroll reveals**: strictly behind `.js-reveal .reveal`, armed only after the first scroll event so initial page load, static captures and no-JS environments never hide content.
- **Reduced motion**: under `prefers-reduced-motion: reduce`, all transitions collapse to `0.01ms`, scroll reveals are never armed, and chat replies appear instantaneously with zero status delay.

## Imagery

Four real photographs sit below the first view. None appears in the hero so the working chat remains the sole visual anchor at the top of the page. All four depict museum architecture, display cases and visitors seen from behind: no readable faces, no famous artworks and no legible wall text. A light uniform grade (`filter: saturate(0.92)`) helps the four images read as a coherent set. Plain captions describe only what is pictured and never claim the photograph shows the invented Valdoria museum.

### Shot list

| Slot | File | Dimensions | Aspect / framing | Subject |
|---|---|---|---|---|
| How it answers (wide band) | `photo-hall.webp` | 1920 x 900 | Full container, ~2.13:1 | Quiet gallery room with wooden floor, track lighting, bench and small framed pictures |
| What it has read | `photo-case.webp` | 1024 x 768 | 5 columns, 4:3 | Glass display case of pottery and small metal objects with two printed label cards |
| Hand-off | `photo-lobby.webp` | 2240 x 1903 | Full-width band under the hand-off columns, 3:1 (`object-position: 50% 86%`, which keeps the three visitors whole; at 55% their heads are cut); 4:3 on a phone. Shown at 1120 px, so the file is the 2x size | Museum lobby with wide staircase, information desk and three visitors in silhouette |
| Point it at a website | `photo-loggia.webp` | 1024 x 674 | 5 columns beside form, ~3:2 | Covered stone loggia with columns, tiled floor and wooden bench |

Every `<img>` carries explicit `width`, `height`, `loading="lazy"`, descriptive `alt` text and a `--photo-bg` container ground. No CSS background images or external image URLs are used.

### Replacing a photograph

To substitute photographs for a real museum deployment, shoot or select natural-light interiors of your own rooms, cases, lobby or courtyard without identifiable faces or trademarked signage. Export as WebP (quality 62 to 78, under 220 KB each, sized to the slot's longest displayed edge, doubled for a slot as wide as the lobby band so it stays sharp on a high-density screen), keep the same filenames or update `src`, `width`, `height` and `alt`, and keep captions plain and factual. Update `PHOTOS.md` with licences and credits.

## Components

### Chat (`#top`)
- **Header**: 36px ink monogram ("V"), museum name (`Museo Civico di Valdoria`), computed live status (`Closed now. Opens tomorrow, Monday 7 December, at 10:00.`), and a 44px-target "Start over" button that resets the conversation to exact load state.
- **Transcript**: `role="log"`, `aria-live="polite"`. Opens scrolled to the top on the finished Monday 7 December exchange with its first quote open. After each new question, scrolls so the new visitor bubble sits at the top of the transcript.
- **Ticket working table**: rendered automatically below the `tickets` chip answer using `DATA.calc.ticketQuote`, showing single-ticket arithmetic (`2 × €9.00 = €18.00`, `1 × €6.00 = €6.00`, `Single tickets €24.00`, `Family ticket €22.00`, `You save €2.00`).
- **Suggested questions**: inline "Ask next" label with pill chips showing `intent.label` (at most 24 characters). Clicking sends `intent.chip` verbatim and removes the chip. Typing removes a chip only when routing hits `hours` or `group`, leaving scenario chips intact for `-general` answers. When all four are used, displays "Type your own question below." Labels are short (`Tickets for 3`, `Pushchair, wheelchair`, `From the station`, `Tour for 14`) so the four sit on one row at 640px; the question the visitor's bubble shows is the full `intent.chip`.
- **Italian**: the chips are English. Typed text is read for Italian words (`DATA.calc.language`: each typed intent's `kwIt` and `strongIt` lists plus `DATA.italianCues`; Italian wins only when it has at least as many hits as English). An answer or hand-off to an Italian question gets one line under the bubble, `DATA.chat.italianNote` ("This demo answers in English; on your site Custode replies in Italian."), and the hand-off card's Language line says Italian. The demo has no Italian copy beyond that line: translating answers is the product, not the template.
- **Input row**: 48px input (`--line-strong` border) and the hero's single rose "Send" button. Empty submits focus the field.

### Citation chip and quote block
- Each chip is a native `<button aria-expanded aria-controls>` in `--rose-tint` with `--rose` text and border, displaying a Lucide document icon, the Italian page title and 1-based line number (for example `Orari e chiusure, line 3`).
- Clicking toggles its quote block (`--rose-tint` ground, 3px `--rose` left rule) showing the verbatim line text in 15px `--ink` and one 12.5px `--ink-3` source line underneath, prefixed with a rose-outlined "New" mark when the line matches the latest update date (`2026-12-01`).

### Hand-off card
- Triggered by the `group` intent or any `unmatched` typed question, never marked as an answer.
- Opens with a plain bot bubble (`DATA.handoff.groupText` for tours/groups, `DATA.handoff.generalText` for all other uncovered topics), followed by a white bordered card ("Passing this to visitor services") listing `Your question`, `Searched` (`4 pages, 18 lines, ...`) and `Language`.
- Includes an inline email input, validation with an `--error` glyph and `--ink` message, and an ink "Send to visitor services" button. On valid submit, the summary stays visible and the form swaps to `"Sent at 20:46. A person at the museum will write to {email}."`.

### Source card (`#read`)
- Four native `<details>` elements built from `DATA.sources`. Closed summaries show the Italian title, English gloss, changed and last-read timestamps, and line count. Open bodies list every line with its id (`h1` to `g4`); lines changed on 1 December receive a `--rose-tint` ground, 3px `--rose` left rule and `"New on 1 December"` mark.

### Month table (`#month`)
- Built from `DATA.month.rows` with right-aligned tabular figures, stacked answered (`--ink`) and passed (`--bar-passed`) share bars, and a computed footer total row (`3,412`, `2,840`, `572`, `16.8% passed to staff`). Transforms into stacked cards below 720px so 360px phones have zero horizontal overflow.

### Pricing calculator (`#pricing`)
- Three preset buttons in an ARIA `radiogroup` (`A small museum`, `Valdoria, November`, `A large attraction`) synced with two numeric inputs (`Conversations a month`, 0 to 50,000, step 100; `Passed to staff`, 0 to conversations, step 10).
- Clamps out-of-range inputs with an inline `aria-live="polite"` explanation and recomputes answered conversations, included allowance, extra answered conversations with the multiplication sign (`×`), plan, net, 22% IVA (rounded to whole cents) and total live. Always uses the unit "answered conversation".

### Demo request form (`#demo`)
- Ordered fields: Website address, Museum or attraction, Full name, Work email, and a six-checkbox fieldset ("Which pages answer most of your visitors' questions?", minimum one checked), ending with the view's single rose button ("Ask for a call").
- Validates on blur and submit, highlights invalid borders in `--error` with an error glyph and `--ink` message, moves focus to the first invalid control, and replaces the form with a focused confirmation naming the sender's first name and email address.

## The data model

All copy figures, source lines, citations, ticket sums, monthly counts, FAQ items and pricing totals are generated at runtime from a single top-level `const DATA` object embedded verbatim between `/* DATA:start */` and `/* DATA:end */`, with pure calculation helpers in `DATA.calc` (`weekday`, `euro`, `euroShort`, `ticketAnswer`, `ticketQuote`, `monthlyPrice`, `route`, `normalise`, `language`).

### Rules that are always true

1. Every citation points to an existing line in `DATA.sources`, and every rendered quote matches that line word for word.
2. Every figure in an answer comes from a cited line or from a verified calculation (`ticketQuote`). Every weekday next to a date matches `DATA.calc.weekday`.
3. Line `h3` (changed 1 December 2026) overrides `h2` (usual Monday closure). The opening `hours` answer cites `h3` first, answers yes and states that it used the newer line.
4. Suggested chips dispatch directly by intent id. Typed questions always pass through `DATA.calc.route`. Scenario intents (`tickets`, `access`, `getting`) are marked `typed: false` and answer their chip only; typed questions on those topics route to `tickets-general`, `access-general` or `getting-general`, citing every line of the topic so specific factual queries always cite the line holding the fact. Two single-line intents sit before their topic's general intent: `pets` (cites `a4` only: guide dogs and assistance dogs are welcome, the pages say nothing about other dogs) and `parking` (cites `g3` only). A routing word, English or Italian, belongs to one typed intent only.
5. Date guard: any typed question naming a holiday or date other than 7 December routes to `regular-hours` rather than the special Monday opening; uncovered topics route to `unmatched` and trigger the general hand-off.
6. Ticket arithmetic: two adults and a child of 9 cost `2 × €9.00 + 1 × €6.00 = €24.00` as single tickets against the `€22.00` family ticket, saving `€2.00`.
7. Group and uncovered hand-offs report the true searched counts (`4 pages, 18 lines`).
8. Monthly rows sum to `3,412` conversations, `2,840` answered and `572` passed to staff (`16.8%`), matching the Valdoria preset and calculator default.
9. Monthly pricing computes `€120.00 + 1,840 × €0.12 = €340.80` net, plus `22%` IVA (`€74.98`) for a total of `€415.78` in whole cents; passing a conversation to staff never increases the price.

### Verification hooks

Rendered elements in the live chat, month table and pricing calculator carry `data-inv` attributes (`chip`, `question`, `input`, `start-over`, `answer`, `cite` with `data-source` and `data-line`, `quote`, `handoff`, `month-row` with `data-conv` and `data-passed`, `month-total`, `price-total`). Static explanatory replicas (the section 3 anatomy figure and section 5 staff summary card) deliberately omit `data-inv` so automated counts stay exact.

## Responsive behaviour

Designed cleanly from `360px` to `1440px` with zero horizontal overflow:

- **1440px**: `1120px` container, `32px` gutters, `104px` section padding. Centred hero with `640px` chat completely above the 900px fold; 12-column two-column splits across sections 3 to 9; four-column footer.
- **960px and below**: two-column sections stack to one column. In section 3 ("How it answers"), CSS `order: -1` moves the anatomy figure above the A to D legend. Header switches to the 44px mobile menu button below `900px`; footer shifts to two columns.
- **720px and below**: the November month table transforms into stacked topic blocks with inline labels above each figure and full-width stacked bars.
- **640px and below (360px phone)**: `20px` gutters, `64px` section padding, full-width chat card, `44px` minimum height on suggested-question chips, citation chips, hand-off controls, preset buttons and form checkboxes, single-column calculator and form grids, and single-column footer.

## Accessibility

- `lang="en-GB"`, unique `<title>`, meta description, semantic landmarks (`header`, `nav`, `main`, `footer`), exactly one `<h1>`, and a keyboard skip link as the first focusable element.
- Every control works by mouse and keyboard alone with a visible `2px solid var(--ink)` focus ring (`2px` offset).
- Chat transcript uses `role="log"` and `aria-live="polite"`; citation chips use `<button aria-expanded aria-controls>`; collapsed quotes stay visually zero-height and carry `aria-hidden="true"` when closed while containing no focusable children.
- Source cards and FAQ disclosures use native `<details>` and `<summary>`.
- Pricing presets implement a `role="radiogroup"` with arrow-key navigation; total and clamp notices use `aria-live="polite"`.
- Demo and hand-off forms validate on blur and submit, mark errors with `aria-invalid`, `aria-describedby`, a non-colour-dependent alert glyph and plain words in `--ink`, and move focus to the first invalid field or confirmation block.

## Do and don't

- **Do** keep rose (`#C2255C`) exclusively for provenance (citations, quotes, "New" marks, links, anatomy callout rings), the single solid primary button in view and the keyhole logo mark.
- **Do** render every figure, quote, date, count and price from `DATA` and `DATA.calc` using Funnel Sans with `tabular-nums`.
- **Do** keep the opening chat scrolled to the top with the Monday 7 December override quote open, and scroll each subsequent exchange to the new visitor bubble.
- **Don't** put Funnel Display on any numeric figure, price, count or table cell.
- **Don't** add a fifth photograph, place photographs above the fold, use portraits with readable faces, or imply a photograph depicts the demo museum.
- **Don't** use dark panels, gradients, glows, glassmorphism, emoji, robot or sparkle icons, typing dots, logo walls, star ratings, three identical icon cards, tiered Starter/Pro/Enterprise tables or em dashes.

## Tells table

| Generated tell | Custode instead |
|---|---|
| Dark hero, floating chat bubble in a corner, purple or blue gradient | White page; the chat is the hero, 640px, in the page flow |
| Robot or sparkle mascot, "Meet your AI assistant" | A square monogram of the museum in the chat header; no sparkle glyph anywhere; no headline calls it an AI assistant |
| Typing dots as decoration | While answering, the chat states what it is doing: "Reading 4 pages", then "Found it in 2 lines" (counts from data) |
| An answer with no source, always confident | Every answer has citation chips that open to the quoted line; the group question gets no answer, only a hand-off |
| Three icon cards, or numbered "how it works" steps | An anatomy: the hero's own answer drawn large, with four lettered callouts (quoted line, page and date, newer-line note, no-line stop) |
| Logo wall, review stars, "trusted by 10,000 teams" | None. A table: 3,412 conversations in November, 2,840 answered from a cited line, 572 passed to staff, 16.8% |
| Fake testimonial portrait | A named quote with no portrait (initials badge only) |
| Tiers named Starter, Pro, Enterprise | One price, €120.00 a month with 1,000 answered conversations, €0.12 for each after, worked out line by line with IVA |
| "24/7, 95% satisfaction" | "A conversation passed to staff is never charged" |
| Generic placeholder seed names | Via dei Tintori, Piazza Lunga, rooms 5 and 6 in the tower (38 steps), bus 4 every 20 minutes |
