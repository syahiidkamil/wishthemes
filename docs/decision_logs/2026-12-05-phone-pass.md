# Phone pass: card images, catalog paging, the wishlist on a phone, touch targets

Date: 2026-12-05
Status: shipped

## Context

The owner asked for better UI/UX and mobile responsiveness. An audit of 13 pages at 360, 390, 768, 1024 and 1440px (overflow, console errors, targets under 40px, text under 12px) found no page that overflowed, and these problems, largest first:

- The catalog loaded 24 theme thumbnails as 1440 x 900 PNG files: 11.5 MB, up to 1.25 MB each, for cards about 320px wide on a phone.
- The Planned view rendered all 244 cards: 92,000px tall at 390px wide.
- The wishlist table scrolled sideways on a phone, with category, votes and status off screen.
- Touch targets of 16 to 35px: the menu button, filter chips, the Ready / Planned switch, copy and download buttons, the docs "Browse docs" bar, footer links.
- Search inputs under 16px, which makes iOS zoom the page on focus.
- Labels at 9 to 10px, and the docs page running 11 to 12.5px for reading text on a phone.

## Decisions

1. Card images are made at build by a static endpoint, `/cards/<width>/<slug>.webp` (640, 960, 1440), from each theme's `thumbnail.png` with sharp, and served through `srcset`. Rejected: moving thumbnails into `astro:assets` (the content collection reads bundle files by path, and `thumbnail.png` is a published file in the registry contract, so it stays where it is); committing ready-made WebP files into each bundle (72 more files to keep in step by hand). Cost: 72 more files per build, about 3.5 MB of `dist`. The registry's `thumbnail` field and the PNG are unchanged.
2. The catalog shows 24 items and a "Show 24 more" button, in script, on the standalone catalog page. Rejected: a compact card for planned items in CSS only (the page stays 244 cards long); numbered pages (filters and search already change the list in place, so a URL per page adds state for little gain).
3. On phones the wishlist table becomes one block per wish, and its header row a line of sort buttons. The table keeps explicit ARIA table roles, because `display: block` on table elements drops the implicit ones in some browsers. Rejected: keeping the sideways scroll.
4. Target sizes are raised under `@media (pointer: coarse), (max-width: 768px)`, inside each component's own style block (a global rule cannot override Astro's scoped rules). Mouse layouts keep their density. The floor is 40px for controls in a row and 44px for the menu button, menu rows and "back" links. Left as they were: links inside a sentence, and one 38px button on the license page. A supporter's name in the home roster is a 20px line, so its link covers the whole 60px row instead.
5. Every text label that rendered under 10.5px is now 11.2px, on all screen sizes, with two exceptions: the hero's "soon" label (decision 6) and the sort arrow glyph in the wishlist header. Secondary chips between 10.5 and 11px (card badges, the mock address bar, section labels, status chips) were left. On the docs page, reading text goes to 12.8px or more at 820px and below only; the desktop docs keep their compact scale.
6. The home hero is the owner's design and its own rules were not changed. Its 9.6px "soon" label is reported, not fixed. One shared rule does reach it: the Copy button is the site-wide `CopyButton`, which is now 40px tall on touch screens.
7. The phone menu closes on a press outside it, heard as `pointerdown` on the document, because iOS Safari does not send `click` to the document for a tap on plain text. Following a link in the menu closes it too.

## Verified

Build, `npm run check` (16) and the CLI tests (57) pass. Headless Chromium, phone emulation at 360 and 390px (dark theme at 390px only) and desktop at 1280 and 1440px in the light theme: no page overflows; paging gives the right cards, count and button under search, a tab change and both shelves; the menu sets `aria-expanded`, closes on Escape and returns focus; a phone loads 626 KB of catalog images instead of 11.5 MB; the Planned view is 10,559px tall instead of 91,968px. Not verified: Safari, Firefox, a real phone, a screen reader.
