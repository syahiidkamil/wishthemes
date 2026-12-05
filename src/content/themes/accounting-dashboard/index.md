---
title: "Crossfoot: Double-Entry Accounting Dashboard"
category: "dashboard"
tags:
  - accounting
  - double-entry
  - general-ledger
  - bookkeeping
  - financial-statements
  - bank-reconciliation
  - month-end-close
  - dark-mode
frameworks:
  - HTML
description: "A double-entry general ledger for an invented surfboard workshop, in ink, paper and one yellow highlighter. A journal with drafts and reversals, account ledgers, a trial balance, profit and loss and a balance sheet set as documents, and a bank reconciliation, all computed from one seeded journal, with a status bar that runs eight balance checks after every post."
thumbnail: "/theme-files/accounting-dashboard/thumbnail.png"
files:
  html: "/theme-files/accounting-dashboard/index.html"
  components: "/theme-files/accounting-dashboard/components.html"
  design: "/theme-files/accounting-dashboard/design.md"
  bundle: "/theme-files/accounting-dashboard/bundle.zip"
links:
  preview: "/themes/accounting-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/accounting-dashboard"
featured: false
order: 13
backlogId: "T147"
date: "2026-12-04"
inside:
  unit: views
  scheme: both
  parts:
    - name: "Overview"
      what: "Profit and loss lines, a six-step Close November checklist that links to the work, a cash waterfall and bank balances."
    - name: "Journal"
      what: "Filter by source or search; expand an entry to its lines. New entry checks the balance, then posts or saves a draft."
    - name: "Accounts"
      what: "Chart of 46 accounts as a tree; Add account checks the code. An account opens its ledger, a row the entry to reverse."
    - name: "Trial balance"
      what: "Debit and credit columns that agree to the cent, with a Movement switch that adds opening, debits and credits."
    - name: "Profit and loss"
      what: "The period against the previous one with the change, a % of revenue switch and groups that collapse to one line."
    - name: "Balance sheet"
      what: "Assets, liabilities and equity against the previous month end, set as a document with groups that collapse."
    - name: "Reconcile"
      what: "November bank lines paired with entries under a difference meter. Accept exact matches; Finish needs a zero difference."
  notIncluded: "Sign-in, a backend and a live bank feed. The ledger is generated from a fixed seed in the page script, and every post, match or new account resets on reload."
---

For bookkeeping, accounting or ERP finance products, where a journal entry, a ledger, a statement and a bank feed have to agree to the cent and every figure has to lead back to the entries behind it.

## Files

- `index.html`: the full ledger with its seven tabs, the entry form, the entry panel and the month-end close, and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone: the period strip, the line grid, statement rows with single and double rules, the reconciliation pair and the status bar.
- `design.md`: the tokens, the accounting model in plain words, the eight checks, and the reasoning.
- `photo-*.webp` and `PHOTOS.md`: two small avatar photographs, with the credit and licence for each. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
