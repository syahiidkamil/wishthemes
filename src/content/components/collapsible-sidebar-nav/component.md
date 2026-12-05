# Collapsible sidebar nav

An application sidebar: a navigation landmark with top-level links, groups that open and close
(the WAI-ARIA disclosure pattern), a current page, badge counts, a collapse to an icon rail that
is remembered in `localStorage`, and an off-canvas modal drawer when the shell is narrower than
720px. Plain HTML, CSS and about 350 lines of vanilla JavaScript, with no dependencies and no web
requests.

**Use it** for the persistent navigation of an app with roughly 6 to 30 destinations, where people
move between sections all day: a back office, a dashboard, an admin tool.

**Do not use it** for a marketing site (a top bar with a few links is enough), for fewer than five
destinations (tabs or a top bar), for in-page section links (use a table of contents), or as an
application menu of commands. It holds links to places, not actions. A `role="menu"` widget is
the wrong pattern for site navigation, and this component deliberately does not use it.

## Anatomy

```
.sbn  (the shell: sidebar + your page; it measures its own width)
├── svg.sbn-sprite            icon symbols (Tabler, MIT), referenced with <use>
├── .sbn-panel                the sidebar; becomes role="dialog" while the drawer is open
│   ├── .sbn-head             workspace mark and name; close button (drawer only)
│   └── nav.sbn-nav           the landmark, aria-label="Main"
│       ├── .sbn-scroll       the scrolling list
│       │   └── ul.sbn-list
│       │       ├── li > a.sbn-item            icon, .sbn-label, optional .sbn-badge
│       │       └── li.sbn-group
│       │           ├── button.sbn-group-btn   aria-expanded, aria-controls
│       │           └── ul.sbn-sub             the group's links
│       └── .sbn-foot         pinned links and the collapse button
├── .sbn-scrim                the backdrop behind the drawer
├── .sbn-main                 your page; keeps button.sbn-menu, which opens the drawer
└── .sbn-tip                  one tooltip per shell, created by the script
```

## States

| State | How it is set | What changes |
|---|---|---|
| Expanded | `data-collapsed="false"` (default) | 256px panel, icons and labels |
| Collapsed to icons (rail) | collapse button, or `data-collapsed="true"` | 60px panel. Labels are visually hidden but still the accessible names. Group children show their own icons. Badges sit on the icon. |
| Drawer, closed | the shell is under 720px wide (`data-mode="drawer"`, set by the script) | Panel off-canvas, `inert`, not in the tab order. The menu button shows. The rail preference is ignored and kept for later. |
| Drawer, open | menu button (`data-open="true"`) | Panel slides in as a modal dialog over a scrim, page behind is `inert`, 44px rows |
| Current page | `aria-current="page"` on one link | accent text and icon, `--wt-surface-2` fill, 3px accent bar at the panel edge, weight 600 |
| Group open or closed | `aria-expanded` on the group button | children `hidden`, chevron turns |
| Hover | pointer | `--wt-surface-2` fill, icon to `--wt-text` |
| Keyboard focus | `:focus-visible` | 2px `--wt-focus` ring, 2px offset |
| With a count | `.sbn-badge` inside the link | outlined pill with tabular figures. Write `999+` above 999. |
| Long content | long labels or workspace name | ellipsis. A truncated label shows in full in the tooltip on hover or focus. The list scrolls between a fixed head and foot. |

Empty, loading, error and disabled do not apply to a sidebar, and the specimen says why. Do not
render the panel without destinations. Leave a badge out until its count has loaded. Never disable
a link: hide a destination the person cannot use, or let its page explain.

## Tokens it reads

| Token | Used for |
|---|---|
| `--wt-bg` | page area, badge and tooltip fill, icon button fill, scrim (72% mixed with transparent) |
| `--wt-surface` | the panel |
| `--wt-surface-2` | hover and current-page row fill |
| `--wt-text` | labels; shadow colour (14%) on the drawer and tooltip |
| `--wt-muted` | icons at rest, collapse button |
| `--wt-border` | panel edge, head and foot rules, group guide line, rail separators |
| `--wt-border-strong` | badge outline, icon buttons, workspace mark, tooltip outline |
| `--wt-accent` | current page text, icon and bar (selection only) |
| `--wt-focus` | focus ring |
| `--wt-radius`, `--wt-radius-sm` | rows and buttons; the mark |
| `--wt-font` | everything (set to `inherit` to take the host face) |
| `--wt-space` | every gap and padding |
| `--wt-duration` | row hover, chevron, rail width; the drawer slide takes twice this. Zero under `prefers-reduced-motion`. |

Verified AA in both themes: text on bg, surface and surface-2 (11.8:1 or better); muted on all
three (5.09:1 or better); accent on surface-2 (light 5.14, dark 6.21); focus ring against every
fill (5.14:1 or better). `--wt-border-strong` now clears 3:1 on every ground (3.47:1 on
`--wt-surface` in light), and icon buttons on the panel keep a `--wt-bg` fill (3.75:1). Their icons
are at text contrast either way.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab, Shift+Tab | anywhere | Moves through links and buttons in order. Links inside a closed group are skipped. |
| Enter | link | Follows it. In the drawer, the drawer closes and focus returns to the menu button (move it to your page heading after an in-app route change). |
| Enter, Space | group button | Opens or closes the group |
| Enter, Space | collapse button | Switches between expanded and rail. Focus stays on the button, whose name changes to "Expand sidebar" or "Collapse sidebar". |
| Down Arrow, Up Arrow | any row in the nav | Next or previous visible row, without wrapping (optional APG disclosure-navigation keys) |
| Home, End | any row in the nav | First or last visible row |
| Escape | row with a tooltip | Hides the tooltip; focus stays |
| Enter, Space | menu button (drawer mode) | Opens the drawer and focuses the current page link (or the first row if its group is closed) |
| Tab, Shift+Tab | open drawer | Cycles inside the drawer: last to first and first to last |
| Escape | open drawer | Closes it and returns focus to the menu button |

Pointer: clicking the scrim or the close button closes the drawer.

## Accessibility notes

- **Landmark.** `<nav aria-label="Main">`. If a page has a second nav, give each a distinct label.
- **Current page.** `aria-current="page"` on exactly one link. Your router moves it. It is also
  what the script focuses when the drawer opens, so people land where they are.
- **Groups** follow the APG disclosure pattern: a real `<button>` with `aria-expanded` and
  `aria-controls`, and the list toggled with `hidden`, so closed links are out of the tab order
  and the accessibility tree.
- **Rail tooltips are the accessible names.** In the rail the `.sbn-label` text is clipped
  (`clip-path`), not removed, so each link keeps its name. The tooltip shows the same words
  (label, then the badge text: "Inbox, 12 unread") and is `aria-hidden`, so nothing is announced
  twice and voice-control users can say what they see. Tooltips appear on hover (not touch) and
  on keyboard focus, can be hovered without vanishing, and close with Escape (WCAG 1.4.13).
- **Badges** carry visually hidden words: `12<span class="sbn-vh"> unread</span>`, so the
  name is "Inbox 12 unread", not a bare number.
- **Collapse button** changes its name rather than using `aria-expanded`: the rail is still
  visible, so "expanded" would misdescribe it, and a changing name works for voice control.
- **Drawer** is a modal dialog only while open (`role="dialog"`, `aria-modal="true"`,
  `aria-label="Navigation"`). The page behind is `inert`, Tab is trapped as a backup, and the
  closed drawer is `inert` and `visibility: hidden`. If the shell grows past the breakpoint while
  the drawer is open, it closes and the page is released. If it shrinks while focus is in the
  sidebar, focus moves to the menu button instead of being lost.
- **Motion.** All motion reads `--wt-duration`, which is `0ms` under reduced motion.
- **Forced colours.** The current-page bar uses `Highlight`. Focus rings are outlines, so they
  survive.

## Lift it into a page

1. Copy the three fenced blocks from `index.html`: the styles between
   `component: start (styles)` and `component: end (styles)`, the markup between
   `component: start (markup)` and `component: end (markup)`, and the script between
   `component: start (script)` and `component: end (script)`. Put the script after the markup.
   Leave the `specimen` blocks behind.
2. Make `.sbn` your app shell: give it the viewport's height (`height: 100dvh`) and put your page
   inside `.sbn-main`, which scrolls on its own. Keep `button.sbn-menu` in your top bar.
3. Define the `--wt-*` tokens (copy the `:root` blocks), or map them to your own:
   `--wt-surface: var(--my-panel)` and so on. Set `--wt-font: inherit` to use your typeface.
4. Replace the links, icons and ids. Every `aria-controls` must name its list's `id`, and ids
   must be unique on the page.
5. Options on `.sbn`:
   - `data-sbn-storage="your-key"` remembers the rail and each group's state in `localStorage`
     (JSON `{ collapsed, groups: { name: bool } }`, keyed by `data-group` on each group button).
     Leave it off and nothing is stored. Another tab's change is followed.
   - `data-collapsed="true"` starts in the rail when nothing is stored.
   - `data-sbn-breakpoint="720"` sets the drawer width threshold in px.
6. Listen for `sidebarnav:change` on the shell (`detail: { collapsed, open, mode }`) if your
   layout needs to react.
7. After an in-app route change, set `aria-current` on the new link and move focus to your page
   heading, as the specimen does.

## Known limits

- The breakpoint is measured on the shell, not the viewport, so the drawer also appears in a
  narrow container. In a full-page layout the two are the same.
- The script sets up the shells present when it runs. If you render one later (a client-side app),
  run the setup again, or wrap the class in your framework's mount hook.
- The drawer is positioned in the shell, so the shell must be the viewport-height app frame.
  A shell inside a long scrolling document would put the drawer at the top of the shell.
- No flyout menus for groups in the rail: a closed group shows only its own icon until opened.
- The workspace name truncates without a tooltip, because it is not focusable. Keep it short or
  replace the head with your own workspace switcher.
- Badges are not live regions. If a count changes while someone works, announce it elsewhere
  rather than making every badge talk.
- Arrow-key moves do not wrap, and there is no type-ahead.
