# Avatar group with status

A row of people drawn as discs of initials, overlapping, each with an optional presence dot that differs by
shape as well as colour. When there are more people than fit, a +N button opens the whole list. Names, roles
and status are in each avatar's accessible name and in a tooltip for sighted pointer and keyboard users.

**Use it** to show who is on a project, a document, a thread or a meeting: two to about a dozen people, where
the question is "who", not "tell me about each one".

**Do not use it** when:

- Each person needs a card, a profile or an action menu. Use a list or a table of people.
- Presence is the point of the screen (a team roster, a call). Use a list with the status written out.
- You need photographs. This component is initials only; see "Known limits" for how to add images.

## Behaviour

Pattern: no APG pattern for an avatar group. Closest is the **Disclosure** pattern for the +N list, with
the **Tooltip** pattern's dismissal rules (Escape, hoverable, persistent while focused) for the names.

What must work:

- The group is a named list. Each avatar is an `img` (or a button when interactive) whose name carries
  person, role and status: "Priya Raman, Design lead, online".
- Initials come from the first letter of the first and last word of the name; accents and non-Latin
  letters are kept; one name gives one letter; an empty name gives "?".
- Four statuses, four shapes: online (solid dot), away (dot with clock hands), busy (dot with a bar),
  offline (empty ring). No status, no dot. Colour is never the only signal.
- Past `data-max` people the rest go behind a +N button. If only one person would be hidden, that person is
  shown instead of a "+1" button.
- The +N button is a disclosure: Enter or Space toggles `aria-expanded`, Escape closes the list and keeps
  focus on the button, a click outside or Tab out of the list closes it, and a list taller than 16rem is a
  scroll box that Tab can enter. The list lists everyone with a status word, never colour alone.
- Hover or keyboard focus shows a tooltip with the name, role and status. It stays while the pointer is on
  it, Escape dismisses it, and it never traps the pointer.
- Interactive groups (`data-interactive`): every avatar and every list row is a button that fires
  `wt-ag:select`; the list closes after a choice and focus returns to +N.
- Empty (a sentence and the add button), one person, loading (busy, empty discs) and long content.
- The opened list stays inside the viewport at 360px.

## Anatomy

```
.wt-ag[data-wt-ag][data-people][data-size][data-max][data-label]    root
├─ ul.wt-ag__list[aria-label="Review team, 8 people"]
│  ├─ li.wt-ag__item (z-order falls with --i, so each dot stays on top of the next disc)
│  │  └─ span|button.wt-ag__avatar[role=img][aria-label]
│  │     ├─ span.wt-ag__initials[aria-hidden]
│  │     └─ span.wt-ag__dot[data-status] > svg
│  ├─ li.wt-ag__item--more
│  │  ├─ button.wt-ag__more[aria-expanded][aria-controls]   "+4"
│  │  └─ div.wt-ag__pop[role=group][hidden]
│  │     ├─ p.wt-ag__pop-title                "Review team" + "8 people, 3 online"
│  │     └─ ul.wt-ag__rows > li > .wt-ag__row (avatar, name, role, status word)
│  └─ li.wt-ag__item--add > button.wt-ag__add
├─ span.wt-ag__summary                        data-summary: "Priya Raman, Tomasz Wieczorek and 6 others"
├─ div.wt-ag__tip[aria-hidden]                tooltip, position: fixed
└─ div[role=status]                           visually hidden
```

The root is an empty `div`; the list is built from the people. People are `{ id, name, role?, status? }`
with `status` one of `online`, `away`, `busy`, `offline`. `data-people` is a selector for a JSON script, or
the JSON itself.

Root attributes: `data-size` (`sm` 28px, `md` 36px default, `lg` 48px, `xl` 64px), `data-max` (default 4),
`data-label` (names the list and the panel), `data-stack="spread"` (no overlap), `data-interactive`,
`data-add`, `data-summary`, `data-open` (start with the list open), `data-state="loading"`.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Overlapping discs, dots, +N, optional summary | People with more than `data-max` |
| Statuses | Solid, clock, bar, ring | `status` on a person |
| Hover or focus | Tooltip with name, role, status | Pointer; Tab to an interactive avatar |
| List open | Panel under +N, everyone with a status word | Activate +N |
| Interactive | Avatars and rows are buttons | `data-interactive` |
| On a panel | Ring takes the panel colour | `--wt-ag-ring` |
| One person, nobody | One disc; or a sentence and the add button | Fewer people |
| Loading | Empty discs, `aria-busy` | `data-state="loading"` |
| Long content | Names wrap in the list, summary wraps | Long names |
| Touch | 44px buttons; interactive groups spread out | `pointer: coarse` |

## Tokens it reads

`--wt-bg` (the ring, the chip, the panel), `--wt-surface-2` (discs, hover, loading discs), `--wt-text`,
`--wt-muted` (summary, role, offline ring, add button), `--wt-border` (panel), `--wt-border-strong` (+N
outline), `--wt-success`, `--wt-warning`, `--wt-danger` (status dots), `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. One local property: `--wt-ag-ring`, which
defaults to `--wt-bg`; set it to the colour behind the group so the gap between discs matches the page.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | Interactive avatars | Each avatar is a stop; static avatars are not |
| Tab | +N button | Next stop is the list (when it scrolls) or the next control; leaving the list closes it |
| Enter or Space | +N button | Opens or closes the list; focus stays on the button |
| Enter or Space | Avatar or row (interactive) | Fires `wt-ag:select`; a row also closes the list and returns focus to +N |
| Escape | In the group, or on the page body while the list is open | Closes the list, or hides the tooltip |
| Arrow keys, Home, End | | Not used. This is a disclosure, not a menu |

## Accessibility notes

- **Names.** Static avatars are `role="img"` with `aria-label`; the initials are `aria-hidden`. Interactive
  avatars are buttons with the same label. The list's label includes the count ("Review team, 8 people").
- **Status without colour.** The shape differs, the label says the word, and the list prints it.
- **Tooltip.** Visual only and `aria-hidden`, because the avatar's name already says the same thing; it
  follows WCAG 1.4.13: Escape dismisses it, the pointer can move onto it, and it stays while focus is on the
  avatar. It is `position: fixed`, so no ancestor clips it.
- **Static avatars are not focusable** on purpose; an element with no action should not be a tab stop. If
  sighted keyboard users need the names, turn on `data-summary` (as the specimen does) or `data-interactive`.
- **+N** is named "Show all 8 people, 4 more", has `aria-expanded` and `aria-controls`, and the list is a
  `role="group"` named by its title. A scrollable list is labelled and focusable.
- **Live region.** `setStatus()` announces "Priya Raman is now busy." in a polite status region.
- **Contrast.** Initials and names pass 4.5:1 on `--wt-surface-2` and `--wt-bg`; summary, roles and status
  words in `--wt-muted` pass 4.5:1 on `--wt-bg`, `--wt-surface` and `--wt-surface-2`; the dots and the
  offline ring pass 3:1 against the ring. The add button's dashed border uses `--wt-muted`, which is stronger
  than `--wt-border-strong` on every ground.
- **Targets.** Static discs are 28 to 64px and not targets. +N and Add are 36 to 64px, and 44px at least on
  touch screens; interactive groups spread out on touch so each button can be 44px.
- **Reduced motion.** `--wt-duration` is 0 and the loading discs stop pulsing.
- **Forced colours.** Discs get a `CanvasText` outline.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one root `div` and
   one JSON script, or an inline `data-people` array.
3. Copy the script between its `component: start` and `component: end`. It starts every `[data-wt-ag]`.
   Remove the specimen-only scripts.
4. Map the tokens to your own; `--wt-font: inherit` takes the host typeface.
5. The labels live at the top of the script (`STATUS_LABELS`). Change them for your language.

Root API (nothing on `window`): `root.wtAvatarGroup.setPeople(list)`, `setStatus(id, status)`,
`setOpen(boolean)`. Events from the root, all bubbling: `wt-ag:select` (`detail: { id, name }`),
`wt-ag:add`, `wt-ag:toggle` (`detail: { open }`).

## Known limits

- Initials only, no images. To use photographs, put `<img alt="">` inside `.wt-ag__avatar` in
  `avatar()` (the label on the avatar stays the name) and keep the initials as the fallback while it loads.
  Images are the host's, and the component makes no requests.
- Status is what you give it. There is no presence connection; call `setStatus` when your own updates arrive.
  Changing one status rebuilds the group and closes an open list.
- The list is one panel under the +N button, shifted sideways to fit the viewport; it is not a popover layer
  (no top layer), so an ancestor with `overflow: hidden` can clip it.
- No grouping inside the list, no search, no virtualisation: it is meant for up to about 50 people.
- Each group adds a few document-level listeners (Escape, outside pointer); fine for dozens of groups, not
  for thousands.
- Escape closes an open list when focus is inside the group or on the page body (a list opened with the
  mouse). With focus in another control it is ignored. With several lists open at once, one Escape closes
  every list that qualifies.
- Not verified on a screen reader or a real touch device; touch is emulated.
