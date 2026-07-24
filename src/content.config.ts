import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Every theme is a self-contained bundle under src/content/themes/<slug>/.
// Only index.md is loaded as metadata; sibling HTML, design.md, component
// demos, and thumbnails are emitted by /theme-files/[slug]/[file].
const themes = defineCollection({
  loader: glob({
    pattern: "**/index.md",
    base: "./src/content/themes",
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ""),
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
  }),
});

export const collections = { themes };
