---
title: "The Dunvarra Dispatch: Local News Site"
category: "blog"
tags:
  - news
  - newspaper
  - local news
  - editorial
  - serif
  - light
  - reader funded
  - content
frameworks:
  - HTML
description: "A reader-funded local newsroom front page with a photograph-led lead, a timestamped Latest rail, eight sections and an article reader. Every story, table and relative time is computed from one set of stories."
thumbnail: "/theme-files/local-news-site/thumbnail.png"
files:
  html: "/theme-files/local-news-site/index.html"
  components: "/theme-files/local-news-site/components.html"
  design: "/theme-files/local-news-site/design.md"
  bundle: "/theme-files/local-news-site/bundle.zip"
links:
  preview: "/themes/local-news-site/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/local-news-site"
featured: false
date: "2026-12-05"
backlogId: "T090"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Front page"
      what: "A lead with photograph, two secondaries and a rail of the eight newest stories, then a block for each section."
    - name: "Latest"
      what: "Every story in time order, with times such as 38 min ago computed from the page's fixed moment."
    - name: "Sections"
      what: "Eight section views from Council to Opinion, each a list of its stories; the nav counts sum to the total."
    - name: "The seven lines"
      what: "The lead story's table of the programme's first year: seven lines and their shares, checkable by hand."
    - name: "Weather and tides"
      what: "A tide table of high water times and heights beside the wind warning story."
    - name: "Coastal League"
      what: "A six club table where points are 3 per win plus draws and goals for equal goals against."
    - name: "Become a member"
      what: "A masthead button and a band with a computed count, a progress bar and three monthly amounts."
    - name: "The newsroom"
      what: "Five staff portraits in black and white with roles and beats, and a corrections address."
  notIncluded: "No backend, search, comments or real feed. The 16 stories live in one object in the page, and the member button sends nothing."
---

For a local newsroom or town paper that wants a front page, section views and a reader with times, counts and tables computed from one set of stories.

## Files

- `index.html`: the whole paper, with the front page, Latest, the eight section views and the article reader as routes in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: the story photographs and staff portraits, with the credit and licence for each. Eight story photographs are CC BY 2.0 and need the credit line kept; the rest are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
