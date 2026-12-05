---
title: "Sable & Rye: Apparel Store"
category: "ecommerce"
tags:
  - fashion
  - storefront
  - product-grid
  - lookbook
  - cart-drawer
  - editorial
  - photos
frameworks:
  - HTML
description: "The home page of a small clothing label: a photographic hero, a category index, a filterable product grid with colour swatches and sort, a cloth story with a spec table, a four-look lookbook and a newsletter band. The bag opens as a drawer, and every product photograph is a real one with its credit."
thumbnail: "/theme-files/apparel-store/thumbnail.png"
files:
  html: "/theme-files/apparel-store/index.html"
  components: "/theme-files/apparel-store/components.html"
  design: "/theme-files/apparel-store/design.md"
  bundle: "/theme-files/apparel-store/bundle.zip"
links:
  preview: "/themes/apparel-store/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/apparel-store"
featured: true
order: 6
date: "2026-12-03"
backlogId: "T107"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Clothes worth keeping"
      what: "Photograph of the studio rail beside the headline, a line on the new roll-neck and a button to the autumn edit."
    - name: "Shop by category"
      what: "Four category rows with counts taken from the grid. Each one jumps to the grid and sets its filter."
    - name: "The autumn edit"
      what: "Eight products to filter, search and sort. Add a size on hover or in quick view; the bag drawer opens with steppers."
    - name: "The cloth"
      what: "Photograph of folded flannel, two paragraphs on the mill and a spec table: weight, fibre, where woven, this run."
    - name: "Worn in, not dressed up"
      what: "Four looks, each a photograph with its pieces and a Shop the look link. On a phone the row scrolls, with arrows."
    - name: "Newsletter"
      what: "Letters from the workroom: a sign-up that checks the email address and confirms in place."
  notIncluded: "Product detail, collection and checkout pages; the quick view and bag drawer show their style. No backend: the bag resets on reload, search covers only these pieces, footer links are placeholders."
---

For a small clothing or accessories label that sells a short, considered range and wants the photographs to do the selling.

## Files

- `index.html`: the full storefront home page and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: the hero, product, cloth and lookbook photographs, with the credit and licence for each. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
