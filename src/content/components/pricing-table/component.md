# Pricing table

A comparison of three plans as a real `<table>`: plan names, prices and calls to action in a header that
stays in view, then a feature matrix grouped by area. A monthly and yearly switch recomputes every price,
note and link. When the component itself is narrower than 640px, it shows one plan after another instead.

Use it on a pricing page or an in-app billing page, where people decide by comparing what differs between
plans. Do not use it for:

- A single plan or a flat price. A short paragraph and one button say it better.
- More than four plans. Columns get too narrow to read; split into two tables (for example, by audience).
- Usage-based pricing that needs a calculator. Put the calculator next to the table, not inside it.

## Anatomy

```
.pt  (data-pricing-table)                       container for the 640px container query
├── .pt-bar
│   ├── fieldset.pt-billing  > legend "Billing"   native radios, drawn as a two-part control
│   └── p.pt-fineprint                            currency and tax note
├── .pt-error  [data-pt-error] (hidden)           message + "Try again" button, shown in the error state
├── p.pt-vh [data-pt-live] aria-live="polite"     announcements, visually hidden
├── .pt-scroll > table.pt-table
│   ├── caption.pt-vh
│   ├── thead (sticky)
│   │   ├── tr: td.pt-corner (rowspan 3) + th.pt-plan × 3      plan names (the column headers)
│   │   ├── tr: td.pt-price-cell × 3   [data-monthly][data-yearly][data-note-*]
│   │   │        p.pt-price > .pt-amount + .pt-unit, p.pt-note
│   │   └── tr: td.pt-cta-cell × 3     a.pt-cta [data-pt-cta]  or  p.pt-current
│   └── tbody × n
│       ├── tr.pt-group > th[scope=rowgroup][colspan=4]     area name (optional)
│       └── tr > th[scope=row] (+ span.pt-hint) + td × 3    a value, or an included / not included icon
└── .pt-stack                                     built by the script from the table, never authored
    └── section.pt-plan-block × 3 (aria-labelledby its heading)
        ├── .pt-plan-sticky > hN.pt-plan-heading + p.pt-price
        ├── p.pt-note, a.pt-cta
        └── hN+1.pt-group-heading + ul.pt-list > li.pt-item  per area
```

The table is the single source. The stacked layout is cloned from it on load, so content is written once.
Calls to action sit in their own header row so they line up across plans even when one note wraps.

## States

| State | How to get it | What changes |
|---|---|---|
| Monthly (default) | the `monthly` radio is `checked` | Amounts are `data-monthly`, notes use `data-note-monthly`, links get `billing=monthly`. |
| Yearly | the `yearly` radio is `checked`, or the user picks it | Amount is `data-yearly / 12`, notes use `data-note-yearly` with `{total}` and `{save}` filled in, links get `billing=yearly`. |
| Current plan | replace that plan's link with `<p class="pt-current">Current plan</p>`, add `<span class="pt-tag">Your plan</span>` to its name | No button for the plan you are on; the others say what changes ("Upgrade to Business"). |
| Option disabled | `disabled` on a radio, plus `aria-describedby` pointing at a `.pt-billing-hint` | Arrows skip it; the reason sits under the control. |
| Loading | `data-state="loading"` on `.pt` | Amounts and notes become placeholder bars (hidden from assistive tech), table gets `aria-busy="true"`, "Loading prices." is announced if it changed after load. |
| Error | `data-state="error"` on `.pt` | Amounts are replaced by "Price unavailable right now", the banner shows, its message is announced. "Try again" fires `pricing-table:retry`. |
| Retrying | the host sets `data-state="loading"` while in error | The banner stays, its button reads "Trying again" with `aria-disabled="true"` and ignores presses. When the state leaves loading, the banner closes and focus moves to the table so it is not lost. |
| Narrow container | the component is under 640px wide | Table hidden, one section per plan, plan name and price stick to the top of their section, controls grow to 44px. |
| Long content | long names and values | Everything wraps inside its column (`overflow-wrap: anywhere`); nothing is truncated. |

No-JS fallback: without the script the table still renders with monthly prices, and under 640px it
scrolls sideways instead of stacking.

## Tokens it reads

| Token | Used for |
|---|---|
| `--wt-bg` | page, sticky header cells, buttons, banner |
| `--wt-surface` | row hover, the "Current plan" box |
| `--wt-surface-2` | hover on controls, loading placeholders |
| `--wt-text` | text, check icons |
| `--wt-muted` | units, notes, hints, not-included icons and rows in the stacked layout |
| `--wt-border` | row and column rules |
| `--wt-border-strong` | control borders, the rule under the header |
| `--wt-accent` / `--wt-on-accent` | the checked billing option, the one primary call to action, the "Your plan" tag |
| `--wt-danger` | error banner border and icon |
| `--wt-focus` | focus ring (2px, 2px offset) |
| `--wt-radius`, `--wt-radius-sm` | controls; tag and placeholders |
| `--wt-font` | everything (set it to `inherit` to take the host's face) |
| `--wt-space` | every gap and padding is a multiple |
| `--wt-duration` | hover and selection transitions; `0ms` under reduced motion |

One component-local property: `--pt-sticky-top` (default `0px`), the offset for a host's own fixed header,
so the plan rows stick below it rather than under it.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | page | Enters the billing control on the checked option, then the "Try again" button when the error banner shows, then each plan's link in column order. |
| Arrow Right / Arrow Down | billing control | Selects the next option and recomputes prices (native radio behaviour; disabled options are skipped). |
| Arrow Left / Arrow Up | billing control | Selects the previous option. |
| Space | billing control | Selects the focused option if it is not selected. |
| Enter | a plan link | Follows it, with the current `plan` and `billing` in the query. |
| Enter / Space | "Try again" | Fires `pricing-table:retry`; ignored while a retry is in flight. |

The table itself is not a grid widget and has no arrow-key navigation: it is static content, read with the
screen reader's table commands.

## Accessibility

- A real `<table>` with a `<caption>`. Plan names are `th scope="col"`, feature names `th scope="row"`,
  area rows `th scope="rowgroup"`, so every value is announced with its plan and feature. Price and link
  cells are `td`, which keeps the column header short ("Team", not the whole price block).
- Included and not included are drawn as icons with `aria-hidden="true"` and carry visually hidden text
  ("Included", "Not included"). No dash character is used as content.
- The billing control is a `fieldset` with a visible `legend` and native radios, so arrow keys, form
  semantics and the checked state come from the browser. The radios are transparent over their faces,
  so pointer, touch and keyboard all hit the real input; the focus ring is drawn on the face.
- One polite live region per instance. It announces a billing change with the new amounts ("Yearly
  billing. Team $15, Business $35 a month."), loading, errors and recovery. Nothing is announced on load.
- While loading, placeholders replace the amounts with `visibility: hidden`, so stale prices are not
  read, and the table is `aria-busy="true"`.
- In the stacked layout each plan is a `section` named by its heading (`h3` by default; set
  `data-heading-level="2"` to `"5"` on `.pt` to fit your outline), with area headings one level below.
- Colour is never the only signal: the selected option is filled, the recommended plan is the only filled
  button, and errors have a message and an icon as well as a red border.

## Lift it into a page

1. Copy the `tokens` block from the `<style>` unless your page already defines the `--wt-*` tokens; then
   override the tokens you want on `:root` (or on `.pt` to scope them).
2. Copy the CSS between `/* component: start (pricing table) */` and `/* component: end */`.
3. Copy the markup between `<!-- component: start (pricing table) -->` and `<!-- component: end -->`
   once per table. Edit the plan names, the `data-monthly`, `data-yearly`, `data-note-monthly` and
   `data-note-yearly` attributes, the links and the rows. Set `data-locale` and `data-currency` on `.pt`.
4. Copy the script between `/* component: start (pricing table) */` and `/* component: end */`. It
   initialises every `[data-pricing-table]` on the page; each gets its own radio group name.
5. Drive loading and errors from your price request by setting `data-state` on `.pt`, and listen for
   `pricing-table:retry` (bubbles) to fetch again. `pricing-table:billingchange` (bubbles, `detail.billing`)
   fires whenever the period changes, including once on load.

Everything after `/* specimen */` (the page heading, the light and dark switch, the fake request and the
"Would open" notice) is for this page only.

## Known limits

- Prices are per month and per year only; quarterly or multi-year terms need a third radio and the
  matching `data-*` attribute and a small change to `setBilling`.
- The yearly amount is shown as `yearly / 12`, with cents when it does not divide evenly. If you round
  prices for display, put the rounded figure in `data-yearly` instead.
- The stacked layout is built once on load. If you change the table's rows after that, call the script
  again on a fresh copy of the markup, or rebuild by re-running the init on a new element.
- Sticky header cells need no `overflow` other than `visible` on any ancestor between the table and the
  scrolling element; an `overflow: hidden` wrapper in the host will stop the header from sticking.
- Hover tints whole rows only; there is no column highlight.
