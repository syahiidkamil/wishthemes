---
title: "Tolvan: Business Banking Dashboard"
category: "dashboard"
tags:
  - banking
  - fintech
  - dashboard
  - cards
  - transactions
  - transfer-flow
  - dark-mode
  - sidebar
frameworks:
  - HTML
description: "A business banking home for a small studio, with a dark navy sidebar, a light content area and one emerald accent. Balances with pending, weekly cash flow, pots, company cards with limits and freeze, transactions with a detail drawer and a transfer flow, all from one ledger that reconciles."
thumbnail: "/theme-files/banking-dashboard/thumbnail.png"
files:
  html: "/theme-files/banking-dashboard/index.html"
  components: "/theme-files/banking-dashboard/components.html"
  design: "/theme-files/banking-dashboard/design.md"
  bundle: "/theme-files/banking-dashboard/bundle.zip"
links:
  preview: "/themes/banking-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/banking-dashboard"
featured: true
order: 11
date: "2026-12-03"
backlogId: "T154"
inside:
  unit: views
  scheme: both
  parts:
    - name: "Home"
      what: "Balance and pending, 4, 12 or 26 weeks of cash flow with a compare switch, pots that filter it, cards, payments due."
    - name: "Transactions"
      what: "Search, filter by account, category and date, toggle Receipt missing and export a CSV. A row opens its detail drawer."
    - name: "Payments"
      what: "16 scheduled payments and seven saved payees. Pay opens a three-step transfer that adds a pending row to the ledger."
    - name: "Cards"
      what: "Eight company cards drawn in CSS, each with spend against a 30-day limit and a freeze switch."
  notIncluded: "Sign-in and a bank connection. The ledger is seeded in the page script, so transfers, frozen cards and notes reset on reload; only the colour scheme is remembered."
---

For a banking, payments or finance product where balances, cards and transfers have to read exactly and agree with each other.

## Files

- `index.html`: the full dashboard with its four views and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: eight small avatar photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
