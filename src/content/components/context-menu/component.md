# Context menu

A menu that opens where you right-click, and that can also be reached from the keyboard (Shift+F10 or the
Menu key) and on a touch screen (press and hold). It carries the same items as a dropdown menu: icons,
shortcut hints, submenus, checkbox and radio items, a disabled item and a danger action. One menu serves
any number of targets, can be adjusted just before it opens, and keeps itself on screen. Plain
JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern:** no APG pattern covers a context menu. It follows the WAI-ARIA APG Menu pattern (`role="menu"`,
roving focus, menu items, groups, submenus) for everything inside, and the browser's own conventions for
how it opens: the `contextmenu` event, Shift+F10 and the Menu key, and a long press on touch.

**What must work:**

- Right-click (and Ctrl+click on macOS) on a target opens its menu with the top-left corner at the
  pointer, mirrored to the left and upward when there is no room. The popup holds focus but nothing is
  highlighted, so arrow keys work at once.
- On a focused target, Shift+F10 and the Menu key open the menu under the target with the first item
  focused; pressing the Menu key again closes it. Esc closes it and returns focus to the target.
- On touch, holding for 500ms without drifting more than 10px opens it at the finger. The mouse events the browser
  sends after the finger lifts (mousedown, mouseup, click) are swallowed for half a second, so the menu
  stays open and nothing under the finger is picked by accident. A short or moving touch does nothing.
- One menu serves many targets. `data-wt-context="#menu-id"` on a target names its menu; the closest
  target wins, so a file inside a folder opens the file menu and the empty space opens the folder menu.
  A target can name its menu for screen readers (`data-wt-context-label`). While open, the target keeps
  an outline so it is clear what the actions will touch.
- Just before opening, the menu fires `wt-context-before-open` with the target, so items can be enabled
  or checked for that target (Paste only after a Copy, a checkbox that shows whether this file is pinned).
- The same keys and behaviour as the dropdown menu inside: arrows with wrap, Home and End, type-ahead,
  Right opens a submenu, Left or Esc closes it, Enter or Space chooses, actions close the menu and return
  focus to the target, checkbox and radio items stay open, a disabled item is focusable and inert.
- Tab closes it and moves on. A click outside, a right-click elsewhere, a scroll, a resize or the window
  losing focus close it; a right-click on another target moves it there.
- Fields keep the browser's menu: an input, textarea, select or contenteditable inside a target is left
  alone, and so is anything inside `data-wt-context-ignore`.

## When to use it, and when not

Use it for a second route to the actions on an object that people work on directly: files, rows, cards,
items on a canvas. Treat it as a shortcut, never the only way to reach an action.

Do not use it when:

- It would be the only way to do something. Touch and keyboard users and everyone who does not know to
  right-click will never find it. Put the same actions behind a visible menu button too (see the
  dropdown menu).
- The target is text or a link. People need the browser's own menu there (copy, look up, open in a new
  tab).
- The menu would hold only one or two items. Use a button.

## Anatomy

```
[data-wt-context="#menu"]                  any element; focusable (tabindex="0") so the keyboard can reach it
ul.wt-menu#menu [role=menu] [popover=manual] [aria-label]                  one per kind of target
  li[role=none] > button.wt-menu__item [role=menuitem]    .wt-menu__icon  .wt-menu__label  .wt-menu__aside
  li[role=separator]
  li[role=none] > ul[role=group][aria-labelledby]  (group label, then radio items)
  li[role=none] > button [role=menuitemcheckbox][aria-checked]
  li[role=none] > button [aria-haspopup=menu] + ul.wt-menu[role=menu]                 a submenu
```

The menus live anywhere in the body, because they are popovers in the top layer. They are not tied to a
button, so there is no `aria-expanded`; the target carries `data-wt-context-open` while its menu is up.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Closed | Nothing | Popover hidden |
| Open at a point | Menu at the pointer, 120ms fade | `is-open`, `aria-label` from the target |
| Open under a target | Aligned to its start, first item focused | Same |
| Target while open | 2px accent outline inside its box | `data-wt-context-open` |
| Highlighted item | Grey fill, a ring when reached by keyboard | Focus (roving) |
| Submenu open | Parent highlighted, submenu beside it | Parent `aria-expanded="true"` |
| Checked, unchecked | Tick or dot in the icon column | `aria-checked` |
| Disabled, danger | Muted with an optional reason; red text and icon | `aria-disabled`, `data-danger` |
| Mirrored at an edge | Opens left and up of the pointer | Inline `left`, `top` |
| Narrow, touch | 44px items; never wider than the screen | Media query |
| Reduced motion | No fade | `prefers-reduced-motion` |

## Tokens it reads

`--wt-surface` (menu), `--wt-surface-2` (highlight), `--wt-text`, `--wt-muted` (icons, hints, group
labels, disabled), `--wt-border` (menu edge, separators), `--wt-accent` (the open target's outline),
`--wt-danger`, `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`,
`--wt-duration`. One floating shadow is mixed from `--wt-text`.

Contrast was measured on the rendered page in both themes (light / dark): item text on the menu 15.9 /
13.8; muted hints, group labels and icons on the menu 5.6 / 6.7; disabled items 5.6 / 6.7 and on the
highlight 5.1 / 5.8; danger items 6.0 / 6.5 and on the highlight 5.5 / 5.6; focus ring on the highlight
5.1 / 6.2; the open target's outline against the page 6.1 / 8.1.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Shift + F10, Menu key | A focused target | Opens its menu under it, first item focused |
| Menu key | In the menu | Closes it, focus on the target |
| Arrow Down, Arrow Up | Menu | Next, previous item, wrapping |
| Home, End | Menu | First, last item |
| A letter | Menu | Next item starting with it; the same letter cycles; more letters narrow |
| Arrow Right | Parent item | Opens its submenu |
| Arrow Left, Esc | In a submenu | Closes it, focus on the parent item |
| Esc | In the root menu | Closes it, focus on the target |
| Enter, Space | Item | Chooses it. Actions close the menu; checkbox and radio items stay open |
| Tab | In the menu | Closes it and moves to the next control |

## Accessibility notes

- **Reachability.** A target with a menu must be focusable, or keyboard users cannot open it. The
  specimen's files have `tabindex="0"` and point at one line of instructions with `aria-describedby`.
- **Names.** The menu's `aria-label` is set from the target ("Actions for Quarterly budget.xlsx"), so a
  screen reader says which object the menu is about. A menu with a fixed purpose can keep its own label.
- **Roles.** `menu`, `menuitem`, `menuitemcheckbox`, `menuitemradio`, `group` with a heading,
  `separator`; items sit in `li role="none"`. Shortcuts are `aria-hidden` text with the real
  shortcut in `aria-keyshortcuts`. They are labels only: the component does not wire the keys, your page
  does (the specimen answers to Enter, F2, Ctrl or Cmd+C and V, and Delete on a focused file). Do not
  advertise a key nothing answers to.
- **Why an item is disabled.** A disabled item stays focusable. When it says why ("Admins only"), point
  its `aria-describedby` at that text so a screen reader reads the reason as the description.
- **Focus.** Roving focus; on close it returns to where it was, else to the target. When the action
  removed the target, it goes to the nearest focusable container so it never falls to the page; a page
  that removes the target should move focus to the neighbouring item itself (the specimen does: the next
  file, else the previous, else the folder).
- **Touch.** The system's own long-press callout is switched off on targets (`-webkit-touch-callout`);
  where a browser fires `contextmenu` on a long press, the script handles that event too.
- **Motion.** The fade stops under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts
   with the tokens (delete them if your page defines `--wt-*` already).
2. Copy the markup: the icon sprite (Tabler, MIT; keep the symbols you use) and one `ul.wt-menu` per kind
   of target, each with a unique id and an `aria-label`.
3. Add `data-wt-context="#that-id"` to every target and make it focusable. Add
   `data-wt-context-label="Actions for ..."` to name the menu per target.
4. Copy the behaviour `<script>` between the component fences. It wires every menu named by a target on
   load and defines no globals.
5. React to choices with a `wt-context-select` listener (it bubbles from the menu; `detail` is
   `{ value, label, role, checked, target }`) and adjust items in a `wt-context-before-open` listener.
   `wt-context-close` fires on every close.

## Known limits

- Targets must exist when the page loads; a target added later is picked up on its first right-click, but
  a menu added later is not found until a target names it.
- Submenus open on hover after a pause, with no "safe triangle": a diagonal pointer move across other
  items closes the open submenu. Keyboard and click are unaffected.
- A long press on iOS and Android is a timer of ours (500ms, 10px of drift); it does not read the
  platform's own setting.
- The menu closes on any scroll and on resize rather than following its target.
- Needs the Popover API (Chrome 114, Safari 17, Firefox 125); without it the script falls back to
  `hidden` and a fixed position, which a transformed ancestor can clip.
- Tested in Chromium with scripted pointer, keyboard, synthetic touch and placement tests, including
  360px. The touch path was tested with dispatched pointer events and with real touch input sent through
  Chromium's DevTools protocol (which produces the follow-up mouse events), not on a real device. Not tested in Safari or
  Firefox, or by hand with a screen reader.
