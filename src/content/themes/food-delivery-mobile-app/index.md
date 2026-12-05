---
title: "Haybox: Food Delivery Mobile App"
category: "mobile-app"
tags:
  - food-delivery
  - mobile-app
  - ios
  - android
  - checkout
  - order-tracking
  - dark-mode
  - prototype
frameworks:
  - HTML
description: "A native app template for ordering from local restaurants, with a working prototype phone and eight screens from home to order tracking. White, ink and one saffron accent in the system font, with daylight food photography, light and dark modes, and a porting guide for SwiftUI, Jetpack Compose, Flutter and React Native."
thumbnail: "/theme-files/food-delivery-mobile-app/thumbnail.png"
files:
  html: "/theme-files/food-delivery-mobile-app/index.html"
  components: "/theme-files/food-delivery-mobile-app/components.html"
  design: "/theme-files/food-delivery-mobile-app/design.md"
  bundle: "/theme-files/food-delivery-mobile-app/bundle.zip"
links:
  preview: "/themes/food-delivery-mobile-app/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/food-delivery-mobile-app"
featured: true
order: 4
date: "2026-12-03"
inside:
  unit: screens
  scheme: both
  parts:
    - name: "Home"
      what: "Address picker, search field, cuisine chips that filter four restaurants, Your usual dishes, saves and the basket bar."
    - name: "Restaurant"
      what: "Forno Vela's photo header, fees and minimum, a section bar that jumps down the menu, and dish rows with basket counts."
    - name: "Dish sheet"
      what: "Pick a size, up to three extras (the fourth locks), a kitchen note and a quantity; the add button shows the live price."
    - name: "Basket and checkout"
      what: "Steppers that turn into a bin, address, tip and card choices, the fee breakdown, and Place order held below the minimum."
    - name: "Order tracking"
      what: "Drawn map, arrival window, four-step progress, timed steps and a receipt that opens. The courier stage is in frame 05."
    - name: "Orders"
      what: "The order in progress and four past orders. Reorder asks before replacing the basket; a closed place shows its hours."
    - name: "Account"
      what: "Profile, saved address and card, notification switches and a System, Light or Dark appearance choice."
    - name: "Search"
      what: "Recent searches and cuisines with place counts. Typing finds restaurants and dishes, with an empty state for no match."
  notIncluded: "Sign-in, payments and a backend: Place order builds the order in the page, and the live order stays at its first step. The map is drawn. Basket and saves reset on reload."
---

For a food delivery, grocery or ordering app, where you want the screens, the basket maths and the tracking flow settled before you build them natively.

## Files

- `index.html`: a board with one working phone and every screen beside it, and the ground truth for this theme. On a phone the page is the app. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components at phone width, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`, with a section on porting to SwiftUI, Jetpack Compose, Flutter and React Native.
- `photo-*.webp` and `PHOTOS.md`: eleven food and restaurant photographs and one courier portrait, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
