# Popover and tooltip

Two small overlays that point at what they explain, built on one positioning routine. A **tooltip** names
or describes a control; it holds text only, and opens on hover or keyboard focus after a delay you
control. A **popover** is a small non-modal dialog opened by a button; it holds a form, a question or
an explanation. Both have an arrow aimed at the middle of their trigger, move to another side when there is
no room, and slide along that side to stay on screen. Both are manual popovers in the top layer,
so nothing clips them. Plain JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern:** WAI-ARIA APG "Tooltip" for the tooltip (`role="tooltip"`, `aria-describedby`, shown on
focus and hover, dismissed with Esc). For the popover there is no APG pattern of its own; the closest is
the "Disclosure" button (`aria-expanded`, `aria-controls`) revealing a non-modal "Dialog" (`role="dialog"`,
or `alertdialog` for a question).

**What must work:**

- Tooltip: opens after a delay on pointer hover (500ms by default, set by `data-wt-tip-delay` on the
  trigger or any ancestor, 0 for none); opens at once on keyboard focus, but not on the focus a mouse
  click leaves behind; closes on pointer leave (not while keyboard focus is what opened it and the trigger still has focus), blur, a press on the trigger, or Esc.
- Hoverable and persistent (WCAG 1.4.13): a short grace period lets the pointer cross onto the tooltip and
  it stays while the pointer is on it or on the trigger. Esc hides it without the page around it hearing
  the key, so a dialog holding the tooltip stays open.
- Moving from one trigger to another while a tooltip is open, or within 300ms of one closing, opens the
  next at once instead of waiting again.
- A tooltip is attached by attribute (`data-wt-tooltip="Bold"`, optional `data-wt-tooltip-kbd="Ctrl B"`).
  It is made the control's description unless it only repeats the control's name.
- Popover: a button with `aria-expanded` and `aria-controls` toggles it. Focus moves to the marked
  control, else the first control, else the panel itself. Esc closes and returns focus to the button;
  Tab off the last control moves on into the page and closes it; a click outside closes it; opening one
  closes the other.
- Both choose their side (`top`, `right`, `bottom`, `left`, with `-start` or `-end` for popovers). If that
  side has no room they try the opposite side, then the two sides across (top and bottom for a left or right
  panel, left and right for a top or bottom one, the roomier first), and when nothing fits they take the side
  with the most room. Only the cross axis is slid to keep 8px from the screen edge, so a panel that found
  room never lies on its trigger, and the arrow keeps pointing at the trigger's middle (it stops 12px short
  of a corner). A side popover on a 360px screen therefore opens above or below its trigger. They
  reposition on resize and scroll, and return to the wanted side when there is room again.
- A disabled control that must still explain itself uses `aria-disabled`, not `disabled`, so it can
  take focus and show its tooltip.

## When to use it, and when not

Use a tooltip for a label or a one-line hint on a control that has no visible text (an icon button), to
reveal text that is cut off, or to say why a control is unavailable. Use a popover for a short form, a
confirmation, or an explanation that is too long for a line and too small for a dialog.

Do not use it when:

- The information is essential. Touch screens have no hover, so a tooltip must never be the only place
  a thing is said. Put the label on the control, or the text on the page.
- The content has controls in it and is opened on hover. Use a popover opened by a click.
- The task needs the page held still or several steps. Use a modal dialog or a drawer.
- A long list of choices is needed. Use a menu or a combobox.

## Anatomy

```
Tooltip (made by the script from a trigger's attributes)
  div.wt-tip [role=tooltip] [popover=manual] [data-side]
    span (text)  span.wt-tip__kbd (optional key hint)  span.wt-pop__arrow

Popover (authored)
  div.wt-pop-wrap [data-wt-popover]
    button [aria-haspopup=dialog] [aria-expanded] [aria-controls]        the trigger
    div.wt-pop [role=dialog | alertdialog] [aria-labelledby] [popover=manual] [data-placement]
      h3.wt-pop__title   p.wt-pop__text   ...controls...   div.wt-pop__actions
      span.wt-pop__arrow
```

The popover panel sits right after its button in the document, so Tab order follows what you see: the
button, then the panel's controls, then the rest of the page.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Tooltip closed | Nothing | `popover` hidden |
| Tooltip open | Reversed colours (`--wt-text` fill, `--wt-bg` text), arrow, 120ms fade | `role="tooltip"`, the trigger's `aria-describedby` |
| With a key hint | A small outlined key label after the text | Part of the tooltip's text |
| Disabled trigger | The control is muted; its tooltip says why | `aria-disabled="true"` |
| Long text | Wraps at 260px | |
| Popover closed | Nothing | `aria-expanded="false"` |
| Popover open | Surface panel with border, shadow and arrow; trigger shaded | `aria-expanded="true"`, `role="dialog"` |
| Question | Same panel; opens on the safe choice | `role="alertdialog"`, `aria-describedby` |
| Moved, slid | On the opposite or an adjacent side, or slid along the edge, with the arrow still on target | `data-side` on the panel; `--wt-arrow-x` or `--wt-arrow-y` |
| Narrow | Panels stay 8px inside the screen; buttons are 44px | Media query |
| Reduced motion | No fade | `prefers-reduced-motion` |

## Tokens it reads

`--wt-text` and `--wt-bg` (the tooltip, reversed), `--wt-surface` (popover), `--wt-surface-2` (open
trigger, hover), `--wt-muted` (popover text, disabled), `--wt-border` (popover edge), `--wt-border-strong`
(buttons), `--wt-accent`, `--wt-on-accent`, `--wt-danger`, `--wt-focus`, `--wt-radius`, `--wt-radius-sm`,
`--wt-font`, `--wt-font-mono`, `--wt-space`, `--wt-duration`. One floating shadow is mixed from
`--wt-text`. The reversed tooltip means no extra colour is needed, in light or in dark.

Contrast was measured on the rendered page in both themes (light / dark): tooltip text and key hint on
the tooltip fill 17.2 / 15.3; popover title 15.9 / 13.8; popover text (muted) 5.6 / 6.7; error (danger)
6.0 / 6.5; field border on the panel 3.8 / 4.2; primary and danger button text 6.1 and 6.5 / 7.9 and 7.1;
disabled button text 5.6 / 6.7; focus ring on the page 6.1 / 8.1. The popover edge is a quiet 1.4 / 1.6
against the page, which is decoration; the shadow and the content carry the shape.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab, Shift + Tab | To a tooltip trigger | The tooltip shows at once and hides when focus moves on |
| Esc | A tooltip is showing | Hides it; the key goes no further |
| Enter, Space | A popover button | Opens it; focus moves inside |
| Esc | In a popover | Closes it; focus returns to its button |
| Tab | Last control of a popover | Moves to the next control on the page and closes the popover |
| Enter | In a popover's form | Submits it (your handler decides when to close) |

## Accessibility notes

- **Tooltip.** `role="tooltip"`, tied to its trigger with `aria-describedby` unless it repeats the
  trigger's name. It contains no controls and is never the only source of information.
- **Names.** An icon-only trigger needs its own `aria-label`; the tooltip is the sighted version of it.
- **Hover and focus parity.** Everything a hover shows, keyboard focus shows too, immediately.
- **Dismissal.** Esc, pointer leave, blur and pressing the trigger all hide it (WCAG 1.4.13 dismissible,
  hoverable, persistent).
- **Popover.** The trigger has `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`. The panel
  is a dialog named by its title (`aria-labelledby`); a panel with nothing to press takes focus itself so
  it is read from the top.
- **Not modal.** Nothing behind a popover is made inert, and Tab is not trapped.
- **Motion.** The fade stops under `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts
   with the tokens (delete them if your page defines `--wt-*` already). The second block is the buttons
   used inside popovers; skip it if you have your own.
2. For a tooltip, add `data-wt-tooltip="Text"` to any button or link, and optionally
   `data-wt-tooltip-kbd="Ctrl B"` and `data-wt-tooltip-placement="bottom"`. For a popover, copy one
   `.wt-pop-wrap` from the markup; keep `aria-controls` and `aria-labelledby` pointing at the right ids.
3. Copy the icon sprite if you use the icons (Tabler, MIT).
4. Copy the behaviour `<script>` between the component fences. It wires every `[data-wt-tooltip]` and
   `[data-wt-popover]` on load and defines no globals.
5. Close a popover from your own code with `wrap.wtPopover.close(true, "saved")`; listen for
   `wt-popover-open` and `wt-popover-close` (`detail.returnValue`).

| Attribute | On | Meaning |
|---|---|---|
| `data-wt-tooltip` | trigger | The tooltip text (set at any time; read on each show) |
| `data-wt-tooltip-kbd` | trigger | A key hint shown after the text |
| `data-wt-tooltip-placement` | trigger | `top` (default), `right`, `bottom`, `left` |
| `data-wt-tip-delay` | trigger or ancestor | Milliseconds of hover before it opens; 500 by default |
| `data-placement` | popover panel | `bottom` (default), or any side with `-start` or `-end` |
| `data-wt-initial-focus` | control in a popover | Where focus starts |
| `data-wt-popover-close` | button in a popover | Closes it; `value` is the return value |

## Known limits

- Tooltips are for hover and keyboard focus. There is no long-press on touch; do not rely on them there.
- The popover panel does not scroll: keep its content short, or the arrow would be clipped.
- Position is computed when it opens and on resize and scroll; it does not follow a trigger that moves
  for other reasons, such as an animation.
- Tooltip text is plain text; use a popover for anything richer.
- Needs the Popover API (Chrome 114, Safari 17, Firefox 125); without it the script falls back to
  `hidden` and a fixed position, which a transformed ancestor can clip.
- Checked in Chromium with scripted pointer, keyboard and placement tests, including 360px and a
  flip near the top edge, and a sweep of every placement of every popover and tooltip at 360, 320 and 1280px
  (none lies on its trigger or off screen). Not tested in Safari or Firefox, or by hand with a screen reader.
