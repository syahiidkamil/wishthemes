# Skeleton loader set

Grey placeholder shapes that stand in for a list, a profile, a table or a card while it loads, plus a small
loader that decides when to show them. The shapes are the same size as the content they stand in for, so the
page does not jump when the content arrives. The loader waits a moment before showing them (a quick load
never flashes), keeps them up long enough not to blink, tells a screen reader about the wait, ignores a load
that has been overtaken by a newer one, and ends in a failure line with a retry when the load fails.
Shimmer, pulse or still. Plain JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern:** no APG pattern covers loading placeholders. The closest are the ARIA busy state
(`aria-busy` on the region being loaded) and a polite live region (`role="status"`) for the announcement. The
placeholder shapes are decoration: they are `aria-hidden` and nothing in them takes focus.

**What must work:**

- A host is a labelled `<section>` with a `.wt-sk-slot` for its content, a `<template data-wt-sk-template>`
  holding the skeleton and a `<template data-wt-sk-error>` holding the failure line. `host.wtSkeleton.load(task,
  render)` runs `task` (a function returning a promise of data) and puts the node `render(data)` returns into
  the slot. It resolves `true` when the content is shown and `false` when the load failed or was overtaken.
- The host is `aria-busy="true"` from the start of the load until it ends, then `"false"`.
- Nothing changes for the first 150ms (`data-wt-sk-delay`): the old content stays and a load that finishes
  sooner never shows a skeleton. After that the skeleton replaces the content and stays at least 400ms
  (`data-wt-sk-min`), so a load that finishes just after the delay does not make it blink.
- When the skeleton appears a polite status says "Loading orders." and, once content arrives, "Orders
  loaded." (the host's `data-wt-sk-label`). A load that never showed a skeleton says nothing. The status
  element is created next to the host at page load, outside it, because a busy region may hold back what is
  said inside it and a live region must exist before its text changes.
- If the load fails, or `render` throws, the slot holds one alert, "Could not load orders.", with a "Try again"
  button that repeats the same load. A throwing `render` is also logged to the console.
- If focus is inside the slot when its content is swapped (a link in a row, the retry button), focus moves to
  the host, so it never falls to the top of the page.
- A newer `load` on the same host makes an older one stale: the old result is dropped, never rendered, and its
  promise resolves `false`. A stale load touches nothing else either: if it settles while the newer load is
  still inside its delay, the newer load's timer, busy state and "Loading ..." announcement carry on.
- Several hosts loading together are one event to a screen reader. `load(task, render, { announce: false })`
  keeps a load quiet, and the page says one summary itself (the specimen's Reload everything says "Loading
  everything." and "Everything loaded.", names the hosts that failed, and says nothing when every load beat
  the delay). A failed host still shows its own alert, and its Try again is a one-host action that announces
  itself even when the failed load was quiet.
- The skeletons have the same height as the content they stand in for. The specimen's five compositions
  (orders list, carrier-rates table, profile, guide cards, activity feed) measure within 1px of their loaded
  state at 1440px and at 360px, and the page does not change height during a reload of all five.
- The table skeleton has a header row (36px) and body rows of equal height (44px), the same as the real
  table's rows, and the columns sit where the real table's do (`--cols`). On a narrow screen the real table
  drops its middle column and the skeleton drops the cells marked `wt-sk-opt`, so both keep two columns.
- Animation is chosen with `data-wt-sk-anim="shimmer | pulse | none"` on any ancestor; the nearest setting wins,
  shimmer is the default. Under `prefers-reduced-motion` nothing moves whichever is chosen. In forced-colours
  mode the blocks keep a visible fill.
- The host fires `wt-skeleton-start`, `wt-skeleton-done` (`detail.skeleton`: whether a skeleton was shown) and
  `wt-skeleton-error` (`detail.error`).

## When to use it, and when not

Use it for a region whose shape is known in advance and that takes more than a moment to arrive: a list, a
table, a profile, a feed, a grid of cards. It makes the wait feel shorter and prevents the page from
rearranging itself.

Do not use it when:

- You do not know what is coming (a search with unknown results, a free-form article). A skeleton that does
  not match what arrives is worse than a spinner.
- The wait is a second action the person just took (saving a form). Use a pending button or a progress bar
  there; skeletons are for content, not for work.
- It would show for under about 300ms most of the time. The delay hides it, but then you do not need it.
- You are refreshing content the person is already reading. Keep the old content, mark it stale and replace it
  when the new arrives; a skeleton would throw away what they were looking at.

## Anatomy

```
section.wt-sk-host[data-wt-sk-host][data-wt-sk-label][aria-labelledby][tabindex=-1]   one per region that loads
  div.wt-sk-slot                             the content, or the skeleton, or the failure line
  template[data-wt-sk-template]              the skeleton, shown in the slot while loading
    .wt-sk-body[aria-hidden=true]            composition: .wt-sk-row, .wt-sk-table, .wt-sk-profile, .wt-sk-feed, .wt-sk-cards ...
      span.wt-sk.wt-sk--line | --title | --avatar | --thumb | --chip | --btn | --block      the shapes
  template[data-wt-sk-error]                 div.wt-sk-error[role=alert] > svg, p, button
div[role=status]                             created before the host at load; says "Loading ..." and "... loaded."
```

A table is `.wt-sk-body.wt-sk-table` holding a `.wt-sk-tr.wt-sk-tr--head` and `.wt-sk-tr` rows, each with one
shape per column. `--cols` on a row sets the column widths (give it the real table's), `--cols-narrow` the
narrow layout, `.wt-sk-opt` marks a cell that disappears on a narrow screen and `.wt-sk-end` right-aligns one.

Shape sizes are set with custom properties on the element: `--w` (width), `--h` (height of a block), `--size`
(avatar). A line is 20px high with a 12px bar and transparent 4px edges, so a skeleton paragraph takes the
room real text will; a title is 28px high with an 18px bar.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Idle | Real content in the slot | No `aria-busy` |
| Loading, before the delay | Old content stays | `aria-busy="true"` |
| Loading, skeleton shown | Grey shapes, band sweeping across | Skeleton `aria-hidden`; status "Loading orders." |
| Done | Content back, same height | `aria-busy="false"`; status "Orders loaded." |
| Failed | One line: icon, text, Try again | `role="alert"`; `aria-busy="false"` |
| Shimmer, pulse, still | Band sweeps, blocks fade, or nothing moves | `data-wt-sk-anim` |
| Reduced motion | Still, whichever is chosen | `prefers-reduced-motion` |
| Forced colours | Blocks in the system's grey text colour | `forced-colors: active` |
| Narrow | Guides in one column; the table keeps two columns; 44px retry button | Media query |

## Tokens it reads

`--wt-bg`, `--wt-surface` (failure line), `--wt-surface-2` and `--wt-border` (the block colour is a mix of the
two), `--wt-text` (and the dark-theme band), `--wt-muted`, `--wt-border-strong`, `--wt-accent`, `--wt-danger`,
`--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The retry button's
border is `--wt-border-strong`, which is at least 3:1 on the page and on the surface.

Contrast was measured on the rendered page in both themes (light / dark). The blocks are decoration, so
WCAG sets no ratio; they were checked to be visible: block on the page 1.33 / 1.46, on a surface 1.23 / 1.31.
The real content next to them: order link (accent) 6.1 / 8.1; muted text 6.0 / 7.5 (12px muted 6.0 / 7.5);
status pills 4.9 to 5.6 / 6.7 to 8.4; avatar initials 14.5 / 11.8; failure text 15.9 / 13.8; failure icon
6.0 / 6.5; retry border 3.5 / 3.7; focus ring 5.6 to 6.1 / 7.2 to 8.1.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab | Page | Goes to the controls outside the slot; there is nothing to stop on inside a skeleton |
| Enter, Space | Reload button (specimen) | Runs the load; focus stays on the button |
| Tab, then Enter | Try again | Repeats the load; focus moves to the host while the skeleton shows |

## Accessibility notes

- **Say it once.** The announcement is a polite status that fires when the skeleton appears and once more when
  the content is in. Placeholders are not read out; a screen reader that walked through twenty "loading"
  blocks would be worse off than with no skeleton at all.
- **Busy, not hidden.** `aria-busy` marks the region while it changes. The status is outside the region so that
  the busy state does not swallow it.
- **Focus.** Swapping the slot moves focus to the host (it has `tabindex="-1"`) only when focus was inside the
  slot. The host shows a focus ring when it receives focus by keyboard.
- **Failure is an alert**, because the person is waiting for something that is not coming and needs to know
  without looking. The retry is a real button.
- **Motion.** Infinite animation is the thing reduced-motion settings exist for, so the skeleton goes fully
  still instead of slowing down. The still skeleton is the same shapes in the same place.
- **Forced colours.** Backgrounds are repainted by the browser in that mode; the blocks opt out and use
  `GrayText` at reduced opacity so they stay visible.

## Using it

```js
const host = document.getElementById("host-orders");
host.wtSkeleton.load(
  () => fetch("/api/orders").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  (orders) => renderOrders(orders)          // returns a Node; build it with createElement and textContent
);
```

`render` must return a node; build text with `textContent` rather than `innerHTML`. Set the label,
delay and minimum on the host: `data-wt-sk-label="orders" data-wt-sk-delay="150" data-wt-sk-min="400"`.
Pass `{ announce: false }` as a third argument to keep one load quiet when the page announces for a group.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts with
   the tokens (delete them if your page defines `--wt-*` already).
2. Copy one host from the markup (the Tabler icon in the failure template is MIT; keep its comment) and
   change its skeleton template to the shape of your own content, built from the shapes. Give the real content
   the same row heights. Measure both; a skeleton that is 20px off still makes the page jump.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-sk-host]` on load and
   defines no globals.
4. Call `host.wtSkeleton.load(task, render)` whenever the region should load or reload.

## Known limits

- The compositions are the specimen's five layouts. Yours need their own template, built from the shapes and
  checked against the real layout.
- The sweep runs left to right in every language; there is no right-to-left mirror. Blocks inserted at
  different moments sweep out of step with each other.
- A reload replaces what was there with the skeleton. There is no "keep the old content and dim it" mode.
- `render` must return a node. Errors from a failed `task` are shown and reported by `wt-skeleton-error`;
  they are not logged, because a failed load is an expected outcome.
- Needs `<template>`, custom properties and `color-mix()` (any browser from 2023). Forced-colours and
  reduced-motion behaviour were checked by emulation.
- Tested in Chromium with scripted pointer and keyboard runs, timing checks and 360px. Not tested in Safari or
  Firefox, or by hand with a screen reader, so how a given reader voices the status is unverified.
