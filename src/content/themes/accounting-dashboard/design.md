---
version: alpha
name: Accounting Dashboard
description: Crossfoot, a double-entry general ledger, showing the books of Stringybark Surfboards Pty Ltd, a surfboard workshop on the New South Wales south coast. An ink band with seven flat tabs, a strip of the twelve periods of the financial year, statements set as documents, and a status bar that proves the books balance on every screen. Ruled, not boxed. Ink, paper and one yellow highlighter.

colors:
  band: "#15160F"
  on-band: "#F4F4EA"
  on-band-2: "#A9AB98"
  band-rule: "#15160F"
  paper: "#FAFAF5"
  on-paper: "#15160F"
  surface: "#FFFFFF"
  on-surface: "#15160F"
  sunken: "#F1F1E8"
  on-sunken: "#15160F"
  credit-tint: "#F5F5EC"
  hover: "#EFEFE4"
  rule: "#E1E1D5"
  rule-strong: "#C6C7B6"
  ink: "#15160F"
  ink-2: "#45463A"
  ink-3: "#666858"
  mark: "#F6D53C"
  mark-hover: "#EBC725"
  mark-soft: "#FCF3C2"
  on-mark: "#15160F"
  pos: "#17663A"
  pos-soft: "#E3F1E6"
  neg: "#B3261E"
  neg-soft: "#FBE9E7"
  series-2: "#8A8C7A"
  hatch: "#7C7E6C"
  tint-1: "#15160F"
  on-tint-1: "#FAFAF5"
  tint-2: "#45463A"
  on-tint-2: "#FAFAF5"
  tint-3: "#6F7162"
  on-tint-3: "#FAFAF5"
  tint-4: "#9A9C8B"
  on-tint-4: "#15160F"
  tint-5: "#C3C4B4"
  on-tint-5: "#15160F"
  focus: "#15160F"
  tip: "#15160F"
  on-tip: "#FAFAF5"

typography:
  page-title:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.015em
  statement-title:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  section-head:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  body:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  table:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  table-total:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0
  column-head:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.06em
  caption:
    fontFamily: "Chivo, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  code:
    fontFamily: "Chivo Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  status-bar:
    fontFamily: "Chivo Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0

rounded:
  control: 3px
  chip: 3px
  float: 4px
  table: 0px
  avatar: 50%

spacing:
  gutter: 24px
  phone-gutter: 16px
  cell-pad: 10px
  section-gap: 40px

layout:
  band-h: 48px
  period-strip-h: 44px
  status-bar-h: 28px
  content-max: 1360px
  statement-max: 1040px
  table-row: 32px
  table-head: 30px
  phone-table-row: 40px
  debit-credit-col: 112px
  balance-col: 128px
  entry-panel-w: 540px
  tabs-to-strip-below: 960px
  ledger-amount-merges-below: 480px

components:
  band-tab-current:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band}"
    indicator: "{colors.mark}"
    indicatorHeight: 3px
  period-segment-selected:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.on-mark}"
    underline: "2px {colors.ink}"
  period-segment-locked:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink-2}"
    borderColor: "{colors.hatch}"
  button-primary:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.on-mark}"
    rounded: "{rounded.control}"
    height: 32px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hatch}"
    rounded: "{rounded.control}"
    height: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hatch}"
    rounded: "{rounded.control}"
    height: 32px
  chip:
    textColor: "{colors.ink-2}"
    borderColor: "{colors.rule-strong}"
    rounded: "{rounded.chip}"
    height: 20px
  chip-out-of-balance:
    backgroundColor: "{colors.neg-soft}"
    textColor: "{colors.neg}"
  chip-closing:
    backgroundColor: "{colors.mark-soft}"
    textColor: "{colors.ink}"
  table-row:
    backgroundColor: "{colors.paper}"
    hoverBackground: "{colors.hover}"
    selectedBackground: "{colors.mark-soft}"
    selectedEdge: "3px {colors.ink}"
    dividerColor: "{colors.rule}"
    rowHeight: 32px
  credit-column:
    backgroundColor: "{colors.credit-tint}"
  subtotal-row:
    ruleAbove: "1px {colors.ink}"
  total-row:
    ruleAbove: "1px {colors.ink}"
    ruleBelow: "3px double {colors.ink}"
  status-bar:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink-2}"
    typography: "{typography.status-bar}"
    height: 28px
  entry-panel:
    backgroundColor: "{colors.surface}"
    width: 540px
    rounded: "{rounded.float}"
  tooltip:
    backgroundColor: "{colors.tip}"
    textColor: "{colors.on-tip}"
    rounded: "{rounded.control}"
  focus-ring:
    color: "{colors.focus}"
    colorOnBand: "{colors.mark}"
    width: 2px
    offset: 2px
---

# design.md: Crossfoot, a general ledger

This file explains the accounting dashboard theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole application in one file; `components.html` shows every part on its own, rendered by the product's own functions from the same books; `PHOTOS.md` lists both photographs with their licences.

## Intent

To cross-foot is to add a table across and down and confirm both totals agree. That is the product's promise: every screen is a view of one journal, and every total on it can be traced and agrees.

Crossfoot is invented. So is the company whose books it shows, Stringybark Surfboards Pty Ltd, a five person surfboard workshop with about A$830k revenue a year. One small business gives the ledger six kinds of entry worth reading: wholesale invoices to surf shops on 30 day terms, card takings that reach the bank a day or two late, custom boards with a 40% deposit held until delivery, materials expensed at month end, a fortnightly payroll with PAYG and super, and GST, an equipment loan, depreciation and prepaid insurance. Australia, AUD, GST 10%, financial year 1 July to 30 June, so "FY27, period 5" is November 2026.

The signed in user is Hoa Trinh, the bookkeeper. Dimitra Kostas, the external accountant at Kostas and Lindeman, reviews each close. Callum Reyes, the owner, reads the overview.

**The moment the page shows:** Thursday 3 December 2026. July to October are locked. November is being closed: the bank is reconciled to 20 November, three drafts are waiting (one out of balance by 45.00 on purpose), two accruals are not posted. December is open with three days of entries.

## The accounting model, in plain words

The page script generates the whole ledger from a fixed seed (`mulberry32(20261203)`), the same code as `misc/screenshots/themes/accounting-dashboard/reference-model.mjs`. No figure is typed into the markup.

- **Accounts.** 46 posting accounts with four digit codes in five types: assets (1000s), liabilities (2000s), equity (3000s), revenue (4000s and 7100) and expenses (5000s to 8100). Each has a group, which is its statement section, and its own normal side: contra accounts (accumulated depreciation, GST paid, discounts and returns) sit on the other side from their type. Equity has a computed line, Current year earnings, which has no code and takes no postings.
- **Entries.** An entry has a date, a source (Opening, Sales, Receipts, Purchases, Payments, Payroll, Bank, Tax, General, Adjusting, Reversal), a narration and two or more lines. A line is one account and an amount on one side. Money is whole cents everywhere and is formatted only at the edge.
- **Draft and posted.** A draft can be unbalanced, has no number and is in no balance. Posting gives it the next number (`JE-01983`) and is permanent. A posted entry is never edited or deleted; Reverse posts a new entry with the sides swapped, linked both ways, dated in the first open period if the original's period is locked.
- **Adjusting entries** may carry a Reverse on date. Accruals use it: accrued on the 30th, reversed on the 1st.
- **Periods** are calendar months: locked, closing, open or future. An entry can be dated only in a closing or open period. Locking November needs the operating account reconciled to a zero difference and no drafts dated in November.
- **No closing entries.** Retained earnings at a date is what is posted to 3200 plus every revenue and expense line before that financial year began; current year earnings is revenue less expenses since the year began. The trial balance carries the rolled figure, so it still balances.
- **Bank statement** for 1100 is derived from the ledger, never typed: each ledger line becomes a statement line on the same day or one to two business days later, and three November lines (a tollway debit and two bank fees) have no entry in the books yet.

### The eight checks

The status bar runs these on load and after every post, reversal, match and lock, and the Checks panel (`c`, or the button) lists each one with the two numbers it compared:

1. Every posted entry balances.
2. Trial balance: debits equal credits at the selected period end.
3. Assets = Liabilities + Equity, with current year earnings inside equity.
4. Net profit for the financial year to date = current year earnings on the balance sheet.
5. Every statement line equals the sum of its accounts' closing balances, and the overview calls the same functions as the statements.
6. Bank statement = ledger balance, less ledger lines not yet on the statement, plus statement lines not yet in the books.
7. Opening cash plus the movement categories = closing cash = 1100 plus 1110.
8. No draft in any balance, no entry in a locked period, every reversal nets to zero with its original.

### Figures the page shows, checked against the script's arrays when the page was built

| Figure | Value |
|---|---|
| Posted entries, lines, drafts | 1,982, 5,953, 3 |
| November 2026 revenue, net profit | 87,470.28, 19,405.69 |
| Balance sheet 30 November 2026 | 377,737.04 = 111,093.83 + 266,643.21 |
| Trial balance 30 November 2026 | 837,172.81 each side |
| Bank 1100, November | statement 83,117.76, cleared 54,957.91, difference 28,159.85 |
| GST payable 30 November | 7,865.31 |
| After the close (post both accruals, discard the out of balance draft, create the three bank entries, match all 30 lines) | net profit 15,033.95, 1100 at 84,962.06, difference 0.00, Lock enabled |

## Shell

A top band and a period strip, no sidebar. Accounting products put navigation across the top because the debit and credit columns need the width.

- **Band** (48px, `band` in both schemes): the mark (a 2 x 2 grid of outlined squares with the bottom right one filled in the highlighter, the cell where the row total meets the column total), the wordmark, the company as a quiet label, seven flat text tabs (Overview, Journal, Accounts, Trial balance, Profit and loss, Balance sheet, Reconcile), then Go to, the scheme toggle and the account button. The current tab is brighter with a 3px highlighter bar under it.
- **Period strip** (44px, on the page ground). A year stepper (FY26 is read only), then the twelve periods as equal segments. Locked: sunken with a lock. Closing: a half filled circle. Open: a dot. Future: dim and not selectable. Selected: highlighter fill, bold ink label, a 2px ink line under it. A sentence beside it says the state in words ("Jul to Oct locked. November closing."). Then Range (Period or Year to date) and Compare with (previous period, same period last year, none).
- **Content** centred, 1360px wide for the journal, ledgers and reconcile, 1040px for statements, 24px gutter.
- **Status bar** (28px, fixed at the foot, sunken, mono): the trial balance verdict and both totals, the accounting equation, posted and draft counts, the lock date and Checks 8 of 8. When anything fails it turns to `neg` and names the amount ("Out of balance by 100.00").
- Band and strip stay put; table heads stick under them; statement and journal totals stick above the status bar.
- **Go to** on Ctrl K, Cmd K or `/`: accounts by code or name, entries by number, reference or narration, pages and actions. "6100" then Enter opens the wages ledger.
- **Entry panel.** A posted entry opens in a 540px side panel over any screen (`?entry=JE-01954` on the route), with both sides, who posted it, its links (reverses, reversed by) and Reverse.

## Screens

- **Overview.** No KPI cards. The page head names the period and how far the close has got, with Export (every posted journal line in the selected range, as CSV) and New journal entry. Left: a five line profit and loss snapshot (plus a sixth line, Interest and tax, net, so the rows add up to net profit on the page) with small bars per period, this period, the comparison and the change. Right: Close November, six steps computed from the books, the ones that need work on the highlight and linking to the work. Then the cash movement waterfall and Cash at bank, then the balance sheet as an equation bar and the latest entries.
- **Journal.** Every entry, drafts first within their date, with a chevron that expands a row to its lines. Source chips, a status filter, search over narration, reference, account code and amount. The footer shows the count and the filtered debit and credit totals, which always agree.
- **Entry form** (`#journal/new`, a full view): date, type, reference, reverse on, narration, then the line grid with the credit column tinted, totals and a worded verdict.
- **Accounts.** A three level tree table (type, group, account) with code, normal side, entries this year and closing balance with Dr or Cr. System accounts carry a lock. Add account checks the code against the type's range.
- **Ledger.** Opening balance first, closing balance last, running balance with its side, month subtotals over a year, and on the bank account a matched column and a marker row "Reconciled to statement" where the reconciliation reached.
- **Trial balance, Profit and loss, Balance sheet.** Set as documents: a title block, groups that collapse to one line, single rules over subtotals, double rules under totals, the comparison and change beside each line. The balance sheet ends with the equation as a check row.
- **Reconcile.** One table of pairs (statement line, the entry it matches) under a sticky difference meter, with Accept exact matches and Finish, which is enabled only at a zero difference. Each row is Exact, Choose (several candidates for the same amount) or Create (pick an account, GST on or off).

**Drill down, one path everywhere:** a statement group expands to accounts, an account amount opens its ledger for the same range, a ledger row opens the entry panel, any account in the entry opens its ledger. No figure is a dead end.

## Colour

Three colours do everything: ink, paper and one yellow highlighter. Green and red appear only as verdicts.

- **The highlighter** (`mark`) is a fill with ink on it, never text and never a thin line on a light ground. It marks the primary button, the selected period, the current tab bar, the opening and closing bars of the waterfall, and (as `mark-soft`) the row you just changed, the close steps that need you and the reconciliation marker. Anything it marks on a light ground also has an ink signal: the selected period has an ink underline, a selected row a 3px ink bar on its left edge.
- **Control edges** take `hatch`, not `rule-strong`: hairline rules are below 3:1 on purpose, a control's edge must not be.
- **Links** are ink with an underline at a 3px offset.
- **Negatives are not red.** A negative is normal in a ledger and prints in parentheses, in ink. Red means something is wrong.
- **Chips** are outlined text. The only filled ones are Draft out of balance (`neg-soft`) and Closing (`mark-soft`).
- **The equation bar** uses five steps of ink tint, each with its own text colour (`on-tint-1` to `on-tint-5`) so every label clears 4.5:1 in both schemes.

### Dark mode

Designed, not inverted. Both schemes follow `prefers-color-scheme`; the band toggle cycles System, Light and Dark for the visit only. The band goes nearly black with a hairline under it, the paper is a warm near black, panels sit one step above it, the highlighter stays on the same few fills, and the tint steps run from light to dark so the first segment still has the strongest contrast with the page.

| Token | Light | Dark |
|---|---|---|
| `band` / `band-rule` | `#15160F` / `#15160F` | `#0B0C07` / `#2B2C22` |
| `on-band` / `on-band-2` | `#F4F4EA` / `#A9AB98` | `#EDEEDF` / `#9A9C89` |
| `paper` | `#FAFAF5` | `#13140E` |
| `surface` | `#FFFFFF` | `#1C1D15` |
| `sunken` | `#F1F1E8` | `#191A12` |
| `credit-tint` | `#F5F5EC` | `#17180F` |
| `hover` | `#EFEFE4` | `#23241A` |
| `rule` / `rule-strong` | `#E1E1D5` / `#C6C7B6` | `#2B2C22` / `#3F4133` |
| `ink` / `ink-2` / `ink-3` | `#15160F` / `#45463A` / `#666858` | `#EDEEDF` / `#BFC1AE` / `#979986` |
| `mark` / `mark-hover` / `mark-soft` | `#F6D53C` / `#EBC725` / `#FCF3C2` | `#F2D24A` / `#F7DC6A` / `#332D0C` |
| `on-mark` | `#15160F` | `#15160F` |
| `pos` / `pos-soft` | `#17663A` / `#E3F1E6` | `#6CCB8B` / `#14281A` |
| `neg` / `neg-soft` | `#B3261E` / `#FBE9E7` | `#F28B82` / `#3A1A18` |
| `series-2` / `hatch` | `#8A8C7A` / `#7C7E6C` | `#6E705F` / `#8B8D7A` |
| `tint-1` to `tint-5` | `#15160F` `#45463A` `#6F7162` `#9A9C8B` `#C3C4B4` | `#EDEEDF` `#BFC1AE` `#8E9080` `#63655A` `#43453A` |
| `focus` | `#15160F` | `#F2D24A` |

### Measured contrast

WCAG 2 ratios read from the tokens in `index.html` by `misc/screenshots/themes/accounting-dashboard/contrast.mjs` (full table in `contrast.txt` beside it). Text needs 4.5:1, control edges, focus rings and meaningful chart marks 3:1.

| Foreground | Ground | Need | Light | Dark |
|---|---|---|---|---|
| `ink` | `paper` | 4.5 | 17.39 | 15.78 |
| `ink-2` | `paper` | 4.5 | 9.16 | 10.10 |
| `ink-2` | `sunken` (status bar) | 4.5 | 8.44 | 9.56 |
| `ink-3` | `paper` | 4.5 | 5.44 | 6.36 |
| `ink-3` | `surface` | 4.5 | 5.70 | 5.84 |
| `ink-3` | `sunken` | 4.5 | 5.02 | 6.02 |
| `ink-3` | `credit-tint` | 4.5 | 5.20 | 6.15 |
| `ink-3` | `hover` | 4.5 | 4.92 | 5.39 |
| `ink-3` | `mark-soft` | 4.5 | 5.08 | **4.74** |
| `ink` | `mark-soft` | 4.5 | 16.24 | 11.76 |
| `on-mark` | `mark` | 4.5 | 12.57 | 12.22 |
| `on-band` / `on-band-2` | `band` | 4.5 | 16.45 / 7.77 | 16.73 / 7.00 |
| `pos` | `paper` / `pos-soft` | 4.5 | 6.69 / 6.00 | 9.31 / 7.83 |
| `neg` | `paper` / `neg-soft` / `sunken` | 4.5 | 6.24 / 5.58 / 5.75 | 7.75 / 6.56 / 7.34 |
| `on-tint-1` to `5` | `tint-1` to `5` | 4.5 | 4.76 to 17.39 | 5.06 to 15.78 |
| `hatch` | `surface` (control edges) | 3 | 4.15 | 5.01 |
| `hatch` | `paper` (outflow hatching) | 3 | 3.97 | 5.46 |
| `focus` | `paper` / `surface` | 3 | 17.39 / 18.20 | 12.43 / 11.40 |
| `mark` | `band` (focus in the band, tab bar) | 3 | 12.57 | 13.17 |
| `series-2` | `paper` (past period bars) | 3 | 3.28 | 3.66 |

Every required pair passes. The weakest is `ink-3` on `mark-soft` in dark, 4.74:1 (a hint on a highlighted row). `mark` on light `paper` is 1.38:1, which is why the highlighter is only ever a fill under ink. `rule` and `rule-strong` (1.26 and 1.64 on light paper) are dividers only.

## Typography

**Chivo** (400, 500, 600, 700) for everything; **Chivo Mono** (400, 500) for account codes, entry numbers, references, keycaps and the status bar. One Google Fonts request. Chivo's mono is its drawn companion, so a code and an account name sit together on one line.

**Tabular figures, tested as Google Fonts serves them** (`font-test-tnum.txt` and `font-test-tnum-strings.txt` in `misc/screenshots/themes/accounting-dashboard/`):

- Chivo and Chivo Mono both print TABULAR: all ten digits have one advance with and without `tabular-nums` (spread 0), the advance is the same at 400 and 600 so bold totals stay in column, and the figure space and the minus sign are one digit wide.
- Whole money strings (`1,111,111.11` against `7,471,174.17`, parenthesised negatives, minus signs, `Dr` suffixes) measure equal within each weight at 400, 500, 600 and 700: ALIGNED, no kerning drift. The comma and point widen slightly from 400 to 700, so right alignment is what keeps bold totals under their column.
- In the built page, a measurement of the right edge of the last digit down a debit column, normal rows against the total, at 1440 and at 360: within 0.5px.
- The page still sets `font-variant-numeric: tabular-nums lining-nums`.

| Role | Size / line | Weight |
|---|---|---|
| Page title | 22 / 28, tracking −0.015em | 600 |
| Statement title | 18 / 24 | 600 |
| Section head, under a 2px ink rule | 14 / 20 | 600 |
| Body | 14 / 20 | 400 |
| Table, totals | 13 / 18 | 400, 600 |
| Column head, uppercase, tracking 0.06em, `ink-3` | 11 / 16 | 600 |
| Caption | 12 / 16 | 400 |
| Code, status bar (mono) | 12 / 18, 12 / 16 | 400 |

## Numbers

- Money is `Intl.NumberFormat("en-AU")` with exactly two decimals. No currency symbol in tables; each screen says "amounts in AUD" once. `$` only in sentences and toasts.
- Right aligned under right aligned heads. Debit and credit columns are both 112px, balance 128px.
- Negatives in parentheses, in ink. Where a column can hold negatives, positive values reserve the width of the closing parenthesis, so the digits line up.
- An empty debit or credit cell is blank. A zero balance prints `0.00`. Never a dash.
- Running and tree balances carry their side (`85,542.70 Dr`), Dr and Cr as `<abbr>` in `ink-3` at 11px. An account on the wrong side of its normal balance gets a small "abnormal" tag in `neg`.
- Change columns carry a sign with a true minus (`+29.6%`, `−13.5%`). Colour means favourable or unfavourable, not up or down: a cost going up is `neg`. The accessible text says it ("up 36.3%, unfavourable"). When the comparison figure is zero or negative, a percentage means nothing, so a percentage column prints "n/a" and the amount change still shows; where a row has only one change cell (the overview snapshot) it shows the signed amount instead, and also when the percentage would pass 1,000%.
- Dates read `30 Nov 2026`, or `30 Nov` in a table scoped to one period.

## How the ledger looks

Notation, not imitation. No paper texture, ruled-book lines, serif "ledger" type or green bar stripes. Only the meaning of bookkeeping is borrowed:

- a single ink rule above a subtotal, a double ink rule (`3px double`) under a grand total;
- debits left, credits right, and the credit column on its own quiet tint everywhere it appears, from the entry form to the trial balance;
- the opening balance as the first row and the closing balance as the last;
- a marker row in the bank ledger where the reconciliation reached;
- entry numbers and account codes in mono, readable down a column.

No cards and no shadows on the page. A section is a 2px ink rule, a head, then its content on the paper. Shadows belong only to things that float: menus, the entry panel, dialogs, toasts, Go to and tooltips. Radius 3px on controls and chips, 4px on floating layers, 0 on tables and sections.

## Charts

Only where a chart beats a table. All are inline SVG drawn from the model at the measured width, redrawn on resize, each with a text alternative.

1. **Cash movement waterfall** (overview): opening and closing as highlighter bars with an ink outline, inflows solid ink, outflows hatched in `hatch` with an outline, so direction never depends on colour. Value labels over each bar, a baseline, no gridlines. "Show as table" gives the same numbers.
2. **Equation bar** (overview): two bars of equal width, assets over liabilities plus equity, segments in steps of ink tint with 2px gaps and direct labels. It exists to show the equality.
3. **Period bars** in the profit and loss snapshot: one small bar per period so far, scaled within the row, the current period in ink, the others in `series-2`.

No pie, donut, area fill or sparkline on every figure. In dark the highlighter is never a data colour.

## Responsive behaviour

Checked at 360, 390, 768, 1024 and 1440 on every route of both files, light and dark: the page never scrolls sideways.

- **1536 and up:** as described.
- **Below 1536:** the company label drops, so the seven tabs keep clear of the search.
- **Below 1280:** the period sentence and the Go to label drop; low priority table columns (`p1`) hide.
- **Below 1100:** the overview stacks to one column; more columns (`p2`) hide; the Ctrl K hint in the band drops.
- **Below 960:** the tabs become a horizontally scrollable strip under the band, the period strip becomes one button ("Nov 2026, closing") that opens a sheet with the twelve periods in a grid plus range and comparison, and wide tables scroll inside their own region with the first column frozen and an edge shadow where more is hidden. The status bar keeps the verdict and Checks; the totals move into the Checks panel.
- **Below 760:** controls grow to 44px, table rows to 40px.
- **Below 600:** the journal becomes a two line list, reconcile rows become blocks with a full width action and a one line sticky meter, and each entry line becomes a block (account, then Debit and Credit side by side, then "Add a description"), with a sticky bar at the foot showing both totals, the verdict and Post. The reasons Post is blocked are also printed under the lines, because a sticky bar can sit behind the keyboard.
- **Below 480:** the ledger merges debit and credit into one Amount column with `Cr` after credits, drops the party from the description and keeps the bank tick column without its head label, so date, description, amount and balance fit without scrolling; the totals row shows the closing balance. The entry panel still shows both sides. The trial balance puts the code over the account name in one cell, then debit and credit, and also fits without scrolling.

## Accessibility and keyboard

- `lang="en-AU"`, one `h1` that follows the route, a document title that follows it too, `header`, `nav`, `main` and `footer` landmarks, a skip link.
- Real tables with hidden captions, `scope` on heads, totals in `tfoot`, sortable heads as buttons with `aria-sort`. The account tree uses buttons with `aria-expanded`.
- Verdicts are an icon and words, never colour alone. A polite live region announces posts, matches, period changes and refusals ("Posted JE-01983. Books in balance."). Negative figures read as "minus".
- Focus: 2px `ink` with a 2px offset on light grounds, 2px `mark` on the band and in dark.
- Icon only controls carry an accessible name and a tooltip on hover (after 400ms) and on keyboard focus; Escape hides it.
- Period strip: a labelled group with a roving tab stop. Left and Right move, Home and End jump, Enter selects; `[` and `]` step the period from anywhere.
- Shortcuts, listed under `?`: `g` then `o j a t p b r` for the seven tabs, `n` new entry, `c` Checks, `/` or Ctrl K Go to. On Reconcile, `j` and `k` move between statement lines, Enter or `m` accepts, `c` opens Create on a line with no match, `u` undoes the last match. Single letter shortcuts are off while a field has focus.
- **Entry form**, driven from the keyboard. Focus lands on Date. Tab goes through the header, then each line as Account, Description, Debit, Credit; the remove button is skipped (Ctrl Backspace removes the line). The account field is a combobox with a filtered listbox; a full four digit code then Tab selects it. Amounts accept `1234.5`, `1,234.50` or `1234` and format on blur; typing in one side clears the other; a minus moves the amount across; `=` in an empty amount fills the figure that balances the entry. The verdict ("Balanced", or "Out by 45.00. Credits are short.") speaks only when it changes. Post is never silently dead: while it cannot post it is `aria-disabled`, the reasons are listed beside it (in `ink-2` on an untouched form, in `neg` once anything is typed, so an empty form does not open with errors), and pressing it moves focus to the first problem. Ctrl Enter posts, Ctrl S saves a draft, Escape asks before discarding.
- Panels and dialogs trap focus and return it to what opened them. `prefers-reduced-motion` removes the hovers, the panel slide and the row flash.

## Imagery

Almost none, which is right for a ledger. Two small stock portraits: Hoa Trinh (the account button at 28px and "posted by" at 20px) and Dimitra Kostas (the lock note and the year end entries). Callum Reyes uses initials; system authors (Recurring, Bank feed) use a small glyph on a neutral ground. Icons are Lucide (ISC), inline SVG. No illustrations, product shots or hero image.

To replace a portrait: a 160px square face crop, WebP quality about 80, the same file names or the `photo` field in the `NAMES` object in the page script.

## Do and don't

- Do let every number be a function of the journal. Don't type a figure into the markup, and don't show one that cannot be opened to the entries behind it.
- Do keep the highlighter a fill under ink, on the few things it marks. Don't use it as text, as a thin line on paper, or as a chart series.
- Do print negatives in parentheses, in ink. Don't make red mean anything other than wrong.
- Do mark totals with rules: single above a subtotal, double under a total. Don't put sections in cards or give the page shadows.
- Do keep debits left, credits right, and the credit column tinted on every screen.
- Do name every figure's period and comparison. Don't show a bare percentage.
- Do explain every disabled action in words beside it.
- Don't draw the ledger as paper, add a second accent colour, gradients, glass or glow, or store the user's choices: state lasts for the visit.
