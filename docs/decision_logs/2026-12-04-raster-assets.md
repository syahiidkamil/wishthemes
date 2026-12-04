# Raster assets: sprite sheets, isometric renders and animated GIFs beside the SVG sets

Date: 2026-12-04
Status: accepted (plumbing shipped; three raster sets live on 2026-12-04: A051 pixel courier sprites, A053 isometric workspace objects, A055 animated feedback loops; the rest of A051 to A056 stay planned)

## Context

Every asset so far is a recolorable SVG: colours come from CSS custom properties, the page has a recolor
demo, and the registry, the CLI and the agent skill all assumed "asset" meant "SVG". The catalog now plans
groups that SVG cannot serve well: pixel-art sprite sheets for games (A051, A052), isometric 3D renders
(A053, A054) and animated GIFs (A055, A056). The chips `sprites`, `isometric` and `animated` were already in
the catalog.

The format had to widen without breaking anyone who reads `/registry.json` 1.2 today: the CLI on npm, agents
that follow the design skill, and anything else that parses the file.

Raster art also raised the question of where the images come from, which the owner decided (below).

## Decision

1. **Owner's decision, 2026-12-04: assets are made by code by default, because code-made art stays
   consistent and can be re-rendered. AI images may be generated only through agy's built-in
   image-generator subagent, on the owner's existing subscription, never through a paid image API.**
   Generated images may ship in published asset sets, not only serve as concept sketches, on two
   conditions:
   - each generated file is listed as generated in the set's credits, with "no third-party rights claimed";
   - a generated image is never a photograph, or a person, presented as real.
   (How code makes them is left to each builder; the throwaway fixtures for this change were drawn with
   sharp and a small GIF encoder in a script.)
2. **Three new kinds**, `sprite`, `isometric` and `animated`, mapped to the groups `assets/sprites`,
   `assets/isometric` and `assets/animated` in `KIND_GROUP` (site and CLI mirror, kept equal by the parity
   test).
3. **File formats.** An asset's `files` may be `.svg`, `.png`, `.webp`, `.gif`, `.webm` or `.json`. The
   preview must be an image (svg, png, webp or gif). The `.json` file is a sprite frame map in the shape
   Aseprite and TexturePacker export (`frames`, as a hash or an array, plus `meta.image`), so a game
   developer loads it with the loader they already have. On a raster asset's page the build parses every
   frame map, pairs it with its sheet through `meta.image`, and fails on a malformed map, a rotated frame or
   a frame off the sheet. The page plays the map that belongs to the preview sheet; other sheets in the set
   are shown and validated but not played.
4. **Registry 1.3 is additive.** Every asset `files[]` entry gains `format` (its extension), and every asset
   gains a top-level `format`, the preview's. `usage.md` gets `format: "md"`, so the rule is simply "every
   file has a format" rather than "every file except usage.md". No existing field changed; an asset without
   `format` (a 1.2 registry) is SVG, and both the site's search and the CLI read it that way.
5. **Raster files are not recolorable.** The asset page says so in plain words, offers Download instead of
   Copy for raster files, and shows the image on a checkerboard. Sprites show at 1x with whole-number zoom
   and pixelated scaling, an animated GIF plays, and a sprite sheet with a frame map gets a frame player
   (play, pause, step) that uses each frame's own duration. SVG asset pages are unchanged.
6. **Size budgets, enforced by `npm run check`:** an asset GIF over 2 MB or an asset PNG over 1.5 MB fails
   the check, naming the file and its size. The same suite checks that every asset file, served alone and
   inside `bundle.zip`, is byte for byte its source.

## Options considered

- **A separate `rasterAssets[]` list in the registry.** Clean for new readers, but every existing reader
  would silently miss the new sets, and the CLI would need a second code path for search and install.
  Rejected: one `assets[]` with a `format` field reaches old readers as ordinary assets.
- **Registry 2.0 with a required `format`.** Breaks every 1.x reader for a field they can default. Rejected.
- **Paid image API for sprite and isometric art.** Ruled out by the owner (decision 1).
- **Our own frame-map format.** Simpler to validate, but game developers would have to convert it.
  Rejected in favour of the Aseprite and TexturePacker shape, which Phaser, PixiJS and most sprite tools
  already read.
- **No size budget, rely on review.** Every page view and every ZIP download carries the full file, and
  GIFs grow fast. Rejected; 2 MB and 1.5 MB keep a set usable on a slow connection while leaving room for a
  real animation.

## Consequences

- Readers on 1.2 keep working: they see raster sets as assets and can install them, they only lack `format`.
  The CLI shows `format` in `info` and searches by the real format; with a 1.2 registry it behaves as before.
- Raster art cannot follow a project's palette. Sets should be drawn in neutral or clearly themed colours and
  say in `usage.md` what sizes they were made for.
- The size and byte-identity checks pass vacuously until the first raster set ships; the size check has its
  own self-test on throwaway files, and the byte check was run against a throwaway PNG sprite fixture
  (removed afterwards).
- TexturePacker's rotated frames are refused. Exporters must turn rotation off; the build error says so.
