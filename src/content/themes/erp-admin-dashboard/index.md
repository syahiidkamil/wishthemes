---
title: "Keelson: ERP Admin Dashboard"
category: "dashboard"
tags:
  - erp
  - admin-dashboard
  - finance
  - inventory
  - approvals
  - sidebar
  - b2b
  - dark-mode
frameworks:
  - HTML
description: "A back office for a tool distributor, with a charcoal module rail, a grouped page panel and an entity switcher for its three companies and a consolidated view. The cash, receivables, payables, orders, stock and approvals figures belong to the UK company, so switching entity changes the label and shows a notice, not the numbers. Every figure reconciles across views, tables stay usable at 360px, and light and dark both follow the system."
thumbnail: "/theme-files/erp-admin-dashboard/thumbnail.png"
files:
  html: "/theme-files/erp-admin-dashboard/index.html"
  components: "/theme-files/erp-admin-dashboard/components.html"
  design: "/theme-files/erp-admin-dashboard/design.md"
  bundle: "/theme-files/erp-admin-dashboard/bundle.zip"
links:
  preview: "/themes/erp-admin-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/erp-admin-dashboard"
featured: true
order: 3
date: "2026-12-03"
backlogId: "T137"
inside:
  unit: views
  scheme: both
  parts:
    - name: "Overview"
      what: "Cash, receivables, payables and 30-day orders, an orders chart for 7, 30 or 90 days, stock alerts and approvals."
    - name: "Approvals"
      what: "Nine requests of four types with a type filter and a detail pane. Approve or Reject moves every count, with Undo."
    - name: "Sales orders"
      what: "Status tabs, search, four filters and sortable columns. Tick rows and mark them shipped, which raises their invoices."
    - name: "Items"
      what: "Stock by item and warehouse with a Low stock only switch. A row opens on hand, reserved and recent movements."
    - name: "Invoices"
      what: "Outstanding, overdue and paid tabs under the receivables totals. A row opens its order, where Record payment clears it."
  notIncluded: "The other 43 panel pages open a 'not part of this demo' page. Switching entity keeps the Cobbold & Wray Ltd figures; exports and prints only show a notice. Data resets on reload."
---

For an ERP, accounting or operations product, or any back office where finance, orders, stock and approvals have to share one navigation.

## Files

- `index.html`: the full dashboard with its views and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, navigation, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: ten product photographs and four small avatars, with the credit and licence for each. All are CC0 or public domain. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
