# Hero section variants

Three layouts for the first section of a page, sharing one set of classes and tokens:

1. **Text and media** (`.hx--media`): headline, lede, one primary action and a text link, a short note,
   and a media slot beside them.
2. **Centred statement** (`.hx--statement`): one large statement, a sentence, the actions, and a ruled
   row of three short facts.
3. **Split with a form** (`.hx--form`): headline, lede and three points beside a short form that
   validates, sends through an event and confirms in place.

Type and spacing are fluid: `clamp()` with container query units (`cqi`), so each layout scales with the
width it is given, not the window, from a 360px phone to a 1440px desktop. Nothing has a fixed height.

Use one per page, at the top. Do not use it for:

- A section further down the page. Its type scale is for the opening; use your normal section styles.
- A carousel of rotating heroes. Pick one message.
- A long signup or checkout form. The split form is for two to four fields; anything longer belongs on
  its own page.

## Anatomy

```
section.hx.hx--{media|statement|form}  aria-labelledby → its title   (the container for cqi and queries)
└── .hx-inner                            fluid padding, grid; two columns at 760px+ for media and form
    ├── .hx-text
    │   ├── h1/h2.hx-title               the headline (h1 when it is the page's hero)
    │   ├── p.hx-lede
    │   ├── .hx-actions > a.hx-btn.hx-btn--primary + a.hx-link     (media, statement)
    │   ├── p.hx-note                                               (media, optional)
    │   └── ul.hx-points > li × 3                                   (form)
    ├── figure.hx-media  style="--hx-ratio: 4 / 3"                  (media)
    │   ├── svg.hx-media-x  (aria-hidden)      the crossed placeholder
    │   └── figcaption.hx-media-label > .hx-media-ratio
    ├── dl.hx-facts > div × 3 > dt + dd                             (statement)
    └── .hx-panel [data-hx-panel]                                   (form)
        ├── h3.hx-panel-title, p.hx-panel-sub
        ├── form.hx-form [data-hx-form] novalidate
        │   └── .hx-fieldset (div, or fieldset[disabled] when closed)
        │       ├── p.hx-form-error [data-hx-form-error] role="alert"
        │       ├── .hx-field > label + input.hx-input / span.hx-select > select + p.hx-field-error
        │       ├── label.hx-check > input[type=checkbox]
        │       ├── button.hx-btn.hx-btn--primary[type=submit]
        │       └── p.hx-fine
        └── .hx-done [data-hx-done] tabindex="-1" hidden            the confirmation
```

The media slot is a placeholder: a bordered box with its ratio printed in it. Replace the whole
`figure` with your `img`, `picture` or `video` (same ratio, `width: 100%`, `height: auto`). It is not
a drawn screenshot and should not become one.

## States

| State | Layout | How to get it | What you see |
|---|---|---|---|
| Default | all | as written | Two columns at 760px+ (media, form), one column below; the statement is always centred. |
| Narrow container | all | the hero is under 640px wide | One column, facts stacked, inputs and buttons 44px tall; under 440px the primary action is full width. |
| Long content | all | long headline or labels | The headline balances (`text-wrap: balance`) and stops at 18ch (20ch for the statement); buttons wrap their label instead of widening the row. |
| Media ratio | media | `style="--hx-ratio: 16 / 9"` on the figure | The slot reshapes; its width comes from the grid. |
| Field errors | form | submit with missing or malformed values | `aria-invalid="true"`, an icon and message under the field, focus on the first invalid field. Messages update as you type once you have tried to submit. |
| Sending | form | a host has accepted `hero-form:submit` | Form `aria-busy="true"`, button reads "Sending" with a spinner and `aria-disabled="true"`; further presses are ignored. |
| Server error | form | host calls `respond({ ok: false, message })` | Message in the alert region at the top of the form, button restored, entered values kept. |
| Sent | form | host calls `respond({ ok: true })` | Form hidden, confirmation shown with the email as text, focus moved to it. "Use a different email" brings the form back and focuses the email. |
| Closed | form | wrap the fields in `<fieldset class="hx-fieldset" disabled>` with a `.hx-closed` note, and point the form's `aria-describedby` at the note | Everything is disabled and out of the tab order, and the reason is given first. |

Loading and empty states do not apply: a hero is static content. If its media loads slowly, give the
image its `width` and `height` so the ratio is reserved.

## Tokens it reads

| Token | Used for |
|---|---|
| `--wt-bg` | section, form panel, inputs, media label |
| `--wt-surface` | media slot fill, disabled inputs |
| `--wt-surface-2` | hover on secondary buttons, disabled button |
| `--wt-text` | headline, lede, labels |
| `--wt-muted` | notes, optional markers, fact descriptions, placeholder text, select chevron |
| `--wt-border` | fact rules, the crossed lines in the slot, label box |
| `--wt-border-strong` | input borders, panel border, media slot border |
| `--wt-accent` / `--wt-on-accent` | the primary action, text links, checkbox |
| `--wt-danger` | field and form errors |
| `--wt-success` | ticks in the points list and the confirmation |
| `--wt-warning` | border of the "closed" note |
| `--wt-focus` | focus ring (2px, 2px offset) |
| `--wt-radius`, `--wt-radius-sm` | buttons, inputs, panel, slot; media label |
| `--wt-font`, `--wt-font-mono` | everything; the ratio in the slot |
| `--wt-space` | fixed gaps (fluid padding and the gap between columns use `clamp`) |
| `--wt-duration` | hover transitions; `0ms` under reduced motion, which also stops the spinner |

Plus one per slot: `--hx-ratio` (default `4 / 3`).

The fluid sizes, for reference: titles `clamp(30px, 18.9px + 3.1cqi, 56px)` (statement
`clamp(32px, 17px + 4.2cqi, 68px)`), lede `clamp(16px, 14.3px + 0.48cqi, 20px)`, block padding
`clamp(40px, 8cqi, 112px)`, inline padding `clamp(16px, 5cqi, 56px)`.

## Keyboard

The hero itself adds no custom keys: links, buttons and form controls behave natively.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | hero | Primary action, then the text link; in the form layout, email, sites, role, checkbox, submit. |
| Enter | a link or button | Follows it or presses it. |
| Enter | a text field | Submits the form (validation runs first). |
| Space | checkbox | Toggles it. |
| Arrow keys / typing | select | Native option selection. |
| Enter / Space | "Use a different email" | Restores the form, focus on the email field with its text selected. |

In this specimen only, the layout switch is a WAI-ARIA tablist with automatic activation: Arrow Left and
Arrow Right move and select (wrapping), Home and End jump to the ends, and only the selected tab is in the
tab order. The choice is kept in the URL hash (`#media`, `#statement`, `#form`).

## Accessibility

- Each hero is a `section` named by its headline through `aria-labelledby`. Use `h1` for the headline
  when the hero opens the page; the specimen uses `h2` because the page has its own `h1`.
- Decorative SVGs (arrows, ticks, the crossed lines) are `aria-hidden="true"` and `focusable="false"`.
  The facts are a `dl` so each figure is read with its meaning.
- Every field has a visible `label`. Required fields use `required`; the one optional field says so in
  its label. Error messages are linked with `aria-describedby`, set `aria-invalid`, and use an icon and
  text as well as colour. The browser's own constraint validation decides what is wrong; the wording
  comes from `data-msg-missing` and `data-msg-invalid` on each field, so it can be translated.
- The form-level message is a `role="alert"` region that stays in the accessibility tree while empty, so
  it is announced when a message arrives.
- While sending, the button uses `aria-disabled` rather than `disabled`, so it keeps focus and is still
  announced; the script ignores presses.
- On success, focus moves to the confirmation (`tabindex="-1"`), so screen reader users hear the result
  and keyboard users are not left on a button that disappeared.
- Contrast: every text pair is AA in both token sets. Input borders sit on `--wt-bg` (3.75:1 light,
  4.15:1 dark); on `--wt-surface` the light pair is 3.47:1, so the token clears 3:1 there too. The panel
  stays untinted, which is the specimen's choice.

## Lift it into a page

1. Copy the `tokens` block unless your page already defines the `--wt-*` tokens.
2. Copy the CSS between `/* component: start (hero section, all three layouts) */` and
   `/* component: end */`. You can delete the rules for the layouts you do not use (marked "Layout 1",
   "Layout 2", "Layout 3").
3. Copy one of the three marked markup blocks (`<!-- component: start (hero, layout N: ...) -->`). Change
   the headline to `h1` if it opens the page, and give the ids your own prefix if you use more than one.
4. For the form layout, copy the script between `/* component: start (hero form ...) */` and
   `/* component: end */`, and handle the request:

```js
document.addEventListener("hero-form:submit", async (event) => {
  event.preventDefault();                 // take over; otherwise the form posts natively to its action
  const { data, respond } = event.detail; // data: the form's fields as an object
  try {
    const res = await fetch("/api/waitlist", { method: "POST", body: JSON.stringify(data) });
    respond(res.ok ? { ok: true } : { ok: false, message: "We could not save your request." });
  } catch {
    respond({ ok: false, message: "You seem to be offline. Try again when you are connected." });
  }
});
```

Without a listener the form submits to its `action` as a normal POST, after validation, so it works
without any of your own code.

Everything after `/* specimen */` (the page heading, the light and dark switch, the layout tabs and the
fake request) is for this page only.

## Known limits

- Container query units need a container: the `.hx` element is one. If you move `.hx-inner` out of it,
  the `cqi` sizes fall back to the small viewport and stop scaling with the section.
- The two-column breakpoint (760px) is fixed in the CSS; change both `@container hx (min-width: 760px)`
  rules together.
- The form shows one error per field (the first constraint that fails). There is no error summary,
  which suits a form of this length; add one for longer forms.
- The media slot is static. A real video needs its own controls, captions and a poster, and should not
  autoplay with sound.
- `text-wrap: balance` and `pretty` are progressive: older browsers wrap normally.
