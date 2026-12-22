---
title: "Shek O Desk: Price Ladder and Order Ticket"
category: "dashboard"
tags:
  - dashboard
  - trading
  - crypto
  - order-book
  - price-ladder
  - finance
  - hong-kong
  - light
frameworks:
  - HTML
description: "The screen of an invented Hong Kong crypto desk buying 2 BTC for a client without moving the price: a price ladder you rest orders on, your queue position, candles and trades from the same seeded tape, and what taking it all at once would cost. Invented prices, 14 December 2026."
thumbnail: "/theme-files/crypto-trading-desk/thumbnail.png"
files:
  html: "/theme-files/crypto-trading-desk/index.html"
  components: "/theme-files/crypto-trading-desk/components.html"
  design: "/theme-files/crypto-trading-desk/design.md"
  bundle: "/theme-files/crypto-trading-desk/bundle.zip"
links:
  preview: "/themes/crypto-trading-desk/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/crypto-trading-desk"
featured: false
date: "2026-12-23"
backlogId: "T146"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Price ladder"
      what: "Press a price to rest a limit order, see the queue ahead, cancel it; arrows, Enter and Escape work"
    - name: "Client order"
      what: "A 2 BTC client buy split into filled, resting and not placed, with the average against arrival"
    - name: "Order ticket"
      what: "Buy or sell with price steps, quantity buttons, value, fee and queue ahead; refusals say why"
    - name: "If you took it now"
      what: "Levels swept, average price and extra cost of taking the rest at once, read from the book"
    - name: "Candles"
      what: "5-minute candles built from the tape, with your order lines, fills and the arrival price"
    - name: "Wallets and positions"
      what: "Desk and client money apart: balance, reserved, available, average, value and P&L"
    - name: "Fills"
      what: "Working orders with a Cancel button and every fill with its fee"
  notIncluded: "No exchange connection, sign-in or real orders: the market is a seeded replay with invented prices and a 0.10% fee. Light theme only; state resets on reload."
---

For exchange, broker or desk software where orders rest in a queue: a ladder, the client order being worked, and the cost of impatience on one screen.

## Files

- `index.html`: the whole screen, with the market model, the ladder, the ticket and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
