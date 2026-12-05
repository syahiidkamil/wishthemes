---
title: "Hnykill: Yarn Shop Category Page"
category: "ecommerce"
tags:
  - category-page
  - filters
  - ecommerce
  - yarn
  - craft
  - iceland
  - light
  - photography
frameworks:
  - HTML
description: "The category page of an invented hand-dye yarn shop in Reykjavik, prices in krónur. A sticky filter rail whose counts are recomputed for every choice, sort and search, an empty result that names the one filter to remove, a bottom filter sheet on phones, and the whole state in the address."
thumbnail: "/theme-files/yarn-shop-category/thumbnail.png"
files:
  html: "/theme-files/yarn-shop-category/index.html"
  components: "/theme-files/yarn-shop-category/components.html"
  design: "/theme-files/yarn-shop-category/design.md"
  bundle: "/theme-files/yarn-shop-category/bundle.zip"
links:
  preview: "/themes/yarn-shop-category/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/yarn-shop-category"
featured: false
date: "2026-12-05"
backlogId: "T109"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Yarn and fibre"
      what: "24 square photographs with name, base, spec and price in kr., in 4, 3 or 2 columns; sold out is greyed and last"
    - name: "Filters"
      what: "Sticky rail of six groups, each value with a live count that dims at 0 but stays choosable; a bottom sheet below 1180 px"
    - name: "Search the shop"
      what: "Header field that narrows the grid as you type, across name, base, fibre and colour; chips and the address follow"
    - name: "Sort by"
      what: "Newest, price either way or name; whatever is sold out always sorts last"
    - name: "Nothing to show"
      what: "Empty state that names the one filter to remove and how many yarns it brings back, as a button"
    - name: "Before you buy"
      what: "Three notes: dye lots, washing superwash and untreated wool, and the weight standard behind the needle ranges"
  notIncluded: "No product page, bag, checkout or account: cards, Bag, Patterns, Studio, Workshops and the policy links are placeholders. The state lives in the address; nothing is saved."
---

For a craft or specialty shop with a few dozen variants of one kind of product, where filter counts must stay true, an empty result says what to remove, and the phone gets a filter sheet.

## Files

- `index.html`: the whole page, with the filter rail, the grid, the phone sheet and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the photographer, source page and CC BY 2.0 licence of each photograph, and how it was cropped.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
