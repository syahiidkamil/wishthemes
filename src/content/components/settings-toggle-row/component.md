# Toggle-switch settings row

## Behaviour

**Pattern:** WAI-ARIA APG Switch. The switch is a native `<input type="checkbox" role="switch">`, so the
state, Space key and form value come from the browser. The row around it is a plain list item.

**Must work:**

- The switch is named by the row's `<label>` and described by its help text (`aria-describedby`).
  Space toggles it. Enter toggles it too, as the Switch pattern allows, and never submits a form.
- The whole row is the click target: the label's `::after` stretches over the row, so pressing the
  description toggles the switch.
- The on state is visible without colour: the knob sits at the far end and carries a tick.
- Optimistic saving. A change shows at once, the row is marked busy, the knob becomes a spinner, and
  presses made while the save is out are ignored without losing focus. On success a "Saved" note
  appears and fades after two seconds. On failure the switch goes back, a message says so, and Retry
  tries the same change again.
- Dependencies: a row can require another switch (`data-requires`). While that one is off, this row is
  disabled, keeps its value, and says why.
- Locked and disabled rows show a visible reason that is part of the accessible description.
- Loading placeholder, label-only row, long text that wraps, right-to-left, 56px rows on touch screens.

## What it is

One row in a settings list: a bold label, a muted sentence of help and a switch at the end. It is the
unit a settings page repeats. It applies its change immediately, so the save flow is part of the
component rather than something every page re-invents. Plain JavaScript, no dependencies, no network
requests; the host supplies the save function.

## When to use it, and when not

Use it for settings that take effect at once and can be undone by flipping them back: notifications,
display preferences, feature toggles.

Do not use it when:

- The change only applies after a Save button. Use a checkbox, which promises nothing until submit.
  A switch that does not act when you flip it is a lie.
- The choice is between two named options rather than on and off ("Monthly or yearly"). Use a
  segmented control or radios.
- The action is destructive or expensive. Use a button with a confirmation.
- More than one of a list may be chosen and the list is long. Use checkboxes.

## Anatomy

```
Email notifications                                  [ (o)  ]     .wt-sw__label, .wt-sw__control
Send me an email when something needs my attention.               .wt-sw__desc
(lock) Required by your workspace.                                .wt-sw__why   (locked or blocked)
Saving...  /  Saved  /  Could not save. Retry                     .wt-sw__note  (after a change)
(visually hidden status region)                                   role=status
```

- `li.wt-sw[data-wt-switch-row]` holds `.wt-sw__text` (label, description, reason, note) and
  `.wt-sw__control` (the real checkbox, transparent, over a drawn track and knob), plus a polite
  status region. Rows sit in a `ul.wt-sw-list` with a hairline between them.
- The drawn track and knob are `aria-hidden`. The checkbox is the only thing assistive technology sees.
- Reason and note elements are optional: leave them out of the markup if a row never needs them.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Off | Hairline track, grey knob at the start | Unchecked switch |
| On | Accent track, knob at the end with a tick | Checked switch |
| Hover (off) | Track border darkens | |
| Focus | 2px ring around the track | `:focus-visible` |
| Saving | Knob is a spinner, "Saving..." note | `aria-busy` on the row, `aria-disabled` on the switch |
| Saved | "Saved" in the success colour for 2s | Polite status "Saved. Weekly summary: on." |
| Could not save | Switch put back, danger note with Retry | Note in `aria-describedby`; polite status "Could not save ... It is still off." |
| Locked or disabled | Muted label, grey track, written reason | Native `disabled`; reason in `aria-describedby` |
| Blocked by a parent | As disabled, with "Turn on X first." | Same, and it lifts when the parent turns on |
| Loading | Grey placeholders | `aria-busy` on the list, "Loading setting" in text |
| Right to left | Text on the right, knob travels the other way | Logical properties throughout |
| Narrow | The switch keeps its size, text wraps, row is 56px high | |

## Tokens it reads

`--wt-bg` (spinner knob), `--wt-surface` and `--wt-surface-2` (disabled and off tracks), `--wt-text`,
`--wt-muted` (help text, off knob), `--wt-border` (hairlines), `--wt-border-strong` (off track border,
disabled knob), `--wt-accent` and `--wt-on-accent` (on track and knob), `--wt-success` ("Saved"),
`--wt-danger` (error), `--wt-focus`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

Contrast was checked for every pair used, in both themes: the off track border on bg (3.75:1 light, 4.15:1
dark), the off knob on its track (5.1:1 or more), the on knob on the accent track (6.1:1 or more), the
tick on the knob (6.1:1 or more), muted text on bg (6.0:1 or more), "Saved" on bg (5.3:1 or more),
error text and the Retry link on bg (6.1:1 or more), focus ring on bg (6.1:1 or more). The off-track border is
at least 3.17:1 on surface and surface-2 too, so the list can sit on a panel.

## Keyboard

| Key | What happens |
|---|---|
| Tab | One stop per row, on the switch. Rows are not roving; there is no list navigation |
| Space | Toggles the switch |
| Enter | Toggles the switch, and is not left to submit an enclosing form |
| Shift+Tab (to Retry) | Focus stays on the switch after a failed save. Retry sits in the text, before the switch in the tab order, so it is one Shift+Tab back. Pressing the switch again tries the same change again |

A disabled switch is skipped by Tab. A switch that is saving stays in the tab order (it is
`aria-disabled`, not `disabled`) so focus is never lost mid-save.

## Accessibility notes

- **Role and state.** `role="switch"` on a checkbox gives "switch, on" or "switch, off". Do not add
  `aria-checked`: the browser derives it from `checked`.
- **Name and description.** The label is a real `<label for>`. The help text, a visible reason and a
  visible note are joined into `aria-describedby` by the script and removed again when they go away.
- **Live region.** One polite `role=status` per row: "Saved. Weekly summary: on." and "Could not save
  Weekly summary. It is still off." The region is emptied and refilled after 60ms so repeated messages
  are read again. Nothing is announced while a save is merely pending: the switch's own change
  is read, and `aria-busy` says the rest.
- **Busy.** `aria-disabled` rather than `disabled` while saving, so the element keeps focus.
- **Target size.** The row is the target. Touch screens get 56px rows.
- **Motion.** The spinner stops and the track and knob transitions drop to 0ms under
  `prefers-reduced-motion`.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It
   starts with the tokens. If your page already defines the `--wt-*` properties (or you map them to your
   own), delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your page's
   typeface.
2. Copy the `<svg class="wt-sw__sprite">` once per page, then a `ul.wt-sw-list` of `li.wt-sw` rows
   between `<!-- component: start -->` and `<!-- component: end -->`. Each row needs a unique
   `id` on its input; its description, reason and note ids are referenced from
   `aria-describedby`. Keep the reason and note `<p>` elements empty and `hidden` unless the row starts
   locked.
3. Copy the behaviour `<script>` between the component fences. It finds every
   `[data-wt-switch-row]` on load and defines no globals.
4. Give each row its save function:

```js
const row = document.querySelector("#sw-digest").closest("[data-wt-switch-row]");
row.wtSwitchRow.save = async (checked, rowElement) => {
  const res = await fetch("/api/settings/digest", { method: "PUT", body: JSON.stringify({ on: checked }) });
  if (!res.ok) throw new Error("save failed"); // rejecting puts the switch back
};
```

Without a `save` function every change is kept and `wt-change` fires at once.

| Attribute | Meaning |
|---|---|
| `data-requires="input-id"` | The row is blocked while the switch with that id is off |
| `disabled` on the input | The row is locked; the script never enables it |
| `data-demo-state`, `data-demo-fail-once` | Specimen only: start in a state, or fail the first save |

The row gets a `wtSwitchRow` property: `checked`, `setChecked(bool)` (no save, no `wt-change`), and
`save`. It dispatches a bubbling `wt-change` with `detail: { id, checked }` after a change is kept (not
when it is put back) and a non-bubbling `wt-state` after every change of state, which dependants use.

## Known limits

- Presses during a save are ignored, not queued. Someone who flips twice quickly gets the first change
  only; the second press does nothing and there is no message.
- The Saved note stays two seconds. The status region is the lasting record.
- A retry repeats the last desired value; it does not re-read what the server holds.
- The reason and note sit under the help text. A design that wants them to the side will need CSS.
- Dependencies are one level: a child cannot itself be a parent whose own children react to a blocked
  state (they react to its value, not to it being blocked).
- Tested with keyboard, pointer and DOM-state assertions in Chromium; not tested by hand with
  VoiceOver, NVDA or JAWS.
