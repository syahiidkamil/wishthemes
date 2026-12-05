# FAQ accordion

A list of questions where each one is a heading with a button, and the answer opens in place below it.
Answers can be real HTML (paragraphs, lists, links), one answer opens at a time or several do, arrow
keys move between questions, every answer has a deep link, and the closed answers still answer the
browser's find-in-page. The page can emit `FAQPage` structured data from the same markup.

**Use it** for 5 to 20 short questions that people scan for one answer, on a support, pricing or product page.

**Do not use it** when:

- People need most of the answers. A long page with plain headings is faster to read and to search.
- The panels hold interface, not prose (forms, filters, a settings group). That is a disclosure or a
  settings accordion, and it should not carry the FAQ structured data.
- Each item is a navigation link. Use a list of links.
- You have a handful of questions and no space problem. Show the answers.

## Behaviour

Pattern: WAI-ARIA Authoring Practices **Accordion**. Each header is a `<button aria-expanded>` inside a
heading; each panel is referenced by `aria-controls`.

What must work:

- Click, Enter or Space on a question opens or closes its answer; focus stays on the question.
- Single mode (default): opening an answer closes the others, and all can be closed. Multiple mode
  (`data-mode="multiple"`): answers open independently, and a bar offers Expand all / Collapse all.
- Up and Down move focus between questions and wrap; Home and End go to the first and last. Tab goes to
  the next question, skipping closed answers.
- A closed answer is `hidden="until-found"`: find-in-page searches it and opens it on a match.
- A hash on the address (`#cloth`) opens that answer on load and on `hashchange` and scrolls to it. Each
  answer has a "Copy link to this answer" button.
- A locked item (`aria-disabled="true"`) stays in the tab order, says why in its text and never opens.
- With six panels or fewer each answer is a labelled `region`; with more, the role is left off.
- `toJSONLD()` returns `FAQPage` data built from the markup, so the structured data cannot drift from
  the visible text.
- Works without JavaScript: every answer is visible, and the buttons stay inert.

## Anatomy

```
.wt-faq[data-wt-faq][data-mode]         root, container for the 480px query
├─ .wt-faq__bar                        multiple mode only
│  ├─ [data-faq-count]                 "4 questions"
│  └─ button[data-faq-toggle-all]      Expand all / Collapse all
├─ ul.wt-faq__list
│  └─ li.wt-faq__item#<slug>[data-open]            the id is the deep link
│     ├─ h3.wt-faq__q > button.wt-faq__trigger#<slug>-q[aria-controls]
│     │    ├─ .wt-faq__label > span (question) + span.wt-faq__hint (optional)
│     │    └─ svg chevron, svg lock (shown only when aria-disabled)
│     └─ .wt-faq__a#<slug>-a             the panel (hidden="until-found" when closed)
│        ├─ .wt-faq__body                the answer; also what toJSONLD() reads
│        └─ .wt-faq__tools > button[data-faq-copy]
└─ [data-live]                         visually hidden role="status"
```

`data-open` on an item marks it open at start. The script turns it into `aria-expanded="true"` and
`hidden` on the rest. Ids are written in the markup so the structure is complete before any script runs.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Question rows, one answer open | `data-open` on one item |
| Hover | `--wt-surface` ground on the question, chevron darkens | Pointer, only where hover exists |
| Focus | 2px `--wt-focus` ring, drawn inside the row | Tab or arrow keys |
| Open | Chevron turned up, answer and Copy link shown | Activate the question |
| All closed | Rows only | No `data-open` anywhere |
| Several open | Bar with count and Expand all | `data-mode="multiple"` |
| Locked | Muted text, a reason line, a lock instead of the chevron | `aria-disabled="true"` on the trigger |
| Link copied | "Link copied" for about two seconds, announced | Copy link button |
| Long content | Long questions wrap, unbroken strings break, lists nest | Content |
| Narrow | 15px questions, 56px rows, 44px tools | Container under 480px |

## Tokens it reads

`--wt-text`, `--wt-muted` (hint, locked text, chevron, count, Copy link at rest), `--wt-surface` (hover
ground), `--wt-surface-2` (Copy link and Expand all hover), `--wt-bg` (Expand all), `--wt-border` (the
rules), `--wt-border-strong` (Expand all border), `--wt-accent` (links inside answers), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. Nothing else.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Enter or Space | Question | Opens the answer, or closes it if open. Does nothing on a locked item |
| Down arrow | Question | Focus to the next question; from the last, to the first |
| Up arrow | Question | Focus to the previous question; from the first, to the last |
| Home / End | Question | Focus to the first / last question |
| Tab / Shift+Tab | Anywhere | Next or previous question, with the links and Copy link of open answers in between. Closed answers are skipped |
| Enter or Space | Expand all | Opens (or closes) every answer that is not locked; focus stays on the button |
| Alt, Ctrl or Cmd with an arrow | Question | Left to the browser |

## Accessibility notes

- **Structure.** The APG accordion: `button[aria-expanded][aria-controls]` inside a heading, panel
  `role="region"` with `aria-labelledby` pointing at the button when there are six panels or fewer. The
  heading level (`h3` here) is yours: use the level below the heading that introduces the list.
- **Names.** The question text names the button. A locked item's reason line is inside the button, so it
  is read with the name. The chevron and lock are `aria-hidden`.
- **Live region.** One polite `role="status"` per list. It speaks only bulk changes (Expand all, Collapse
  all) and the Copy link result. A single toggle is already announced by `aria-expanded`.
- **Find in page.** Closed answers use `hidden="until-found"`, not `display: none`, so browser search
  reaches them and the `beforematch` event opens the answer. A host stylesheet with
  `[hidden] { display: none !important }` breaks this; scope it so it does not match `.wt-faq__a`.
- **Locked items** use `aria-disabled`, not `disabled`, so they are still reachable and explain themselves.
- **Colour is never alone.** Open state is the chevron direction and `aria-expanded`; locked is a lock and
  a sentence.
- **Contrast.** Every text pair passes 4.5:1 in both themes; the chevron, lock and the Expand all border
  pass 3:1. The focus ring is `--wt-focus` on `--wt-bg`: 6.1:1 light, 8.1:1 dark.
- **Targets.** Rows are 52px tall; at container widths under 480px rows are 56px and the tools 44px.
- **Reduced motion.** `--wt-duration` drops to 0, so the chevron turns instantly. There is no height
  animation to turn off.
- **Print.** Every answer prints open, with the controls hidden.
- **Forced colours.** The chevron takes `CanvasText`.

## Structured data

```js
const data = document.querySelector("#faq").wtFaq.toJSONLD();
// { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [ { "@type": "Question", ... } ] }
```

The answers are plain text (the markup's text, whitespace collapsed). Search engines take HTML in an
answer (`p`, `ul`, `ol`, `li`, `a`, `strong`, `em`, `br`), so if you want links in the data, emit the
JSON-LD from your CMS from the same source as the page. Two rules apply either way: the data must match
what people can read on the page, and a page carries one `FAQPage`, so merge the questions of several
lists into it. Do not add it only for a rich result: since 2023 Google shows FAQ rich results for a small
set of authoritative sites, and the data is mostly useful to other readers of the page. To publish what
the script returns, put it in
`<script type="application/ld+json">` at build time or on the server; do not rely on crawlers running
your script.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Keep one
   `li.wt-faq__item` per question, and keep the ids: `<slug>` on the item, `<slug>-q` on the button,
   `<slug>-a` on the panel. Drop the chevron or lock SVGs you do not use; keep the chevron.
3. Copy the script between its `component: start` and `component: end` and load it after the markup. It
   starts every `[data-wt-faq]` on the page. Remove the specimen-only scripts and the clone slots.
4. Map the Plain Stock tokens to yours, and set `--wt-font: inherit` to take the host typeface.
5. Set `data-mode="multiple"` and add the bar markup for several open answers. Set `data-noun` to name
   what is counted in announcements ("question", "answer").

Root API (nothing is placed on `window`): `root.wtFaq.set(item, open)`, `setAll(open)`, `toJSONLD()`, and
the `items` array of `{ el, trigger, panel, body }`. The root dispatches `wt-faq:toggle` with
`detail: { id, open }` (bubbles).

## Known limits

- No height animation. `hidden="until-found"` hides content with `content-visibility`, which cannot be
  animated reliably across browsers, so the answer appears at once. If you add an animation, you lose find
  in page unless you handle it yourself.
- `hidden="until-found"` is not supported in every browser (Chromium has had it for years; check the
  current support tables for Firefox and Safari, which was not verified here). Where it is not, the closed
  answers are plainly hidden and find-in-page does not open them. Everything else works.
- Not verified here: the browser's own find-in-page UI (the `beforematch` event is dispatched by the test,
  not by a real search), and screen reader output on a device.
- The hash opens an answer only for items of a list on the same page. There is no history entry per
  toggle; Copy link does not change the address unless the clipboard is refused.
- Search inside the list is not included. For more than 20 questions, add a filter in front of the list and
  call `wtFaq.set` on the results.
- Structured data is plain text only (see above).
