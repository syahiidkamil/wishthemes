---
title: "Long Sounding: Space Game UI Kit"
category: "game"
tags:
  - game-ui
  - hud
  - space
  - menu
  - settings
  - keyboard-navigation
  - dark
  - nasa-imagery
frameworks:
  - HTML
description: "A calm sci-fi game UI kit with six playable screens, from title menu to system map, loadout, flight HUD, pause and settings, and results, all driven by keyboard or mouse. Colour-blind palettes, HUD scaling and real NASA imagery come with engine porting notes for Unity, Unreal and Godot."
thumbnail: "/theme-files/space-game-ui-kit/thumbnail.png"
files:
  html: "/theme-files/space-game-ui-kit/index.html"
  components: "/theme-files/space-game-ui-kit/components.html"
  design: "/theme-files/space-game-ui-kit/design.md"
  bundle: "/theme-files/space-game-ui-kit/bundle.zip"
links:
  preview: "/themes/space-game-ui-kit/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/space-game-ui-kit"
featured: true
order: 1
date: "2026-12-03"
inside:
  unit: screens
  scheme: dark
  parts:
    - name: "Title menu"
      what: "Continue with its save line, New survey and Quit with confirm dialogs, Credits, and the last survey's grade and pay."
    - name: "System map"
      what: "Five survey sites with distance, hazard and reward. The selected site fills a panel with travel time, points and hazard."
    - name: "Loadout"
      what: "Four slots whose parts cycle with the arrow keys. Mass, power, fuel and time recount; Launch is blocked over a limit."
    - name: "Flight HUD"
      what: "Objectives, heading tape, contacts, speed, altitude and gauges. Enter scans the next point; the arrows turn and climb."
    - name: "Pause and settings"
      what: "Resume or return early, and four settings tabs (Q and E switch) with a help panel, HUD preview and colour-blind modes."
    - name: "Results"
      what: "Grade, survey figures and a credit ledger worked out from the flight just flown, early returns included."
  notIncluded: "Audio, a save file and a game behind the menus: settings and progress live in the page and reset on reload, and Quit only shows a toast. NASA images stand in for the moons."
---

For a space, survey or simulation game that needs its menus, map, loadout, HUD and settings designed as one system before they are rebuilt in an engine.

## Files

- `index.html`: six screens you can play through with the keyboard or the mouse, and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone: menu items and buttons, tabs and settings rows, list rows and inventory, HUD modules, toasts and a dialog.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`, with a section on porting to Unity, Unreal and Godot.
- `photo-*.webp` and `PHOTOS.md`: eight NASA mission images, with the source and credit for each. All eight are in the public domain. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
