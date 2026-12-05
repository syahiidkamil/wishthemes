---
version: alpha
name: "Webhook API Landing / Redrive"
description: "A dark developer-tools landing page for Redrive, an invented webhook delivery service based in Tallinn, Estonia. Built around one working delivery console in the first viewport, four real product artefacts computed from the same message, Recursive for both proportional sans and MONO axis data, monochrome code in three greys, status colour reserved for delivery state, and cyan restricted to links, primary buttons and the live cursor."

colors:
  ground: "#141618"
  on-ground: "#ECEFF2"
  ground-2: "#101214"
  on-ground-2: "#ECEFF2"
  panel: "#1C1F22"
  on-panel: "#ECEFF2"
  raise: "#23272B"
  on-raise: "#ECEFF2"
  line: "#2D3237"
  line-strong: "#6B747C"
  text: "#ECEFF2"
  muted: "#9BA3AB"
  code-str: "#C3CBD2"
  code-dim: "#8A939B"
  accent: "#6FD6EE"
  accent-hover: "#8BE0F3"
  on-accent: "#0B2A33"
  ok: "#4CC38A"
  ok-tint: "#16291F"
  on-ok-tint: "#4CC38A"
  warn: "#F1B33C"
  warn-tint: "#2B2412"
  on-warn-tint: "#F1B33C"
  bad: "#F0705F"
  bad-tint: "#2E1B19"
  on-bad-tint: "#F0705F"

fonts:
  font-sans: '"Recursive", ui-sans-serif, system-ui, sans-serif'
  font-mono: '"Recursive", ui-monospace, "SFMono-Regular", Menlo, monospace'

fontSizes:
  text-h1: "clamp(34px, 4.1vw, 54px)"
  text-h2: "clamp(26px, 2.8vw, 36px)"
  text-h3: 20px
  text-quote: "clamp(22px, 2.3vw, 28px)"
  text-body: 17px
  text-sm: 14px
  text-mono: 13px
  text-mono-sm: 12px

typography:
  h1:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 620
    lineHeight: 1.06
    letterSpacing: -0.02em
  h2:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  h3:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h3}"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  quote:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-quote}"
    fontWeight: 480
    lineHeight: 1.35
    letterSpacing: -0.015em
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono}"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  mono-sm:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono-sm}"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0em
  eyebrow:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono-sm}"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.06em

rounded:
  radius-1: 4px
  radius-2: 6px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 96px
  space-10: 128px
  gutter: 32px
  gutter-phone: 20px
  section-pad: 112px
  section-pad-phone: 72px

layout:
  page-max: 1200px
  header-height: 64px
  control-height: 40px
  control-height-phone: 44px
  border-width: 1px
  focus-width: 2px
  focus-offset: 2px
  stack-breakpoint: 900px
  phone-breakpoint: 720px
  gutter-breakpoint: 480px

elevation:
  shadow: none

motion:
  dur-fast: 120ms
  dur: 200ms
  ease: ease-out

components:
  header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.text}"
    borderBottom: "1px solid {colors.line}"
    height: "{layout.header-height}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    hoverBackground: "{colors.accent-hover}"
    rounded: "{rounded.radius-2}"
    height: "{layout.control-height}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.text}"
    borderColor: "{colors.line-strong}"
    hoverBackground: "{colors.raise}"
    rounded: "{rounded.radius-2}"
    height: "{layout.control-height}"
  console:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line-strong}"
    dividerColor: "{colors.line}"
    rounded: "{rounded.radius-2}"
    split: "5fr to 7fr above 900px"
  tabs:
    activeBackground: "{colors.raise}"
    activeTextColor: "{colors.text}"
    inactiveTextColor: "{colors.muted}"
    rounded: "{rounded.radius-1}"
  segmented-switch:
    backgroundColor: "{colors.ground-2}"
    borderColor: "{colors.line-strong}"
    activeBackground: "{colors.raise}"
    activeTextColor: "{colors.text}"
    rounded: "{rounded.radius-1}"
  status-chip:
    rounded: "{rounded.radius-1}"
    delivered: "{colors.ok} on {colors.ok-tint}"
    retrying: "{colors.warn} on {colors.warn-tint}"
    failed: "{colors.bad} on {colors.bad-tint}"
  table:
    headerBackground: "{colors.ground-2}"
    headerColor: "{colors.muted}"
    rowHeight: 40px
    dividerColor: "{colors.line}"
    highlightBackground: "{colors.raise}"
  signed-request:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-2}"
    codeText: "{colors.text}"
    codeStrings: "{colors.code-str}"
    codePunctuation: "{colors.code-dim}"
  event-catalogue:
    listBackground: "{colors.ground-2}"
    detailBackground: "{colors.panel}"
    selectedBackground: "{colors.raise}"
    selectedBar: "2px solid {colors.text}"
    rounded: "{rounded.radius-2}"
  portal:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-2}"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    borderColor: "{colors.line-strong}"
    errorColor: "{colors.bad}"
    rounded: "{rounded.radius-2}"
    height: "{layout.control-height}"
---

# Webhook API Landing / Redrive

## Overview and intent

Redrive (`redrive.example`, Redrive OÜ, Tallinn, Estonia) is an invented webhook delivery service for SaaS products. The visitor is a backend engineer whose home-made webhook sender (a database table and a cron job) dropped events during a customer's outage last month. They read code before copy and distrust broad reliability claims and unverified metrics.

The page answers their concrete question before making a promise: what happens to my events when a customer's endpoint is down for six hours. The first viewport places a working delivery console directly below the headline and install bar. On load, it shows a completed delivery (`500`, `500`, then `200` on attempt 3) so red, amber and green status cues are immediately visible. Flipping the customer endpoint switch (`200 OK`, `500 error`, `Times out`) and pressing **Send test event** runs Redrive's published 9-attempt retry schedule to the second. Every artefact below the console (the retry table, the raw signed HTTP request, the event catalogue and the embedded customer portal) is rendered from the same message and data model.

One piece of candour anchors the technical trust: during a six-hour outage no event is lost, but a message sent ten minutes into the outage is delivered automatically by attempt 7, 13 h 20 min later, because backoff waits grow. Replaying from the portal once the endpoint recovers delivers it 5 h 53 min after it was sent. Both numbers sit side by side in the schedule table.

## Colour

The surface hierarchy stays in neutral dark slate greys (`ground` #141618, `ground-2` #101214, `panel` #1C1F22, `raise` #23272B). Code is set strictly in three greys (`text` #ECEFF2 for identifiers and calls, `code-str` #C3CBD2 for strings, `code-dim` #8A939B for comments and punctuation), with zero syntax-highlighting hues. Removing decorative colour lets colour carry unambiguous meaning:

- **Cyan (`accent` #6FD6EE)** is used only for links, the primary button (`on-accent` #0B2A33) and the live cursor while a console run is in progress. Never use cyan for focus rings, borders, icons or body text.
- **Status hues** always pair a glyph with a word, never colour alone:
  - Delivered / Active: `ok` #4CC38A on `ok-tint` #16291F with a filled check circle.
  - Retrying / Waiting: `warn` #F1B33C on `warn-tint` #2B2412 with a clock glyph.
  - Failed / Disabled / Error: `bad` #F0705F on `bad-tint` #2E1B19 with a filled cross circle.
- **Focus rings** use 2px solid `text` (#ECEFF2) with a 2px offset so the ring stays clearly visible on dark surfaces and on the cyan primary button without reusing cyan.

No gradients, glows, shadows, blurs, noise textures or violet accents appear anywhere.

Measured WCAG 2.x contrast ratios (all text pairs pass AA at 4.5:1 or higher; interactive control borders pass 3.0:1):

| Token | Hex | Use | Measured contrast |
|---|---|---|---|
| `--ground` | `#141618` | Page background | `--text` 15.72:1, `--muted` 7.10:1, `--accent` 10.82:1 |
| `--ground-2` | `#101214` | Footer, secondary panel bands | `--muted` 7.35:1 |
| `--panel` | `#1C1F22` | Console, artefacts, code blocks | `--text` 14.34:1, `--muted` 6.48:1, `--accent` 9.88:1 |
| `--raise` | `#23272B` | Selected row, hover, active tab | `--text` 13.03:1, `--muted` 5.89:1, `--code-dim` 4.82:1 |
| `--line` | `#2D3237` | Hairline dividers | Decorative |
| `--line-strong` | `#6B747C` | Control edges, console border | 3.81:1 on ground, 3.48:1 on panel |
| `--text` | `#ECEFF2` | Primary copy, focus ring | 15.72:1 on ground |
| `--muted` | `#9BA3AB` | Secondary copy, table headers | 7.10:1 on ground, 6.48:1 on panel |
| `--code-str` | `#C3CBD2` | Strings in code blocks | 10.09:1 on panel |
| `--code-dim` | `#8A939B` | Punctuation, comments, placeholders | 5.30:1 on panel, 5.81:1 on ground |
| `--accent` | `#6FD6EE` | Links, primary button, live cursor | 10.82:1 on ground |
| `--accent-hover` | `#8BE0F3` | Primary button hover | `--on-accent` 10.09:1 on hover |
| `--on-accent` | `#0B2A33` | Text on primary button | 8.99:1 on `--accent` |
| `--ok` | `#4CC38A` | Delivered state | 7.47:1 on panel, 8.19:1 on ground, 6.91:1 on `--ok-tint` |
| `--ok-tint` | `#16291F` | Delivered chip fill | Pairs with `--ok` |
| `--warn` | `#F1B33C` | Retrying and waiting states | 8.87:1 on panel, 9.72:1 on ground, 8.25:1 on `--warn-tint` |
| `--warn-tint` | `#2B2412` | Retrying chip fill | Pairs with `--warn` |
| `--bad` | `#F0705F` | Failed state and validation errors | 5.67:1 on panel, 6.21:1 on ground, 5.59:1 on `--bad-tint` |
| `--bad-tint` | `#2E1B19` | Failed chip fill | Pairs with `--bad` |

## Typography

One variable font family loads through a single Google Fonts stylesheet (`Recursive`, axes `wght` 300 to 1000 and `MONO` 0 to 1). Proportional prose sets `font-variation-settings: "MONO" 0`; data elements (ids, timestamps, HTTP headers, code, status chips, eyebrows) apply the `.mono` class with `font-variation-settings: "MONO" 1`, ensuring sans rules never accidentally inherit monospaced metrics.

Why Recursive: shipping one variable file removes font-matching friction between UI chrome and code payloads while keeping the sans readable at 17px and crisp at 12px mono. Measured with the catalog's tabular-figures check: Recursive's proportional digits are naturally tabular (`spreadTabular: 0`), and bold digits keep identical advance width (`60 = 60`). Every figure, clock label and price line still sets `font-variant-numeric: tabular-nums lining-nums` so fallback fonts stay aligned.

Runner-up pairing: Instrument Sans with JetBrains Mono. It lost because two families double font payload and create mismatched x-heights inside mixed log rows and portal tables where prose and IDs sit side by side.

Scale and rules:
- **H1:** `clamp(34px, 4.1vw, 54px)` / `1.06` / `-0.02em` / weight `620`.
- **H2:** `clamp(26px, 2.8vw, 36px)` / `1.15` / `-0.015em` / weight `600`.
- **H3:** `20px` / `1.3` / weight `600`.
- **Quote:** `clamp(22px, 2.3vw, 28px)` / `1.35` / `-0.015em` / weight `480`.
- **Body:** `17px` / `1.55` / weight `400`.
- **Small:** `14px` / `1.5` / weight `400`.
- **Mono:** `13px` / `1.65` / `0` tracking (`12px` for table headers and footnotes).
- **Eyebrows:** mono `12px`, uppercase, `0.06em` tracking, `--muted`.
- **Weight cap:** never above `700` (wordmark is `650`). Sentences are always set in the sans; mono is for data only.

## Layout

Single 1200px container with 32px desktop gutters (20px at 480px and below). Sections sit 112px apart on desktop (72px at 720px and below), separated by 1px `--line` hairlines.

Sections in order:
1. **Header:** 64px sticky bar on `--ground` with 1px `--line` bottom edge. Three-bar backoff mark (20px) + "Redrive" wordmark, four nav links (`Docs`, `Pricing`, `Changelog`, `Status`), `Sign in` and primary `Start free`.
2. **First view (`#top`):** Left-aligned two-line H1, one-sentence lead (`max-width: 62ch`), package-manager install row (`npm`, `pnpm`, `yarn`) with copy button, `Start free` and `Read the docs`, free-tier caption, and directly beneath it the full-width 5-to-7 console. At 1440x900 the console starts near y=410 and finishes above y=900 so both panes and the loaded three-row delivery log sit completely inside the first viewport.
3. **What you stop building (`#stop`):** Four artefact rows of varied widths and alternating alignment (never a bento of identical cards):
   - `01 / Retries` (`#retries`): 4/12 text and footnotes left, 8/12 schedule and six-hour outage table right.
   - `02 / Signatures` (`#signatures`): full-width split with the live-computed raw HTTP request and signed-content strip left, and the tested Node.js verify function right.
   - `03 / Event types` (`#events`): 7/12 list-detail catalogue left, 5/12 text right.
   - `04 / The portal` (`#portal`): from 1200px, 3/11 text left and 8/11 interactive customer portal right (the messages table needs about 700px, and a replay note wraps under its status chip rather than widening it); below 1200px the row stacks, text above the portal. The event catalogue row stacks below 1100px for the same reason.
4. **Quote:** Full-width single quote from Priit Salu (backend engineer, Linden Billing) at up to 28px (`max-width: 24em`), mono attribution, no portrait or logo.
5. **Quickstart (`#quickstart`):** Three numbered step panels (`Install`, `Add an endpoint`, `Send an event`) with copyable monochrome code, followed by supported SDK version floors as plain text.
6. **What Redrive does not promise (`#limits`):** Two-column definition list of seven concrete operational limits replacing a generic FAQ.
7. **Pricing (`#pricing`):** Single metered rate left, worked monthly calculation table right, included capabilities and EU storage note below.
8. **Docs row (`#docs`):** Flat hairline-divided 4x2 grid of eight documentation links in mono cyan with muted subtitles, plus a closing CTA repeating the install widget and `Start free`.
9. **Footer:** On `--ground-2` with wordmark, Estonian entity line (`Redrive OÜ, Tallinn, Estonia`), VAT note and four short link columns. No fake status badge.

## Elevation and borders

The entire page is flat (`elevation.shadow: none`). Hierarchy comes from surface stepping (`--ground-2` < `--ground` < `--panel` < `--raise`) and crisp 1px borders:
- Decorative dividers, panel outlines and table rules use `--line` (`#2D3237`).
- Interactive control boundaries (console frame, buttons, inputs, segmented switch, copy buttons, install bar) use `--line-strong` (`#6B747C`) to exceed WCAG 3:1 non-text contrast.
- Heavier 2px `--line-strong` top rules separate summary rows (the Replay row in the retry table and the Total row in the pricing table).

## Shape

Two subtle radii only:
- `--radius-1` (`4px`): status chips, small buttons, copy buttons, segmented control, formula chips, inner table frames.
- `--radius-2` (`6px`): console outer frame, artefact panels, primary and secondary buttons, inputs, selects.

Nothing rounder and no pills.

## Motion

Motion is minimal and utilitarian (`--dur-fast: 120ms`, `--dur: 200ms`, `ease-out`):
- Newly appended console log rows fade in over `120ms`.
- Button hover fills and copy label transitions run over `120ms`.
- Tab, event-list and segmented-switch changes are instant.
- The live cursor (`8px x 16px` `--accent` block) sits below the active log while a run is in progress and does not blink.
- No scroll-triggered reveals, parallax or looping animations.
- Under `prefers-reduced-motion: reduce`, all transitions and animations drop to `0.001ms`, console runs and batch portal replays render immediately in one step, and the live cursor is hidden.

## Imagery

No photographs, by design. The page carries zero photography and zero portraits (`faces: 0`), letting real HTML product artefacts and monochrome code carry the visual density.

The only graphics are inline SVGs:
- **Wordmark:** three horizontal bars of lengths 6, 12 and 24 inside a 24x24 viewBox (2px tall, 3px gap, 1px radius), representing exponential backoff rather than a generic circular arrow.
- **UI glyphs:** seven small inline SVG symbols (filled check circle, filled cross circle, clock, copy, check, menu, close) styled via `currentColor`.

## Components

- **Console:** Full-width 5:7 split (`--panel`, 1px `--line-strong`, `6px` radius). Left pane ("Your request") holds the language `tablist` (`curl`, `Node.js`, `Python`, `Go`, default `curl`), the primary **Send test event** button (disabled as "Sending" during active runs), monochrome request code with Copy button, and the `202 Accepted` JSON response. Right pane ("Delivery log") holds the `Customer endpoint answers` segmented switch, dynamic mode caption, single-line truncating message metadata with `Last run` tag on load, `<ol role="log" aria-live="polite">`, live cursor, and summary footer (`data-inv="summary"`).
- **Tabs (install and language):** Native `<button role="tab">` inside `role="tablist"` with roving `tabindex`, `aria-selected`, Left/Right/Home/End navigation, and `--raise` active fill.
- **Segmented switch:** Three native radio inputs inside `role="radiogroup"` (`200 OK`, `500 error`, `Times out`), checked option highlighted in `--raise`, keyboard focus ring drawn around the active label via `:focus-visible`.
- **Log row:** `<li data-inv="attempt">` containing a tinted status chip (`Delivered` or `Failed` with glyph), attempt number (`#1`), UTC time label (`fmtAttemptTime`), result text (`describeAttempt`), duration, and for retrying attempts an amber clock glyph with the absolute time of the next attempt (`next 14:04:40`, not a duration, because on a timeout the next attempt is 30 s after the row ends). The first timeout attempt in a run includes the duplicate-delivery explanation note underneath. From 740 to 900px and from 1240px up (between 901 and 1239px the two-column pane is too narrow for the fixed columns, and the right side wraps under the left as it always did) the duration has a fixed 52px column and the `next` label a fixed 142px column, and a row with no next attempt keeps an empty slot (`log-next-none`, hidden from assistive technology), so the durations line up down the whole log.
- **Schedule table:** Nine `<tr data-inv="schedule-row">` rows showing Attempt, Wait, Since the first, and the clock and state of a message sent at 06:10 into a six-hour outage (stated in a line above the table) (`Fails`, highlighted `--raise` `Delivered` row on attempt 7, `not needed` with no clock on attempts 8 and 9). Separated by a 2px `--line-strong` rule, a final Replay row displays manual recovery at `12:03:00`.
- **Signed request:** Raw HTTP/1.1 delivery block (`POST /hooks/billing`, `Host`, `User-Agent`, `Content-Type`, computed `Content-Length`, `webhook-id`, `webhook-timestamp`, and async WebCrypto `webhook-signature` carrying `data-inv="signature"`, plus compact JSON body), paired with a `webhook-id . webhook-timestamp . body` strip showing the demo secret and the verbatim `verify.js` function with copy button.
- **Event list and detail:** Grouped list (`invoice`, `refund`, `subscription`, `customer`) of `<button role="option">` items in a `role="listbox"` (each prefix a `role="group"` named by its label), with `aria-selected="true"`, `--raise` fill and 2px `--text` left indicator; the selected option is the only tab stop (`tabindex="0"`), and Up/Down/Home/End arrow keys move selection, which follows focus. The detail panel (`role="region"`, named "Selected event type", controlled by the listbox) renders type, summary, computed fields table (`integer, cents` for `amount`) and copyable pretty JSON payload.
- **Portal:** Breadcrumb (`Linden Billing / Settings / Webhooks`), endpoint list showing `ep_7Qd2Xk` with live `Active`/`Disabled` chip and `Enable` button when disabled, inline **Add endpoint** form, **Replay all failed (N)** button, live feedback banner, and message table (`<tr data-inv="portal-row">`) prepended with console run 1 and every subsequent console run. Replay obeys the console's active switch and refuses with `"Enable the endpoint first."` while disabled. A replay is timed by `replayTimeMs`: at the demo moment, or later once the console's clock has moved past it, and never before the message's last attempt; `fmtReplayTime` adds the weekday when that is another UTC day than the message's Sent day (`Replayed Mon 03:32, 200 OK, 118 ms`). Seeded rows run newest first by sent time.
- **Forms (Add endpoint):** Toggle button with `aria-expanded` opens an inline HTTPS URL input (`aria-describedby`, `aria-invalid`) and event filter select (`All events`, `invoice.*`, `subscription.*`). Non-HTTPS input shows `"Endpoints must use https."` with a red cross glyph and returns focus to the field. Valid submissions append an Active endpoint labelled `"No traffic in this demo"`.

## The data model

All data and calculations live verbatim inside `/* DATA:start */ ... /* DATA:end */` and `/* LOGIC:start */ ... /* LOGIC:end */` in `index.html`. No figure, timestamp, message id, byte length, price or code sample is hardcoded outside the model.

Rules that always hold:
- `signature()` and `headersFor()` are async (WebCrypto HMAC-SHA256) and reproduce the published Standard Webhooks test vector. If `crypto.subtle` is absent in an insecure context, the signature cell displays `"Signature needs a secure page (https)"` in `--warn` and all other features continue working.
- A retry keeps `webhook-id` and takes a new `webhook-timestamp` and signature; the payload's own `timestamp` records the original event time and never changes.
- 9 attempts over 61 h 20 min (`waitsSeconds`: 60, 240, 900, 3600, 14400, 28800, 86400, 86400), counted from the start of the previous attempt. The shortest wait (60 s) exceeds the 30 s timeout, so attempts never overlap and the log matches the schedule to the second in every mode.
- `disablesEndpoint()` disables `ep_7Qd2Xk` after 9 failed attempts only when nothing was delivered since that message's first attempt. A lone failing console run disables the endpoint; the two failed portal seed rows did not, because other messages succeeded inside their windows.
- Worked outage example: down 06:00 to 12:00 Thu 3 Dec; message sent 06:10:00 fails attempts 1 to 6 and succeeds on attempt 7 at 19:30:00 (13 h 20 min later). Manual replay at 12:03:00 arrives 5 h 53 min after send.
- Log time labels (`fmtAttemptTime`) prepend the weekday (`Sat 03:32:30`) once the UTC calendar day differs from the first attempt's; the log header names the first day (`Delivery log, Fri 4 Dec UTC`); every `next` label equals the next row's time label.
- Pricing: `1,200,000` events x `2` endpoints = `2,400,000` messages; `10,000` free; `2,390,000` billable at `€0.10` per `1,000` = `€239.00 a month` (`data-inv="price-total"`, regular weight `400`).
- Verification DOM hooks: `data-inv="attempt"`, `data-inv="summary"`, `data-inv="schedule-row"`, `data-inv="signature"`, `data-inv="price-total"`, `data-inv="portal-row"`.

## Responsive behaviour

Three breakpoints govern the entire sheet:
- **900px:** The 5:7 console, alternating artefact rows (with event-catalogue text reordered above the widget), signature panels, 3-step quickstart (each step a row of text and code), 2-column limits, pricing split and add-endpoint form collapse to single column. The docs grid moves from 4 to 2 columns.
- **720px:** Section vertical padding tightens from 112px to 72px; touch targets expand to 44px; desktop nav collapses into a toggleable mobile sheet; console log rows stack into two lines (chip, number, time and result on line one; duration and next attempt on line two); the event catalogue stacks list over detail.
- **480px:** Page gutters narrow from 32px to 20px; the docs grid and footer columns stack to 1 column.

From 360px to 1920px there is zero page-level horizontal overflow. Code blocks scroll horizontally inside dedicated `.scroll-region` containers (`overflow-x: auto`, `tabindex="0"`, descriptive `aria-label`). Below 560px the retry table drops its Wait column (the wait moves under the running total, `data-wait`) and the portal's message table becomes a list of small cards (id and status, type and Replay, sent and attempts), so nothing important sits behind a sideways scroll.

## Accessibility

- `lang="en"`, single `<h1>`, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip link targeting `#main`.
- Visible `2px solid var(--text)` focus ring with `2px` offset on every interactive element.
- Every status indicator combines an SVG glyph and visible word.
- Live regions announce copy confirmation, console log entries (`role="log"`, `aria-live="polite"`), console run summaries, and portal replay or validation feedback.
- Full keyboard support: Escape closes the mobile menu and inline endpoint form while restoring focus; arrow keys, Home and End navigate install tabs, language tabs, segmented radios and the event catalogue.
- Clipboard fallback: when `navigator.clipboard` is unavailable or denied, the copy helper selects the code text and updates the button label to `"Press Ctrl+C"`.

## Do and don't

- Do keep code blocks in the three neutral greys (`--text`, `--code-str`, `--code-dim`) so state colours carry all chromatic signal.
- Do compute every timestamp, signature, retry row, portal count and monthly total from `DATA` and `LOGIC`.
- Do keep cyan (`--accent`) strictly on links, primary buttons and the active console cursor.
- Do show honest failure limits alongside recovery tools (13 h 20 min automatic arrival vs 5 h 53 min manual replay).
- Don't add syntax-highlighting palettes, purple gradients, glowing borders, drop shadows or background noise textures.
- Don't add a logo wall, customer count banner, live uptime badge, FAQ accordion or three-tier pricing cards.
- Don't use colour alone to communicate delivery or endpoint status.
- Don't link out to external specs or name real companies or real domains.

## Tells

| The generic tell | Redrive instead |
|---|---|
| A terminal drawn as the hero background, or a typing animation | A console that runs when a visitor presses a button, with the log following a table the page also shows |
| "Never miss a webhook", "enterprise-grade reliability" | "Their endpoint was down for six hours. None of your events were lost." and a table that says one message arrived 13 h 20 min late unless it is replayed |
| A 3D object, glow, gradient border, violet or purple | Flat panels with 1px edges. One cyan used for actions only |
| A bento of icon cards for retries, security, logs, portal | Four rows, each an artefact of a different shape |
| A logo wall and "trusted by" | One quote with no number. A list of what is not promised |
| Syntax highlighting in six colours | Three greys; colour only for state |
| Fake live metrics ("99.99% uptime", "2 billion events") | None. Every figure is derivable from the page |
| A signature shown as `v1,xxxxxxxx` | The true HMAC of the shown body, computed in the browser, with a verify snippet that is tested |
| An FAQ | "What Redrive does not promise" |
| A pricing page with three tiers and an "Enterprise" toggle | One rate, one worked example that multiplies out |
