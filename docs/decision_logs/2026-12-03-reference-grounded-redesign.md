# Redesign the launch themes from real template references, with real photographs

Date: 2026-12-03
Status: accepted (pilot held up and the approach was applied: by 2026-12-04, 22 themes, 1 slide deck and 1 motion template are live on main)

## Context

Seventeen themes had been built from `docs/design/launch-collection-brief.md`, an art direction
whose aim was to avoid generic AI output. Each theme was a single visual idea carried by drawn
shapes (a till receipt, a man page, cut paper, a ticket dispenser). An independent model review
scored them 6 to 9 out of 10.

The owner's review, three messages on the same day:

1. "you should benchmark from i.e. framer motions, from themeforest.net dribbble webflow themewagon etc"
2. "You should also have the ones that reals templates, input the images as well, not just slop
   shapes or cartoonish only"
3. "All created so far ai slop designs.. damn it.. please eprhaps look at real inspirations from
   internet, and think and sythesis so original. Can use real photos. Also tailwind has design, next
   ui has example, cruip.com has example, https://library.veloxthemes.com/templates"

Looking at about fifty real templates (Tailwind Plus demos, Cruip demos, Velox listings, HeroUI
demos) confirmed the gap: they are calm, conventional in anatomy, built on one grotesque at
moderate sizes, with product interfaces and real photographs as the visual. Ours were posters.

## Decision

1. New art direction: `docs/design/reference-grounded-brief.md`. Anatomy, sizes and finish are
   taken from measured real templates; brand, product, copy, composition and photography direction
   are original. A theme is judged side by side with two references of its kind.
2. Themes ship real photographs: `photo-*.webp` flat in the bundle with a `PHOTOS.md` credit table,
   referenced by relative path. Sources are Openverse and Wikimedia Commons through their public
   APIs (`scripts/photo-search.mjs`), licences CC0, Public Domain Mark and CC BY only.
3. The registry gains `files.media` per theme (version 1.2.0, additive) and the CLI downloads those
   files on `add`.
4. Pilot first: four themes (hotel software landing, apparel store, store admin dashboard, interior
   studio site), reviewed against the references before the remaining categories are redone. The
   first round failed by scaling an unproven direction to seventeen themes.
5. The sixteen first-round themes are retired on `feat/launch-ready` in one commit (their folders
   are removed; `inventory-warehouse-admin`, the original theme, stays). They remain in git
   history, and `git revert` of that commit brings all of them back.

   Update, same day: this was first recorded as the owner's call with a recommendation to retire.
   It was acted on once the first pilot passed review, for two reasons. The owner's verdict covered
   all of them ("All created so far ai slop designs"), so leaving them in a catalog he intends to
   share works against the request. And a backlog item can be claimed by one theme only, so the
   replacements could not take their proper categories (T107 fashion storefront, T003, T048, T073,
   T130, T132) while the old themes held them.

## Options considered

**Where photographs live**
- Relative files in the bundle (chosen). Works offline, in the zip, in a fork and before deploy;
  the licence table travels with the files. Cost: a theme is no longer strictly one file, the
  registry and CLI need the `media` list, and "copy HTML" alone gives broken images.
- Hotlink the original host (Flickr, Wikimedia). Keeps one file and no binaries in the repo, but a
  deleted photo leaves a permanent hole and every preview depends on third parties.
- Absolute URLs to wishthemes.com. Keeps one file, but nothing renders until the branch is deployed,
  and forks point at our host.

**Where photographs come from**
- Openverse and Wikimedia Commons, CC0, PDM and CC BY (chosen). Public APIs that allow automated
  search, licences that allow redistribution inside the bundle with a credit.
- Unsplash, Pexels, Pixabay. Better average quality, but all three refuse automated browsers and
  their APIs need a key the project does not have. Not worked around. If the owner adds an Unsplash
  API key later, `photo-search.mjs` can gain that source.
- Share-alike and non-commercial licences. Rejected: they put obligations on whoever uses the theme.
- Generated images. No image model is available to the build, and the request was for real photos.

**How far to go**
- Add photographs to the existing themes. Rejected after the third message: the problem is the
  concept-led composition, not only the missing photos.
- Redo all seventeen at once. Rejected: that is how the first round went wrong.

## Consequences

- Repository grows by roughly 2 MB per photographic theme.
- Portraits used as avatars come only from stock providers, never from candid or event photos, and
  never in a sensitive context; the photographs have no model or property releases on file, which
  `THIRD-PARTY-NOTICES.md` must say.
- Multi-page templates (shop, product, blog, 404) are what the paid marketplaces sell. These themes
  remain single pages for now; that is a known gap.
- Velox Themes ships templates with a design.md, skills and an MCP server, which is close to this
  project's own offer. Positioning should not claim to be the only catalog of that kind.
