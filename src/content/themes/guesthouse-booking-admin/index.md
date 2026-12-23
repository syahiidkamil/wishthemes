---
title: "Sala Nokyang: Guesthouse Booking Admin"
category: "dashboard"
tags:
  - booking
  - tape-chart
  - hospitality
  - guesthouse
  - admin
  - laos
  - light
frameworks:
  - HTML
description: "The front desk calendar of an invented 14 room guesthouse in Luang Prabang: today's arrivals by slow boat, plane and train beside a rooms by date chart, bookings you can drag or move by keyboard with clashes refused, and a folio that takes dollars and kip."
thumbnail: "/theme-files/guesthouse-booking-admin/thumbnail.png"
files:
  html: "/theme-files/guesthouse-booking-admin/index.html"
  components: "/theme-files/guesthouse-booking-admin/components.html"
  design: "/theme-files/guesthouse-booking-admin/design.md"
  bundle: "/theme-files/guesthouse-booking-admin/bundle.zip"
links:
  preview: "/themes/guesthouse-booking-admin/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/guesthouse-booking-admin"
featured: false
date: "2026-12-23"
backlogId: "T151"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Calendar"
      what: "14 rooms by 7 or 14 days; drag a booking or press M to move it, and a clash is refused with the booking it hits"
    - name: "Arrivals today"
      what: "Five guests in time order with boat, plane or train, pick-up time and what they owe; click to open the folio"
    - name: "Departures"
      what: "Who leaves today, when, and whether they have paid"
    - name: "Rooms to clean"
      what: "Ordered by who arrives next; mark a room clean once the guest has gone"
    - name: "Folio"
      what: "Charges and payments, a balance in US$ and LAK, take a payment, check in or out, change room or nights"
    - name: "New booking"
      what: "Pick room, date and nights; see at once whether the room is free and what it costs"
    - name: "Reservations"
      what: "Every booking in a table, searched by guest or room and filtered by channel"
    - name: "Rooms"
      what: "Each room's rate, who sleeps there tonight, housekeeping and the next arrival"
  notIncluded: "No backend, sign-in, channel sync, card processing or dates outside 18 to 31 December. Nothing is saved on reload, and the kip rate is a fixed example."
---

For a small hotel, guesthouse or hostel that wants one front desk screen: who arrives and how, which room to clean first, and a calendar where a booking cannot land on another.

## Files

- `index.html`: the whole app in one file, with the today column, calendar, folio, new booking, reservations and rooms. It is the ground truth for this theme.
- `components.html`: the components standalone, with their states side by side.
- `design.md`: the tokens, layout, rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata.

Sala Nokyang, its staff and its guests are invented for this theme.
