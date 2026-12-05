# Testimonial cards

Customer quotes laid out as ruled blocks: a quote, then a person (initials, name, role) and a company (a
mark and its name). Four layouts (grid, columns, list, featured), long quotes that fold behind a
Read more button, and one column under 560px. No star ratings, no carousel, no "10,000 teams" counter, and
no stock photographs: those are the tells of a generic landing page, and each of them costs trust.

**Use it** for three to twelve real quotes from named people, on a product, pricing or about page.

**Do not use it** when:

- You have one quote. Set it as a block quote in your own page; the featured layout is for one lead quote
  with others behind it.
- The quotes cannot carry a name and a company. An unnamed testimonial reads as invented.
- You want a rotating carousel. Auto-advancing quotes fail keyboard and reduced-motion users and hide most
  of your proof; this component shows everything at once.
- You have ratings or reviews to aggregate. That is a different data model with its own markup.

## Behaviour

Pattern: no APG pattern for a testimonial list. The content is a `figure` with a `blockquote` and a
`figcaption`. The layout switch is a group of toggle buttons (`aria-pressed`), and Read more follows the
**Disclosure** pattern (`aria-expanded`, `aria-controls`).

What must work:

- Four layouts, set by `data-layout` and switchable with the optional bar: grid (three columns at full
  width), columns (two flowing columns), list (one 46rem column, 18px type, nothing folded), featured (the
  first quote at 24px across the row, the rest compact).
- Quotes fold at six lines (five in featured, never in list or the featured lead). Read more appears only
  where text is actually cut off, is measured again when the container resizes, and its name carries the
  person ("Read more from Joaquim Pereira").
- Read more toggles `aria-expanded` and its label; Enter and Space work; focus stays on the button.
- Changing layout folds every opened quote and announces "Layout: Columns."
- A name can be a link (to the full story). Everything wraps: long names, long roles, long company names,
  and strings with no break points.
- Under 560px of container width: one column in every layout, the switch is hidden, targets are 44px.
- The layout bar is optional. Without it the component is plain markup plus the Read more script.

## Anatomy

```
.wt-tc[data-wt-tc][data-layout]            root, container for the 560px query
├─ .wt-tc__bar                             optional
│  ├─ span "Layout"
│  └─ .wt-tc__layouts[role=group] > button[data-tc-layout][aria-pressed] x4
├─ ul.wt-tc__list
│  └─ li.wt-tc__item
│     └─ figure.wt-tc__card
│        ├─ blockquote.wt-tc__quote > p#<id>
│        ├─ button.wt-tc__more[aria-expanded][aria-controls]   hidden until the quote is cut off
│        └─ figcaption.wt-tc__by
│           ├─ span.wt-tc__avatar[aria-hidden]       initials
│           ├─ span.wt-tc__who > .wt-tc__name (optional <a>) + .wt-tc__role
│           └─ span.wt-tc__org > svg[aria-hidden] + company name
└─ [data-live]                             visually hidden role="status"
```

## States

| State | What shows | How to reach it |
|---|---|---|
| Grid | Three columns at 1120px and up, fewer below | `data-layout="grid"` |
| Columns | Two flowing columns, items never split | `data-layout="columns"` |
| List | One column, larger type, no folding | `data-layout="list"` |
| Featured | One large quote, compact quotes below | `data-layout="featured"` |
| Folded | Six lines and a Read more button | A quote longer than six lines |
| Opened | All lines, button reads Read less | Activate Read more |
| Linked | Name underlined with an accent rule | An `<a>` around the name |
| Long content | Wrapping names, breaking strings | Long values |
| Narrow | One column, no switch, 44px Read more | Container under 560px |

## Tokens it reads

`--wt-text`, `--wt-muted` (role, company, bar label, unpressed switch), `--wt-border` (the rule above each
quote), `--wt-border-strong` (switch border), `--wt-surface` (hover), `--wt-surface-2` (initials ground,
pressed switch), `--wt-accent` (Read more, the rule under a linked name), `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. Nothing else.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | Anywhere | Layout buttons, then each visible Read more and each linked name, in reading order |
| Enter or Space | Layout button | Sets the layout; the group keeps focus on that button |
| Enter or Space | Read more / Read less | Opens or folds that quote; focus stays |
| Enter | Linked name | Follows the link |

## Accessibility notes

- **Structure.** `figure`, `blockquote`, `figcaption` per quote, inside a list so the count is announced. The
  quote text is always in the page and in the accessibility tree: folding is visual only, so assistive
  technology reads the whole quote whether or not Read more was pressed.
- **Names.** The person and company are text. The initials and the company mark are `aria-hidden`; the
  mark is decoration, the company name next to it, on its own line, is the content.
- **Read more** is a button with `aria-expanded` and `aria-controls` pointing at the quote. Its hidden
  suffix puts the person's name in the accessible name, so a list of buttons is not eight identical "Read
  more" entries.
- **Live region.** One polite `role="status"`; it speaks only the layout change.
- **Contrast.** Every text pair passes 4.5:1 in both themes: `--wt-text`, `--wt-muted` and `--wt-accent`
  on `--wt-bg`, `--wt-accent` on `--wt-surface`, `--wt-text` on `--wt-surface-2`. The switch border is
  `--wt-border-strong` (3:1).
- **Targets.** The switch is 32px high; below 560px it is hidden and Read more is 44px.
- **Motion.** None. The only transition is the switch's hover tint and it follows `--wt-duration`.
- **Forced colours.** The initials ground gets a `CanvasText` border.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. One `li` per
   quote; keep `id` on each quote's `p` and the same id in its button's `aria-controls`. Write the
   initials by hand or in your template. Replace each company mark with your own SVG, or remove the
   `svg` and keep the name.
3. Copy the script between its `component: start` and `component: end`. It starts every `[data-wt-tc]`
   and needs no data. Remove the specimen-only scripts and clone slots.
4. Set the starting layout with `data-layout`. Remove `.wt-tc__bar` if the layout is fixed.
5. Map the tokens to yours; `--wt-font: inherit` takes the host typeface. The fold depth is
   `-webkit-line-clamp` on `.wt-tc__quote p`.

Root API (nothing on `window`): `root.wtTestimonials.setLayout("columns")`, `toggle(entry, open)`,
`measure()` after you change content. Event: `wt-tc:layout` (`detail: { layout }`).

## Known limits

- Photographs are not part of it. For portraits, replace the initials span with an `<img alt="">` of the
  same size; the name next to it already identifies the person, so the image carries no alt text.
- Company marks are inline SVG placeholders in the specimen (simple shapes, not logos). Use your
  customers' real marks only with their permission.
- Folding uses `-webkit-line-clamp`, which every current browser supports. Where it is missing, quotes are
  shown in full and Read more never appears.
- The columns layout uses CSS multi-column, so items flow down then across; reading order in the
  accessibility tree is still the DOM order, which matches the visual order within each column but not
  across them.
- Quotes are static HTML. Loading, empty and error states belong to whatever fetches them.
- Not verified on a screen reader; verified in Chromium only.
