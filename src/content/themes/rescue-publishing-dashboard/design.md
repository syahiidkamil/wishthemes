---
version: alpha
name: "Rescue Publishing Dashboard / Soft Release"
description: "Publishing dashboard for an invented sloth rescue in Panama. A photograph library with clearance flags across the top, a week of photo cards under it, and a vet who approves each post. Farro on pale leaf, one lime accent."

colors:
  ground: "#F5F8EF"
  on-ground: "#151A12"
  surface: "#FFFFFF"
  on-surface: "#151A12"
  sunk: "#ECF1E2"
  on-sunk: "#151A12"
  ink: "#151A12"
  on-ink: "#FFFFFF"
  muted: "#525C48"
  line: "#DCE4D0"
  line-input: "#7E8A70"
  accent: "#C7EB4B"
  on-accent: "#151A12"
  accent-text: "#456100"
  ok-bg: "#E6F5B8"
  on-ok-bg: "#35490A"
  wait-bg: "#FCEFC7"
  on-wait-bg: "#6E4A00"
  hold-bg: "#FBE9E5"
  on-hold-bg: "#8A2415"
  hold: "#8A2415"
  on-hold: "#FFFFFF"

typography:
  h1:
    fontFamily: "Farro, Avenir Next, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  h2:
    fontFamily: "Farro, Avenir Next, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 700
  body:
    fontFamily: "Farro, Avenir Next, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  caption:
    fontFamily: "Farro, Avenir Next, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.35
  meta:
    fontFamily: "Farro, Avenir Next, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 500

rounded:
  s: 6px
  card: 8px
  panel: 10px
  dialog: 14px

spacing:
  base: 4px
  gap: 8px
  column-gap: 16px
  page: 20px

layout:
  header: 56px
  side-panel: 340px
  side-panel-laptop: 290px
  tile: 126px
  tile-photo: 96px
  card-photo: 88px

components:
  photo-tile: "126px wide, photograph 96px high; a lime tick when cleared, a worded flag when vet to see or held"
  post-card: "photograph, time, channel, two lines of caption, one status"
  queue-item: "58px photograph, time, channel, caption, time left; Approve and Send back for the vet only"
  editor: "photograph and keeper's note, caption with a channel limit, stop message, day, time and channel, preview"
  status: "draft, sent back, stopped, waiting for vet, scheduled, sent"
---

# Soft Release

## Intent

Two people run the channels of a sloth rescue, and a vet must say yes before anything goes out. The job on the screen is filling a holiday week with photographs that are safe to publish. So the photograph comes first, the week second, and there are no follower figures at all.

The one distinctive decision is that clearance travels with the photograph. A photograph is cleared, waiting for the vet's eye, or held for a stated reason, and a held one cannot be added. The words are checked too: a caption that names a release site, or gives map coordinates, is stopped with the reason and cannot be sent.

## Colour

Pale leaf ground, white working surfaces, near black ink with an olive muted tone. Lime (`#C7EB4B`) is a fill, always with ink on it: the primary button, the active view, the underline on today, the cleared tick. Lime as text is `#456100`. Amber means a person is waiting, dark red means stopped or held. Every text pair measures 6.1:1 or better; input borders measure 3.4:1 or better.

## Type

Farro alone, in 400, 500 and 700. Its digits are proportional by default, so `tabular-nums` is set on the body. Its bold digits are narrower than its regular ones, so keep totals in the regular weight.

## Layout

A 56px header, then the library strip across the full width, then seven day columns beside a 340px panel. The panel holds the vet queue, and becomes the post editor when a post is opened. Days are stacks of cards in time order, not an hour grid: a rescue posts two or three times a day and a grid would be mostly empty.

## Elevation and shape

Flat. Hairline borders, no card shadows. Radii of 8px on cards and 10px on panels. The only floating things are the photograph dialog, the toast and, on narrow screens, the editor drawer.

## Motion

A tile's photograph grows slightly on hover and the strip scrolls smoothly. Both stop under `prefers-reduced-motion`.

## Imagery

Thirteen openly licensed photographs of sloths, a tamandua, a kinkajou and a porcupine, from Wikimedia Commons; see `PHOTOS.md`. None shows a human face. No images were generated.

The shot list, if you replace them: the animal filling a good part of the frame, in daylight, at its own level, no flash; one arrival photograph taken where the animal was found; one picture that should be held because a person is handling the animal; one that should be held because the place can be recognised. Crops are steered per photograph with `focus` in the `PHOTOS` array (an `object-position` value), so a portrait image keeps its face in a wide card.

## Components

The states are on one sheet in `components.html`. The data is one `posts` array and one `PHOTOS` array; every count, the summary line, the queue and both full views are rendered from them.

Rules the page keeps: drafts plus waiting plus scheduled equals posts; every card's photograph is in the library; a scheduled post uses a cleared photograph; changing an approved caption sends it back to the vet; approving a post clears its photograph; the past cannot be written to. A scheduled post whose time has passed shows as sent.

## Responsive behaviour

From 1181px to 1399px the panel narrows and cards show the channel icon without its words. At 1180px and below the week becomes a list by day, the queue moves under it and the editor is a drawer that makes the page behind it inert. Below 900px the views move to a second header row.

## Accessibility

Dragging is never the only way: every photograph opens a dialog with day, time and channel. Status is always words or a labelled tile, not colour alone. The editor takes focus when it opens, Escape closes it, and the stop message is announced.

## Do and don't

- Do keep the photograph as the largest thing on a card.
- Do give every held photograph a reason a person can act on.
- Don't let the person who writes also approve.
- Don't add engagement charts, platform logos or a button that writes captions.
- Don't name a release site anywhere a caption can reach the public.
