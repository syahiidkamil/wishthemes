# Stepper / wizard

A form split into steps, with a list that shows where you are. Moving forward checks the step you are leaving
and says in words what is wrong; moving back never checks and never loses an answer; the last step lists
every answer with a Change button for each, then creates. Plain JavaScript, no dependencies, no network
requests: the page listens for `wt-submit` and sends the answers itself.

## Behaviour

**Pattern.** No APG pattern; closest is the W3C WAI forms tutorial "Multi-page forms": one `<form>`, one
`<section>` per step, the step you are on named and the others reachable only when they make sense. The
step list is an ordered list of buttons with `aria-current="step"`, not a tablist: tabs switch between
views that all exist at once, steps are a sequence with a rule about order. The error summary that takes
focus and links to each field follows the GOV.UK Design System's error summary.

What must work:

- Next checks the fields of the step it leaves. Required, native constraints (`type=email`, `pattern`,
  `min`, `max`, `minlength`) and one hook for the page's own rules (`data-validate`). If anything is wrong the
  step stays, an alert summary ("3 things need fixing before you continue") appears at the top of the step
  and takes focus, each problem has a line in it that moves focus to the field, and each field shows its own
  message.
- A message goes away as soon as its field is right (a field that is still wrong keeps a message, reworded
  if the problem changed); the summary shortens and disappears with the last one.
- Enter in a field is Next, and on the last step it is Create.
- After a step change, focus is on the new step's heading ("Step 2 of 4 Choose a plan"), so a screen reader
  starts reading at the top of the step.
- Back, and any earlier step in the list, go without checking. Answers stay. A step that was left with
  errors keeps a red "!" in the list and is named "has errors".
- The step list goes back freely but not ahead of the furthest step reached: steps beyond it are
  `aria-disabled` and a press on one does nothing, even when the current step is filled in. Next is the way
  forward, and it checks the step it leaves. The script call `goTo(i)` may jump to one step past the furthest
  reached; it checks every step on the way, in order, and stops at the first that fails and shows it. Create
  checks every step again, so an answer changed after the step passed cannot slip through.
- A field that is `hidden`, `disabled`, or inside something hidden in its step is not checked (a seats field
  that exists only for paid plans). The hidden steps' own fields are checked when their turn comes.
- The review step shows each answer (`data-value-of="name"`): a select by its option text, radios by
  `data-label`, a textarea as one line, an empty answer as "Not set". Change buttons (`data-goto`) go back.
- Create hands the answers to the page (`wt-submit`). The page calls `setBusy(message)` while it sends and
  `finish()` when done: the steps give way to a confirmation which takes focus.

## When to use it, and when not

Use it for a long form with natural chapters (account set-up, checkout, an application, onboarding) where
each chapter can be checked on its own and the person should see how much is left.

Do not use it when:

- The form has five fields. One page is faster; steps add clicks.
- The steps are not an order but a set of sections to visit in any order (settings). Use tabs or a list of
  pages.
- Every step depends on a server answer to the one before. Use separate pages, with their own URLs.
- The person must be able to leave and come back tomorrow. Save on the server, and keep steps as pages.

## Anatomy

```
┌ Step list ─────────────────────────────  ol.wt-stepper__steps (aria-label "Progress")
│ (✓)────(2)────(3)────(4)                  li > button.wt-stepper__step: marker, name, "Optional"
│ Workspace  Plan  Invite  Review
└──────────────────────────────────────
┌ Alert summary (only after a failed Next)  .wt-stepper__alert  role=alert, takes focus
│ 2 things need fixing before you continue
│  - Enter a workspace name.   (links to the field)
└──────────────────────────────────────
Step 1 of 4                                .wt-stepper__eyebrow (inside the heading)
Name your workspace                        h3.wt-stepper__title (tabindex -1, takes focus)
Label / hint / control / message           .wt-stepper__field, .wt-stepper__group (radios)
[ Back ]                       [ Next ]    .wt-stepper__nav
(visually hidden status region)            .wt-stepper__sr  role=status
```

You write the `<form class="wt-stepper" data-wt-stepper>`, one `<section class="wt-stepper__panel"
data-step="Name">` per step with an `<h3 class="wt-stepper__title">`, and optionally a
`<section class="wt-stepper__done">`. On load the script builds the step list, the buttons and the status
region, adds "Step n of N" to every heading, and turns the browser's own checking off.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Current step | Marker ringed in the accent colour, name in bold | `aria-current="step"`, name "Plan, current step" |
| Finished step | Accent-filled marker with a check, accent line after it | name "Plan, completed"; a button that goes back |
| Not reached | Grey marker and name | `aria-disabled="true"`, "not started" |
| Visited, not finished | As not reached, but a button | "not finished" |
| Optional | "Optional" under the name | "optional" in the name |
| Error left behind | Red marker with "!" | "has errors" |
| Problem on this step | Alert summary, danger borders, a message with an icon at each field | `role=alert`, `aria-invalid`, message id first in `aria-describedby` |
| Review | Answers with Change buttons; the main button says what it does | |
| Sending | Main button shows the page's words and is inert | `aria-busy` on the form, announced |
| Done | Every marker checked, the confirmation shows | focus on the confirmation |
| Narrow container | Only the current step's name shows (the others stay in the accessible name); fields and buttons are 44px | container query at 520px |

## Tokens it reads

`--wt-bg` (fields, markers), `--wt-surface` (alert, review prefix, selected plan, confirmation),
`--wt-text`, `--wt-muted` (hints, eyebrow, upcoming markers, "Optional", review labels), `--wt-border`
(lines between steps, review rows), `--wt-border-strong` (field and marker borders), `--wt-accent` and
`--wt-on-accent` (current and finished markers, the main button, selected plan, radio and checkbox),
`--wt-danger` (messages, summary, "!"), `--wt-success` (confirmation title), `--wt-focus` (rings),
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. This is the one component of
this set that uses the accent: the finished and current markers are the point of the control.

Contrast was measured from the rendered token values in both themes (the test script prints every pair):
text on bg 15.3:1 and on surface 13.8:1 at the lowest; muted on bg 6.0:1 and on surface 5.6:1; accent as
text (the current marker's number) on bg 6.1:1 and on surface 5.6:1; on-accent on accent (the check, the
button) 6.1:1; danger on bg 6.5:1 and on surface 6.0:1; success on surface 4.9:1; field border on bg 3.75:1
(light) and 4.15:1 (dark); focus ring on bg 6.1:1 and on surface 5.6:1.

## Keyboard

There is no custom key handling: everything is a native control in a sensible order.

| Key | Where | What happens |
|---|---|---|
| Tab / Shift + Tab | Anywhere | Step list, then the step's fields, then the buttons |
| Enter | A field (not a textarea) | Next, or Create on the last step |
| Enter / Space | A step in the list | Goes to it, if it was reached; checks the steps on the way when going forward |
| Enter | A line in the summary | Focuses the field it is about |
| Enter / Space | Back, Next, Create, Change | As a button |

## Accessibility notes

- **Names.** Each step button is named "Plan, completed", "Workspace, current step", "Invite, not started,
  optional". The visible label is still there, so the name contains it.
- **Focus.** After a step change, focus is on the new heading, which has `tabindex="-1"`. After a failed
  Next, focus is on the summary. On Create, a step that fails is shown first and its summary takes focus.
- **Errors** follow the summary-plus-inline pattern: the summary is `role="alert"`, each line is a link to
  its field, each field has `aria-invalid` and its message first in `aria-describedby`. A radio group's
  message is on the `fieldset`, not on one radio.
- **Not tabs.** The list has no tab roles and no arrow-key behaviour; each step is a button.
- **Live region.** One polite `role=status` region announces what the page passes to `setBusy`.
- **Browser checking is off.** Otherwise a required field in a step that is not shown stops the form from
  submitting, with a message the person cannot see.
- **Touch.** Fields, buttons and step buttons are 44px at 560px or narrower, or on a coarse pointer.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`; nothing else moves.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy the `<form class="wt-stepper">` block between `<!-- component: start -->` and
   `<!-- component: end -->` and replace the steps. Give every field a `name`, a label, and (for a message of
   your own) `data-msg-required` and `data-msg-invalid`.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-stepper]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script.
4. Handle the end:

   ```js
   const form = document.querySelector("#setup");
   const wizard = form.wtStepper;
   wizard.setValidator("emails", (value) => (value.split("\n").every(isEmail) ? "" : "Check the addresses."));
   form.addEventListener("wt-submit", async (e) => {
     wizard.setBusy("Creating your workspace");
     const res = await fetch("/api/workspaces", { method: "POST", body: new FormData(form) });
     if (res.ok) wizard.finish();
     else { wizard.clearBusy(); /* show the server's message yourself */ }
   });
   ```

Configuration:

| Where | Attribute | Meaning |
|---|---|---|
| form | `data-start="2"` | Start on this step (1-based); earlier steps count as finished |
| form | `data-submit-label="Create workspace"` | The main button's words on the last step (default "Finish") |
| form | `data-label="Progress"` | The step list's name |
| section | `data-step="Plan"` | The name in the list (default: the heading) |
| section | `data-optional` | Marks the step "Optional"; empty fields pass anyway |
| field | `required`, `type`, `pattern`, `min`, `max`, `minlength` | Native checks |
| field | `data-msg-required`, `data-msg-invalid` | The messages for those (else the browser's own wording) |
| field | `data-validate="emails"` | Call the function registered with `setValidator("emails", fn)`; `fn(value, field)` returns a message or an empty string. Runs only on a filled, otherwise valid field |
| review | `data-value-of="name"` | Show that field's answer here |
| radio | `data-label="Business"` | The short name shown on the review step |
| button | `data-goto="0"` | Go back to that step (0-based) |

The form element gets a `wtStepper` property for scripting: `next()`, `back()`, `goTo(i, { focus })`,
`submit()`, `validateStep(i)`, `setValidator(name, fn)`, `setBusy(text)`, `clearBusy()`, `finish()`, `step`
(0-based) and `data` (the answers as an object). It dispatches bubbling events: `wt-step`
(`detail.from`, `detail.to`), `wt-invalid` (`detail.step`, `detail.errors`), `wt-submit` (`detail.data`) and
`wt-done` (`detail.data`).

## Known limits

- Steps are a fixed order. A step cannot be skipped or added by the answers; hide fields (not steps) for
  conditions, or build two forms.
- The browser's Back button leaves the page. To give each step a URL, listen to `wt-step` and use
  `history.pushState`, and call `goTo` on `popstate`.
- Nothing is saved: a reload loses the answers.
- A forward jump from the list checks the steps between the current step and the target; steps before the
  current one are trusted as they were when they passed. Create checks all of them.
- There is no API to put a server's field error back on the form; show it yourself after `clearBusy()`, or
  `goTo` the step and re-check.
- A message appears on `Next` (and on a jump or Create), not while typing in a field that was fine.
- The narrow layout uses a container query (Chrome 105, Safari 16, Firefox 110 and later). Older browsers
  keep all the names, which wrap.
- Tested with keyboard, mouse and DOM-state assertions in Chromium; not yet tested by hand with VoiceOver,
  NVDA or JAWS, or on a phone.
