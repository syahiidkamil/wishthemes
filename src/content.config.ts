import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import {
  ASSET_FILE_FORMATS,
  ASSET_FILE_NAME,
  PREVIEW_FORMATS,
  formatOf,
  isPreviewFormat,
} from "./lib/assetFormats";
import { INSIDE_LIMITS, INSIDE_SCHEMES, INSIDE_UNITS } from "./lib/themeInside";

// A bundle folder's id is its directory name: `<slug>/index.md` -> `<slug>`.
const folderId = ({ entry }: { entry: string }) => entry.replace(/\/[^/]+\.md$/, "");

// Backlog ids are `T001` (themes), `A001` (assets), `C001` (components).
const backlogId = (prefix: string) =>
  z
    .string()
    .regex(new RegExp(`^${prefix}\\d{3}$`), `backlogId must look like ${prefix}001`)
    .optional();

// A theme's `inside` block: the parts it ships, written by its author in the
// theme's own labels (rules: docs/design/reference-grounded-brief.md).
const noEmDash = (s: string) => !s.includes("—");
const insideText = (max: number) =>
  z.string().min(1).max(max).refine(noEmDash, "no em dashes in `inside`");
const themeInside = z.object({
  unit: z.enum(INSIDE_UNITS),
  // both = the theme ships a working light/dark switch or follows the system.
  scheme: z.enum(INSIDE_SCHEMES),
  parts: z
    .array(z.object({ name: insideText(INSIDE_LIMITS.name), what: insideText(INSIDE_LIMITS.what) }))
    .min(INSIDE_LIMITS.minParts)
    .max(INSIDE_LIMITS.maxParts),
  notIncluded: insideText(INSIDE_LIMITS.notIncluded),
});

// Every theme is a self-contained bundle under src/content/themes/<slug>/.
// Only index.md is loaded as metadata; sibling HTML, design.md, component
// demos, and thumbnails are emitted by /theme-files/[slug]/[file].
// index.md is written last, so a half-built folder is invisible to the site.
const themes = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/themes",
    generateId: folderId,
  }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      "landing",
      "dashboard",
      "admin",
      "saas",
      "portfolio",
      "ecommerce",
      "agency",
      "blog",
      // Native app screens and game templates (title screen, HUD, game site).
      // Shown as "Mobile app" and "Game" (categoryLabel in src/lib/catalog.ts).
      "mobile-app",
      "game",
      // Presentation decks (16:9 HTML slides) and motion templates (reels,
      // transitions, title sequences). Shown as "Slides" and "Motion".
      "slides",
      "motion",
    ]),
    tags: z.array(z.string()).default([]),
    frameworks: z.array(z.string()).default(["HTML"]),
    description: z.string(),
    thumbnail: z.string(),
    files: z.object({
      html: z.string(),
      components: z.string(),
      design: z.string(),
      bundle: z.string(),
    }),
    links: z
      .object({
        preview: z.string().optional(),
        source: z.string().optional(),
      })
      .default({}),
    featured: z.boolean().default(false),
    date: z.coerce.date(),
    /** The planned backlog item this theme fulfils, e.g. `T003`. */
    backlogId: backlogId("T"),
    /** Shelf position on the catalog and home: lower first; themes without it follow in date order. */
    order: z.number().optional(),
    /** What the theme contains (src/lib/themeInside.ts). Optional until every published theme has it. */
    inside: themeInside.optional(),
  }),
});

// A theme's design.md front matter, read for the token preview on its detail
// page. Loose on purpose: the spec evolves per theme, and the page renders
// only the parts it recognises (colors, typography, rounded, spacing).
const designs = defineCollection({
  loader: glob({
    pattern: "*/design.md",
    base: "./src/content/themes",
    generateId: folderId,
  }),
  schema: z
    .object({
      name: z.string().optional(),
      description: z.string().optional(),
      colors: z.record(z.unknown()).optional(),
      typography: z.record(z.unknown()).optional(),
      rounded: z.record(z.unknown()).optional(),
      spacing: z.record(z.unknown()).optional(),
    })
    .passthrough(),
});

// Asset sets under src/content/assets/<slug>/: one or more files, a usage.md,
// and index.md (metadata, written last). Vector sets are recolorable SVG.
// Raster sets (sprite sheets, isometric renders, animated GIFs) are PNG, WebP
// or GIF, may add a WebM, and a sprite sheet may add a JSON frame map in the
// Aseprite / TexturePacker shape (`frames` and `meta`). The preview is the
// file the card and page show, so it must be an image.
const assets = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/assets",
    generateId: folderId,
  }),
  schema: z
    .object({
      title: z.string(),
      kind: z.enum([
        "empty-state",
        "scene",
        "background",
        "decorative",
        // An icon set: many small SVGs on one grid, recoloured by currentColor
        // (or, for brand marks, in each brand's own colour).
        "icon",
        // Raster kinds: a sprite sheet, an isometric 3D render, an animated GIF.
        "sprite",
        "isometric",
        "animated",
      ]),
      tags: z.array(z.string()).default([]),
      description: z.string(),
      files: z
        .array(
          z
            .string()
            .regex(ASSET_FILE_NAME, `files lists file names ending in .${ASSET_FILE_FORMATS.join(", .")}`)
        )
        .min(1),
      preview: z.string(),
      backlogId: backlogId("A"),
      featured: z.boolean().default(false),
      date: z.coerce.date(),
    })
    .refine((a) => a.files.includes(a.preview), {
      message: "preview must be one of the names in files",
      path: ["preview"],
    })
    .refine((a) => isPreviewFormat(formatOf(a.preview)), {
      message: `preview must be an image (.${PREVIEW_FORMATS.join(", .")})`,
      path: ["preview"],
    }),
});

// An asset's usage.md, rendered as the "How to use it" section of its page.
const assetUsage = defineCollection({
  loader: glob({
    pattern: "*/usage.md",
    base: "./src/content/assets",
    generateId: folderId,
  }),
});

// Standalone components under src/content/components/<slug>/: index.html (the
// component working in every state, themed only through CSS custom
// properties), component.md (anatomy, states, tokens, accessibility) and
// index.md (metadata, written last). backlogId is required because a
// component has no category or kind: its catalog group comes only from the
// backlog item it fulfils.
const components = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/components",
    generateId: folderId,
  }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()).default([]),
    description: z.string(),
    backlogId: backlogId("C").unwrap(),
    featured: z.boolean().default(false),
    date: z.coerce.date(),
  }),
});

// A component's component.md, rendered as the spec section of its page.
const componentDocs = defineCollection({
  loader: glob({
    pattern: "*/component.md",
    base: "./src/content/components",
    generateId: folderId,
  }),
});

// Tips: short design articles under src/content/tips/<slug>/index.md, images
// flat beside it (contract: docs/decision_logs/2026-12-05-tips.md). Two rules
// need the other collections or the disk, so
// loadTips (src/lib/tips.ts) enforces them and fails the build: every `themes`
// slug is a published theme, and `cover` is a file in the post's folder.
const tips = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/tips",
    generateId: folderId,
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1).max(160, "description stays under 160 characters"),
    // A quoted "YYYY-MM-DD" string or a bare YAML date both arrive here.
    date: z.coerce.date(),
    tags: z
      .array(z.string().regex(/^[a-z0-9][a-z0-9 -]*$/, "tags are lowercase"))
      .min(2, "a post has 2 to 6 tags")
      .max(6, "a post has 2 to 6 tags"),
    themes: z.array(z.string()).default([]),
    cover: z
      .string()
      .regex(/^[^/\\]+\.(png|webp|svg)$/i, "cover is a .png, .webp or .svg file name in the post's folder")
      .optional(),
    sources: z
      .array(z.object({ title: z.string().min(1), url: z.string().url() }))
      .default([]),
  }),
});

export const collections = {
  themes,
  designs,
  assets,
  assetUsage,
  components,
  componentDocs,
  tips,
};
