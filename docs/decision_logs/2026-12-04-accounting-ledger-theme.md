# Accounting theme: a working double-entry ledger, not a finance dashboard

Date: 2026-12-04
Status: accepted (shipped 2026-12-04: theme `accounting-dashboard`, backlog T147, live on main)

## Context

The owner asked for "Accounting double entry system as well (ask fable 5.2 advisor for initial
design)". Every dashboard already in the catalog (store, CRM, HRIS, ERP, banking, web analytics,
inventory) uses a left sidebar or rail, and two of them are finance-flavoured. The risk was one more
sidebar with KPI cards and a revenue chart, which is the generic look the owner rejected in the first round
(`2026-12-03-reference-grounded-redesign.md`).

The design was written by a Fable 5.2 advisor after studying Fava, ERPNext, Xero, FreeAgent,
Digits, Akaunting, Cruip Mosaic and Tailwind Catalyst. Its brief and the runnable reference model
live in `misc/screenshots/themes/accounting-dashboard/` (gitignored); the parts worth keeping are
recorded here and in the theme's `design.md`.

## Decision

1. **The page is a ledger that works.** One journal of about 2,000 entries is generated from a fixed
   seed. Every figure on every screen (statements, trial balance, overview, bank reconciliation) is
   computed from that journal by the same functions. Posted entries are corrected only by reversal.
   Periods lock. Eight invariants (each entry balances, trial balance, assets equal liabilities plus
   equity, net profit equals current year earnings, bank proof, cash proof, no drafts in balances,
   no postings into locked periods) run live and appear in a Checks panel. A test script checks the
   page's figures against the reference model.
2. **Invented business with real bookkeeping texture.** Stringybark Surfboards Pty Ltd: Australian
   dollars, 10% GST, a July to June year. That gives receivables, deposits held as a liability, card
   settlement lags, payroll with withholding and super, depreciation, accruals and a year-end tax
   provision. Product name: Crossfoot.
3. **Top band and period strip, no sidebar.** Navigation is seven flat tabs plus a strip of the
   twelve periods with their lock state. Real accounting products (Xero, FreeAgent, Fava's header)
   put navigation across the top because debit and credit columns need the width. This also makes
   the theme look different from the four sidebar dashboards beside it.
4. **Ink, paper and one yellow highlighter.** Bookkeeping notation (single rule above a subtotal,
   double rule under a total, negatives in parentheses, a tinted credit column, opening and closing
   rows), never imitation paper. Green and red are used only for verdicts.
5. **Chivo and Chivo Mono.** Tested for true tabular figures at every weight. Libre Franklin and
   ten other candidates failed the same test.

## Options considered

- **Analytics-style finance dashboard** (KPI cards, revenue chart, expense donut). Rejected: it is
  the generated look, and the banking and analytics themes already cover it.
- **Left sidebar with a statements group.** Rejected: six neighbours already use one, and it costs
  about 250px that the amount columns need.
- **Static mock figures typed into the HTML.** Rejected: numbers that do not add up give the page
  away to anyone who knows accounting, and the audience for this theme does.
- **Brewery as the business; New Zealand as the locale.** Rejected: excise duty needs explaining,
  and 15% GST makes the demo arithmetic harder to read.
- **Indigo accent.** Rejected: it is the stock Tailwind look and sits next to the cobalt CRM (Ferrule).
  Green and warm red were already taken by other dashboards.

## Consequences

- Much larger page script than other themes: the model, the generator and the eight checks ship in
  `index.html`. That is the point of the theme, but it is more to read for someone adapting it.
- Receivables and payables ageing and invoice documents are left to the ERP theme (Keelson). Here
  they are only journal sources.
- Accrual basis only, one currency, one entity. Each statement says so.
- Supplier and customer names were invented but not checked against trademark registers.
