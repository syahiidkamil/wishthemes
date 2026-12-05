# Modal dialog

A window that sits on top of the page and holds everything else still until it is answered. It is built
on the native `<dialog>` element opened with `showModal()`, so the browser supplies the top layer, the
inert page behind it and the Escape key; the script adds what the element does not do: a Tab loop that
wraps, an initial focus rule, a scroll lock without a layout jump, guarded dismissal, a busy state and
focus return. It follows the WAI-ARIA Authoring Practices dialog (modal) pattern, and the alert dialog
pattern for confirmations. Plain JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern:** WAI-ARIA APG "Dialog (Modal)"; the confirm variants are "Alert and Message Dialog"
(`role="alertdialog"`).

**What must work:**

- Opens from any button with `data-wt-modal-open="#id"`, or from script with `el.wtModal.open()`. Focus
  moves inside, to the element marked `data-wt-initial-focus`, else the first control in the body, else
  the main action in the footer. A destructive question starts on its safe choice.
- The page behind is inert and does not scroll, and the page does not shift sideways when the scrollbar
  goes away. A second dialog opened on top keeps the lock until the last one closes.
- Tab and Shift+Tab stay inside and wrap from the last control to the first and back, including when
  focus sits on the title or the panel. Radio groups count as one stop.
- Esc, a click on the backdrop, the close button and any `data-wt-modal-close` button ask to close; the
  host can veto each with the cancelable `wt-modal-dismiss` event (used for "Discard changes?"). A press
  that starts inside the panel and ends on the backdrop does not close it. `data-backdrop="static"`
  ignores the backdrop.
- Busy: while a save runs, all of those are ignored and the panel pulses, the primary button shows
  progress and keeps focus, and the result is announced. Hammering Esc does not close it.
- Focus returns to the element that opened the dialog, or to `data-return-focus`.
- Four sizes (small 400, medium 560, large 760, full screen), a header with title, description and
  close button, a body that scrolls between a fixed header and footer, footer actions that stack on
  narrow panels with 44px targets.
- A scrolling body becomes a focusable, named region so the keyboard can scroll it.
- An inline notice slot for a failed save, with the form kept as it was.

## When to use it, and when not

Use a modal dialog when the page cannot sensibly continue until the person answers: a destructive
confirmation, a short form that creates something, a choice that needs focus and room, a review that
must be read before it is accepted.

Do not use it when:

- The message is only information. Use a toast, a banner or an inline message; a modal for "Saved" is
  an interruption with nothing to decide.
- The person needs to look at the page while they work, for example a form that refers to a table.
  Use a drawer or a popover, which leave the page usable.
- The task is long or has several steps with their own URLs. Make it a page.
- It would open from inside another dialog more than once. One question on top of a form is fine (the
  specimen does it); deeper than that is a sign the flow should be a page.

## Anatomy

```
<dialog class="wt-modal" data-size="md">      .wt-modal       the full-viewport frame; a click on it is a backdrop click
┌ .wt-modal__panel ─────────────────────────┐   the card (a <form> or a <div>)
│ .wt-modal__head                            │
│   .wt-modal__title   .wt-modal__desc   [x] │   h2, description, close button
│ .wt-modal__body                            │   scrolls; becomes a region when it overflows
│   .wt-modal__alert  (optional notice)      │
│   ...your content                          │
│ .wt-modal__foot                            │   actions, main action last
│   .wt-modal__foot-start    [Cancel] [Save] │   optional left slot for a hint or a link
│ .wt-modal__sr  role=status                 │   visually hidden announcements
└────────────────────────────────────────────┘
```

- The title is an `h2` and names the dialog through `aria-labelledby`; the description is wired with
  `aria-describedby`.
- The primary button is marked `data-wt-modal-primary` and holds its label in `.wt-btn__label`, so the
  busy state can swap it for `data-busy-label` and put it back.
- A button inside the dialog with `data-wt-modal-close` asks to close; its `value` becomes
  `dialog.returnValue` and arrives in the `wt-modal-close` event.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Closed | Nothing rendered | `<dialog>` without `open` |
| Open | Panel centred on a scrim, rise and fade of 180ms | `open`, `aria-modal="true"`, page inert |
| Small, medium, large, full | 400, 560, 760px, or the whole viewport with no radius | `data-size` |
| Alert dialog | Same panel; the small ones have no close button because the question needs an answer; focus on the safe action | `role="alertdialog"` |
| Long content | Header and footer rules appear only when content hides behind them | `data-stuck` on head and foot; body gets `role="region"`, `tabindex="0"` |
| Field error | Danger border and a message tied to the field, focus on the field | `aria-invalid`, `aria-describedby` |
| Busy | Spinner and busy label on the primary button, close button dimmed | `aria-busy="true"` on the panel, `aria-disabled` on the buttons, announcement |
| Save failed | Notice in the body, form kept, button back to normal | Announced through the status region |
| Disabled action | The primary button is muted until the form can be sent | `aria-disabled="true"` (still focusable) |
| Static backdrop | A click outside pulses the panel and stays | `data-backdrop="static"` |
| Narrow | Under 380px of panel width the footer stacks, main action on top, 44px tall; the close button is 44px | `@container` on the panel |
| Reduced motion | No entrance, no pulse, no spinner spin | `prefers-reduced-motion` |

## Tokens it reads

`--wt-surface` (panel), `--wt-bg` (secondary button fill, notice fill), `--wt-surface-2` (hover),
`--wt-text`, `--wt-muted` (description, close icon, disabled), `--wt-border` (panel edge, header and
footer rules), `--wt-border-strong` (secondary button), `--wt-accent` and `--wt-on-accent` (primary
button), `--wt-danger` (danger button, notice, error), `--wt-warning` (warning notice), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The scrim is
`--wt-scrim`, derived from the table: `--wt-text` at 45% in light, `--wt-bg` at 72% in dark. The one
shadow is mixed from `--wt-text`, so there is no colour outside the tokens. `--wt-modal-w` (set by
`data-size`) is the panel's maximum width.

Contrast was measured on the rendered page for every pair used, in both themes (light / dark): title on
panel 15.9 / 13.8; description, hint and close icon (muted) on panel 5.6 / 6.7; secondary button text
17.2 / 15.3; primary button text on accent 6.1 / 7.9; danger button text on danger 6.5 / 7.1; danger text
on panel 6.0 / 6.5; warning text on panel 5.5 / 8.4; disabled button text on its fill 5.6 / 6.7; focus
ring on panel 5.6 / 7.2; selected option border on its fill 6.1 / 8.1. `--wt-border-strong` now clears
3:1 on every ground (3.47:1 on `--wt-surface` in the light theme), and the specimen's text fields still
mix 15% of the text colour into that border (4.3 / 4.7). Buttons keep the plain token border because
their label, not the border, identifies them.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab | Any control | Next control; from the last control to the first |
| Shift + Tab | Any control | Previous control; from the first (or the title) to the last |
| Esc | Anywhere in the dialog | Asks to close; ignored while busy; a veto from `wt-modal-dismiss` keeps it open. In a nested dialog only the top one closes |
| Enter | In a text field of a form | Sends the form |
| Enter, Space | On a button | Presses it |
| Arrow keys | On a radio group | Move the choice (the browser's own behaviour) |
| Arrow Down, Arrow Up, Page Down, Page Up, Home, End | On the scrolling body | Scroll it |

## Accessibility notes

- **Roles.** `dialog` (or `alertdialog`) with `aria-modal="true"`, named by `aria-labelledby` (the title),
  described by `aria-describedby`. The native element makes the rest of the page inert, so a screen
  reader cannot wander behind it.
- **Initial focus** follows the APG advice: a control, not the dialog; the safe action for destructive
  questions; the title (`tabindex="-1"`) when the content is long and reading must start at the top.
- **Scrolling body.** When it overflows it gets `tabindex="0"`, `role="region"` and
  `aria-labelledby` pointing at the title, so keyboard users can scroll it and screen readers announce
  it. It goes back to plain when it fits (checked on open and on resize).
- **Live region.** A polite `role=status` region inside each dialog announces busy, failure and
  result messages; it is emptied and refilled after 60ms so identical text is read again.
- **Busy and disabled actions** use `aria-disabled`, not `disabled`, so the button stays in the tab
  order and keeps focus while it works.
- **Focus return.** On close, focus goes back to the opener. If the opener is gone, to the element
  named by `data-return-focus`.
- **Escape.** Handled on `keydown` and also on `cancel`, so a browser's own double-Escape rule cannot
  close a busy dialog.
- **Motion.** `--wt-duration` is 0ms under `prefers-reduced-motion`; the entrance, pulse and spinner stop.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties, delete the token rules
   and keep `--wt-scrim`. Set `--wt-font: inherit` to take your page's typeface. The second fenced block
   holds the `.wt-btn` buttons; skip it if you have your own and give them the classes' roles
   (primary, danger, quiet, `.is-busy` spinner, `aria-disabled` look).
2. Copy the icon `<symbol>` sprite (the close icon is Tabler, MIT) and one `<dialog class="wt-modal">`
   from the markup block. Change the ids so `aria-labelledby` and `aria-describedby` still point at
   the title and description. Put the dialogs anywhere in the body; they render in the top layer.
3. Copy the behaviour `<script>` between the component fences. It wires every `dialog.wt-modal` on load
   and defines no globals. After adding dialogs later, run
   `document.dispatchEvent(new CustomEvent("wt-modal-scan"))`.
4. Open it with `<button data-wt-modal-open="#my-dialog">` or `document.querySelector("#my-dialog").wtModal.open()`.

Configuration:

| Attribute | On | Meaning |
|---|---|---|
| `data-size="sm\|md\|lg\|full"` | dialog | Panel width: 400, 560, 760, or the whole viewport |
| `role="alertdialog"` | dialog | A question that needs an answer; use with a safe `data-wt-initial-focus` |
| `data-backdrop="static"` | dialog | A click outside pulses the panel instead of closing |
| `data-return-focus="#sel"` | dialog | Where focus goes if the opener no longer exists |
| `data-wt-initial-focus` | any control or the title | Where focus starts |
| `data-wt-modal-close` | button | Asks to close; its `value` is the return value |
| `data-wt-modal-primary`, `data-busy-label` | button | The button `setBusy()` marks, and its label while busy |

Script API on the dialog element (`el.wtModal`): `open(opener?)`, `close(value?)` (no questions asked),
`requestClose(reason, value?)` (what Esc and the backdrop call), `setBusy(on, announcement?)`,
`announce(text)`, `busy`. Events, all bubbling: `wt-modal-open`; `wt-modal-dismiss` (cancelable,
`detail.reason` is `escape`, `backdrop` or `button`, `detail.value`); `wt-modal-close`
(`detail.returnValue`).

## Known limits

- There is no exit animation; the dialog closes at once. Entrance only.
- Written for left-to-right text: the footer's hint slot and the close button use physical margins.
  Mirror them for right-to-left.
- Needs `<dialog>.showModal()` (Chrome 37, Firefox 98, Safari 15.4), container queries (Chrome 105,
  Safari 16, Firefox 110) and `color-mix()` (Chrome 111, Safari 16.2, Firefox 113). Older browsers lose
  the scrim tint and the narrow layout.
- Close a dialog before removing it from the DOM, or the scroll lock stays on.
- Page scroll lock is `overflow: hidden` on the root. Some older iOS versions still let the page behind
  scroll with a swipe.
- Non-modal variants (a panel that leaves the page usable) are not in this file; see the drawer and
  popover components.
- Checked in Chromium with scripted keyboard and pointer tests, including 360px and a 640x320
  landscape screen. Not tested in Safari or Firefox, and not by hand with VoiceOver, NVDA or JAWS.
