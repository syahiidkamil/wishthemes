---
title: "Counter: Store Admin Dashboard"
category: "dashboard"
tags:
  - ecommerce
  - admin
  - orders
  - analytics
  - data-table
  - dark-mode
  - photos
frameworks:
  - HTML
description: "The home screen of an online store's admin: four KPI cards with sparklines, a revenue chart against the previous period, top products with real product photographs, and an orders table with tabs, sort, search, bulk actions and row menus. Light and dark, with a command search on the slash key, and every number on the page adds up."
thumbnail: "/theme-files/store-admin-dashboard/thumbnail.png"
files:
  html: "/theme-files/store-admin-dashboard/index.html"
  components: "/theme-files/store-admin-dashboard/components.html"
  design: "/theme-files/store-admin-dashboard/design.md"
  bundle: "/theme-files/store-admin-dashboard/bundle.zip"
links:
  preview: "/themes/store-admin-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/store-admin-dashboard"
featured: true
date: "2026-12-03"
backlogId: "T136"
inside:
  unit: sections
  scheme: both
  parts:
    - name: "Revenue"
      what: "Four KPI cells with sparklines over a chart against the previous period. 7D, 30D and 12M also recount them; hover a day."
    - name: "Top products"
      what: "The six best sellers by revenue, with product photographs, price, units sold and revenue for the chosen period."
    - name: "Recent orders"
      what: "24 orders in five status tabs with counts. Sort, filter, page by 8, and mark orders shipped from a row menu or in bulk."
    - name: "Sales by category"
      what: "Five categories in one stacked bar and a sorted list, with amounts and shares that add up to the total."
    - name: "Low stock"
      what: "Four items under their reorder point, each with a stock meter and days of cover from the 30 day sales pace."
    - name: "Activity"
      what: "Today's and yesterday's events: new orders, a batch shipped, a stock alert and a refund, with relative times."
  notIncluded: "Only Overview exists: Orders and Inventory jump to their cards, other nav entries, Add product and Reorder do nothing; View, Print and Refund only toast. No backend; orders reset on reload."
---

For a small online shop's owner or operations lead: what sold, what needs shipping and what is running out, on one screen.

## Files

- `index.html`: the full dashboard and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, in light and dark.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: the product thumbnails and avatars, with the credit and licence for each. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
