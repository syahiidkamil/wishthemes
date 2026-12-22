---
version: alpha
name: "Registrar Mail / Enclosure"
description: "Three-pane mail app for a museum registrar in Antwerp. White ground, one warm panel, ink, one red (#A3241C), Mada. Over each thread a shelf lists every attachment by document, with its versions, the latest marked, and who still holds an older one."

colors:
  ground: "#FFFFFF"
  on-ground: "#1A1918"
  panel: "#F5F4F2"
  on-panel: "#1A1918"
  selected: "#EEECE8"
  on-selected: "#1A1918"
  ink: "#1A1918"
  on-ink: "#FFFFFF"
  muted: "#5E5B57"
  line: "#E6E3DF"
  edge: "#8A867F"
  accent: "#A3241C"
  on-accent: "#FFFFFF"
  accent-deep: "#861C16"
  accent-soft: "#FBEDEB"
  on-accent-soft: "#A3241C"
  warn: "#6E4500"
  warn-bg: "#FFF3D6"
  on-warn-bg: "#6E4500"
  changed: "#FFF0A8"
  on-changed: "#1A1918"

typography:
  h2:
    fontFamily: "Mada, system-ui, -apple-system, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.012em
  list-title:
    fontFamily: "Mada, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.005em
  brand:
    fontFamily: "Mada, system-ui, -apple-system, sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.01em
  message:
    fontFamily: "Mada, system-ui, -apple-system, sans-serif"
    fontSize: 15.5px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  body:
    fontFamily: "Mada, system-ui, -apple-system, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  meta:
    fontFamily: "Mada, system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"

rounded:
  sm: 4px
  md: 6px
  lg: 10px
  dialog: 12px
  avatar: 50%

spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 28px

layout:
  columns: "224px 360px minmax(0,1fr)"
  columns-laptop: "204px 320px (below 1400px), 204px 310px (below 1200px)"
  drawer-below: 940px
  single-pane-below: 720px
  reading-column: 920px
  toolbar-height: 53px
  shelf-row-min-height: 42px

components:
  button:
    height: 34px
    rounded: "{rounded.md}"
    border: "1px solid {colors.line}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  list-row-selected:
    backgroundColor: "{colors.selected}"
  version-chip:
    height: 28px
    rounded: "{rounded.md}"
    border: "1px solid {colors.line}"
  version-chip-latest:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
    border: "1px solid {colors.accent}"
  warning:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.on-warn-bg}"
---

# Enclosure

## Intent

A registrar's day is mail with papers enclosed: condition reports, packing lists, certificates, carnets.
The papers change while the thread runs, and the costly mistake is sending or reading an old one. Enclosure
is an ordinary three-pane mail client with one departure: a shelf between the subject and the messages that
lists every attachment of the thread by document, with its versions by date, the latest marked, and the
people who still hold an older one.

The demo moment is Thursday 17 December 2026, 09:05, at Prentenhuis Wilgenhoek in Antwerp. Three prints
leave for Lyon on 7 January. The courier asks for the latest condition report; the one they have is from
10 December and the conservator updated it last night. The people, museums, firms and artworks are
invented.

## Colour

White ground, one warm panel for the folder column and table heads, ink for text, muted grey for
secondary text. Red is spent on four things: the unread dot, the latest version when there is an older
one, the New and Draft marks, and the one primary button (Write, Send). Amber is used only when something
is behind: a person holding an old version, or an old version being attached. Yellow marks what changed
inside a document. Labels have no colours of their own.

Measured with the project contrast script:

| Pair | Ratio |
|---|---|
| Ink on white / panel / selected | 17.6 / 16.0 / 14.9 |
| Muted on white / panel / selected | 6.8 / 6.1 / 5.7 |
| Red on white / panel / selected | 7.4 / 6.8 / 6.3 |
| Red on accent-soft | 6.5 |
| White on red / accent-deep | 7.4 / 9.6 |
| Warn on warn-bg / white | 7.6 / 8.4 |
| Ink on warn-bg / changed | 15.9 / 15.3 |
| White on ink | 17.6 |
| Control edge on white (inputs) | 3.6 |

## Type

Mada for everything, weights 400, 500, 600 and 700. Its digits are tabular as served; the bold digits are
a little wider than the regular ones, so numbers that sit in a column are set in the regular weight.

## Layout

Three columns, each scrolling on its own: folders and labels, the conversation list, the reading pane. The
reading pane has a toolbar with single-key actions, then the subject, labels, loan facts and participants,
then the shelf, then the messages. Older messages fold to one line; long threads hide the middle ones
behind a count. The composer opens under the last message. A new message takes the whole reading pane.

## Elevation, shape, motion

Flat, with 1px hairlines. Only things that float carry a shadow: the attach picker, the toast, the preview
and the composer. Radius 6px on controls, 10px on the shelf and composer, round for initials. The only
motion is the folder drawer sliding in on small screens, and it stops under reduced motion.

## Imagery

No photographs, no illustrations, no faces. People are initials: ink circles for the museum's own staff,
grey for outside firms. Attachment miniatures and the preview pages are drawn in HTML and SVG from the
same rows of data, so a miniature shows which lines changed. To use real files, replace `miniPage()` with
a thumbnail service and `showPreview()` with a PDF viewer, and keep the changed-line marking only where
you have a real comparison.

## Components

- Folder and label rows: icon, name, unread count at the right. Active row is white with a hairline.
- Going out: each loan with its date and days left, computed. A click filters the list to that loan.
- Conversation row: unread dot, senders newest first with a count, time, subject, one line of the last
  message, the newest document with its version, and how many more documents there are.
- Shelf row: miniature, document name with pages and size, version chips oldest to newest, who is behind,
  preview and attach.
- Version chip: number and date. Red with "latest" only when an older version exists. Dashed when that
  version was sent in another thread.
- Message attachment: miniature, name, "v3, latest" or "v2, superseded by v3".
- Composer: To, Cc, subject, text, attachment chips with a version menu, warning, Send, attach picker,
  Discard. An older version turns the chip amber and renames the button, for example "Send v2 anyway".
- Preview: one page of the document under the letterhead of whoever issued it, with version switch, what
  changed, and Attach to reply.

## Behaviour and data rules

One array of messages. Threads, unread counts, label counts, flags, sent, drafts and the shelf are derived
from it. A document's versions are its distinct files within a loan, ordered by the file's date, and the
numbers come from that order. "Who holds which version" is derived from the recipients of the messages
that carried each file. Days left, weekdays, the insured total and the quote total are computed. A date
outside the current year prints its year, so last year's schedule never reads as tomorrow's.
`window.enclosureCheck()` in the console runs these checks.

Keys: j and k move, o opens, u goes back, e archives, r replies, a replies to all, f forwards, c writes,
s flags, Shift U marks unread, / searches, z undoes, Cmd or Ctrl with Enter sends, Space previews a
focused version, ? lists them, Esc closes and keeps the draft.

## Responsive behaviour

Below 1400px the side columns narrow. Below 1200px toolbar actions become icons. Below 940px folders and
labels move into a drawer and the list header gets a Write button. Below 720px one pane shows at a time,
the page scrolls as a whole, and the shelf rows stack: name, then versions, then who is behind.

## Accessibility

Skip link, one `h1`, landmarks for folders, list and message. Every action is a real button with a
visible focus ring. Unread rows say "Unread" to screen readers, not only by colour and weight. The stale
warning and form errors are announced. The preview and shortcut list are native dialogs.

## Do

- Keep the shelf above the messages and let it say who is behind, by name.
- Keep the mail habits: same keys as widely used clients, reply under the thread.
- Derive every count and version from the messages.

## Don't

- Do not mark a single version in red; there is nothing to confuse it with.
- Do not colour labels or add summary chips, smart replies or face avatars.
- Do not add a fourth pane for files; the shelf belongs to the thread.
