# Tabs

A set of tabs that switches between related panels in the same place. One tab is selected, its panel is
shown, and the others are hidden. It scrolls sideways when the row is too long, stands upright as a vertical
list, and takes the arrow keys the way the WAI-ARIA tabs pattern asks.

**Use it** when the panels are peers (an account's overview, invoices and settings), people look at one at a
time, and the labels are short nouns.

**Do not use it** when:

- The choices change the page's address or load a new page. Those are links; use a navigation list, not tabs.
- Someone must complete the panels in order. That is a stepper.
- The panels are long documents people read straight through, or there are only two of them. Headings, or a
  segmented control, read better.
- You want to show and hide one block. That is a disclosure.

## Behaviour

Pattern: WAI-ARIA Authoring Practices, Tabs. Automatic activation by default, manual activation with
`data-activation="manual"`.

What must work:

- `role="tablist"` containing `role="tab"` buttons, each with `aria-selected` and `aria-controls`; each panel
  is `role="tabpanel"` with `aria-labelledby` pointing back to its tab.
- Roving tabindex: only the selected tab is a Tab stop. Left and Right (Up and Down when vertical) move focus
  and wrap at the ends; Home and End jump to the first and last. In automatic mode focus also selects; in
  manual mode Enter or Space selects.
- The keys and `aria-orientation` follow what is drawn, not what was asked for. A vertical set that turns into
  a row under 560px reports `horizontal` and takes Left and Right; widening it puts Up and Down back.
- Two looks, one behaviour: the underline (default) and the pill (`data-variant="pill"`). Same markup, same
  keys, same narrow rules; only the selected tab and the row's rule differ.
- Disabled tabs are skipped by the arrow keys and cannot be clicked.
- A panel with nothing focusable inside is a Tab stop itself, so keyboard users can reach and scroll it.
- A row too wide for its container scrolls sideways, shows arrow buttons for pointer users, and brings the
  focused tab into view.
- Counts inside a tab, a disabled tab, a vertical layout that becomes a row below 560px, 44px targets at
  narrow widths, right-to-left arrow keys.
- A `wt-tabs:change` event, and a way for the host to tell the component that a panel's content changed.

## Anatomy

```
.wt-tabs[data-wt-tabs]                    root, container for the 560px query
│   data-orientation="vertical"           optional
│   data-activation="manual"              optional
│   data-variant="pill"                    optional; the underline look if left off
└─ .wt-tabs__layout                       grid in the vertical layout
   ├─ .wt-tabs__bar
   │  ├─ button.wt-tabs__more--start       pointer-only scroll button (aria-hidden, tabindex -1)
   │  ├─ .wt-tabs__list[role=tablist]      scrolls; carries the rule under the tabs
   │  │  └─ button.wt-tabs__tab[role=tab]
   │  │     ├─ span.wt-tabs__label         the name, bold width reserved
   │  │     └─ span.wt-tabs__count        optional
   │  └─ button.wt-tabs__more--end
   └─ .wt-tabs__panels
      └─ .wt-tabs__panel[role=tabpanel]   one per tab, same order
```

Tabs and panels are paired by position, so there are no ids to write: the script gives every tab and panel an
id and sets `aria-controls`, `aria-labelledby`, `aria-selected`, `tabindex` and `hidden`. Mark the starting tab
with `aria-selected="true"` (the first enabled tab otherwise).

## States

| State | What shows | How to reach it |
|---|---|---|
| Selected | Bold label in `--wt-text`, a 2px accent bar under it (at the trailing edge when vertical) | Click, arrow key, `select()` |
| Hover | Surface tint, label in `--wt-text` | Pointer over an unselected tab |
| Focus | 2px `--wt-focus` ring drawn inside the tab | Keyboard focus |
| Disabled | Label in `--wt-border-strong`, `cursor: not-allowed`, skipped by arrows | `disabled` on the tab |
| With a count | A small tinted figure after the label | `.wt-tabs__count` |
| Overflowing | Row scrolls; a chevron button appears at each clipped end | Row wider than the container |
| Vertical | List on the left, 9 to 13rem wide | `data-orientation="vertical"` |
| Pill, selected | A filled pill: `--wt-on-accent` text on `--wt-accent`, bold label, no underline, no rule under the row; a count chip turns `--wt-bg` | `data-variant="pill"` |
| Pill, focus | The 2px ring sits 2px outside the pill, in the room the row's padding leaves | Keyboard focus |
| Pill, vertical | Rounded rectangles (6px) instead of full pills | `data-variant="pill"` with `data-orientation="vertical"` |
| Narrow | 44px tabs; the vertical set becomes a scrolling row, and its arrow keys become Left and Right | Container under 560px |
| Panel loading, empty, error | Host's choice; the specimen shows a skeleton, a plain sentence and a message with Try again | The host sets `aria-busy` and replaces the panel's content |

## Tokens it reads

`--wt-bg` (the fade behind the scroll buttons, the count chip in a selected pill), `--wt-surface-2` (hover
tint, count chip), `--wt-text`, `--wt-muted` (unselected labels, counts), `--wt-border` (the rule under the
row, hovered count chip), `--wt-border-strong` (disabled labels), `--wt-accent` (the selected bar, the
selected pill), `--wt-on-accent` (text on the selected pill), `--wt-danger` (an error message in a panel, in
the specimen), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

It reads nothing else. `--wt-success` and `--wt-warning` are not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab | before the list | Focus lands on the selected tab (the one Tab stop of the list) |
| Tab | on a tab | Focus moves to the panel if it has nothing focusable, otherwise to the first thing inside it |
| Shift+Tab | in the panel | Back to the selected tab |
| Right / Left | horizontal list | Next / previous enabled tab, wrapping. Selects it (automatic) or only focuses it (manual). The keys swap under `dir="rtl"` |
| Down / Up | vertical list | Same, for the vertical layout. Left and Right do nothing there. When the vertical set is drawn as a row (container under 560px) this swaps: Left and Right work, Up and Down do nothing |
| Home / End | list | First / last enabled tab |
| Enter or Space | tab, manual mode | Selects the focused tab |

## Accessibility notes

- **Pattern.** WAI-ARIA tabs: `tablist`, `tab`, `tabpanel`, with `aria-selected`, `aria-controls` and
  `aria-labelledby`. The list takes a name (`aria-label` or `aria-labelledby`); the specimen names each set.
  `aria-orientation` is set to match what is drawn and is updated when the container crosses 560px.
- **One Tab stop.** The roving tabindex follows focus in manual mode and snaps back to the selected tab when
  focus leaves the list, so Tab always returns to the tab you chose.
- **Activation.** Automatic is the right default when showing a panel is instant. If a panel is slow or its
  content steals focus, use manual, so arrowing across the row does not start work.
- **Counts.** A count is plain text inside the tab, so the name reads "Invoices 4 open". Add visually hidden
  words (`.wt-tabs__sr`) when a bare number would be ambiguous.
- **Scroll buttons.** They are for pointers only: `aria-hidden`, `tabindex="-1"`. Keyboard users reach every
  tab with the arrows, and the focused tab is scrolled clear of the buttons.
- **Panels that load.** The component never loads or marks anything itself; your code does. Set
  `aria-busy="true"` on the panel, keep one empty `role="status"` node in it for good and set its text
  ("Loading activity.", then "Activity loaded." or the error) a moment after it exists; a live region speaks when its
  text changes, and a status node inserted already filled may not be read. Replace the rest of the panel's
  content when it arrives and leave that node where it is. If the panel gains a focusable control, call `wtTabs.refresh()` so the panel stops
  being a Tab stop. Focus: leave it on the tab while someone is still arrowing through the row, even if the
  load fails. If the control that held focus is the thing you replace (Try again), call `wtTabs.focusPanel()`
  so focus lands on the panel and not on the page, and move it to the new control only if the load fails
  again.
- **Targets.** Tabs are 40px high (36px for the pill); 44px in a container under 560px.
- **Contrast.** Unselected labels (`--wt-muted` on `--wt-bg`) are 6.0:1 in light and 7.5:1 in dark; on the
  hover tint (`--wt-surface-2`) 5.1:1 and 5.8:1. The selected bar (`--wt-accent` on `--wt-bg`) is 6.1:1 and
  8.1:1. A disabled label (`--wt-border-strong` on `--wt-bg`) is 3.75:1 and 4.15:1, which is more than a
  disabled control needs. Pill, measured on the rendered page: selected text on the pill 6.1:1 and 7.9:1, the
  selected pill against the page 6.1:1 and 8.1:1, the focus ring 6.1:1 and 8.1:1, a count in the selected pill
  (`--wt-text` on `--wt-bg`) 17.2:1 and 15.3:1, a count in an unselected pill 12.0:1 and 9.6:1. The selected
  pill is also bold, so it does not rely on colour alone.
- **Forced colours.** The selected bar takes `Highlight`, disabled labels `GrayText`; the selected pill takes
  `Highlight` with `HighlightText`.
- **Reduced motion.** `--wt-duration` drops to 0 (the bar appears without sliding) and the row scrolls
  without smoothing.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one `.wt-tabs` root.
   Keep tabs and panels in the same order. Drop the two scroll buttons if your row never overflows.
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-tabs]` on the page and keeps the instance on the root as `root.wtTabs`; nothing goes on `window`.
4. Define the Plain Stock tokens on `:root`, or map them to yours (`--wt-accent: var(--brand-600)`), and set
   `--wt-font: inherit` to take your typeface.
5. Put your content in the panels. The `.spec-*` classes belong to the specimen, not to the component.

The script attaches a small API to the root:

```js
const tabs = document.querySelector("#customer-tabs").wtTabs;
tabs.select(2);          // select by index and move focus; select(2, { focus: false }) to leave focus alone
tabs.selected;           // index of the selected tab
tabs.refresh();          // after replacing the selected panel's content
tabs.focusPanel();       // put focus on the selected panel, after replacing the control that held it
tabs.orientation();      // "vertical" or "horizontal": what is drawn right now
```

Event, bubbling from the root: `wt-tabs:change` with `detail.index`, `detail.tab` and `detail.panel`.

## Known limits

- The set of tabs is read once at start. Adding or removing tabs afterwards means building a new root.
- No closable tabs, no drag to reorder, no "more" menu for overflow: the row scrolls instead.
- No address syncing. To make a tab linkable, set the selection from `location.hash` at start and write it
  back in a `wt-tabs:change` handler.
- Hidden panels are `hidden`, not removed, so their content stays in the page and in the form submission.
- Vertical tabs always keep the list on the leading side; there is no right-hand variant.
- The overflow buttons and the stacked vertical layout use container queries (Chrome and Edge 105, Safari 16,
  Firefox 110).
