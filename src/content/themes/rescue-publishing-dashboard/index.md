---
title: "Soft Release: Rescue Publishing Dashboard"
category: "dashboard"
tags:
  - dashboard
  - content-calendar
  - media-library
  - approvals
  - nonprofit
  - wildlife
  - panama
  - light
  - photography
frameworks:
  - HTML
description: "The publishing dashboard of an invented sloth rescue in Panama. A photograph library with clearance flags over a week of posts; drag a photograph onto a day, have the vet approve it, and a caption that names a release site is stopped with the reason."
thumbnail: "/theme-files/rescue-publishing-dashboard/thumbnail.png"
files:
  html: "/theme-files/rescue-publishing-dashboard/index.html"
  components: "/theme-files/rescue-publishing-dashboard/components.html"
  design: "/theme-files/rescue-publishing-dashboard/design.md"
  bundle: "/theme-files/rescue-publishing-dashboard/bundle.zip"
links:
  preview: "/themes/rescue-publishing-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/rescue-publishing-dashboard"
featured: false
date: "2026-12-23"
backlogId: "T155"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Week of 21 December"
      what: "Seven days of photo cards with time, channel and status; drag a photograph onto a day or move a post between days"
    - name: "Photo library"
      what: "13 photographs, cleared, vet to see or held, with filters and keepers' notes; a held one cannot be added"
    - name: "Post editor"
      what: "Caption with a channel limit and preview; naming a release site or giving coordinates stops the post"
    - name: "Vet queue"
      what: "Waiting posts soonest first with time left; signed in as the vet, approve or send back with a reason"
    - name: "House rules"
      what: "Release sites, what each photograph flag means, the three channels' limits and who does what"
  notIncluded: "No backend, sign-in, uploading or real publishing: changes last until reload, a switch stands in for the two accounts, and only the week of 21 December has posts."
---

For rescues, sanctuaries and small charities whose posts need a second person's yes, where the photograph comes first and some photographs must never go out.

## Files

- `index.html`: the whole dashboard in one file, with the library, the week, the editor, the vet queue and the rules. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the creator, licence and source page of each photograph.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
