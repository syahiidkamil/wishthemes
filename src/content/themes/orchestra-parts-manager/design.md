---
version: alpha
name: "Orchestra Parts Manager / Fourth Desk"
description: "A parts library for an orchestra librarian, shown with Kanaker Sinfonietta of Yerevan: a folder tree of season, programme and work, a table of parts by desk with versions and who opened them, and the page of music with pencilled bowings beside it. Off-white ground, plum accent, Istok Web."

colors:
  ground: "#FBFAFC"
  on-ground: "#17141A"
  surface: "#FFFFFF"
  on-surface: "#17141A"
  side: "#F3F0F5"
  on-side: "#17141A"
  ink: "#17141A"
  on-ink: "#FFFFFF"
  muted: "#5D5763"
  line: "#E5E1E9"
  line-strong: "#87808F"
  plum: "#7B1F55"
  on-plum: "#FFFFFF"
  plum-dark: "#641845"
  on-plum-dark: "#FFFFFF"
  tint: "#F6EBF1"
  on-tint: "#17141A"
  tint-strong: "#EFDDE7"
  on-tint-strong: "#641845"
  pencil: "#3D3A46"

typography:
  h1:
    fontFamily: "Istok Web, Segoe UI, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 29px
  h2:
    fontFamily: "Istok Web, Segoe UI, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
  body:
    fontFamily: "Istok Web, Segoe UI, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  table-head:
    fontFamily: "Istok Web, Segoe UI, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  meta:
    fontFamily: "Istok Web, Segoe UI, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
  pencil:
    fontFamily: "Istok Web, sans-serif"
    fontSize: 32px
    fontWeight: 400
    fontStyle: italic

rounded:
  control: 7px
  panel: 10px
  dialog: 14px

spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 20px

layout:
  top-bar: 56px
  tree: 240px
  preview: 468px
  row: 37px
  breakpoints:
    wide: 1366px
    medium: 1240px
    sheet: 960px
    phone: 720px

components:
  button-primary:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.on-plum}"
    rounded: "{rounded.control}"
    height: 34px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    height: 34px
  tree-item-selected:
    backgroundColor: "{colors.tint-strong}"
    textColor: "{colors.plum-dark}"
  part-row-selected:
    backgroundColor: "{colors.tint-strong}"
    textColor: "{colors.ink}"
  version-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  notice:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-tint}"
    rounded: "{rounded.panel}"
---

# Fourth Desk

## Intent

The person at this screen is the librarian of a chamber orchestra, on Friday 11 December at 10:00,
eight days before a concert. The leader changed the bowings in Violin I at last night's rehearsal.
The job is to put the new part on the stands of six players, and to know who has seen the old one.

The anatomy is a file manager, because that is what a music library is: folders on the left
(season, programme, work), the files in the middle (one part per string desk, one per wind player),
and the file itself on the right. The one thing that differs from a general file manager is that a
part is owned by the people who play it, so every row answers "which version, sent when, opened by
whom".

## Colour

One accent, plum `#7B1F55`, used for the action that moves a part to players (upload, send), for
the selected folder and row, for the opened dots and for marks that changed between two versions.
Everything else is ink, one muted grey-violet and three near-white grounds. Status is never carried
by colour alone: opened dots come with "1 of 2", superseded versions are struck through and say so.

| Pair | Ratio |
|---|---|
| Ink on ground | 17.53 |
| Muted on ground | 6.71 |
| Muted on side | 6.18 |
| Muted on the selected row | 5.37 |
| Plum dark on selected tree item | 9.19 |
| White on plum | 9.68 |
| Plum pencil on the page | 9.68 |
| Input edge on white | 3.81 |

## Type

Istok Web in 400 and 700, nothing else. It is a humanist sans with plain, open figures that are
tabular as served. Its bold digits are wider than its regular ones, so counts and dates stay in the
regular weight and bold is kept for names and headings.

## Layout

A 56px top bar, then three columns that scroll on their own: tree 240px, table, page preview 468px.
The table holds all fifteen parts of a classical symphony at 1440 by 900 with no scroll, at 37px a
row. Group rows separate the strings (one part a desk) from the winds (shared stave, both players). The
folder column also holds two things a librarian asks for all week: who has not opened their part,
and the next rehearsal.

## Elevation

Flat. Hairlines separate the columns and rows. Only three things float: the dialogs, the activity
popover and the sheet of paper, which has a 1px shadow so it reads as paper.

## Shape

7px on controls, 10px on panels and notices, 14px on dialogs. Avatars and opened dots are round.

## Motion

Only the phone drawer (200ms) and the toast (200ms) move. Both stop under reduced motion.

## Imagery

The music is real engraving, not drawing. All six part pages are cut from one public-domain score
page of Mozart's Symphony No. 29 (K. 201), first movement, bars 1 to 21 to the page: each stave was
lifted out, re-flowed to three bars a line and saved as a grayscale WebP of 1000 by 1550. See
`PHOTOS.md`.

The pencil marks are an SVG layer over the page, in the page's own coordinates: down bow, up bow, a
comma for a lift, a few words in italic, bar numbers and "V.S." at the foot. Strokes lean slightly,
each the same on every load.

To replace the music: keep the 1000 by 1550 page, export your part to it, and move the note
positions in the `BARS` object of `index.html`. Use only editions that are in the public domain or
that the orchestra has the right to scan.

The two wind pages come from a score, so each carries both oboes or both horns on one stave, as many
editions print a pair of parts.

## Components

- **Tree node.** Folder with chevron, or a work with its part count. The selected node is tinted.
- **Part row.** Instrument and desk, initials of the players, version, who bowed it, date sent,
  opened dots with the count. The row is the button; arrow keys move between rows.
- **Version switch.** One button per version. Superseded ones are struck through and the page
  carries a dark line saying what replaced it.
- **New version dialog.** Section, file, a note the players see, who opened the old version with
  times, and one sentence that says exactly who receives it. Send stays off until there is a file.
- **Share dialog.** Who sees what, and a link for a deputy that stops working after the concert.
- **Page preview.** Zoom, versions, and "Mark changes" which tints the changed bars.

## Responsive behaviour

Below 1366px the avatars leave the table. Below 1240px the columns tighten and dates drop the
weekday. Below 960px the tree becomes a drawer and the page preview a full screen sheet opened by
tapping a part. Below 720px the table rows stack into two lines.

## Accessibility

One `h1`, landmarks for navigation, main and the preview, a skip link, visible focus in plum,
native dialogs, live toast, and text equivalents for dots and avatars. The page image has an
`alt` that names the part, and the changed bars are also listed in words under it.

## Do and don't

Do keep one part per desk for strings. Do say who will receive a version before it is sent. Do keep
old versions, marked as superseded.

Don't add a storage meter, red file-type icons, a cloud upload drawing, a treble clef as decoration
or a second accent. Don't show a part to a section that does not play it.
