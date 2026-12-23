---
title: "Shelf Slip: Browser Extension Landing"
category: "landing"
tags:
  - landing-page
  - browser-extension
  - product-demo
  - privacy
  - books
  - library
  - singapore
  - light
frameworks:
  - HTML
description: "The page for an invented free extension that shows library copies on a bookshop's page. A working demo in a browser window, per browser install button, a table of what it reads and keeps, the sites it will ask for, a support list with one shop broken, and a change log."
thumbnail: "/theme-files/library-extension-landing/thumbnail.png"
files:
  html: "/theme-files/library-extension-landing/index.html"
  components: "/theme-files/library-extension-landing/components.html"
  design: "/theme-files/library-extension-landing/design.md"
  bundle: "/theme-files/library-extension-landing/bundle.zip"
links:
  preview: "/themes/library-extension-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/library-extension-landing"
featured: false
date: "2026-12-23"
backlogId: "T021"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Try it on this page"
      what: "A book page in a browser window: pick branches and formats, switch between three books, turn the extension off"
    - name: "What it reads and keeps"
      what: "A table of each piece of data, a short code excerpt and the list of sites the browser will ask about"
    - name: "Shops and libraries"
      what: "Four bookshops with the date each was added and its state today, one broken, and five library branches"
    - name: "Changes"
      what: "Seven dated releases, each naming the fault fixed or the shop added"
    - name: "Source and contact"
      what: "Licence, where to report a missing slip, how it is paid for, how to remove it, and a second install button"
  notIncluded: "No extension, store listing or library behind it: install buttons say where to link yours, Reserve explains itself, and copy counts come from data in the page."
---

For a free browser extension or small tool that must show itself working and explain the access it asks for before anyone installs it.

## Files

- `index.html`: the whole page, with the demo, its data and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the slip in six states, the toolbar icon, the tables and the panels, standalone.
- `design.md`: the tokens, layout and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
