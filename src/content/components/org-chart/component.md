# Org chart

A reporting chart you can fold branch by branch: a card per person with initials, name and role, connectors
drawn from the tree itself, a count pill that opens or closes the branch, a find box, and a details panel
for whoever is selected. Underneath it is a real tree (roles, `aria-expanded`, the arrow keys of the WAI-ARIA
tree view); on top is a picture. When the picture is too wide it becomes an indented outline of the same
tree. Plain DOM and CSS, no library; the connectors are borders and pseudo-elements, not SVG.

**Use it** for the people (or accounts, teams, departments) of one organisation, up to a few dozen visible at
a time: staff charts, committee structures, who-owns-what pages.

**Do not use it** when:

- You have hundreds of people on screen at once. The chart draws every open card; fold branches by default and
  let people open what they need, or use a searchable directory.
- Reporting lines are not a tree: matrix reports, dotted lines, a person under two managers. A tree has one
  parent per node.
- You need to drag people to restructure the chart. This view reads; moving is a separate job.

## Behaviour

**Pattern.** The WAI-ARIA Authoring Practices Treeview pattern (single selection, with `aria-expanded` on
branches): `ul[role=tree]`, `li[role=treeitem]` holding its card and a `ul[role=group]` of reports, a roving
tabindex, `aria-level`, `aria-setsize` and `aria-posinset`. The chart is a layer on top: the keys follow reading
order (parent, then its reports, then the next sibling), which is also the order of the picture from the top
down, left to right.

What must work:

1. The top person is a card; each branch that is open shows its reports in a row below, joined by a stem from
   the parent, a bar across the row and a stem into each card. An only child hangs straight below. A branch
   that is closed shows a pill with the number of reports.
2. One person is a tab stop. A treeitem's name is a sentence: "Ines Duarte, Fulfilment Lead, reports to Mateo
   Alvarez, 3 direct reports"; an open role is "Packing Lead, open role, reports to Ines Duarte". Every item
   says whether it is selected.
3. Down and Up move through the visible people in order; Home and End go to the first and last. Right on a
   closed branch opens it and stays; on an open one it goes to the first report; on a person with no reports
   it does nothing. Left on an open branch closes it; otherwise it goes to the person they report to. `*` opens
   every branch on the current level. Typing letters goes to the next visible person whose name starts with
   them (a repeated letter cycles), and a person inside a closed branch is never a target.
4. Enter or Space selects the focused person: `aria-selected`, an accent border, the details panel
   (team, email as a `mailto:` link, place, who they report to as a button that moves focus there, direct
   reports, positions below), a spoken line and one `wt-org:select`. A click on a card does the same.
5. A click on the count pill opens or closes the branch without selecting it, and keeps focus on that person. Its
   hit area is 44px tall. Opening and closing are announced: "Karim Boateng expanded, 2 direct reports shown."
6. Expand all opens every branch ("All branches expanded, 25 positions shown."). Collapse all folds everything
   below the top person, who stays open so the chart is never empty, and rescues focus if it was inside a folded
   branch.
7. Find: typing marks the people whose name, role or team contains the text (a shaded card with a bar), opens the
   branches above them, and says how many match. Enter or Down goes to the first match; Escape clears. No match
   says so in words.
8. Chart or Outline: a radio pair. The chart opens as an outline by itself under 560px (until the person chooses);
   the outline indents each report under its manager with a line down the left. The keys and roles are the same.
9. If the chart is wider than the page it scrolls inside its own named region ("Harbour Street shop chart,
   scrolls"); the page never scrolls sideways. Expand all, Collapse all and a switch of layout bring the current
   person (the top person unless you moved) to the middle of that region, so the view never opens on a bar
   running off the edge. Under 640px the buttons, the box and the pill are 44px.
10. An open role is a dashed card with a "?" and the words "Open role"; it counts as a position and a match, has no
    email, and still has a manager.

## Anatomy

```
section.wt-org[data-wt-org]              root; data-org points at the JSON; data-layout is set by the script
├─ header.wt-org__head                   title, subtitle
├─ .wt-org__bar                          Find (type=search), Expand all, Collapse all, Chart / Outline radios
├─ p.wt-org__found                       the match count, described by the Find box
├─ [data-body]
│  └─ .wt-org__scroll[data-scroll]       role=region only while it scrolls
│     └─ .wt-org__inner
│        └─ ul.wt-org__tree[role=tree]
│           └─ li.wt-org__item[role=treeitem][aria-expanded][aria-selected]
│              ├─ div.wt-org__node        avatar (initials), name, role, count pill (aria-hidden)
│              └─ ul.wt-org__children[role=group]   (hidden when closed)
├─ .wt-org__panel[role=region]           details of the selected person
└─ [data-live]                           visually hidden role="status"
```

**The data** is JSON in a `<script type="application/json">` named by `data-org`, or an object for `setData`:

```json
{ "title": "Harbour Street shop", "subtitle": "Who reports to whom",
  "root": { "id": "p01", "name": "Amara Idowu", "title": "Managing Director", "team": "Leadership",
            "email": "amara.idowu@harbourstreet.example", "location": "Quay House", "expanded": true,
            "reports": [ { "id": "p02", "name": "Mateo Alvarez", "title": "Head of Operations", "reports": [] } ] } }
```

`id` must be unique. `expanded: true` opens a branch at first. `vacant: true` makes an open role (the `name` is
the role). `root: null` is an empty chart.

**Events** (bubbling): `wt-org:select` (`detail.id`), `wt-org:toggle` (`detail.id`, `detail.expanded`) and
`wt-org:retry` from Try again.

## States

| State | What shows | How to reach it |
|---|---|---|
| Ready | The chart or outline, the first person as the tab stop | `setData`, or the page's JSON |
| Loading | Grey cards with the same connectors, `aria-busy`, controls off | `data-state="loading"` or `setState("loading")` |
| Error | Alert with Try again, controls off | `setState("error")` |
| Empty | "No one is listed yet", controls off | `root: null` |
| One person | A tree of one: no pill, no connectors | A root with no reports |
| Closed branch | A pill with the number of reports, `aria-expanded="false"` | Right, Left, a click |
| Selected | Accent border, details panel | Enter, Space, a click |
| Match | Shaded card with a bar, the count in words | Find |
| No match | "No one matches ..." | Find |
| Open role | Dashed card, "Open role" | `vacant: true` |
| Outline | Indented rows, a line down the left | The radio, or a board under 560px |
| Scrolls | A named, focusable region around the chart | The chart is wider or taller than its box |

## Tokens it reads

`--wt-bg` (the chart ground, cards, the pill, the box), `--wt-surface` (the details panel), `--wt-surface-2`
(avatars, a match, hover on buttons), `--wt-text` (names, the match bar, the number on hover), `--wt-muted`
(roles, the found line, key text), `--wt-border` (avatars, the panel), `--wt-border-strong` (card edges and
the connectors, 3:1 against `--wt-bg`), `--wt-accent` (the selected card only), `--wt-danger` (the error
title), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.
`--wt-success`, `--wt-warning`, `--wt-on-accent` and `--wt-font-mono` are not used. Set `--wt-org-card` to change the card width
(176px) and `--wt-org-step` for the space between levels (20px, twice per level).

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | page | Find, the buttons, the layout switch, the scroll region (when it scrolls), one person, then the details |
| Down, Up | person | Next or previous visible person, in reading order |
| Right | person | Opens a closed branch; on an open one goes to the first report |
| Left | person | Closes an open branch; otherwise goes to the manager |
| Home, End | person | First, last visible person |
| Enter, Space | person | Selects, and fills the details panel |
| `*` | person | Opens every branch on this level |
| Letters | person | Jumps to the next visible name that starts with them |
| Enter, Down | Find | Goes to the first match |
| Escape | Find | Clears the text and the matches |
| Arrow keys | scroll region | Scroll it (native) |

## Accessibility notes

- **A real tree.** `tree`, `treeitem`, `group`, with level, set size, position and `aria-selected` on every
  item and `aria-expanded` only on branches. The card inside is plain layout; the treeitem is the `li`, whose
  focus ring is drawn around its card.
- **Names.** Each item is named by a sentence that includes who the person reports to, so a person in
  the middle of the tree is never "Senior Engineer" with no context.
- **Live region.** One polite `role="status"` for opening, closing, selecting, find counts, layout and the two
  bulk buttons. The count pill and the avatars are `aria-hidden`: they repeat what the name and the
  `aria-expanded` state already say.
- **Colour is never alone.** Selected has a thicker border and fills the panel; a match has a shaded card and
  a bar and is counted in words; an open role is dashed and says "Open role"; the pill carries the number and
  a chevron that turns.
- **Contrast.** Checked in both themes: text, muted and danger on `--wt-bg` at 4.5:1; muted and text on
  `--wt-surface` and `--wt-surface-2` at 4.5:1; accent, text and the connector colour (`--wt-border-strong`)
  on `--wt-bg` at 3:1 or more; focus on `--wt-bg` at 3:1. The chart sits on `--wt-bg`, the highest-contrast
  ground for the connectors.
- **Targets.** The pill has a 44px hit area through a pseudo-element; buttons, the box and the radios are 36px
  and 44px under 640px or on coarse pointers.
- **Forced colours.** The connectors take `CanvasText` and the selected card a `Highlight` outline; checked by
  reading the CSS only.
- **Reduced motion.** The grey cards stop pulsing and the chevron stops turning; `--wt-duration` is 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the `<section class="wt-org" data-wt-org data-org="#your-data">` block and its JSON `<script>`. Give the
   layout radios a unique `name` and the Find box's `aria-describedby` the id of its `data-found` line.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the markup. It
   initialises every `[data-wt-org]`. Remove the specimen scripts (the clone script, the retry stub and the
   theme switch).
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Listen for `wt-org:select` to show more about a person than the panel does (or replace `renderPanel`).

API on the element: `chart.wtOrg.setData(data)`, `.setState("loading" | "error" | "ready")`, `.expandAll()`,
`.collapseAll()`, `.select(id)`, `.focusNode(id)` (opens the branches above it first) and `.getExpanded()`
(ids of the open branches).

## Known limits

- One parent per person: no matrix or dotted-line reporting, and no person shown twice.
- Cards are one width (`--wt-org-card`); a long name wraps inside it. A chart with many open siblings is as wide as
  they are, and scrolls; there is no zoom or fit-to-width, only the outline.
- No dragging, no editing, no export or print layout.
- Selection is single. The panel shows what is in the data; links to profiles are yours to add.
- The count pill is `aria-hidden` (the name and `aria-expanded` already say it), and a pill is not a button in the
  tree. A touch screen reader user can select a branch but has no gesture of their own to open it; the keyboard
  (Right) and the Expand all button do. If you serve such users, add your own "Show reports" button.
- The connectors are borders on pseudo-elements, so a card that is much taller than its siblings leaves its
  stem a little long; the shape stays correct.
- Find matches name, role and team by simple substring, ignoring case but not accents.
- Tested in Chromium only, with 25 positions; not tested in Safari or Firefox, on a real phone, with a screen reader
  (announcements are checked as text), or with hundreds of people.
- Uses `ResizeObserver` and `CSS.escape`; the layout needs only flexbox and pseudo-elements.
