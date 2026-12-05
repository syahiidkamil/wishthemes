# Topbar with command palette

An application header (brand, primary links, a search trigger, notifications, the account) whose search
trigger opens a command palette: a modal dialog with a combobox and a grouped list of pages, actions and
records. It opens from the trigger, from Control+K (Command+K on a Mac) and from the slash key; people type a
few letters, move with the arrow keys and press Enter. Commands can also carry their own keys ("G then D",
"C"), which work from the page outside a text field.

**Use it** in an application with enough destinations and actions that menus alone are slow: a back-office
tool, a dashboard, an editor.

**Do not use it** when:

- The site has a handful of pages and no actions. A plain header with links is enough.
- You need full-text search of content with previews and filters. That is a search page; the palette jumps and
  runs, it does not browse.
- The only audience is on touch devices with no keyboard. Keep the search trigger, drop the shortcuts.

## Behaviour

Pattern: a modal dialog (WAI-ARIA Authoring Practices, Dialog (Modal)) containing a combobox with a listbox
popup (Combobox, listbox popup, with `aria-activedescendant`). The topbar's folded menu follows the Disclosure
pattern. There is no APG pattern for a command palette as a whole.

What must work:

- The trigger button opens the dialog. Command+K (the Mac binding) or Control+K (Windows and Linux) toggles it
  from anywhere; the script accepts either key on every platform, and the trigger's hint shows the one that
  belongs to the platform. The slash key opens it unless someone is typing. One palette on the page owns the
  keys (`data-global-shortcut`). None of them opens the palette on top of another modal.
- A command can carry `keys`: a single key (`"c"`), a key with Shift (`"shift+c"`), or a sequence typed one
  key after the other (`"g d"`, forgotten after 1.5 seconds). The hint beside the command is made from it
  ("C", "Shift C", "G then D"), so the label and the key cannot disagree. These keys run the command from the
  page, without opening the palette, and send the same `wt-palette:run` (with `detail.via` set to
  `"shortcut"`). They do nothing while someone types in a text field (a text-like input, a textarea, a select,
  an editable region, an ARIA textbox, combobox or search box; a checkbox, radio, range or button is not one),
  while an input method is composing (`isComposing`, or `keyCode` 229), while a modal is open, with Control,
  Command or Alt held, or on a command that is unavailable. A modal is a native `dialog[open]`, or one the host
  built itself and is showing: `role="dialog"` with `aria-modal="true"`, or `role="alertdialog"`.
- Single-key shortcuts must be switchable (WCAG 2.1.4, Character Key Shortcuts): people who dictate or use a
  switch trigger them by accident. `palette.setShortcuts(false)`, or `data-shortcuts="off"` on the dialog,
  turns off the slash key and every command's `keys`; Control or Command K is a modified key and stays. Give
  people the switch in your settings page; the specimen has a checkbox for it.
- A native `<dialog>` opened with `showModal()`: the page behind is inert, focus is trapped, Escape closes it,
  focus returns to whatever had it, and a click on the backdrop closes it. It opens clean: the query of the
  last time is gone.
- Focus goes straight to the field. Arrow Down and Up move the active option (wrapping, skipping options that
  are unavailable), Page Down and Page Up jump by five, Enter runs it. Focus never leaves the field: the list
  is not a Tab stop even though it scrolls (`tabindex="-1"`), and pressing in it, on an option, a group label
  or the padding, keeps the caret in the field.
- Results are grouped (Recent, Pages, Actions, and your own groups). With nothing typed, the Recent group
  comes first. Typing filters across names, keywords and hints, ignoring case and accents; names that start
  with the word rank first, then word starts, then anywhere. The matched letters are bold and underlined.
- A command can be unavailable: it stays in the list, muted, with the reason in its hint, and cannot be run.
  The reason has to be true: offer "Send payment reminders" while an invoice is overdue, and disable "Undo
  last change" ("Nothing to undo yet") when there is nothing to undo.
- A command that depends on state is changed with `updateCommand(id, patch)`, not shown twice. A theme command
  reads "Switch to dark theme" in light and "Switch to light theme" in dark, so it never offers the theme that
  is already on; the specimen does this from a `data-theme` observer, and the palettes that are open keep the
  active option while it happens.
- No results replaces the list with a message that repeats the query.
- Running a command closes the dialog, returns focus, and sends `wt-palette:run`. A command with an `href`
  navigates unless the host cancels the event.
- The topbar: links with a current page, a notifications button whose name carries the count, an account
  link, and below 720px the links fold behind a Menu button and the search trigger becomes an icon.

## Anatomy

```
header.wt-tb[data-wt-topbar]                container for the 720px query
├─ div.wt-tb__bar
│  ├─ button.wt-tb__menu-btn[data-menu-button]         narrow only; aria-expanded, aria-controls
│  ├─ a.wt-tb__brand
│  ├─ nav[aria-label=Primary] > ul.wt-tb__nav[data-nav] > li > a.wt-tb__link[aria-current=page]
│  └─ div.wt-tb__right
│     ├─ button.wt-tb__search[data-palette-trigger="#id"]   aria-haspopup=dialog, aria-keyshortcuts
│     ├─ button.wt-tb__icon                                notifications, the badge is decoration
│     └─ a.wt-tb__icon                                     account
dialog.wt-cp[data-wt-palette]               the palette; the script fills it
│   data-commands="#json"                   a JSON script with the commands
│   data-global-shortcut                    this one owns Control+K and the slash key
└─ div.wt-cp__panel
   ├─ div.wt-cp__field > input[role=combobox]
   ├─ div.wt-cp__list[role=listbox] > div[role=group] > div[role=option]
   ├─ p.wt-cp__empty
   └─ div.wt-cp__foot                        key hints; hidden on phones
```

A command is `{ id, group, label, hint, keys, icon, href, keywords, recent, disabled }`. `id` must be unique;
`recent: true` also lists it first when nothing is typed. `hint` is a line of text that describes or explains
(a customer and an amount, the reason a command is unavailable); `keys` is a shortcut, and shows as the hint
when there is no `hint`. The same palette also works inline: use a `div`
instead of a `dialog`, and it is a combobox and list in the page with no dialog around it (the specimen's
state examples are this form).

## States

| State | What shows | How to reach it |
|---|---|---|
| Closed | The topbar; the trigger shows the shortcut | Rest |
| Open, empty query | Recent, then every group, the first option active | Trigger, Control+K, slash |
| Typing | Groups with matches only; bold underlined matches; first match active | Type |
| Unavailable command | Muted, with a reason, skipped by the arrow keys | `disabled: true` |
| No results | A message in place of the list; `aria-expanded="false"` | A query that matches nothing |
| Narrow topbar | Menu button, icon search, 44px targets | Container under 720px |
| Narrow palette | Almost full width, 44px options at least, no footer of key hints; a hint that describes or explains drops under the name and wraps instead of being cut, a shortcut stays beside it | Viewport under 560px |

## Tokens it reads

`--wt-bg` (the bar, the trigger), `--wt-surface` (the palette, key caps), `--wt-surface-2` (hover, the
active option, the current link, the avatar), `--wt-text`, `--wt-muted`, `--wt-border`, `--wt-border-strong`
(the trigger, the palette's edge), `--wt-accent` and `--wt-on-accent` (the active option's bar, the current
link's bar, the notification badge), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`,
`--wt-font-mono` (key caps), `--wt-space`, `--wt-duration`.

It reads nothing else. The palette and the folded menu carry the one small shadow, `--wt-text` mixed to 12%
with `color-mix()` (Chrome and Edge 111, Safari 16.2, Firefox 113; without it they keep their border and no
shadow). The scrim behind the dialog is `--wt-scrim`, derived from the table and set in both theme blocks, the
same token and values as the modal dialog: `--wt-text` at 45% in light and `--wt-bg` at 72% in dark, so it
dims the page in both. Keep `--wt-scrim` when you map the tokens. A browser whose `::backdrop` does not
inherit the page's custom properties shows no scrim; the dialog is still modal and the page behind it inert.
`--wt-danger`, `--wt-success` and `--wt-warning` are not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Command+K (Mac) / Control+K | anywhere | Opens the palette; closes it if it is open; does nothing while another modal is open |
| / | anywhere but a text field or a modal | Opens the palette |
| A command's keys (C, Shift C, G then D) | anywhere but a text field or a modal | Runs that command, without opening the palette |
| Down / Up | palette field | Next / previous available option, wrapping |
| Page Down / Page Up | palette field | Five options on, or back, stopping at the ends |
| Enter | palette field | Runs the active command and closes the dialog |
| Escape | palette | Closes it and returns focus to where it was |
| Escape | inline palette | Clears the field |
| Tab | topbar | Menu button (narrow), brand, each link, search, notifications, account |
| Enter or Space | Menu button | Shows or hides the links (narrow); Escape closes and returns focus |

Text editing keys (Left, Right, Home, End, Delete) stay with the field; the list is driven only by the keys
above.

## Accessibility notes

- **Dialog.** A native modal `dialog` with `aria-label`. The browser makes the page behind it inert and
  restores focus on close.
- **Combobox.** `role="combobox"` with `aria-controls` to the listbox, `aria-autocomplete="list"`,
  `aria-expanded` (false when there are no results) and `aria-activedescendant` for the active option, which
  also carries `aria-selected="true"`. Options sit in named groups, and an unavailable one has
  `aria-disabled="true"`.
- **Live region.** A polite `role="status"` says "6 results." or "No results." after a 200ms pause in typing.
  It does not speak on open.
- **Single-key shortcuts.** Character key shortcuts can be switched off (WCAG 2.1.4) and never fire in a
  text field, while an input method is composing, with a modifier held, or over a modal (native or ARIA), so
  they cannot be set off by dictation into a text box or by a browser shortcut. A shortcut that is only a label has no `aria-keyshortcuts`: the attribute cannot
  express a sequence, so the hint stays visible text, and it is part of the option's name ("Dashboard G then D").
- **The list is not a Tab stop.** Some browsers make a scrolling box focusable from the keyboard. The list has
  `tabindex="-1"`, so Tab from the field leaves the palette's content instead of stopping on a box that does
  nothing; the options are reached with the arrows, as the combobox pattern says.
- **Trigger.** Named "Search or jump to" at every width, with `aria-haspopup="dialog"` and
  `aria-keyshortcuts`. The key caps next to it are `aria-hidden`.
- **Notifications.** The name carries the number ("Notifications, 3 unread"); the badge is decoration.
- **Not by colour.** The active option has a tint and an accent bar; a match is bold and underlined; the
  current link has a bar and a heavier weight.
- **Contrast.** Hints and group labels on the palette (`--wt-muted` on `--wt-surface`) 5.6:1 in light and
  6.7:1 in dark, on the active row (`--wt-surface-2`) 5.1:1 and 5.8:1; the trigger's text (`--wt-muted` on
  `--wt-bg`) 6.0:1 and 7.5:1; the badge (`--wt-on-accent` on `--wt-accent`) 6.1:1 and 7.9:1; the field and
  trigger borders (`--wt-border-strong` on `--wt-bg`) 3.75:1 and 4.15:1.
- **Targets.** 36px; 44px in a container under 720px (topbar) and under 560px (palette options).
- **Forced colours.** The active option gets a `Highlight` outline.
- **Reduced motion.** `--wt-duration` drops to 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: the `header`, and the
   `dialog` anywhere in the page. Point the trigger at the dialog with `data-palette-trigger="#main-palette"`.
   Make your first `a` and `nav` your own; drop the inline `.spec-` wrappers.
3. Add a JSON script with your commands and point `data-commands` at it. Group names are free text; the
   order of the groups with nothing typed is set at the top of `results()` in the script.
4. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-palette]` and `[data-wt-topbar]` and keeps the instances on the elements as `wtPalette` and
   `wtTopbar`.
5. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
6. Delete the specimen script's click handler on `.wt-tb a` (it keeps the sample links on the page).

```js
const palette = document.querySelector("#main-palette").wtPalette;

document.addEventListener("wt-palette:run", (event) => {
  const { id, group, href, via } = event.detail;           // via: "palette" or "shortcut"
  if (id === "theme") { event.preventDefault(); toggleTheme(); }   // your own action
  // a command with an href navigates by itself unless you cancel the event
});

palette.open();                                             // from any button of your own
palette.updateCommand("theme", { label: "Switch to light theme", icon: "sun" });   // when the state changes
palette.setShortcuts(false);                                // the host's switch for single-key shortcuts
```

Events, bubbling from the dialog: `wt-palette:open` and `wt-palette:run` (cancelable; `detail.id`,
`detail.label`, `detail.group`, `detail.href`, `detail.via`).

## Known limits

- The commands are read once at start and filtered in the browser. For a large or server-side index, listen
  for input yourself, fetch, and re-render the list; the markup and keys stay the same.
- Matching is substring and word-start, not fuzzy: "ivc" does not find "Invoices". Each group shows at most
  seven results.
- Shortcuts match the character the key produces (`event.key`), so they follow the keyboard layout: on a
  layout where "g" is not a Latin letter, they do not fire. The page needs one palette with
  `data-global-shortcut`, and shortcuts are read from that palette's commands only. Two commands with the same
  keys: the first wins. A key that is both a whole shortcut and the start of a sequence runs the shortcut.
- Commands cannot take arguments or open a second step.
- The shortcut hint reads the platform string to choose Command or Control; where that is wrong, set the
  hint's text yourself.
- Native `dialog` needs Chrome and Edge 37 or later, Safari 15.4, Firefox 98. The topbar's folding uses
  container queries (Chrome 105, Safari 16, Firefox 110).
