---
version: alpha
name: "Il-Bejt"
description: "Forum for people who grow on roofs, balconies, field plots and greenhouses in Malta. A dense thread table with a photograph per row, and the reply that worked shown under the title. Limestone ground, one leaf green, serif posts."
colors:
  ground: "#F7F1E3"
  on-ground: "#1B1A15"
  card: "#FFFDF7"
  on-card: "#1B1A15"
  stone: "#EFE7D3"
  on-stone: "#1B1A15"
  muted: "#5C584C"
  on-muted: "#FFFDF7"
  line: "#E3DAC2"
  edge: "#8A826C"
  accent: "#2F6B2A"
  on-accent: "#FFFFFF"
  accent-deep: "#245420"
  on-accent-deep: "#FFFFFF"
  worked: "#E9EFDA"
  on-worked: "#1B1A15"
  danger: "#9A2A1B"
  on-danger: "#FFFFFF"
typography:
  h1:
    fontFamily: "Ancizar Serif, Georgia, Times New Roman, serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  h2:
    fontFamily: "Ancizar Serif, Georgia, Times New Roman, serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.55
  thread-title:
    fontFamily: "Ancizar Serif, Georgia, Times New Roman, serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.25
  post:
    fontFamily: "Ancizar Serif, Georgia, Times New Roman, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
  quote:
    fontFamily: "Ancizar Serif, Georgia, Times New Roman, serif"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Cairo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
    fontVariantNumeric: "tabular-nums lining-nums"
  meta:
    fontFamily: "Cairo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Cairo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.55
rounded:
  photo: 6px
  control: 8px
  sheet: 10px
  pill: 999px
spacing:
  page-side: "clamp(16px, 5vw, 72px)"
  row-y: 10px
  row-x: 16px
  post: 20px
  column-gap: 36px
layout:
  maxWidth: 1440px
  header: 64px
  aside: 288px
  replies-column: 88px
  last-reply-column: 184px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 40px
  button-quiet:
    backgroundColor: transparent
    textColor: "{colors.accent}"
    rounded: "{rounded.control}"
    height: 32px
  place-cell:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-card}"
  thread-row:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-card}"
    photo: 64px
  answer-line:
    backgroundColor: "{colors.worked}"
    textColor: "{colors.on-worked}"
    rounded: "{rounded.photo}"
  avatar:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.on-stone}"
    size: 32px
---

## Intent

Il-Bejt ("the roof" in Maltese) is where someone with a yellowing lemon asks people who grow in the
same sun, wind and hard water. The forum is the familiar one: places, a thread table, a thread, a
new post. The one decision of its own is that **the reply the asker marked shows under the title in
the list**, so a reader often has the answer without opening the thread.

The site never gives growing advice. Every claim is one member writing about their own pots.

## Colour

Limestone ground (the material of Maltese roofs), near-white sheets for anything you read, dark
ink, one accent, a leaf green. Green means two things only: an action, and an answer that worked. Light only.

Measured with the skill's `contrast.mjs` (floor 4.5):

| Pair | Ratio |
|---|---|
| ink `#1B1A15` on ground | 15.47 |
| ink on card `#FFFDF7` | 17.13 |
| muted `#5C584C` on ground | 6.31 |
| muted on card | 6.99 |
| muted on stone `#EFE7D3` | 5.77 |
| green `#2F6B2A` on ground | 5.72 |
| green on worked `#E9EFDA` | 5.47 |
| muted on worked | 6.03 |
| ink on worked | 14.79 |
| white on green | 6.45 |

`edge` `#8A826C` is the border of inputs and the segmented control (3:1 floor for control edges);
`line` `#E3DAC2` only divides.

## Type

Ancizar Serif for titles and everything a member wrote; Cairo for the interface. Both load from one
Google Fonts link. Cairo sets every figure with tabular digits. Ancizar's bold digits are wider
than its regular ones, so no column of figures is set in it.

## Layout

- Header: wordmark, search, New post, your initials and where you grow.
- A strip of five cells, by where you grow: count of threads and who replied last.
- Two columns at 1440: the thread table (title column flexes, replies 88px, last reply 184px) and a
  288px side column (Waiting for you, Here now, Before you post).
- Threads with activity in the last 21 days are in the table with a photograph. Older ones are a
  plain list under it, "Older, and what worked".
- Thread page: opening post with photograph, "What worked" directly under it once marked, replies,
  reply box; side column with where it grows and other threads in the same place.

## Elevation and shape

Flat. Hairlines and one border per sheet; no shadows. Radius 6px photographs, 8px controls, 10px
sheets, pill tabs.

## Motion

One thing moves: a newly marked answer fades up 6px over 0.5s. Off under reduced motion.

## Imagery

Photographs are members' pictures of the trouble they name: yellow leaves, scale on a stem, black
aphids, a torn tunnel, a split tomato. Daylight, close or middle distance, the plant where it
stands. No beauty shots, no hands holding produce to camera, no people. Each file is used by one
thread. To replace them, shoot the problem first and the pot second, and keep the longest edge
under 1200px. Sources and licences are in `PHOTOS.md`.

## Components

See `components.html`: header, places strip, thread rows (asked, solved, no reply), a reply before
and after marking, "What worked", waiting card, here now, new post fields with errors, empty state.

Behaviour worth keeping:
- Only the person who asked sees "This worked", only on other people's replies, one per thread.
  "Unmark" takes it back.
- A new post needs a title, a place, a photograph and a description; each missing one says so
  under its own field.
- Counts, last reply and "ago" come from one data array and a fixed moment (Thursday 10 December
  2026, 17:40). "Here now" is whoever was seen in the last 20 minutes.
- Nothing is stored; a reload returns to the start.

## Responsive

Below 1080px the side column folds: "Waiting for you" goes above the threads, the rest below. Below
760px each row is photograph plus text, with replies and last reply as one line under the title, and
the places strip becomes a 2 by 2 grid under "All places".

## Accessibility

Skip link, landmarks, one visible `h1` per view, a real table with column headers, focus moved to
the thread title on navigation and to "What worked" after marking, a status region announces
marking and posting, errors sit beside their field with `aria-invalid`. Initials are decorative;
the name is always written beside them.

## Do and don't

- Do show the marked reply's own words under the title. Don't replace it with a "Solved" tag.
- Do write growing notes as one member's experience. Don't let the site state them.
- Don't add up and down arrows, scores, ranks or badges.
- Don't use avatar photographs or leaf clip art.
- Don't add a welcome banner above the threads.
