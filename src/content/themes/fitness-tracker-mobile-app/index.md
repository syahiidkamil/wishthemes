---
title: "Chalkline: Workout Tracker Mobile App"
category: "mobile-app"
tags:
  - mobile-app
  - fitness
  - workout-tracker
  - strength-training
  - dark-mode
  - ios
  - charts
  - prototype
frameworks:
  - HTML
description: "A dark-first native app template for logging strength training, with a working phone where you start a session, log sets with steppers, run the rest timer and finish to a summary. Seven screens in dark and light, charts with real axes that agree with the log, and kilograms or pounds throughout."
thumbnail: "/theme-files/fitness-tracker-mobile-app/thumbnail.png"
files:
  html: "/theme-files/fitness-tracker-mobile-app/index.html"
  components: "/theme-files/fitness-tracker-mobile-app/components.html"
  design: "/theme-files/fitness-tracker-mobile-app/design.md"
  bundle: "/theme-files/fitness-tracker-mobile-app/bundle.zip"
links:
  preview: "/themes/fitness-tracker-mobile-app/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/fitness-tracker-mobile-app"
featured: true
order: 10
date: "2026-12-03"
inside:
  unit: screens
  scheme: both
  parts:
    - name: "Today"
      what: "Week strip, today's session on a photo card with Start session, and the week's sessions, volume and squat 1RM."
    - name: "Plan"
      what: "The week's four sessions and rest days, with volume lifted against plan. Tap a session to open its detail."
    - name: "Session detail"
      what: "Header photograph, exercise, set, volume and time counts, and each exercise with its target and best last time."
    - name: "Active session"
      what: "Weight and reps steppers and Log set, a rest ring with +15 s and Skip, the set table, and Finish with a confirm sheet."
    - name: "Session summary"
      what: "Volume, duration, sets, new records and a per-exercise breakdown. Done returns to Today with the week's totals updated."
    - name: "Progress"
      what: "Estimated 1RM line for squat, bench, deadlift or press, weekly volume bars against plan, and a records list."
    - name: "Profile and settings"
      what: "Profile stats, kg or lb for every figure, rest timer default, Dark or Light theme, and an export row."
  notIncluded: "Sign-in, a backend and sync. Export only shows a placeholder toast, and logged sets, units and theme reset on reload."
---

For a fitness, training or habit app where a logging flow, a timer and progress charts have to feel native before you build them natively.

## Files

- `index.html`: a board with one working phone and every screen beside it, and the ground truth for this theme. On a phone the page is the app. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components at phone width, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`, with a section on porting to a native stack.
- `photo-*.webp` and `PHOTOS.md`: nine gym photographs, with the credit and licence for each. All nine are CC BY 2.0 and need their credit kept. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
