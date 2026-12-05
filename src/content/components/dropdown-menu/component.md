# Dropdown menu

A button that opens a menu of actions. Items can carry an icon and a shortcut hint, open submenus, toggle
a setting or choose one option from a group, and mark an action as destructive. The popup is a manual
popover in the browser's top layer, so no ancestor can clip it, and the script flips and shifts it to
stay on screen. It follows the WAI-ARIA Authoring Practices menu button pattern, with the menu pattern
for submenus. Plain JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern:** WAI-ARIA APG "Menu Button" (button with `aria-haspopup="menu"`, `role="menu"` popup, roving
focus), and the "Menu and Menubar" pattern for items, groups, submenus, checkbox and radio items.

**What must work:**

- The button opens the menu with a click, Enter, Space or Arrow Down (first item focused) and Arrow Up
  (last item focused). A pointer open highlights nothing and keeps focus on the popup, so arrows still
  work. `aria-expanded` follows the state.
- Arrow Down and Arrow Up move through the items and wrap; Home and End jump to the ends; separators and
  group labels are skipped. A letter jumps to the next item starting with it, the same letter again
  cycles, several letters narrow the match from the current item.
- Enter or Space chooses the focused item. An action closes the menu and returns focus to the button;
  a checkbox or radio item changes `aria-checked` and keeps the menu open.
- A submenu opens with Arrow Right, Enter, Space, a click, or a hover after a short pause. Arrow Left
  closes it and returns to its parent; Esc closes only the submenu; Tab closes every level.
- Esc closes the menu and returns focus to the button; Tab closes it and moves on to the next control; a
  click outside closes it without taking focus back; clicking the button again closes it. Opening one
  menu closes any other.
- Disabled items stay focusable, are muted, can carry a reason on the right, and do nothing when chosen.
  A danger item is red with a matching icon.
- The popup is placed under the button aligned to its start, aligned to its end when it would run off
  the right edge, above the button when there is more room there, and capped and scrollable when neither
  side has room. Submenus open to the right, or to the left when the right has no room. An open menu
  follows a resize.
- Long labels are cut with an ellipsis; the full text is the item's name and appears as a tooltip.
- Items are 44px tall on touch screens and under 560px; the menu never exceeds the screen width.

## When to use it, and when not

Use it for a short list of commands that belong to one object or one area: row actions, an account menu,
a "More" button, view options.

Do not use it when:

- The choice is a form value that is submitted. Use a select or a combobox.
- The items are page navigation. Use a navigation list or the collapsible sidebar; a disclosure of
  links is simpler and is not a `role="menu"`.
- The menu holds more than about 12 items or needs search. Use a command palette or a combobox.
- The items contain anything other than commands: inputs, long text, images. Use a popover.
- The menu must open from a right click. Use the context menu component.

## Anatomy

```
.wt-menu-wrap [data-wt-menu]
  button.wt-menu-btn  aria-haspopup="menu" aria-expanded aria-controls     the trigger
  ul.wt-menu [role=menu] [popover=manual] [aria-labelledby=trigger]       the popup
    li[role=none] > button.wt-menu__item [role=menuitem]
        .wt-menu__icon  .wt-menu__label  .wt-menu__aside (shortcut hint or chevron)
    li[role=separator]
    li[role=none] > ul[role=group][aria-labelledby]                        a named group
        li.wt-menu__group-label   li > button [role=menuitemradio]
    li[role=none] > button [role=menuitemcheckbox][aria-checked]
    li[role=none] > button [aria-haspopup=menu] + ul.wt-menu [role=menu]   a submenu
```

- Every item is a button (or a link) with `tabindex="-1"`: focus moves with the script, as in the APG
  examples, so the whole menu is one tab stop (the button).
- A shortcut hint is `aria-hidden` text; the real shortcut is on the item as `aria-keyshortcuts`. The
  component only displays it; binding the key is the host's job.
- A submenu is a sibling `ul` inside the parent's `li`. It is also a popover, so it is not clipped by
  the scrolling root menu.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Closed | Only the button | `aria-expanded="false"`, popover hidden |
| Open | Popup under the button, 120ms fade | `aria-expanded="true"` |
| Highlighted item | Grey fill; a 2px ring when reached by keyboard | Focus (roving) |
| Submenu open | Parent stays highlighted, the submenu sits beside it | Parent `aria-expanded="true"` |
| Checked, unchecked | A tick or a dot in the icon column | `aria-checked` |
| Disabled | Muted text, optional reason | `aria-disabled="true"` |
| Danger | Red text and icon | `data-danger` |
| Long label | Ellipsis, tooltip on hover | `title` set on hover |
| Flipped, shifted, capped | Above the button, aligned to its end, or scrolling | Inline `left`, `top`, `max-height` |
| Narrow, touch | 44px items and button | Media query |
| Reduced motion | No fade | `prefers-reduced-motion` |

## Tokens it reads

`--wt-surface` (popup), `--wt-bg` (button fill), `--wt-surface-2` (highlight, expanded button, avatar),
`--wt-text`, `--wt-muted` (icons, hints, group labels, disabled), `--wt-border` (popup edge,
separators), `--wt-border-strong` (button), `--wt-danger`, `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. One floating shadow is mixed from
`--wt-text`. No colour outside the table.

Contrast was measured on the rendered page in both themes (light / dark): item text on popup 15.9 /
13.8; muted hints, group labels and icons (12px text included) on popup 5.6 / 6.7; disabled items on
popup 5.6 / 6.7 and on the highlight 5.1 / 5.8; danger items on popup 6.0 / 6.5 and on the highlight
5.5 / 5.6; focus ring on the highlight 5.1 / 6.2; button border on the page 3.2 / 3.6.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Enter, Space, Arrow Down | Button | Opens; first item focused |
| Arrow Up | Button | Opens; last item focused |
| Arrow Down, Arrow Up | Menu | Next, previous item, wrapping |
| Home, End | Menu | First, last item |
| A letter | Menu | Next item starting with it; the same letter again cycles; more letters narrow |
| Enter, Space | Item | Chooses it. Actions close the menu; checkbox and radio items stay open |
| Arrow Right | Parent item | Opens its submenu, first item focused |
| Arrow Left | In a submenu | Closes it, focus on the parent item |
| Esc | In a submenu | Closes that submenu only |
| Esc | In the root menu | Closes the menu, focus on the button |
| Tab | Anywhere in the menu | Closes every level and moves to the next control |

## Accessibility notes

- **Roles.** The popup is `role="menu"` named by its button (`aria-labelledby`). Items are
  `menuitem`, `menuitemcheckbox` or `menuitemradio` inside `li role="none"`; groups are `role="group"`
  with a visible heading as their name; dividers are `role="separator"`.
- **Parent items** carry `aria-haspopup="menu"`, `aria-controls` and `aria-expanded`.
- **Focus.** Roving: only the focused item has been given focus; none is in the tab order. Focus never
  stays on a hidden item. Closing by Esc or choosing returns it to the button; clicking elsewhere
  leaves it where the person clicked.
- **Names.** An icon-only button needs an `aria-label` that says what the menu is for ("More options
  for Quarterly budget.xlsx"); the specimen shows one. Icons are `aria-hidden`.
- **Shortcuts** are announced through `aria-keyshortcuts`, not read as part of the name.
- **Disabled items** use `aria-disabled` so they stay discoverable; the reason is visible text.
- **Motion.** The 120ms fade stops under reduced motion.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens; delete them if your page defines `--wt-*` already. The trigger styles
   (`.wt-menu-btn`) are in the same block; replace them with your own button if you like and keep the
   `aria-expanded` hook.
2. Copy the markup: the icon `<symbol>` sprite (Tabler, MIT; keep only the symbols you use) and one
   `.wt-menu-wrap`. Give the button, the menu and every submenu unique ids and keep `aria-controls`,
   `aria-labelledby` pointing at them.
3. Copy the behaviour `<script>` between the component fences. It wires every `[data-wt-menu]` on load
   and defines no globals.
4. Listen on the wrapper (or the document) for `wt-menu-select`; `detail` is `{ value, label, role,
   checked }`, where `value` is the item's `data-value`. Use `<a href>` items for navigation and the
   browser follows them.

Script API on the wrapper (`el.wtMenu`): `open(focus?)` ("first", "last" or "menu"), `close(returnFocus?)`,
`isOpen()`. Events, bubbling: `wt-menu-open`, `wt-menu-close`, `wt-menu-select`.

## Known limits

- Submenus open on hover after a pause but there is no "safe triangle": moving the pointer diagonally
  across other items closes the open submenu. Keyboard and click are unaffected.
- Needs the Popover API (Chrome 114, Safari 17, Firefox 125). Without it the script falls back to `hidden`
  and a fixed position, which can be clipped by an ancestor with a transform.
- Positioning is computed when the menu opens and on resize and scroll; it does not track a trigger that
  moves for other reasons.
- Shortcut hints are display only; nothing here listens for the keys.
- Items are static markup. A menu built from data needs the same markup generated by your framework.
  Items added to an existing menu are picked up on the next keypress; a new submenu is not wired until
  the page loads again.
- Checked in Chromium with scripted keyboard, pointer and placement tests, including 360px and a 300px
  tall window. Not tested in Safari or Firefox, or by hand with a screen reader.
