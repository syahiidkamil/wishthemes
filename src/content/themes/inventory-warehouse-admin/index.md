---
title: "Morrow: Inventory Admin"
category: "admin"
tags:
  - inventory
  - warehouse
  - pharmacy
  - admin
  - data-table
  - operations
frameworks:
  - HTML
description: "A responsive pharmacy warehouse admin with a compact product table, batch and expiry signals, custom filters, pagination, and a collapsible sidebar."
thumbnail: "/theme-files/inventory-warehouse-admin/thumbnail.png"
files:
  html: "/theme-files/inventory-warehouse-admin/index.html"
  components: "/theme-files/inventory-warehouse-admin/components.html"
  design: "/theme-files/inventory-warehouse-admin/design.md"
  bundle: "/theme-files/inventory-warehouse-admin/bundle.zip"
links:
  preview: "/themes/inventory-warehouse-admin/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/inventory-warehouse-admin"
featured: true
date: "2026-07-23"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Inventory summary"
      what: "Four fixed figures, Active items, Low stock, Expiring soon and Count accuracy, each with a short note."
    - name: "Products"
      what: "12 sample rows. Search by name, SKU or batch; filter by category, state and warehouse as chips; show 5, 10 or 20 a page."
    - name: "No matching products"
      what: "Shown when search and filters match nothing, with Clear filters to reset them."
  notIncluded: "Every page but Products: the sidebar links go nowhere. Bulk upload, Export, Add product and the row actions only show a notice, and the summary figures are typed, not counted."
---

For a pharmacy or warehouse stock tool where staff look up a product by name, SKU or batch and need low stock, quarantine and expiry to stand out in one table.

## Files

- `index.html`: the products screen and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
