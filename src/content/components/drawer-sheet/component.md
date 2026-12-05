# Drawer and sheet

A panel docked to the edge of the screen for forms and detail views: from the right or the left on a
wide screen, from the bottom as a sheet on a narrow one. It is built on the native `<dialog>` element.
Opened modally it holds the page still behind a scrim; opened non-modally it sits beside a page that
stays readable and usable. The header and footer stay put while the body scrolls, the footer can turn
into an "unsaved changes" question without a second dialog, and a bottom sheet can be pulled down to
close. It follows the WAI-ARIA Authoring Practices dialog pattern. Plain JavaScript, no dependencies,
no network requests.

## Behaviour

**Pattern:** WAI-ARIA APG "Dialog (Modal)" when modal. Non-modal, there is no separate APG pattern;
the closest is the same dialog role without `aria-modal`, with no focus trap and Esc handled inside.

**What must work:**

- Opens from a button with `data-wt-drawer-open="#id"` or `el.wtDrawer.open()`, slides in from its edge
  (right, left or bottom) and out again; instant under reduced motion. Focus moves inside, to the title,
  the marked element or the first control.
- Modal: the page is inert and does not scroll, without a layout jump; Tab and Shift+Tab loop inside;
  a click on the scrim closes it. Non-modal (`data-modal="false"`): no scrim, no lock, no trap, Tab
  moves on into the page, Esc closes only while focus is inside the drawer, and the page stays usable.
- Opening it again while it is open (picking another row of a list) replaces the content, moves focus
  to the drawer and announces the change; Esc then returns focus to the last opener.
- Three widths (small 360, medium 480, large 640) and a bottom sheet capped at 92% of the screen
  height; the whole width on a narrow screen.
- A scrolling body between a fixed header and a sticky footer; the rules appear only when content
  hides behind them. A body that scrolls is a focusable, named region.
- Dismissal is guarded: Esc, the scrim, the close button and a drag ask first. With unsaved work the
  footer swaps its buttons for "Keep editing" and "Discard changes"; Esc on that question keeps editing.
  While a save runs nothing dismisses it and the drawer pulses.
- A bottom sheet has a grip: drag it down past 30% of the height to close, less and it springs back.
  Pointer only; Esc and the close button remain the keyboard routes.

## When to use it, and when not

Use a drawer for work that belongs next to the page it came from: editing a record without leaving the
list, reading the details of a selected row, filters on a small screen, navigation on a phone.

Do not use it when:

- The task is a single yes or no. Use a modal dialog.
- The task needs the whole screen or several steps with their own addresses. Make it a page.
- The content is a short hint tied to one element. Use a popover or a tooltip.
- A permanent panel would do. If the side panel is always there, it is layout, not a drawer.

## Anatomy

```
<dialog class="wt-drawer" data-side="right" data-size="md" [data-modal="false"]>
  .wt-drawer__panel                     container for the narrow rules; a <form> or a <div>
    .wt-drawer__grab                    the grip, bottom sheets only
    .wt-drawer__head                    title (h2), description, close button
    .wt-drawer__body                    scrolls; becomes a region when it overflows
      .wt-drawer__alert                 optional notice (a failed save)
    .wt-drawer__foot                    sticky
      .wt-drawer__actions               Cancel, main action; .wt-drawer__foot-start pushes one left
      .wt-drawer__confirm [hidden]      "You have unsaved changes." Keep editing, Discard changes
    .wt-drawer__sr  role=status         visually hidden announcements
```

The dialog is the panel itself, not a frame around it, so a click that lands on the dialog element
outside its own rectangle is a backdrop click.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Closed | Nothing rendered | `<dialog>` without `open` |
| Open, modal | Slides in from its edge over a scrim, 240ms | `open`, `aria-modal="true"`, page inert |
| Open, beside the page | Slides in, no scrim, page not locked | `open`, no `aria-modal` |
| Closing | Slides out, 180ms | `is-closing`; closes when it ends |
| Right, left, bottom | Docked edge, border and shadow on the open side; the sheet is centred and rounded on top | `data-side` |
| Small, medium, large | 360, 480, 640px, or 100% when the screen is narrower | `data-size` |
| Long content | Header and footer rules appear while content is behind them | `data-stuck`; body `role="region"`, `tabindex="0"` |
| Unsaved changes | Footer actions replaced by the question | `.wt-drawer__confirm` visible; announced; focus on Keep editing |
| Busy | Spinner and busy label on the main action, close disabled | `aria-busy`, `aria-disabled`, announcement |
| Save failed | Notice in the body, form kept | Announced |
| Dragging | Sheet follows the pointer | `is-dragging`, inline `transform` |
| Narrow | Footer buttons and close button are 44px | container query on the panel |

## Tokens it reads

`--wt-surface` (panel), `--wt-bg` (secondary button and notice fill), `--wt-surface-2` (hover),
`--wt-text`, `--wt-muted` (description, close icon, grip, disabled), `--wt-border` (edge, rules),
`--wt-border-strong` (secondary button), `--wt-accent` and `--wt-on-accent` (primary button),
`--wt-danger` (danger button, notice), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`,
`--wt-space`, `--wt-duration`. The scrim is `--wt-scrim`, derived from the table (`--wt-text` at 45%
in light, `--wt-bg` at 72% in dark). Shadows are mixed from `--wt-text`. `--wt-drawer-w` and
`--wt-drawer-h` (set by `data-size`) cap the width of a side drawer and the height of a sheet.

Contrast was measured on the rendered page in both themes (light / dark): title on panel 15.9 / 13.8;
description, close icon and grip (muted) on panel 5.6 / 6.7; primary button text on accent 6.1 / 7.9;
danger button text 6.5 / 7.1; notice heading and border (danger) 6.5 and 6.0 / 7.2 and 6.5; field text
17.2 / 15.3; muted status text on the highlighted row 5.1 / 5.8. `--wt-border-strong` now clears
3:1 on every ground (3.47:1 on `--wt-surface` in the light theme), and the specimen's fields still mix
a little text colour into their border (4.3 / 4.7).

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab, Shift + Tab | Modal drawer | Loops inside; from the last control to the first and back |
| Tab, Shift + Tab | Drawer beside the page | Moves on into the page after the last control; nothing is trapped |
| Esc | Inside the drawer | Asks to close. With unsaved work shows the question; on the question it keeps editing. Ignored while busy |
| Enter | In a text field of a form | Saves |
| Enter, Space | On a button | Presses it |
| Arrow Down, Arrow Up, Page Down, Page Up | On the scrolling body | Scroll it |

## Accessibility notes

- **Roles.** `dialog`, named by `aria-labelledby` (the title) and described by `aria-describedby`.
  `aria-modal="true"` and an inert page behind it when modal; neither when not.
- **Focus.** The title carries `tabindex="-1"` and `data-wt-initial-focus` for detail views, so a
  reader starts at the top; forms start on their first field. Focus returns to the opener on close.
  In a modeless drawer, picking another row moves focus to the drawer again, so the change is
  announced and heard from the top.
- **Live region.** A polite `role=status` region inside the drawer announces busy, failure, the
  unsaved-changes question and content changes; it is emptied and refilled after 60ms.
- **Disabled actions** use `aria-disabled`, so they stay reachable and keep focus while busy.
- **Pointer-only drag.** The grip is `aria-hidden`; closing a sheet never requires dragging.
- **Escape** is handled on `keydown` and on `cancel`, so a browser's double-Escape rule cannot close a
  busy drawer.
- **Motion.** The slide, the pulse and the spinner stop under `prefers-reduced-motion`, and the drawer
  closes at once.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it
   starts with the tokens. If your page defines `--wt-*` already, delete the token rules and keep
   `--wt-scrim`. The second fenced block holds the `.wt-btn` buttons; skip it if you have your own.
2. Copy the icon sprite (Tabler, MIT) and one `<dialog class="wt-drawer">` from the markup. Keep the
   ids that `aria-labelledby` and `aria-describedby` point to. The footer's confirm bar is optional;
   without it, `setConfirm()` does nothing.
3. Copy the behaviour `<script>` between the component fences. It wires every `dialog.wt-drawer` on
   load and defines no globals. After adding more later, dispatch `wt-drawer-scan` on the document.
4. Open it with `<button data-wt-drawer-open="#my-drawer">` or `el.wtDrawer.open(opener?)`.
5. For a modeless detail view that should push the page aside, listen for `wt-drawer-open` and
   `wt-drawer-close` and add padding to your layout, as the specimen does at 1200px and wider.

| Attribute | On | Meaning |
|---|---|---|
| `data-side="right\|left\|bottom"` | dialog | Which edge |
| `data-size="sm\|md\|lg"` | dialog | 360, 480, 640px wide; 380, 520, 680px tall for a sheet |
| `data-modal="false"` | dialog | Beside the page: no scrim, lock or trap |
| `data-backdrop="static"` | dialog | A click on the scrim pulses instead of closing |
| `data-return-focus="#sel"` | dialog | Where focus goes if the opener is gone |
| `data-wt-initial-focus` | control or title | Where focus starts |
| `data-wt-drawer-close` | button or link | Asks to close; `value` is the return value |
| `data-wt-drawer-primary`, `data-busy-label` | button | The button `setBusy()` marks, and its busy label |

Script API on the dialog (`el.wtDrawer`): `open(opener?)`, `close(value?)`, `requestClose(reason,
value?)`, `setBusy(on, announcement?)`, `setConfirm(on)`, `announce(text)`, `busy`. Events, all
bubbling: `wt-drawer-open`; `wt-drawer-dismiss` (cancelable; `detail.reason` is `escape`, `backdrop`,
`button` or `drag`); `wt-drawer-close` (`detail.returnValue`).

## Known limits

- The drawer does not resize and has no snap points; a bottom sheet is either open or closed.
- Right-to-left is not mirrored: `data-side="right"` always means the right edge.
- A modeless drawer overlays the page unless you push your layout aside; it does not move other
  content for you.
- Needs `<dialog>` (Chrome 37, Firefox 98, Safari 15.4), container queries and `color-mix()`. Older
  browsers lose the narrow layout and the scrim tint.
- Close a modal drawer before removing it from the DOM, or the scroll lock stays on.
- Checked in Chromium with scripted keyboard, pointer and drag tests, including 360px. Not tested in
  Safari or Firefox, on a real touch screen, or by hand with a screen reader.
