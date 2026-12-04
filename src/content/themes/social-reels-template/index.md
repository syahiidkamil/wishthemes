---
title: "Rindle Stoneware: Social Reels Template"
category: "motion"
tags:
  - motion
  - reels
  - vertical-video
  - 9-16
  - kinetic-type
  - transitions
  - captions
  - mp4-export
frameworks:
  - HTML
description: "Three vertical 1080 x 1920 reels for an invented stoneware workshop: a product teaser, a kinetic type tip and a before and after, played on a screening stage with a scrubber, frame counter, loop and a safe-area overlay. Every frame is a function of time, so any reel exports to MP4 with Playwright and ffmpeg."
thumbnail: "/theme-files/social-reels-template/thumbnail.png"
files:
  html: "/theme-files/social-reels-template/index.html"
  components: "/theme-files/social-reels-template/components.html"
  design: "/theme-files/social-reels-template/design.md"
  bundle: "/theme-files/social-reels-template/bundle.zip"
links:
  preview: "/themes/social-reels-template/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/social-reels-template"
featured: false
order: 12
backlogId: "T162"
date: "2026-12-04"
---

For a small brand that wants short vertical videos with a hook in the first second, captions as real text, a product moment and an end card, built in HTML so the copy and timing stay editable.

## Files

- `index.html`: the screening stage with all three reels and the ground truth for this theme. Every reel is drawn by `window.renderAt(reelId, seconds)`, so any frame renders exactly.
- `components.html`: the parts library, each looping on its own: transitions, caption styles, kinetic type presets, lower thirds, progress bars, stickers and end cards, with their timing curves and durations as copyable values.
- `design.md`: the tokens, the reel structures, the safe areas, and the reasoning.
- `export.md`: the exact commands to export a reel to a 1080 x 1920, 30 fps MP4 with Playwright and ffmpeg.
- `photo-*.webp` and `PHOTOS.md`: nine CC0 photographs of stoneware and wheel work that stand in for your footage, with the source of each. They are not covered by the MIT licence. Replace them with your own product shots.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
