---
version: alpha
name: AI Receptionist Landing (Hollin)
description: A calm dark landing page for an AI phone receptionist sold to independent vet practices. A green-black ground, one grotesque family at 400 to 500, one warm apricot accent used sparingly, real clinic photography, and small working pieces of the product in place of screenshots.

colors:
  ground: "#0C1517"
  on-ground: "#E6EDEB"
  surface: "#121D20"
  on-surface: "#E6EDEB"
  raised: "#182629"
  on-raised: "#E6EDEB"
  ink: "#E6EDEB"
  on-ink: "#0C1517"
  ink-hover: "#C9D5D2"
  muted: "#A0B0AD"
  faint: "#82938F"
  accent: "#F2A65A"
  on-accent: "#0C1517"
  accent-tint: "rgb(242 166 90 / 0.12)"
  accent-line: "rgb(242 166 90 / 0.45)"
  ok: "#8CCBAE"
  hairline: "rgb(214 232 228 / 0.09)"
  rule: "rgb(214 232 228 / 0.16)"
  field-border: "#667B78"
  scrim: "rgb(12 21 23 / 0.9)"

typography:
  display:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(42px, 5vw, 68px)"
    fontWeight: 450
    lineHeight: 1.02
    letterSpacing: -0.032em
  headline:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 52px)"
    fontWeight: 450
    lineHeight: 1.06
    letterSpacing: -0.026em
  title:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.01em
  card-title:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.01em
  lead:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(17px, 1.35vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
  small:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  interface:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
    textTransform: uppercase

rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 999px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 24px
  s-6: 32px
  s-7: 48px
  s-8: 64px
  s-9: 96px
  section: 128px
  section-tablet: 96px
  section-mobile: 72px
  gutter: "clamp(20px, 5vw, 80px)"
  grid-gap: 16px

layout:
  max-width: 1440px
  content-width: 1280px
  header-height: 68px
  header-height-mobile: 60px
  hero-stage-height: "clamp(520px, 45vw, 652px)"
  stage-panel-width: 392px
  stage-panel-width-small-desktop: 360px
  bento-columns: 12
  breakpoint-small-desktop: 1180px
  breakpoint-nav: 1023px
  breakpoint-mobile: 767px
  breakpoint-narrow: 400px

elevation:
  shadow-float: "0 1px 0 rgb(255 255 255 / 0.04) inset, 0 24px 48px -12px rgb(0 0 0 / 0.55), 0 2px 6px rgb(0 0 0 / 0.3)"

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 160ms
  medium: 320ms
  reveal: 560ms
  reveal-distance: 16px
  photo-grade: "saturate(0.88) contrast(1.03) brightness(0.96)"

components:
  header:
    backgroundColor: "rgb(12 21 23 / 0.86)"
    backdropFilter: "saturate(140%) blur(12px)"
    textColor: "{colors.muted}"
    height: "{layout.header-height}"
    borderColor: "{colors.hairline}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    height: 44px
    paddingInline: 20px
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    height: 44px
  button-small:
    height: 36px
    fontSize: 14px
  announce-pill:
    borderColor: "{colors.hairline}"
    textColor: "{colors.muted}"
    badgeBackground: "{colors.accent-tint}"
    badgeText: "{colors.accent}"
    rounded: "{rounded.full}"
    height: 30px
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field-border}"
    rounded: "{rounded.sm}"
    height: 40px
  segmented-control:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.hairline}"
    selectedBackground: "{colors.raised}"
    selectedText: "{colors.ink}"
    rounded: "{rounded.full}"
    height: 30px
  chip:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.full}"
    height: 28px
  tag:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    height: 22px
  tag-accent:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
  tag-ok:
    backgroundColor: "rgb(140 203 174 / 0.1)"
    textColor: "{colors.ok}"
  switch:
    offBackground: "{colors.field-border}"
    onBackground: "{colors.ink}"
    width: 36px
    height: 20px
  photo-caption-chip:
    backgroundColor: "{colors.scrim}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: 32px
  floating-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.lg}"
    shadow: "{elevation.shadow-float}"
  call-card:
    height: 288px
    bubbleAi: "{colors.raised}"
    bubbleCaller: "transparent with {colors.rule} border"
    bubbleRounded: 12px
  diary-slot-held:
    borderColor: "{colors.accent-line}"
    textColor: "{colors.accent}"
    borderStyle: dashed
  diary-slot-booked:
    borderColor: "{colors.accent}"
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
  bento-cell:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
    padding: "{spacing.s-5}"
  interface-well:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.lg}"
    padding: "{spacing.s-4}"
  plan-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
  plan-card-featured:
    borderColor: "{colors.accent-line}"
    backgroundColor: "linear-gradient(180deg, rgb(242 166 90 / 0.06), transparent 40%), {colors.surface}"
  faq-row:
    borderColor: "{colors.hairline}"
    toggleSize: 28px
    fontSize: 17px
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 3px
---

# AI Receptionist Landing (Hollin)

## Overview

A landing page for Hollin, an invented AI phone receptionist for independent vet practices with two to eight vets. Hollin answers the clinic's line, books and moves appointments in the practice diary, puts urgent calls through to the duty vet, and texts the owner a confirmation.

The page follows the shape that good dark product landing pages share: a short headline, a large stage, a row of customer wordmarks, how it works, a bento of features, a customer story, testimonials, pricing, FAQ and a closing call to action. What makes it this page and not another AI template is the stage and the bento. The hero is a real photograph of a vet with a dog, and over it sits the product itself: a live call card whose transcript plays the last two turns of a real booking, and the diary slot that call fills. In the bento every cell is a small piece of working interface (a call log, a slot picker, the urgent call rule with a phrase tester, a weekly summary whose numbers add up, and the owner's text with replies), not a screenshot.

Point of view: the buyer is a practice manager who is tired of voicemail and suspicious of AI. So the page is calm, specific and quiet. No glow, no gradient text, no purple, no sparkles. Numbers are concrete and they reconcile.

Order: header, hero (announce pill, headline, lead, two buttons, three assurances, the stage), customer wordmarks, how it works (4 steps), product bento (5 cells), customer proof (Ashgrove), testimonials (3), pricing (3 plans, monthly or yearly), FAQ (6), closing call to action with the overnight card, footer.

## Colors

- **Ground `#0C1517`** is the page: a near-black pulled toward green-teal, so it reads as a clinic at night rather than as a terminal. Never pure black.
- **Surface `#121D20`** is every card, bento cell, plan and the closing panel. **Raised `#182629`** is one step up: AI message bubbles, diary rows, chips, the selected segment and the selected call in the log.
- **Ink `#E6EDEB`** is headings, body and the primary button. It is a soft cool white, not `#FFFFFF`, so large type does not glare. **Ink-hover `#C9D5D2`** is the primary button on hover.
- **Muted `#A0B0AD`** carries leads, nav, secondary copy and the soft half of two-tone section headings. **Faint `#82938F`** is for meta: timestamps, column heads, placeholders, footer legal.
- **Accent `#F2A65A` (apricot)** is the only warm colour and the only accent. It appears on: the label dots, the New badge, the live call dot, the held and booked diary slot, the urgent tester result, the Put through tag, the featured plan border and badge, and the focus ring. Charts, toggles and selected states use ink tones, never the accent, so the accent always means "this matters" or "this just happened".
- **Ok `#8CCBAE`** is a small status green for check marks and the Booked tag. It never fills an area.
- Lines: **hairline** at 9% of a pale teal for card borders and dividers, **rule** at 16% for secondary button and floating card borders, **field-border `#667B78`** for inputs and the switch track (3:1 or better on every surface it sits on).
- **Scrim `rgb(12 21 23 / 0.9)`** is the caption chip on the hero photograph.

## Typography

One family, Instrument Sans from Google Fonts (variable, weights 400 to 600, one `<link>`). No serif anywhere.

- Display `clamp(42px, 5vw, 68px)` at weight 450, line height 1.02, tracking -0.032em. The hero headline is all ink.
- Headline `clamp(32px, 3.6vw, 52px)` at 450. Section heads are two-tone: the first clause in ink, the second in muted (`.soft`).
- Card titles 18px at 500, lead 17 to 19px at 400, body 16px, interface text 13px, labels 12px uppercase at +0.08em with an apricot dot.
- Weights stay between 400 and 500 for text people read. 600 is used only for the two initials in the caller badge.
- Numbers in interface (times, counts, prices) use tabular figures.

## Layout

- Content column 1280px inside a 1440px max, with a fluid gutter that reaches 80px.
- Sections are 128px apart on desktop, 96px under 1024px, 72px under 768px.
- Hero: a two-column top row (headline left, lead and buttons right, both aligned to the bottom), then the stage: a rounded photograph `clamp(520px, 45vw, 652px)` tall with the call and diary cards floating top right at 392px wide.
- Bento: 12 columns. Row one is the call log (7) and slot picker (5); row two is urgent rule, weekly summary and owner text (4 each).
- Proof: photo and story side by side in one surface panel; three stats along the bottom.
- Pricing: three equal plans; FAQ: a 4 to 8 split with the intro and phone number left.

## Elevation & Depth

Mostly flat. Cards on the ground get a hairline border only. The single shadow, `shadow-float`, is reserved for interface that floats on a photograph (call card, diary card, SMS card, overnight card) so it lifts off the image. The header blurs what scrolls under it.

## Shapes

Radii step 8, 12, 16, 24. Photographs and bento cells use 24, floating cards and interface wells 16, fields and slots 8. Buttons, chips, tags, segments and the FAQ toggle are fully round.

## Components

- **Header**: wordmark and mark left, five links, then Log in, Book a demo (secondary, small) and Start free trial (primary, small). Under 1024px the links collapse into a menu button with `aria-expanded`; Escape closes it.
- **Announce pill**: hairline pill with an apricot New badge and a chevron.
- **Stage**: photograph with a caption chip bottom left; call card (status, timer, Replay, caller row with pet, transcript with typing indicator) and diary card (three rows, two vets, the held slot that turns booked, a confirmation footer).
- **Wordmark row**: six invented practice wordmarks in muted ink, each set differently (italic, spaced caps, icon plus name) so the row reads as six businesses, not one font.
- **Steps**: four columns joined by a hairline with a dot per step (the first in apricot), each with a time tag.
- **Bento cells**: card title and one line of copy, then an interface well on the ground colour.
- **Call log**: four calls as toggle buttons (`aria-pressed`) with outcome tags; the selected call shows its transcript and a note of what Hollin did.
- **Slot picker**: a vet segment, five day buttons with free counts, eight slots with booked ones disabled, and a live sentence describing the choice.
- **Urgent rule**: removable word chips, an add-word field, ring target, a 20/30/45 second segment, an out-of-hours switch (`role="switch"`), and a phrase tester that names the word it heard.
- **Weekly summary**: 312 calls with a By day bar chart (after-hours portion in a lighter tone) or an Outcome list. By day totals 64, 55, 50, 47, 58, 24, 14 = 312; after hours 16, 11, 10, 9, 13, 14, 14 = 87; outcomes 141, 74, 38, 29, 17, 13 = 312.
- **Owner text**: an SMS card over a photograph with Reply 1 and Reply 2; each reply plays the clinic's answer and offers Start again.
- **Proof panel**, **testimonial cards** with 44px round portraits, **plan cards** with a monthly or yearly toggle, **FAQ** on native `<details>`, **closing panel** with an overnight summary card on a photograph, **footer** with four link columns and legal links.

## Imagery

Seven photographs: four of animals and clinic staff, three stock portraits. Credits and licences in `PHOTOS.md`.

The look: soft, calm, indoor light; teal and blue scrubs that sit with the ground colour; animals relaxed and looked after. No distressed animals, no needles in skin, no surgery, no blood. All photographs get the same grade (`saturate(0.88) contrast(1.03) brightness(0.96)`) so they read as one shoot on a dark page.

| Slot | File | Shot |
|---|---|---|
| Hero stage | `photo-hero.webp` | A vet or nurse with a calm dog or cat, waist height, landscape, at least 2000px wide. Keep the right 40% quiet (background, scrubs) because the call and diary cards sit there. |
| Owner text | `photo-checkup.webp` | A gentle check-up, portrait or square, the animal's face in the upper half so the SMS card can cover the bottom. |
| Customer proof | `photo-exam.webp` | The same clinic in a second moment, landscape, at least 1600px wide, the animal in the lower half. |
| Closing | `photo-after-hours.webp` | A sleeping pet or a dark, closed reception, low light. The overnight card covers the top. |
| Testimonials (3) | `photo-owner-*.webp` | Head and shoulders, plain background, soft light, cropped square at 320px. |

How to replace: export WebP at quality about 80, 2000px wide for the hero and the proof photo and 1800px for the owner text photo (all three fill about 940px under 1024px), under 220 KB each. The closing photograph is never shown wider than 620px. Keep the file names or update `src`, `width` and `height` in `index.html`.

## Do's and Don'ts

- Do show the product working. A small honest interface beats a large screenshot.
- Do keep every number reconcilable: totals, per-day figures and prices must add up.
- Do keep the accent for moments that matter (live, held, urgent, featured, focus).
- Don't add glow, gradient text, purple, sparkles or AI orb imagery.
- Don't put text straight on a photograph. Use the caption chip (90% scrim) or an opaque floating card.
- Don't use pure black or pure white.
- Don't use photographs of animals in distress, in surgery, or being injected.

## Iconography

Lucide icons (ISC licence), inline SVG symbols with a 1.5 stroke (2 for check marks and small x), round caps and joins, 14 to 18px: phone, play, rotate, calendar, message, check, x, plus, menu, chevron, arrow right, alert, info, moon. Icons sit beside a text label or carry an `aria-label`.

## Tone & Voice

Plain, warm and specific, the way a good practice manager talks. Short sentences, real times and figures ("Thursday at 09:40", "9p a minute beyond the plan", "answered in 14 seconds"). Hollin is described by what it does, never by what it is ("answers", "books", "rings the duty vet"), and the page admits limits ("hands back anything it shouldn't handle alone"). British spelling and pounds sterling.

## Responsive Behavior

- 1181 and up: as described in Layout.
- 1024 to 1180: stage panel narrows to 360px; the call log stacks its list above the transcript; the closing panel splits evenly so the cat photograph stays wide enough for the overnight card.
- Under 1024: header links move into the menu; hero stacks; the stage photo becomes 16:10 and the call and diary cards sit side by side below it, overlapping its bottom edge; steps become 2 by 2; bento cells go full width with urgent rule and summary side by side; the owner text card places its SMS to the right of the dog; proof, testimonials, plans, FAQ and the closing panel stack (the closing photograph is capped at 620px); each plan card splits into price and features columns.
- Under 768: header shows the wordmark and menu only; the cards stack under the photo; every bento cell is full width; the SMS card moves below the photograph, overlapping it by 56px, and the overnight card moves below the cat photograph the same way; stats become rows; footer becomes two columns.
- Under 400: hero buttons go full width.

Tested at 360, 768, 1024 and 1440 with no horizontal overflow.

## Accessibility

- Landmarks: header, nav, main, footer; one h1; a skip link first in the tab order.
- Every control is a native button, link, input or `<details>`. Toggle groups use `aria-pressed`; the switch uses `role="switch"` and `aria-checked`; the diary is a labelled table built with ARIA roles; the SMS thread and slot sentence are live regions.
- Focus ring: 2px apricot outline at 3px offset on every interactive element. Removing a word moves focus to the next chip; the SMS buttons keep focus when they are replaced.
- Reduced motion: the finished call and booked slot ship in the HTML, scroll reveals are not set up (the `.reveal` styles only apply under `.js-reveal`), and transitions drop to 1ms.

Measured contrast (WCAG 2.x), from `contrast.mjs`:

| Pair | Ratio |
|---|---|
| ink on ground / surface / raised | 15.57 / 14.46 / 13.11:1 |
| muted on ground / surface / raised | 8.20 / 7.62 / 6.90:1 |
| faint on ground / surface / raised | 5.74 / 5.33 / 4.84:1 |
| accent on ground / surface | 9.14 / 8.49:1 |
| accent on accent tint (tags, booked slot) | 6.84:1 |
| on-ink on ink / ink-hover (primary button) | 15.57 / 12.27:1 |
| field-border on surface / raised (non-text, 3:1) | 3.82 / 3.46:1 |
| caption chip, ink on 90% scrim over a white photo (worst case) | 11.99:1 |
| muted on floating cards over photographs (opaque surface) | 7.62:1 |

## Adaptation boundaries

Safe to change: the brand, the practice names, the call scripts (`CALLS`), the diary (`TAKEN`), the weekly numbers (`WEEK`, `OUTCOMES`, keep them adding up), urgent words, prices, the accent hue (keep it warm and at least 4.5:1 on surface), and the photographs.

Keep: the near-black tinted ground, one family at 400 to 500, the accent reserved for moments that matter, product interface over photography in the hero, and working interface in the bento rather than screenshots.

This is one landing page. Sign-up, the dashboard and the help centre are not included; the bento cells show their visual language.
