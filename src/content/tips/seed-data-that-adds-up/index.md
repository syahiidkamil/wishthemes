---
title: "Seed data that adds up"
description: "Make the numbers in your mockups reconcile: totals equal their parts, dates fall on the right weekday, and two screens never disagree."
date: "2026-12-05"
tags: ["data", "dashboard", "seed-data", "landing"]
themes: ["accounting-dashboard", "erp-admin-dashboard", "banking-dashboard", "crm-dashboard", "hotel-software-landing", "store-admin-dashboard"]
cover: "cover.png"
---

The fastest way to make a dashboard look fake is a number that does not add up. Revenue $48,290, costs $31,100, profit $19,870 (it should be $17,190). Most people will not check. The ones who will are exactly the people you are selling to: the accountant, the ops lead, the founder who reads a P&L every month. Generate your sample figures from one source, derive every total from it, and the page will survive anyone who reaches for a calculator.

![The overview of Crossfoot, the accounting dashboard theme: a profit and loss for November 2026 beside a close checklist](cover.png)

## What has to agree

Every figure below appears on a catalog theme's rendered page, and every sum was checked; where a basis comes only from the theme's `design.md`, the text says so.

**Totals equal their parts.** In [Keelson](/themes/erp-admin-dashboard), an ERP for a UK tools wholesaler, receivables are aged into five buckets: £71,474.32 current, £14,044.44 at 1 to 30 days, £3,581.08 at 31 to 60, £1,522.08 at 61 to 90 and £2,861.28 over 90. They sum to £93,483.20, which is the Receivables card at the top of the page. The four overdue buckets sum to £22,008.88, and the card says "£22,009 overdue". In [Tolvan](/themes/banking-dashboard), a business bank, the current account (€112,340.99), tax pot (€35,430.55) and buffer pot (€64,872.98) add up to the €212,644.52 shown as available across all accounts.

**A figure and its derivation agree.** Tolvan shows a balance of €213,165.26 and €520.74 pending; balance less pending is the available figure, to the cent. Keelson's projected cash for 10 December is today's £264,616.55, plus £14,745.68 falling due from customers, less £14,648.60 due to suppliers: £264,713.63. Ten December is seven days after the page's "today", which is the window the label promises.

**Two screens showing the same thing show the same number.** This is where hand-typed mock data always breaks. [Crossfoot](/themes/accounting-dashboard), a double-entry accounting theme, shows a profit and loss and a balance sheet on its overview. November revenue 87,470.28 less cost of sales 29,210.28 is a gross profit of 58,260.00. Less operating expenses of 38,895.82, plus 41.51 of net interest and tax, gives a net profit of 19,405.69. Add the net profit of the five months from July to November and you get 43,689.79, which is exactly the "Current year" line in equity on the balance sheet. Then the sheet itself balances: assets of 377,737.04 equal liabilities of 111,093.83 plus equity of 266,643.21.

**Dates fall on the right weekday.** Every dashboard in this post is set on Thursday 3 December 2026, and 3 December 2026 is a Thursday. [Fanlight](/themes/hotel-software-landing), a hotel booking landing page, books a guest from Friday 14 to Monday 17 May 2027; both weekdays are right for 2027 and wrong for 2026, and its `design.md` says so. A reader who checks a calendar once and finds a mistake stops trusting the rest.

## Landing pages too

Fanlight's hero booking card reads: 3 nights, city tax included, €417.00, commission kept €68.34. The booking widget further down shows the parts: Friday and Saturday at €142, Sunday at €118, so €402 for the room, and €15 of city tax. €402 plus €15 is €417. The theme's `design.md` gives the basis of the rest: city tax of €2.50 per person per night for two guests, and commission at 17 percent of the room rate, the typical travel-site cut. 17 percent of €402 is €68.34. Further down, the room calendar's footer says 31 of 42 nights booked, 74 percent occupancy, and it is the count of the bars above it.

| Figure on the page | Where it comes from |
|---|---|
| €402 room | 142 + 142 + 118 |
| €15 city tax | 2.50 × 2 guests × 3 nights |
| €417.00 total | 402 + 15 |
| €68.34 commission kept | 17% of 402 |
| 74% occupancy | 31 ÷ 42 nights |

## When two numbers differ, say why

Some figures are meant to differ, and the label has to carry the reason. [Ferrule CRM](/themes/crm-dashboard) shows an open pipeline of $543,960 across 16 deals, and the five board columns ($136,140, $98,920, $93,400, $122,040 and $93,460) sum to it exactly. Beside it sits a weighted forecast of $170,532. Weighting every open deal by its stage probability gives more than that. The line under it explains why: "8 deals by Jan 1, best case $274,820". Take only the eight deals that close in December, weight each one, and you get $170,532; their full values sum to $274,820. The scope is printed right there, so a careful reader can follow it.

The same goes for rounding. When a total is split into shares, rounding each share on its own can leave the parts summing to 99 or 101 percent. [Counter](/themes/store-admin-dashboard), a store admin theme, splits category revenue with the largest remainder method, according to its `design.md`: round everything down, then hand the leftover units to the rows with the biggest fractions. The rows add to the total and the shares add to 100.

## How to build data like this

You do not need a database. You need one source and a rule that nothing is typed twice.

1. **Pick a "today" and a place.** A weekday, a date, a currency, a tax rate. Write it at the top of the script. Check the weekday.
2. **Invent a business with real texture.** Crossfoot keeps the books of a surfboard workshop; Keelson's wholesaler sells pliers and drywall screws in trade pack sizes; Fanlight's hotel has a sold-out Saturday. Texture tells you what transactions exist.
3. **Generate records from a seeded random function**, so the page is identical on every load. Keelson uses a small generator called mulberry32 with the seed 20261203.
4. **Derive every figure from the records.** Cards, charts, table footers and nav counts all read from the same arrays. If a number appears in the markup as a literal, it will drift.
5. **Write the checks down.** Keelson's `design.md` lists the reconciliations its figures were tested against: buckets to total, order rows to footer to chart, on hand minus reserved to available.

A check can be this small:

```js
const sum = xs => xs.reduce((a, b) => a + b, 0);
const cents = x => Math.round(x * 100);

console.assert(cents(sum(ageing.map(b => b.amount))) === cents(receivables.total),
  "ageing buckets must sum to the receivables total");
console.assert(cents(sum(accounts.map(a => a.available))) === cents(allAccounts.available),
  "accounts must sum to the all-accounts figure");
```

Hold money in whole cents or pence while you calculate (Keelson does), and format only at the end. Floating point will otherwise hand you a total that is off by 0.01.

## What to tell your agent

An AI coding agent asked for "a dashboard with sample data" will type plausible numbers straight into the markup. Ask for the model first: "Generate the data from a seeded function in one script. Every figure on the page must be computed from it. Write assertions that totals equal their parts and run them before you finish." Then open the page with a calculator and test three sums yourself. If they hold, the agent did the work. If not, you found out before your customer did.
