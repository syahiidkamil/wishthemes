---
title: "Brine & Bloom: Cheese Shop Checkout"
category: "ecommerce"
tags:
  - checkout
  - cart
  - ecommerce
  - food
  - cheese
  - australia
  - light
  - serif
frameworks:
  - HTML
description: "The cart and checkout of an invented cheese counter in Melbourne. Cheeses sold by weight go into a drawer cart, then a one-page checkout with an eight-day delivery grid that says why a day cannot be chosen, GST worked out inside the total, and a confirmation dated from packing to door."
thumbnail: "/theme-files/cheese-shop-checkout/thumbnail.png"
files:
  html: "/theme-files/cheese-shop-checkout/index.html"
  components: "/theme-files/cheese-shop-checkout/components.html"
  design: "/theme-files/cheese-shop-checkout/design.md"
  bundle: "/theme-files/cheese-shop-checkout/bundle.zip"
links:
  preview: "/themes/cheese-shop-checkout/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/cheese-shop-checkout"
featured: false
date: "2026-12-05"
backlogId: "T110"
inside:
  unit: views
  scheme: light
  parts:
    - name: "The cheese counter"
      what: "Cheeses, boards and gift cards as a type-led list; pick a size, press Add, and the cart drawer opens"
    - name: "Your cart"
      what: "Drawer over the counter: size pills, quantity stepper, Remove, a postcode field and the earliest delivery day"
    - name: "Checkout"
      what: "One page with Contact, Delivery and Payment; errors appear on blur and submit, with a summary that links to each field"
    - name: "Delivery day"
      what: "Eight-day radio grid by postcode; a day that cannot be chosen says why: cut-off, Sunday, holiday, closed day in transit"
    - name: "Payment"
      what: "Card (a sample number passes a Luhn check) or bank transfer with invented details, held until 1 pm on the pack day"
    - name: "Check your order"
      what: "Live list of contact, delivery day and payment, each with a Change link, above the Place order button"
    - name: "Your order"
      what: "Summary with thumbnails, a WELCOME10 code for cheese lines, delivery by zone and the GST inside the total"
    - name: "Thank you"
      what: "Confirmation: the arrival day, a packing-to-door timeline and the order summary, on the #confirmation route"
  notIncluded: "No real payment, order or email: card and bank details are samples. No courier mobile field and no billing address. Footer links are placeholders."
---

For a small food shop that sells perishable goods by weight and needs a cart drawer, a one-page checkout and a confirmation that are honest about delivery days.

## Files

- `index.html`: the whole shop flow, with the counter, the cart drawer, the checkout and the confirmation as routes in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the source, author and licence of each product photograph, and how it was cropped.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
