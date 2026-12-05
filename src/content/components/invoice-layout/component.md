# Invoice layout

A document, not a dashboard: who sent it, who it is for, what was supplied, what it adds up to and how to
pay. It is built from data, so the figures always agree: line amounts, VAT per rate, the total, what was
paid and the balance are worked out from the lines in whole pence, and the status (draft, due, overdue,
paid) is worked out from the dates and the payments. It prints on A4 and Letter, over as many pages as it
needs, with the table's header row repeated and no line cut in two.

**Use it** for a page or an email-to-PDF that shows one invoice to the person who has to pay it.

**Do not use it** when:

- You need a list of invoices. That is a table (see the Sortable data table).
- You issue legal tax invoices and need every mandatory field for your country. The fields here are a
  sensible UK example (company and VAT numbers, a VAT rate per line); check yours with your accountant.
- You need an official PDF with fixed page furniture (page numbers, a letterhead). Generate that on the
  server; this is the screen and browser-print version.

## Behaviour

Pattern: no APG pattern. It is a document: an `article` named by its title, the parties as `address`
elements, the dates as a description list, the lines and the totals as `table`s. Closest is the APG
**Table** pattern for the semantics.

What must work:

- Line amount = quantity x unit price, rounded to the penny. A negative line (a discount) is allowed.
- VAT is worked out **once per rate, on the total of the lines at that rate**, and rounded half away from
  zero to the penny (2.5p becomes 3p, minus 2.5p becomes minus 3p). Total = subtotal + VAT. Balance =
  total - payments. All sums are in whole pence, never floating point money.
- Status: Draft (no number, no dates), Paid on a date (balance nil), Overdue by N days, Due in N days, Due
  today. Each has an icon as well as a word and a colour.
- A paid invoice replaces the payment details with a thank-you; a draft says "No number yet" and "Not set".
- The Print button prints only that invoice: a copy goes into a wrapper that the print stylesheet shows
  while it hides the rest of the page, and is removed after printing.
- Print: A4 and Letter, 12mm margins, 10pt, white, rules instead of fills. A short invoice (7 lines)
  fits one sheet on both; a long one (28 lines) runs to two. The header row repeats, rows do not split, and
  the totals, the payment block and the header block each stay whole.
- Under 560px of container width the line table becomes a list: description and amount on a row, then
  quantity, price each and VAT, labelled.

## Anatomy

```
article.wt-inv[data-wt-inv][data-source][data-now][data-locale]      aria-labelledby the title
├─ .wt-inv__head
│  ├─ address.wt-inv__from   name, address lines, registration numbers
│  └─ .wt-inv__id            h2 "Invoice", the number, p.wt-inv__status[data-status] (icon + words)
├─ dl.wt-inv__meta           Bill to (address), Issued, Due, Reference
├─ table.wt-inv__items       caption (sr), thead th[scope=col] x5, tbody tr > td (description, qty, price, VAT, amount)
├─ table.wt-inv__totals      th[scope=row] + td: Subtotal, VAT per rate, Total, payments, Balance due
├─ .wt-inv__foot             How to pay (dl.wt-inv__bank) and Terms
└─ .wt-inv__actions > button.wt-inv__print        hidden in print
```

The invoice is rendered from a JSON block (`data-source` is the selector of a
`<script type="application/json">`):

```json
{
  "currency": "GBP", "number": "INV-2026-0194", "issued": "2026-11-30", "due": "2026-12-14", "reference": "PO 4471",
  "draft": false,
  "from": { "name": "...", "lines": ["..."], "registration": "..." },
  "to": { "name": "...", "lines": ["..."] },
  "lines": [ { "description": "...", "detail": "optional", "qty": 1.5, "unit": 310.00, "vat": 20 } ],
  "payments": [ { "label": "Deposit received", "date": "2026-11-12", "amount": 1000.00 } ],
  "bank": { "name": "...", "sort": "00-00-21", "account": "00418276" },
  "terms": "..."
}
```

Dates are ISO strings. Amounts are decimals, converted to pence on the way in.

## States

| State | What shows | How to reach it |
|---|---|---|
| Due | "Due in 9 days", clock icon | Balance left, due date ahead |
| Overdue | "Overdue by 4 days", warning icon, danger colour | Balance left, due date past |
| Paid | "Paid on 2 December 2026", tick, success colour, thank-you | Payments cover the total |
| Draft | "Draft, not sent", "No number yet", dates "Not set" | `"draft": true` |
| Several rates | One VAT row per rate, zero-rated shown as such | Lines with different `vat` |
| Credit | Negative amounts shown with a true minus | Negative `unit` |
| Long | Runs over pages in print; the table repeats its header | Many lines |
| Narrow | Lines stack; the payment block stacks | Container under 560px |
| Print | White, 10pt, no buttons, one invoice | The Print button, or the browser's print |

## Tokens it reads

`--wt-bg`, `--wt-text`, `--wt-muted`, `--wt-border`, `--wt-border-strong` (Print button), `--wt-surface-2`
(its hover), `--wt-success` (paid), `--wt-danger` (overdue), `--wt-focus`, `--wt-radius`, `--wt-font`,
`--wt-font-mono` (numbers, bank details), `--wt-space`, `--wt-duration`. The dark token block sits inside
`@media screen`, so a print is always on the light tokens: paper is white.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab | Page | Reaches the Print button (the invoice has no other controls) |
| Enter or Space | Print button | Opens the print dialog for that invoice only |

## Accessibility notes

- **Document structure.** One `article` per invoice named by its "Invoice" heading; the number and the
  status follow it. The status is a sentence with an icon, so colour is never alone.
- **Tables.** The line table has a screen-reader caption ("Items on invoice INV-2026-0194") and
  `scope="col"` headers; the totals table has `scope="row"` labels. Because the narrow layout changes
  `display` on table parts, explicit `role="table"`, `row`, `columnheader` and `cell` are set so Safari
  keeps the semantics.
- **Minus signs** are the true minus (U+2212), which screen readers say as "minus"; a hyphen can be read
  as a dash.
- **Money** is formatted by `Intl.NumberFormat` for `data-locale` (default `en-GB`) and the currency in
  the data; the column is right aligned with tabular figures.
- **Contrast.** Text pairs pass 4.5:1 in both themes; the paid and overdue words pass on `--wt-bg`.
- **Print.** White paper, black on white, no backgrounds, links without underline. Body type is 10pt,
  small print 8.5pt.
- **Reduced motion.** Nothing animates except the Print button's hover tint, and that follows
  `--wt-duration`.
- **Forced colours.** The sheet's border takes `CanvasText`.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`, including `@page`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one `article` and
   one JSON script. Replace the data. Leave `data-now` off; it is for demos and tests, and fixes "today".
3. Copy the script between its `component: start` and `component: end`. It starts every `[data-wt-inv]`.
   Remove the specimen-only scripts and extra invoices.
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. To print, call `article.wtInvoice.print()` (the Print button does), or use the browser's own print on a
   page that holds only the invoice.

The root gets `root.wtInvoice` with `sums` (the worked figures, in pence), `print()`, `beginPrint()` and
`endPrint()` (for tools that print without the dialog, such as a headless PDF), and nothing goes on `window`.

## VAT and rounding

VAT is rounded once per rate, on the sum of the net lines at that rate. Many systems round each line
instead, and the two can differ by a penny or two; both are acceptable to tax authorities in the UK as long
as you are consistent and the invoice shows the VAT per rate. If your accounting system rounds per line,
change `compute()` to match, so the PDF and your books agree.

## Known limits

- One currency per invoice, no exchange rate, no per-line discount percentage (use a negative line).
- No tax calculation by country: you give the rate per line.
- Pages have no page numbers or "continued" notes; browsers do not let a stylesheet number pages without a
  running header, and a running header is not reliable across engines.
- The print copy is a clone made when printing starts, so a script that edits the invoice after that and
  before the dialog closes is not reflected.
- Landscape is not designed for.
- Every party, company number, VAT number, sort code and account number in the specimen is invented. The
  company numbers carry a letter prefix (`XX`), the VAT numbers are zeros and the sort codes start `00`, so
  none of them can be issued to a real business. Replace them with your own; the component does not check
  their format.
- Verified in Chromium, with `pdftotext` on its A4 and Letter PDFs. Not verified: other browsers' printing,
  and how a screen reader reads the minus sign.
