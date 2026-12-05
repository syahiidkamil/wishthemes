# Onboarding checklist widget

A getting-started card that shows what is left and what to do next. Each step has a checkbox, a name that opens
it, and, when it is the one to do, its own button. A progress bar and a count show how far along the person is;
the card collapses to that bar, turns into a short "all set" message when everything is done, can be reviewed
or dismissed, and remembers where the person got to between visits. Plain JavaScript, no dependencies, no
network requests.

## Behaviour

**Pattern:** no APG pattern covers a checklist card. It is built from three: the Checkbox pattern (each step's
tick is `role="checkbox"` with `aria-checked`), the Disclosure pattern (the card's collapse and each step's
open and close are buttons with `aria-expanded` and `aria-controls`), and a progress bar (`role="progressbar"`
with value and text). The first step not done is marked `aria-current="step"`.

**What must work:**

- The card is a labelled `<section>` with an h2. Steps are an ordered list; each has a checkbox named by the
  step's own label, and an h3 holding the button that opens its panel.
- Ticking a step (click, Space or Enter on the checkbox) marks it done: the count ("2 of 6 done"), the bar
  (`aria-valuenow`, `aria-valuetext`) and the fill update, and a polite status says, for example, "Add your
  first product marked as done. 2 of 6 done." Unticking does the reverse. Focus stays on the checkbox.
- The first step that is not done is current and opens itself, with its description and button. Finishing a
  step folds it away and opens the next; a step the person opened by hand stays open until they close it.
  Any step can be opened and closed from its name.
- A step's button (`[data-wt-ob-action]`) fires `wt-checklist-action` with `{ id }`; the page does the work and
  then calls `widget.wtChecklist.complete(id)`. While the page works, `busy(id, true)` shows "Working" and the
  button ignores another press. If the person was on that button, focus moves to the next step's name when it
  finishes, never to the top of the page.
- Collapse (the chevron in the header): hides the steps, keeps the title, count and bar; its label says "Hide
  the checklist" or "Show the checklist"; `aria-expanded` follows.
- When the last step is done the list gives way to "You are all set" with "Close checklist" and "Review the
  steps". If focus was in the card, it moves to that heading; the status says "All steps done. You are all set."
  and `wt-checklist-complete` fires once. Review brings the list back, all ticked; unticking one leaves the
  done state.
- Close checklist hides the card and fires `wt-checklist-dismiss`; the page decides where focus goes and how to
  bring the card back.
- With `data-wt-storage="key"` the done steps, the collapsed state and the dismissal are kept in
  `localStorage`. If storage is blocked or full the card works the same and simply forgets.

## When to use it, and when not

Use it for a short list (three to seven) of things a new person must do to get value from the product, where
doing them in any order is fine and each has somewhere to go. It keeps a new account from being an empty room.

Do not use it when:

- The steps must happen in order, with each one unlocking the next. Use a stepper or a wizard.
- It would be the only guidance in the product. A checklist beside an empty screen is a to-do list, not
  onboarding; put the first useful thing in the screen itself.
- It lists things the person has no way of doing yet, or nags: it should be dismissible for good and should
  not come back by itself.
- The "steps" are a tour of the interface. Use a tour or tooltips.

## Anatomy

```
section.wt-ob[data-wt-ob][data-wt-storage][data-collapsed][data-complete][aria-labelledby]
  header.wt-ob__head   h2.wt-ob__title   p.wt-ob__summary[data-wt-ob-count]   button.wt-ob__toggle[aria-expanded][aria-controls]
  div.wt-ob__bar[role=progressbar][aria-valuenow][aria-valuetext] > span.wt-ob__fill
  div.wt-ob__body
    ol.wt-ob__list
      li.wt-ob__item[data-step][data-done]
        button.wt-ob__check[role=checkbox][aria-checked][aria-labelledby] > span.wt-ob__box (tick icon)
        div.wt-ob__main
          h3.wt-ob__step > button.wt-ob__name[aria-expanded][aria-controls][aria-current=step] > span.wt-ob__label + chevron
          div.wt-ob__panel[hidden] > p.wt-ob__text + button.wt-ob__cta[data-wt-ob-action]
    div.wt-ob__done > icon, h3[tabindex=-1], p, button[data-wt-ob-dismiss], button[data-wt-ob-review]
  div.wt-sr[role=status][data-wt-ob-status]
```

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Step not done, done | Empty circle; filled accent circle with a tick, name muted | `aria-checked`, `data-done` |
| Step current | Bold name, panel open with its description and button | `aria-current="step"`, `aria-expanded="true"` |
| Step open by hand, closed | Panel shown or hidden, chevron turned | `aria-expanded`, `hidden` |
| Step working | Grey button "Working", ignores presses | `aria-disabled`, `data-busy` |
| Collapsed | Title, count and bar only | `data-collapsed="true"`, toggle `aria-expanded="false"` |
| All done | Check icon, message and two buttons; list hidden | `data-complete="true"`; focus on the heading |
| Reviewing | The list again, all ticked, count "All steps done" | `data-complete="false"` |
| Dismissed | Card hidden | `hidden`; stored |
| Narrow, touch | 44px checkboxes, names, buttons and toggle | Media query |
| Reduced motion | Bar, chevrons and ticks change at once | `prefers-reduced-motion` |

## Tokens it reads

`--wt-bg`, `--wt-surface` (card), `--wt-surface-2` (bar track, hover), `--wt-text`, `--wt-muted`,
`--wt-border`, `--wt-border-strong`, `--wt-accent`, `--wt-on-accent`, `--wt-success` (done icon),
`--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The empty circle and
the secondary button use `--wt-border-strong`, which is at least 3:1 on the card.

Contrast was measured on the rendered page in both themes (light / dark): title 15.9 / 13.8; count, done step
names and descriptions (muted) 5.6 / 6.7; step names 15.9 / 13.8; step button text on its fill 6.1 / 7.9 and
while working 5.1 / 5.8; empty circle edge 3.5 / 3.7; ticked circle 5.6 / 7.2 and its tick 6.1 / 7.9;
progress fill on its track 5.1 / 6.2; chevrons 5.6 / 6.7; card edge on the page 1.4 / 1.6 (decorative); done
icon 4.9 / 8.2; Review button text 17.2 / 15.3 and edge 3.5 / 3.7; focus ring 5.6 / 7.2.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab, Shift + Tab | Card | Toggle, then for each step its checkbox, its name and, when open, its button |
| Space, Enter | Step checkbox | Ticks or unticks the step |
| Enter, Space | Step name | Opens or closes its panel |
| Enter, Space | Step button | Fires the action; ignored while it is working |
| Enter, Space | Header toggle | Collapses or expands the card |

## Accessibility notes

- **Two controls per step, on purpose.** The checkbox is the state; the name is the disclosure. A row that tried
  to be both would be a checkbox that also opens, and neither would read well.
- **Progress in words.** The bar carries `aria-valuetext` ("2 of 6 steps done") and the count above it says the
  same, so nothing is left to the bar's width.
- **One polite status.** Every change is spoken once, with the new count. Completing the last step moves focus
  to the "all set" heading because the checkbox that had it has just left the page.
- **Focus never falls.** Finishing a step through its button moves focus to the next step's name; completing the
  card moves it to the heading; collapsing and dismissing are initiated from buttons that remain or that the
  page re-focuses.
- **Colour.** Done is a tick in a filled circle, not a colour change alone; the muted name is a second cue.
- **Touch.** 44px targets at 560px and below and on coarse pointers.

## Using it

```js
const card = document.getElementById("onboarding");

card.addEventListener("wt-checklist-action", async (e) => {
  card.wtChecklist.busy(e.detail.id, true);
  await doTheThing(e.detail.id);                 // open the dialog, call the API, ...
  card.wtChecklist.busy(e.detail.id, false);
  card.wtChecklist.complete(e.detail.id);
});
card.addEventListener("wt-checklist-dismiss", () => { focusSomethingUseful(); });
```

Other methods: `uncomplete(id)`, `reset()`, `done` (an array of the ids that are done). Events:
`wt-checklist-change` (`{ id, done, doneCount, total }`), `wt-checklist-complete`, `wt-checklist-dismiss`.
Mark steps that start done with `data-done`. Keep the real source of truth on your server and call
`complete(id)` when it says a step is done; the stored copy is only a convenience.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts with
   the tokens (delete them if your page defines `--wt-*` already).
2. Copy the card markup (the icons are Tabler, MIT; keep the comment), change the title and the steps, and give
   every step a unique `data-step`.
3. Copy the behaviour `<script>` between the component fences. It wires every `[data-wt-ob]` on load and
   defines no globals.
4. Listen for `wt-checklist-action` and call `complete(id)` when the work is done; set `data-wt-storage` to a
   key that is unique to this card and this user.

## Known limits

- The stored state is per browser, not per account. Two devices will disagree until the page calls
  `complete(id)` for what the server knows.
- The card cannot gain or lose steps while it is on the page; the list is read once at load.
- There is no "skip" for a step, and no required versus optional distinction.
- The card does not position itself: it is an ordinary block, so a floating corner version is a matter of
  where you put it.
- Tested in Chromium with scripted pointer, keyboard, reload, blocked-storage and 360px checks. Not tested in
  Safari or Firefox, or with a screen reader by hand, so how a given reader voices the checkbox, the
  `aria-current` step and the status is unverified.
