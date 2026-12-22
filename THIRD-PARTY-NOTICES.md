# Third-party notices

Wish Themes is MIT licensed (see `LICENSE`). Some themes and components include a small number of
icons from open-source icon sets, inlined as SVG, every theme loads its typefaces from Google
Fonts, and some themes ship photographs under their own licences. This file lists them.

Every file that inlines third-party icons also carries a one-line licence comment near the top, so
the notice travels with the file when you copy it.

## Icons

Tabler Icons is under the MIT licence, the same licence as this project, and Lucide is under the
ISC licence. Both texts are at the end of this file.

### Tabler Icons

Copyright (c) 2020-2026 Paweł Kuna. https://tabler.io/icons

Used in:

- `src/content/components/collapsible-sidebar-nav/`

### Lucide

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All
other copyright (c) for Lucide are held by Lucide Contributors 2022. https://lucide.dev

Used in:

- `src/content/themes/accounting-dashboard/`
- `src/content/themes/ai-receptionist-landing/`
- `src/content/themes/apparel-store/`
- `src/content/themes/banking-dashboard/`
- `src/content/themes/coffee-subscription-store/`
- `src/content/themes/crm-dashboard/`
- `src/content/themes/erp-admin-dashboard/`
- `src/content/themes/fitness-tracker-mobile-app/`
- `src/content/themes/food-delivery-mobile-app/`
- `src/content/themes/game-landing-page/`
- `src/content/themes/hotel-software-landing/`
- `src/content/themes/hris-admin-dashboard/`
- `src/content/themes/interior-studio-site/`
- `src/content/themes/mobile-app-landing/`
- `src/content/themes/photographer-portfolio/`
- `src/content/themes/real-estate-agency-site/`
- `src/content/themes/restaurant-booking-site/`
- `src/content/themes/social-reels-template/`
- `src/content/themes/space-game-ui-kit/`
- `src/content/themes/startup-pitch-deck/`
- `src/content/themes/store-admin-dashboard/`
- `src/content/themes/tech-conference-site/`
- `src/content/themes/web-analytics-dashboard/`

Themes and components not listed here use no third-party icons. Their marks, illustrations and
diagrams were drawn for this project and are covered by the project licence.

## Fonts

No font files are stored in this repository. Each theme requests its typefaces from Google Fonts
with one `<link>` and names fallback fonts, so a page still reads when the request is blocked. The
families are published by Google Fonts under open licences, in most cases the SIL Open Font License
1.1. Check a family's page on https://fonts.google.com before you bundle or self-host it.

| Theme | Families |
|---|---|
| `accounting-dashboard` | Chivo, Chivo Mono |
| `ai-receptionist-landing` | Instrument Sans |
| `apparel-store` | Newsreader, Hanken Grotesk |
| `banking-dashboard` | Red Hat Text |
| `coffee-subscription-store` | Figtree |
| `crm-dashboard` | Public Sans |
| `erp-admin-dashboard` | Source Sans 3, JetBrains Mono |
| `fitness-tracker-mobile-app` | None: the system font stack |
| `food-delivery-mobile-app` | None: the system font stack |
| `game-landing-page` | Atkinson Hyperlegible Next, Sofia Sans Extra Condensed |
| `hotel-software-landing` | Onest |
| `hris-admin-dashboard` | Rethink Sans |
| `interior-studio-site` | Host Grotesk, Source Serif 4 |
| `mobile-app-landing` | Manrope |
| `inventory-warehouse-admin` | DM Sans |
| `photographer-portfolio` | Archivo |
| `real-estate-agency-site` | Schibsted Grotesk |
| `restaurant-booking-site` | Fraunces, Albert Sans |
| `social-reels-template` | Outfit, Spectral, Fira Code |
| `space-game-ui-kit` | Barlow, Barlow Semi Condensed |
| `startup-pitch-deck` | Plus Jakarta Sans, Spline Sans Mono |
| `store-admin-dashboard` | Geist, Geist Mono |
| `tech-conference-site` | Bricolage Grotesque |
| `web-analytics-dashboard` | IBM Plex Sans, IBM Plex Mono |

The standalone components and the SVG assets load no fonts.

## Photographs

Some themes ship images as `photo-*.webp` files next to their `index.html`. Some are AI-generated
and are marked so in that theme's `PHOTOS.md`. Stock photographs are not covered by the project's
MIT licence. Each one keeps the licence its photographer published it under: CC0, Public Domain Mark or CC BY. Share-alike, non-commercial and no-derivatives licences are
not used.

Every theme that ships photographs has a `PHOTOS.md` in the same folder with one row per file: the
photographer, the source page and the licence. Keep `PHOTOS.md` with the photographs when you copy a
theme. A CC BY photograph needs its credit wherever you publish it.

The photographs were found through Openverse and Wikimedia Commons and were cropped, resized and
converted to WebP. Two things to know before you use them in your own product:

- There are no model releases or property releases on file. A licence from the photographer does not
  cover the rights of a person or a private place shown in the photograph.
- The licence listed is the one shown on the source page when the photograph was collected. Check
  the source page yourself if the photograph matters to your launch.

The simplest path is to treat them as placeholders and replace them with your own.

## Names inside the themes

The company, product and people names in the themes are invented for the demos. They are not
endorsements, and they have not been checked against trademark registers. Replace them with your
own before you ship.

## MIT licence text

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or
substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## ISC licence text

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee
is hereby granted, provided that the above copyright notice and this permission notice appear in
all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS
SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE
AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT,
NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
