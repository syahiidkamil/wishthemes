# Tree view

A collapsible hierarchy for things that nest: files and folders, a document outline, a category picker.
One tab stop, the full WAI-ARIA keyboard model (arrows, Home, End, type-ahead, star), single or multiple
selection, folders that fetch their children when first opened with loading and error rows, locked and
empty folders, and status badges. Shown as a file explorer.

**Use it** for hierarchies the person navigates or chooses from, where depth matters and the whole thing is
too long to show flat.

**Do not use it** when:

- The hierarchy is two levels and short. A grouped list or an accordion is easier to read and to build.
- Items need many interactive controls each (rename, drag, menus, inline editing). That is a tree grid or a
  file manager, with a different keyboard model.
- The structure is a site's navigation. Use the collapsible sidebar nav (a navigation landmark with
  disclosure groups) rather than `role="tree"`.

## Behaviour

**Pattern.** WAI-ARIA Authoring Practices Treeview, the file directory example: `role="tree"`,
`role="treeitem"`, `role="group"`, a roving tabindex, selection that does not follow focus. The multi
select keys follow the APG "multi-select" tree.

What must work:

1. `ul[role=tree]` with a name; each node an `li[role=treeitem]` with `aria-level`, `aria-setsize` and
   `aria-posinset`; children in `ul[role=group]`; `aria-expanded` on folders that can open, not on files and not on a locked folder.
2. One tab stop: the selected item, or the first. Tab enters on it, the next Tab leaves the tree, and
   Shift+Tab returns to the same item.
3. Down and Up move through the visible items and stop at the ends. Right opens a closed folder, moves to
   the first child of an open one, and does nothing on a leaf. Left closes an open folder, otherwise moves
   to the parent. Home and End jump to the first and last visible item.
4. A printed character jumps to the next visible item whose name starts with it; typed quickly, several
   characters match a longer prefix; the same letter repeated cycles. The star key opens every sibling
   folder at the current level.
5. Selection does not follow focus. Enter selects the focused item (and opens or closes a folder); Space
   selects in single mode and toggles in multiple mode. Exactly one item has `aria-selected="true"` in
   single mode; unselected items say `false`.
6. Multiple mode (`aria-multiselectable`): Shift with Up or Down extends a range from the anchor, Ctrl or
   Cmd with A selects every visible item, Ctrl or Cmd click toggles, Shift click selects a range, and the
   count and an announcement say how many.
7. A locked item (`aria-disabled`) is focusable and named with its reason ("node_modules not tracked"), but
   cannot be chosen, opened or counted in a range. A locked folder has no `aria-expanded`, because it never opens.
8. A lazy folder starts loading when opened by key or pointer: `aria-busy`, a visible "Loading", an
   announcement; the host answers with `setChildren` (the folder opens, focus stays on it, the arrival is
   announced with a count) or `setError` (an error row appears inside the folder, in words, reachable with
   the arrow keys; Enter on it retries).
9. An empty folder opens to a muted "Empty folder" row that cannot be chosen. A tree with no nodes shows a
   message instead and disables the toolbar.
10. Pointer: clicking the chevron toggles without selecting; clicking a folder row selects it and toggles
    it; clicking a file selects it. Long names are cut with an ellipsis, with the full name as a tooltip
    only when cut and as the accessible name always.
11. Expand all opens every loaded folder; Collapse all closes every folder and keeps a valid tab stop.

## Anatomy

```
div.wt-tv[data-wt-tree]                   root; container for the narrow indent
├─ .wt-tv__toolbar                        Expand all, Collapse all, [data-count] ("3 selected")
├─ .wt-tv__frame (scrolls)
│  └─ ul.wt-tv__tree[role=tree][data-tree]
│     └─ li.wt-tv__item[role=treeitem]    one per node; built by the script
│        ├─ div.wt-tv__row                twist · icon · label · meta · badge · lock
│        └─ ul[role=group]                children (hidden when closed)
└─ [data-live]                            visually hidden role="status"
```

Nodes are objects in a JSON script (or passed to `setChildren`):

```json
{ "id": "cart", "name": "CartDrawer.tsx", "type": "file", "icon": "code", "status": "M" }
{ "id": "src", "name": "src", "type": "folder", "expanded": true, "children": [ ... ] }
{ "id": "orders", "name": "orders", "type": "folder", "lazy": true }
{ "id": "modules", "name": "node_modules", "type": "folder", "disabled": true, "meta": "not tracked" }
```

| Field | Meaning |
|---|---|
| `id` | Unique across the whole tree, including later loads |
| `name`, `type` | The label; `folder` or `file` |
| `icon` | For files: `code`, `text`, `image`; default a plain file |
| `children` | Folder contents; an empty array shows an Empty folder row |
| `lazy` | Folder with no children yet; opening it fires `wt-tree:load` |
| `expanded`, `selected` | Starting state |
| `disabled`, `meta` | Locked item, and the short reason shown after the name |
| `status` | `A` or `M`: a badge and a spoken word ("added", "modified") |

Root attributes: `data-nodes` (selector of the JSON script), `data-select` (`single` default, `multiple`),
`data-label` (the tree's accessible name), `data-noun` and `data-noun-plural` (announcements).

## States

| State | What shows | How to reach it |
|---|---|---|
| Collapsed, expanded | Chevron points right or down, closed or open folder icon | Keys, pointer, Expand all |
| Focused | 2px ring inside the row | Tab, arrows |
| Selected | Darker ground, accent bar on the leading edge, weight 600 | Enter, Space, click |
| Hover | Light ground | Pointer |
| Loading | "Loading" after the name, `aria-busy`, folder still closed | Open a lazy folder |
| Error | Danger-coloured row inside the folder: "Could not load orders. Press Enter to try again." | `setError(id)` |
| Empty folder | Muted italic "Empty folder" row | `children: []` |
| Locked | Muted name, reason, lock icon, not-allowed cursor | `disabled: true` |
| Status | Boxed letter A or M, tinted border, spoken word in the name | `status` |
| No nodes | Message, toolbar disabled | Empty list |
| Long names | Ellipsis, tooltip when cut | Long values |
| Narrow, touch | 16px indent under 360px container; 44px rows on phones and touch screens | Container, device |

## Tokens it reads

`--wt-bg` (frame, buttons), `--wt-surface` (hover), `--wt-surface-2` (selected row), `--wt-text`,
`--wt-muted` (icons, chevrons, meta, empty rows, locked rows), `--wt-border` (frame), `--wt-border-strong`
(buttons, badges), `--wt-accent` (the selected bar only), `--wt-success` and `--wt-warning` (badge
borders), `--wt-danger` (error row), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`,
`--wt-font-mono` (badges), `--wt-space`, `--wt-duration`. `--wt-on-accent` is not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | page | Into the tree on the tab stop; out of it |
| Down, Up | item | Next or previous visible item; stops at the ends |
| Right | closed folder | Opens it (loads it when lazy) |
| Right | open folder | First child |
| Left | open folder | Closes it |
| Left | leaf or closed folder | Parent |
| Home, End | item | First or last visible item |
| A character | item | Next visible name starting with it (500 ms buffer) |
| `*` | item | Opens every closed folder at this level |
| Enter | item | Selects it; a folder also opens or closes; on an error row retries |
| Space | item | Single: selects. Multiple: toggles |
| Shift+Down, Shift+Up | item (multiple) | Moves and extends the range from the anchor |
| Ctrl+Shift+Home, End | item (multiple) | Moves and selects to the first or last item |
| Ctrl+A or Cmd+A | item (multiple) | Selects every visible, unlocked item |

## Accessibility notes

- **Names.** A treeitem's name is its label (plus the status word and a locked item's reason) through
  `aria-labelledby`, so a folder is not named after everything inside it.
- **Position.** `aria-level`, `aria-setsize` and `aria-posinset` are set on every item because lazy folders
  mean the DOM does not hold the whole tree. Loading a folder renumbers nothing outside it.
- **Selection and focus** are separate: focus moves with the arrows, selection changes only with Enter,
  Space or a click. The tab stop is the item you last focused; it starts on the selected item, or the first.
- **Live region.** One polite `role="status"`: opening via star, Expand all and Collapse all, lazy loading,
  arrival counts, errors, and multi-select counts. Single selection is not announced, since the item
  already says "selected".
- **Busy.** The lazy folder sets `aria-busy` and shows the word "Loading"; there is no spinner to stop under
  reduced motion.
- **Colour is never alone.** Status is a boxed letter and a word; locked is a lock icon and a reason; the
  error row says "Could not load"; selection is a bar, a ground and weight.
- **Contrast.** Text pairs pass 4.5:1 on `--wt-bg`, `--wt-surface` and `--wt-surface-2` in both themes.
  Badge borders use success and warning (3:1); the letter itself is `--wt-text`.
- **Targets.** 32px rows with a 20px chevron on desktop; 44px rows and a 28px chevron under 560px
  viewport width or on coarse pointers. The chevron is a convenience; the keys do the same.
- **Reduced motion.** `--wt-duration` is 0 (no chevron turn).
- **Forced colours.** The selected row gets a `Highlight` outline.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: the root, the
   toolbar (drop it if you do not want it), the tree list, and the JSON script. Set `data-label`,
   `data-select` and `data-nodes`.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-tree]`. Remove the specimen scripts (the clone script, the
   pretend server and the detail pane).
4. Define the Plain Stock tokens on `:root`, or map them (`--wt-accent: var(--brand-600)`), and set
   `--wt-font: inherit`.

The API sits on the root element:

```js
const files = document.querySelector("#files");
files.addEventListener("wt-tree:load", async (event) => {
  try {
    const nodes = await fetch(`/api/tree/${event.detail.id}`).then((r) => r.json());
    files.wtTree.setChildren(event.detail.id, nodes);
  } catch (error) {
    files.wtTree.setError(event.detail.id);      // Enter on the error row sends the event again
  }
});
files.addEventListener("wt-tree:select", (event) => console.log(event.detail.ids));
files.addEventListener("wt-tree:activate", (event) => openFile(event.detail.id));
files.wtTree.select(["index"]);   files.wtTree.getSelected();   files.wtTree.expandAll();
files.wtTree.focus("orders");     // opens the folders above it first, so the tab stop is never hidden
```

## Known limits

- No drag and drop, rename, context menu or checkboxes with a partly-checked parent. Selecting a folder does
  not select what is inside it.
- Expand all opens loaded folders only; it does not load lazy ones.
- Type-ahead matches the start of a name, case-insensitively, among visible items only.
- The whole tree is rendered; a few thousand visible rows is the practical limit before you need
  virtualisation (which also needs `aria-setsize` and `aria-posinset` from your data, as set here).
- Replacing a folder's children does not keep a selection that pointed inside it.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110) for the indent only; everything else
  works without them.
