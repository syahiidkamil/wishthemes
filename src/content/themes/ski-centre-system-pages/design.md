---
version: alpha
name: "Smrečje ski centre"
description: "Five system pages of an invented Slovenian ski centre (page not found, payment problem, sales closed, thank you, offline), each one screen, each carrying the day's lift report."
colors:
  ground: "#FFFFFF"
  on-ground: "#151515"
  ink: "#151515"
  on-ink: "#FFFFFF"
  muted: "#5C5A55"
  line: "#E4E1DA"
  control: "#807C73"
  amber: "#F2B705"
  on-amber: "#151515"
  amber-hover: "#DCA600"
  on-amber-hover: "#151515"
  amber-ink: "#735400"
  amber-edge: "#9A7400"
typography:
  family: "Mukta, system-ui, -apple-system, sans-serif"
  body: { fontFamily: "Mukta, system-ui, -apple-system, sans-serif", size: "18px", weight: 400, lineHeight: 1.55 }
  h1: { fontFamily: "Mukta, system-ui, -apple-system, sans-serif", size: "clamp(34px, 3.8vw, 52px)", weight: 600, lineHeight: 1.08, letterSpacing: "-0.01em" }
  h2: { fontFamily: "Mukta, system-ui, -apple-system, sans-serif", size: "20px", weight: 600, lineHeight: 1.3 }
  label: { fontFamily: "Mukta, system-ui, -apple-system, sans-serif", size: "15px", weight: 600, lineHeight: 1.3 }
  small: { fontFamily: "Mukta, system-ui, -apple-system, sans-serif", size: "14px", weight: 400, lineHeight: 1.45 }
  code: { fontFamily: "Mukta, system-ui, -apple-system, sans-serif", size: "clamp(36px, 3.6vw, 44px)", weight: 500, letterSpacing: "0.06em" }
rounded:
  key: "5px"
  control: "8px"
  pass: "14px"
spacing:
  page-margin: "max(24px, calc((100vw - 1296px) / 2))"
  pane-top: "clamp(48px, 10vh, 96px)"
  row: "10px 14px"
layout:
  content: "1296px"
  columns: "1fr 1fr, one column under 960px"
  header: "76px"
  preview-bar: "52px"
  message-column: "560px"
components:
  conditions-strip: "report stamp, seven 28px lift keys, lifts, km and snow depth"
  lift-key: "open is amber with a darker edge; closed is white with a dashed edge"
  way-back: "details row with today's value on the right, opening in place"
  trace: "vertical steps: done, stopped here, not reached, then what left the card"
  notify: "email field with empty, invalid and sent messages"
  pass: "amber top band, code in large type, validity, price and tax rows; compact form offline"
  preview-bar: "switches between the five states; remove it when each state has its own address"
---

## Intent

Nobody browses these pages. A visitor lands on one because something happened: a link rotted, a
payment broke, the shop is shut, the money left, the signal is gone. Each page answers the one
question of that moment in its headline, then offers the next step with real values beside it. There
are no jokes, mascots or apologies.

The anatomy comes from real system pages: GOV.UK's patterns for page not found, service problem,
service unavailable and confirmation; the split screen of the Tailwind Plus Salient missing page; the
lifts, kilometres and snow strip that ski centres carry in their headers (Vogel, Krvavec). The one
decision of its own: that strip, drawn as seven lettered lift keys with the time it was fetched, stays
on every page, errors included.

## Colour

White ground, near black ink, one amber. Amber is a fill with ink on it (10:1) and never text; amber
text is `#735400` (7:1). Muted text is 6.9:1. The open lift key has a `#9A7400` edge (4.3:1) and the
closed one a dashed `#807C73` edge (4.2:1), so state does not rest on colour.

| Pair | Ratio |
|---|---|
| ink on ground | 18.3 |
| muted on ground | 6.9 |
| amber-ink on ground | 7.0 |
| ink on amber | 10.0 |
| ink on amber-hover | 8.3 |
| control edge on ground | 4.2 |
| amber-edge on ground | 4.3 |

## Type

Mukta only, 400 to 700. Figures are tabular as served. Bold digits are 3% wider than regular ones, so
money in columns and totals stays in the regular weight. Check any replacement family for č, š and ž.

## Layout

A header, two equal columns and a preview bar fill one screen at 1440 by 900. The left column holds
the message and is top aligned, so headlines do not jump between states. The right column holds the
thing itself: a photograph (not found, sales closed), the payment trace, the pass, or the saved lift
status. A page that grows (rows opened, the share panel) scrolls; the photograph keeps one screen's
height and stays put.

## Elevation and shape

No shadows. Hairlines divide, a 14px radius marks the pass, 8px the controls.

## Motion

None.

## Imagery

Two photographs, both real, credited in `PHOTOS.md`: a sunny piste with a chairlift for the missing
page and an empty frosted lift in fog for the closed one. To replace them: daylight, a working lift,
people no larger than a fingertip, no logos or signs; then the same lift with nobody on it. The
offline page ships no photograph on purpose, because a phone with no signal would not have cached it.

## Data

One `DATA` object in the page holds the lifts, their runs in metres, three lift reports, the pass,
the prices and the bus times. The strip, the tables, the counts, the reopening time and the wait are
computed from it. Runs sum to 18 km. Each state has a fixed clock so the story stays coherent: the
payment fails on Friday at 21:12 and succeeds at 21:14. Replace those clocks with the real time.

## Components

`components.html` shows every part with its states, including a second payment trace (charged, then
refunded) for the case the page itself does not show.

## Making it real

The offline claim needs a service worker that caches the thank-you and offline pages and the last
lift report; the theme does not include one. The retry uses `navigator.onLine` and a `HEAD` request
with a four second limit. Give each state its own address and drop the preview bar. A scannable code
may replace the text code only if your gates read it.

## Responsive

Under 960px there is one column: photograph states show the picture first as a 200px band, the others
show the message first. On the thank-you page the pass moves up to just under the headline. The strip
wraps under the name with all seven keys on one line at 360px. Lift rows stack their status.

## Accessibility

One visible `h1` per state, focused on change; the title changes with it. The skip link moves focus
without touching the address. Lift keys carry a spoken label, finished steps say so in text, form and
retry results are announced. The preview bar does not cover focused controls.

## Do and don't

- Do say what happened to the money or the pass in the headline.
- Do stamp anything that can go out of date with the time it was fetched.
- Do keep the saved pass on screen whatever the retry finds.
- Don't put the pass code in a message that is shared.
- Don't draw a mascot, a progress bar that measures nothing, or a code that no gate reads.
- Don't use amber for text.
