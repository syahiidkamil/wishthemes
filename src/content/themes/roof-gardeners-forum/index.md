---
title: "Il-Bejt: Rooftop Gardeners' Forum"
category: "landing"
tags:
  - forum
  - community
  - threads
  - gardening
  - malta
  - light
  - photography
frameworks:
  - HTML
description: "A forum for people who grow on roofs, balconies, field plots and greenhouses in Malta. A dense thread table with a photograph on each recent row, and the reply the asker marked shows under the title."
thumbnail: "/theme-files/roof-gardeners-forum/thumbnail.png"
files:
  html: "/theme-files/roof-gardeners-forum/index.html"
  components: "/theme-files/roof-gardeners-forum/components.html"
  design: "/theme-files/roof-gardeners-forum/design.md"
  bundle: "/theme-files/roof-gardeners-forum/bundle.zip"
links:
  preview: "/themes/roof-gardeners-forum/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/roof-gardeners-forum"
featured: false
date: "2026-12-23"
backlogId: "T097"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Threads"
      what: "Table of recent threads with a photograph, place, reply count and last reply; Latest, No reply yet and Solved"
    - name: "Where you grow"
      what: "Five cells for all places, roof, balcony, field plot and greenhouse, each with a count and the last reply"
    - name: "Older, and what worked"
      what: "Plain list of older threads with the marked answer under each title"
    - name: "Waiting for you"
      what: "Your own unanswered question and how many replies it has; changes once you mark one"
    - name: "Here now"
      what: "Members seen in the last 20 minutes, as initials with their town"
    - name: "What worked"
      what: "Under the opening post: the marked reply's own words, who wrote it, when it was marked, and Unmark"
    - name: "Replies"
      what: "Each writer's town, floor and which way it faces; the asker gets a This worked button; reply box"
    - name: "New post"
      what: "Title, where it grows, town, facing, a required photograph with preview, and errors under each field"
  notIncluded: "No sign-in, profiles, private messages, moderation or notifications. New posts, replies and marks are not saved: a reload starts again."
---

For a local club or interest forum where members ask with a photograph and the useful answer should be readable from the list.

## Files

- `index.html`: the thread list, a thread and the new post form in one file, with marking, filters, search and every state. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the photographer, licence and source page of each photograph, and how it was cropped.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
