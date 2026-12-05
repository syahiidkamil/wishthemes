---
title: "Tillroll: Point of Sale Register"
category: "dashboard"
tags:
  - pos
  - point-of-sale
  - retail
  - register
  - checkout
  - receipt
  - touch
  - light
frameworks:
  - HTML
description: "A full-screen point of sale register for an invented florist in Singapore, set on a Saturday morning with the shift open. Photographed flower tiles fill a ticket that takes quantities, line discounts and an open-price bouquet; Charge takes cash, card or QR with GST included and cash rounded to 5 cents, prints an 80 mm receipt, and the day's orders and shift totals move with every sale."
thumbnail: "/theme-files/pos-register/thumbnail.png"
files:
  html: "/theme-files/pos-register/index.html"
  components: "/theme-files/pos-register/components.html"
  design: "/theme-files/pos-register/design.md"
  bundle: "/theme-files/pos-register/bundle.zip"
links:
  preview: "/themes/pos-register/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/pos-register"
featured: false
date: "2026-12-05"
backlogId: "T135"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Register"
      what: "Search, category chips and photographed flower tiles; the ticket with a keypad, notes, customer, delivery, park, clear."
    - name: "Payment"
      what: "Cash, Card or QR. Cash rounds to 5 cents on its own line and shows the change; Card and QR are charged to the cent."
    - name: "Receipt"
      what: "An 80 mm slip with GST 9% included, the rounding line, delivery and customer, then Print, Email receipt and New sale."
    - name: "Orders"
      what: "The day's receipts with tender filters, search and a refund; a row opens its slip, and a paid ticket joins on top."
    - name: "Shift"
      what: "Summary and sales by category, the closing table against expected cash, a count by denomination, and Close shift."
  notIncluded: "Sign-in, a backend, a real card terminal, QR payments and a printer. The figures come from a fixed Saturday morning in the page script, and every sale, count or close resets on reload."
---

For point of sale and retail checkout products, where a ticket, a cash drawer and the day's receipts have to agree to the cent, with tax included and cash rounded the local way.

## Files

- `index.html`: the whole register as one page, with Register, Payment, Receipt, Orders and Shift working on in-page sample data. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side: tiles, ticket lines, keypad modes, tenders, the receipt slip and the closed-shift lock.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`, including the rules behind the GST and cash rounding lines.
- `photo-*.webp` and `PHOTOS.md`: the sixteen flower and plant tile photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
