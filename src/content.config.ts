import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Theme metadata is authored here (validated at build time); the actual
// payload (index.html + design.md + thumbnail) lives under public/themes/<slug>/
// so it is served raw for copy / download / live-iframe. The entry id (filename)
// is the slug and must match the public/themes folder name.
const themes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/themes" }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      "landing",
      "dashboard",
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
      design: z.string(),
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
