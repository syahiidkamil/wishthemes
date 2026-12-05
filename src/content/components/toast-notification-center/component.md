# Toast and notification center

Short messages that arrive in a corner of the screen, stay long enough to read, pause while you read them
and announce themselves to screen readers, plus a history behind a bell where each message can be marked
read, marked unread or removed. Four tones with an icon and a spoken word each, an action button, a task
that goes from "in progress" to its result in the same toast, and a badge for what is unread. Plain
JavaScript, no dependencies, no network requests.

## Behaviour

**Pattern:** no APG pattern covers a toast. The closest are the WAI-ARIA Alert pattern and live regions
(`role="status"` for most messages, `role="alert"` for errors) for the announcement, with an ordinary
labelled region and buttons for the toast itself. The history panel is a non-modal dialog opened by a
disclosure button (the bell).

**What must work:**

- A toast appears in the bottom corner (bottom edge on a phone), is announced once, and goes away on its
  own after its time: 5 s for information and success, 8 s for a warning. An error and a task in
  progress stay until dismissed or finished. A toast with a button stays at least 10 s. A line along its
  edge shows the time left.
- The timer stops while the pointer is over a toast, while focus is inside it, and while the tab is
  hidden, and it picks up where it left off. Reduced motion hides the line; the timer still runs.
- At most three toasts are shown; a fourth pushes the oldest out of the stack but not out of the history.
- Everything is announced through two live regions that exist from page load and sit outside the toast
  region: polite for information, success, warning and in progress, assertive for errors. The text is
  "Tone: title. Detail." Messages sent in the same moment are joined, not lost, and the text is cleared
  after 10 s. The announcement does not include buttons.
- F8 moves focus to the newest toast (its action button if it has one, else its close button). Tab and
  Shift+Tab move between toasts. Esc on a toast dismisses it and moves focus to a neighbouring toast,
  or back to where focus was before, so it never falls to the top of the page.
- A task is a single toast that changes in place: in progress (spinner, no close button), then success or
  error. It is one entry in the history, not two.
- Every toast is also recorded in a history, newest first, up to 50, unread until the person dismisses it
  with the close button or uses its action. Timing out leaves it unread.
- The bell shows how many are unread (99+ beyond that) in a badge and in its accessible name. It opens
  the history panel, which holds focus on its active filter, hangs from the bell without leaving the
  window, follows it when the page scrolls, and closes with Esc (focus back on the bell), a click outside
  or Tab out.
- In the panel: filter All or Unread; mark one read or unread; remove one; mark all as read; clear all. Each
  change is spoken, and focus stays on the same row's button, or moves to the neighbouring row when the row
  leaves the view, never to the page. A new notification arriving while the list is open does not move
  focus or scroll.
- Empty states: "No notifications yet" with both bulk actions disabled; "You are all caught up" in the
  Unread view. Disabled actions stay focusable (`aria-disabled`).
- Text is text: titles and details are inserted as text nodes, never parsed as HTML.

## When to use it, and when not

Use a toast for the result of something the person just did or something that happened in the
background, when it needs no decision: saved, sent, moved, failed, a colleague commented. Keep the history
for everything that should still be findable after the toast has gone.

Do not use it when:

- The message needs a decision or must not be missed (a destructive confirm, a payment that will lapse).
  Use a modal dialog or an inline error next to the thing that failed.
- The only way to do the thing is the toast's button. A toast is gone in seconds; put the action somewhere
  that stays (the Undo here also exists in the bin).
- It describes the state of the page (offline, read-only). Use a persistent banner.
- Several fire at once for one event. Send one message that summarises them.

## Anatomy

```
div[role=status][data-wt-polite]  div[role=alert][data-wt-assertive]            live regions, empty, always rendered
section.wt-toasts#wt-toasts [role=region][popover=manual][aria-label][aria-keyshortcuts=F8]
  ol.wt-toasts__list
    li.wt-toast[data-tone]
      svg.wt-toast__icon (or .wt-toast__spinner)  .wt-toast__body > .wt-toast__title (.wt-sr tone word) + .wt-toast__text
      button.wt-toast__close   .wt-toast__actions > button.wt-toast__btn   span.wt-toast__bar (timer)

div.wt-nc-wrap[data-wt-nc]
  button.wt-nc-btn [aria-haspopup=dialog][aria-expanded][aria-controls]  span.wt-nc-badge
  div.wt-nc[role=dialog][popover=manual]
    .wt-nc__head  .wt-nc__tabs (two toggle buttons, aria-pressed)  ol.wt-nc__list  p.wt-nc__empty  [role=status]
      li.wt-nc__item[data-tone][data-unread] > dot, icon, main (title, text, time), two row buttons
```

The toast region and the panel are popovers, so they sit in the top layer above page content and above a
modal dialog that was opened before them. They do not have to be next to what they belong to.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Toast, four tones | Icon in the tone colour; a hidden word before the title | `data-tone`, "Information: ", "Success: ", "Warning: ", "Error: " |
| Toast with action | Button under the text, 10 s minimum | `.wt-toast__btn` |
| Toast in progress | Spinner, no close button, no timer line | `data-tone="loading"`, "In progress: " |
| Timer | 2px line shrinking along the bottom edge | WAAPI animation; paused on hover, focus, hidden tab |
| Leaving | 120ms fade down | `is-leaving`; removed at once under reduced motion |
| Bell, with unread | Accent badge with the count | Accessible name "Notifications, 2 unread" |
| Bell, none unread | Badge hidden | Name "Notifications" |
| Panel open | Under the bell, right edges aligned, fades in | `aria-expanded="true"`, `is-open` |
| Row unread, read | Dot, bold title, white fill; or plain on the panel | `data-unread`; hidden "Unread. " before the title |
| Filter selected | Fill and border | `aria-pressed="true"` |
| Bulk action disabled | Muted, not underlined | `aria-disabled="true"` |
| Empty, caught up | Centred text, list hidden | `.wt-nc__empty` visible |
| Narrow, touch | Toasts span the width; 44px targets | Media query `max-width: 560px`, `pointer: coarse` |
| Reduced motion | No entrance, exit, spinner or timer line | `prefers-reduced-motion` |

## Tokens it reads

`--wt-bg`, `--wt-surface` (toast, panel), `--wt-surface-2` (hover), `--wt-text`, `--wt-muted`,
`--wt-border`, `--wt-border-strong`, `--wt-accent` (info, badge, link, dot), `--wt-on-accent`,
`--wt-success`, `--wt-warning`, `--wt-danger`, `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`,
`--wt-space`, `--wt-duration`. One floating shadow is mixed from `--wt-text`. The toast's button border and
timer line use `--wt-border-strong`, which is at least 3:1 on the toast's surface.

Contrast was measured on the rendered page in both themes (light / dark): toast title on the toast
15.9 / 13.8; detail and close icon (muted) 5.6 / 6.7; action text on its button 17.2 / 15.3; action
border and timer line on the toast 3.5 / 3.7; icons on the toast 4.9 to 5.6 / 7.2 to 8.2; badge text on
its fill 6.1 / 7.9; bell icon 14.5 / 11.8 and its border on the page 3.8 / 4.2; panel title 15.9 / 13.8;
links (accent) 5.6 / 7.2; filters 5.6 / 6.7, selected filter 17.2 / 15.3; unread title 17.2 / 15.3, its
detail and time 6.0 / 7.5; read rows 5.6 / 6.7 for detail and time; tone icons on rows 4.9 to 6.1 / 6.5
to 9.3; unread dot 6.1 / 8.1; disabled links and empty text 5.6 / 6.7; focus ring 5.6 to 6.1 / 7.2 to 8.1.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| F8 | Anywhere, with a toast on screen | Focus the newest toast's first button |
| Tab, Shift + Tab | Toasts | Next, previous button, crossing from toast to toast |
| Esc | A toast | Dismisses it; focus to a neighbour or back to where it was |
| Enter, Space | Bell | Opens or closes the panel |
| Esc | Panel | Closes it; focus to the bell |
| Tab | Past the last panel control | Closes the panel and moves on |
| Enter, Space | Filter, row button, bulk action | Activates it; a disabled bulk action does nothing |

## Accessibility notes

- **Announcing.** The live regions are always in the page and empty. A live region that is created at
  the same moment as its text is often not spoken, which is why they are not inside the popover (which is
  `display: none` until a toast exists). Errors use the assertive one, everything else the polite one, so
  an upload finishing does not cut off what a screen reader is reading.
- **Tone is never colour alone.** Each tone has its own icon shape and a visually hidden word.
- **Time limits (WCAG 2.2.1).** Toasts pause on hover and focus, an action or an error is not timed, and
  everything that goes away is still in the history. Use `duration: 0` for anything that must be read.
- **Reaching the buttons.** The announcement leaves out buttons, so a toast with an action is reached
  with F8 (some laptops need Fn) or Tab (the region is last in the page). Provide the action elsewhere.
- **Names.** Close buttons say which toast ("Dismiss notification: Invoice sent"); row buttons the same
  ("Mark as read: ...", "Remove: ..."); the bell carries the unread count.
- **Focus.** Dismissing a focused toast, marking a row read, removing a row and a list rebuild all keep
  focus on something useful. The panel does not trap focus: it is not modal.
- **Touch.** 44px targets below 560px and on coarse pointers. There is no swipe to dismiss.

## Using it

```js
const toasts = document.getElementById("wt-toasts").wtToasts;   // no globals; the API hangs off the region

toasts.show({ tone: "success", title: "Invoice INV-2041 sent", text: "To Hollin & Wray Studio." });
const h = toasts.show({ tone: "info", title: "Saving", duration: 0 });   // 0 = until dismissed
h.update({ tone: "success", title: "Saved" });                            // same toast, same history entry
h.dismiss();

toasts.show({ title: "3 files moved to the bin", tone: "success", action: { label: "Undo", onClick: restore } });
toasts.promise(exportFile(), { loading: "Exporting", success: "Export ready", error: "Export failed" });
```

`update` on the handle starts a fresh timer for the new tone unless the patch sets `duration`. `show`
options: `id` (reuse to update), `tone` (`info` default, `success`, `warning`, `danger`, `loading`),
`title`, `text`, `duration` in ms, `action: { label, onClick }`. Other methods: `dismiss(id)`,
`seed(items)` (history without toasts, for a feed you already have), `history()` (a copy), `visible`.
`data-wt-now="2026-12-05T10:30:00Z"` on the bell's wrapper fixes the clock used for "12 min ago"; omit it
to use real time.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts
   with the tokens (delete them if your page defines `--wt-*` already).
2. Copy the markup fenced as component: the icon sprite (Tabler, MIT; keep the symbols you use), the bell
   and panel where your header is, and the two live regions with the toast region at the end of the body
   (so that Tab reaches the toasts last). Leave out the bell and panel if you only want toasts.
3. Copy the behaviour `<script>` between the component fences. It defines no globals.
4. Call `show` from your own code. To persist the history, load it with `seed` and save from `history()`.

## Known limits

- The history lives in memory: a reload empties it. Keep the real notifications on the server and `seed`
  them in.
- Three visible toasts and 50 history items are constants in the script; no swipe to dismiss; "Clear all"
  has no undo; times are formatted for `en-GB` in UTC.
- A toast shown before a modal dialog opens sits under it (top-layer order is order of opening); one shown
  after sits above. Not tested with a modal.
- Announcements were checked as text arriving in the live regions, in Chromium. No real screen reader was
  used, so how a given reader voices them (and whether it repeats the tone word) is unverified.
- Needs the Popover API (Chrome 114, Safari 17, Firefox 125); without it the script falls back to
  `hidden` and fixed positioning, which a transformed ancestor can clip.
- Tested in Chromium with scripted pointer, keyboard, touch-sized (not real touch) and 360px tests. Not
  tested in Safari or Firefox.
