---
title: "Transportes Quilvo: Cherry Reefer Dispatch Board"
category: "dashboard"
tags:
  - dashboard
  - dispatch
  - logistics
  - fleet
  - cold-chain
  - timeline
  - dark
frameworks:
  - HTML
description: "The dispatch board of an invented refrigerated haulier in Chile, racing a port cutoff. One row per truck across the day, the margin to the cutoff written past the line, exceptions ranked by minutes left to act, and each truck fix showing its new gate-in before you press it."
thumbnail: "/theme-files/fleet-dispatch-dashboard/thumbnail.png"
files:
  html: "/theme-files/fleet-dispatch-dashboard/index.html"
  components: "/theme-files/fleet-dispatch-dashboard/components.html"
  design: "/theme-files/fleet-dispatch-dashboard/design.md"
  bundle: "/theme-files/fleet-dispatch-dashboard/bundle.zip"
links:
  preview: "/themes/fleet-dispatch-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/fleet-dispatch-dashboard"
featured: false
date: "2026-12-23"
backlogId: "T143"
inside:
  unit: views
  scheme: dark
  parts:
    - name: "Board"
      what: "14 truck rows on a 06:00 to 24:00 axis with planned and driven legs, the 20:00 cutoff and each truck's spare time"
    - name: "Exceptions"
      what: "Four open problems ranked by minutes left to act; truck fixes show the new gate-in before you press, with undo"
    - name: "Truck file"
      what: "A drawer with the legs, the box temperature trace, the load manifest and the driver's time at the wheel"
    - name: "Reefers"
      what: "The 13 sealed boxes with setpoint, current reading, minutes out of range, genset fuel and a sparkline"
    - name: "Drivers"
      what: "Continuous driving of every driver against the 5 hour limit and the time each one must stop"
    - name: "Log"
      what: "Departures, gate readings, sensor alarms and the dispatcher's own actions, newest first, with filters"
  notIncluded: "No map, GPS feed, telemetry, messaging or sign-in: positions, temperatures and drivers are demo data in the page, and actions are not sent to anyone."
---

For dispatch and operations tools where many vehicles race one fixed deadline, the screen must say who will miss it and what to do first, and a map would not.

## Files

- `index.html`: the whole board, with the model, the four views, the truck drawer and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
