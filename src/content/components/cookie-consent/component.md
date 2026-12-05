# Cookie consent

A compact banner and a preferences dialog with one switch per category. It asks once, on equal terms:
Accept all and Reject all have equal weight: same size and fill, side by side. The choice is saved with the policy version and
a date, it expires after six months, the page can reopen it from a footer link at any time, and when it
changes the component tells the page with an event. It does not load, set or read a single cookie itself:
the page decides what a choice means. That is also what makes it safe to copy: there is no tracking in it.

**Use it** when your site sets cookies or similar storage that need consent (analytics, preferences kept
across visits, advertising), in a jurisdiction that asks for it.

**Do not use it** when:

- You set only strictly necessary cookies. Then no consent is needed, and a banner is noise; say so in
  your privacy notice.
- You need to pass a consent string to an ad exchange or follow a framework such as IAB TCF. This component
  stores four booleans, not a vendor list.
- You need legal advice. Categories, durations and wording are examples, and what the law requires of you
  depends on where you and your visitors are. Have it reviewed.

## Behaviour

Pattern: the banner is a non-modal **region** (no APG pattern; it does not take focus and does not trap
it). The preferences are an APG **Dialog (Modal)**, using the native `dialog` element, and each category is
an APG **Switch**.

What must work:

- On a first visit, or when the stored choice is for an older policy version or older than
  `data-max-age-days` (183), the banner shows. Otherwise it stays hidden and the stored choice stands.
- Accept all and Reject all are equal: same size, fill, weight and row. Choose cookies is a lesser button.
- Choose cookies, and any `[data-cc-open]` control, opens the dialog as a modal: focus goes to its title,
  Tab stays inside, Escape closes it without saving, and so does a click on the backdrop.
- Strictly necessary is shown on and cannot be changed; its switch is `aria-disabled`, stays focusable and
  explains itself. Preferences, Analytics and Marketing start off.
- Each category lists its cookies (name, purpose, how long) behind a "Show cookies" button.
- Save choices stores the switches; Accept all and Reject all in the dialog store all on or all off.
  Saving hides the banner, closes the dialog, announces it, moves focus on (to the reopen link, else the
  element named by `data-focus-after`, else `main`, else the page itself) and fires `wt-consent:change` with
  the choices, the previous choices, the method and whether Global Privacy Control was on.
- The stored record is `{ version, savedAt, method, choices }` under a key you name; nothing is stored
  before a choice. If storage is blocked, the choice lives for the visit and the announcement says so.
- A browser that sends Global Privacy Control (`navigator.globalPrivacyControl`) is respected: Accept all
  turns on Preferences and Analytics but leaves Marketing off, and the banner and the dialog say so in a
  sentence. The visitor can still turn Marketing on in the dialog and save, because that is their own
  explicit choice. The saved record shows Marketing off, with method `accept-all`.
- Layouts: `inline` (in the flow), `bar` (fixed along the bottom) and `card` (fixed at the bottom left).

## Anatomy

```
.wt-cc[data-wt-cc][data-layout][data-storage-key][data-policy-version]     root: no box of its own
├─ section.wt-cc__banner[role=region][aria-labelledby]                    hidden once decided
│  └─ .wt-cc__inner (container) > .wt-cc__body
│     ├─ h2.wt-cc__title, p[data-cc-note] (why we ask again), p.wt-cc__copy, p[data-cc-gpc]
│     └─ .wt-cc__actions > button[data-cc-action=accept|reject|customise]
├─ dialog.wt-cc__dialog[aria-labelledby]
│  └─ .wt-cc__panel
│     ├─ h2.wt-cc__dlg-title[tabindex=-1] + button[data-cc-action=close]
│     ├─ ul.wt-cc__cats > li.wt-cc__cat
│     │   ├─ label.wt-cc__switch > span + input[type=checkbox][role=switch][data-cc-category]
│     │   ├─ p.wt-cc__desc, button.wt-cc__more[aria-expanded][aria-controls]
│     │   └─ ul.wt-cc__cookies (name, purpose, duration)
│     └─ .wt-cc__dlg-actions (Save choices, Accept all, Reject all), p[data-cc-saved]
└─ [role=status] [data-cc-live]
```

Anywhere on the page: `<button data-cc-open="<root id>">Cookie settings</button>`.

Root attributes: `data-layout` (`inline`, `bar`, `card`), `data-storage-key` (default `wt-consent`),
`data-policy-version` (change it to ask everyone again), `data-policy-date` (printed in the "we updated"
note), `data-max-age-days` (default 183), `data-no-persist` (memory only, for demos), `data-preview` (show
the dialog in the page), `data-gpc` (force the Global Privacy Control signal, for testing), `data-focus-after` (a selector for where
focus goes after a choice when there is no reopen link), `data-now` (an ISO time to use instead of the
clock, for tests and demos).

## States

| State | What shows | How to reach it |
|---|---|---|
| First visit | Banner with the three buttons | No stored choice |
| Decided | Nothing but the reopen link | A valid stored choice |
| Asking again, policy | Banner with "We updated our cookie policy on ..." | Stored version differs |
| Asking again, age | Banner with "more than 6 months ago" | Stored choice is old |
| Global Privacy Control | A sentence saying Accept all keeps Marketing off | Signal from the browser, or `data-gpc` |
| Dialog | Four categories, cookie lists, three buttons, last saved date | Choose cookies, or `[data-cc-open]` |
| Always on | Switch on, dimmed, explained | The necessary category |
| Storage blocked | Works for the visit; announcement says so | A browser that refuses storage |
| Bar, card | Fixed along the bottom, or box at the bottom left | `data-layout` |
| Narrow | Accept and Reject side by side, 44px; dialog scrolls | Container under 640px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (cookie lists), `--wt-surface-2` (hover), `--wt-text`, `--wt-muted`,
`--wt-border`, `--wt-border-strong` (button and switch borders), `--wt-accent` and `--wt-on-accent`
(Accept, Reject, Save, links, a switch that is on), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`,
`--wt-font`, `--wt-font-mono` (cookie names), `--wt-space`, `--wt-duration`. The backdrop and the shadow are
mixed from `--wt-text`.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | Page | Reaches the banner like any region; put the root first in the body so it comes first |
| Enter or Space | A banner button | Accepts, rejects or opens the dialog |
| Tab | Dialog | Cycles through the close button, the switches, Show cookies buttons and the three actions; never reaches the page behind |
| Space | A switch | Toggles it; the always-on switch stays on |
| Enter or Space | Show cookies | Opens or closes that category's list |
| Escape | Dialog | Closes without saving; focus returns to what opened it |

## Accessibility notes

- **Banner.** A `role="region"` named by its heading, not a dialog: it does not move focus on load and does
  not hide the page from assistive technology. After a choice, focus goes to the reopen link, or without one to
  `data-focus-after`, `main` or the page itself, because the button that had it is gone.
- **Dialog.** Native `dialog.showModal()`: the rest of the page is inert, focus is trapped and restored.
  Focus starts on the title (`tabindex="-1"`) so the name is read first. The close button says "Close
  without saving".
- **Switches.** Native checkboxes with `role="switch"`, named by their label and described by the category
  text. The always-on one is `aria-disabled` (not `disabled`) so it is reachable and says why.
- **Live region.** `role="status"` announces "Cookie choices saved." or the storage warning.
- **Equal choices.** Accept all and Reject all share one class pair and `min-width`; there is no smaller or
  greyer way to refuse. This is deliberate, not a style choice.
- **Contrast.** White on `--wt-accent` and `--wt-on-accent` on `--wt-accent` pass 4.5:1; links pass on
  `--wt-bg`; muted text passes on `--wt-bg` and `--wt-surface`; the switch borders and thumb pass 3:1.
- **Targets.** Buttons are 40px; in containers under 640px and in a dialog under 480px, buttons, switches,
  Show cookies and close are 44px.
- **Reduced motion.** `--wt-duration` is 0: switches and chevrons do not animate.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Make it the first
   child of `<body>`. Rewrite the copy and the cookie lists to match what your site actually sets; a
   category with no cookies should be removed, not left on.
3. Copy the script between its `component: start` and `component: end`; it starts every `[data-wt-cc]`.
   Remove the specimen-only scripts, clone slots and the demo panel.
4. Add `<button data-cc-open="<root id>">Cookie settings</button>` to your footer. A page without a way to
   change the choice does not meet the rule that withdrawing is as easy as giving.
5. Set `data-storage-key` and bump `data-policy-version` whenever your cookies or purposes change.
6. Gate your own code:

```js
const consent = document.querySelector("[data-wt-cc]");
const apply = ({ choices }) => { if (choices.analytics) loadAnalytics(); else stopAnalytics(); };
apply(consent.wtConsent.get());
consent.addEventListener("wt-consent:change", (event) => apply(event.detail));
```

`get()` returns `{ decided, choices, savedAt, method }`. `open()`, `close()` and `reset()` are on the same
object (`root.wtConsent`). Events: `wt-consent:ready` (once, when the component starts) and
`wt-consent:change` (`detail: { choices, previous, method, decided }`).

## Known limits

- It records a choice and tells you. It does not block scripts, delete cookies or clear storage when a
  category is turned off: your handler for `wt-consent:change` has to stop the tool and clear its cookies.
- The `wt-consent:ready` event fires while the component starts; code that loads later should call `get()`.
- The stored choice is per browser and per storage key. It is not shared between a site's subdomains, and
  not between devices.
- No consent log on a server. If you must prove consent later, send the event's detail to your own endpoint.
- One language. Wording, the date format and the six-month text are in the markup and the script.
- Categories are fixed at three optional ones. Adding a fourth means a new `li`, a new key in `CATEGORIES`
  and a switch with `data-cc-category`.
- Not verified on a screen reader. The dialog behaviour is the browser's own; it was tested in Chromium.
