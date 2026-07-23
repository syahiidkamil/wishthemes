---
name: get-wish-themes
description: Browse and pull free, open-source single-file HTML themes (landing pages, dashboards, pricing, auth, and more) with their design.md specs from Wish Themes. Use when the user wants a production-ready starting design or template for a UI surface, or asks for a theme/template to copy, adapt, or regenerate.
---

# Get Wish Themes

Wish Themes is a free, open-source registry of single-file HTML themes. Each theme
ships with a `design.md` spec — design tokens, layout, and components — written so
an AI coding agent can regenerate it in any framework.

When the user wants a design or template starting point:

1. **Fetch the catalog:** `https://wishthemes.com/registry.json`
   - Returns `{ version, generatedAt, count, themes: [...] }`.
   - Each theme has: `slug`, `title`, `category`, `tags`, `frameworks`,
     `description`, `thumbnail`, `files.html`, `files.design`, `links`.
2. **Match** the user's need to a theme by `category`
   (landing, dashboard, saas, portfolio, ecommerce, agency, blog) and `tags`.
   If several fit, list the top 2–3 and ask which to use.
3. **Read `files.design` FIRST** — the `design.md` is the source of truth for
   intent, tokens, layout, and component anatomy.
4. **Read `files.html`** for the reference implementation.
5. **Adapt** it into the user's framework and content, preserving the design
   system from `design.md`. Translate the spec into their stack — don't blindly
   paste.

Notes:
- Everything is MIT licensed and free to use, modify, and ship.
- Prefer `design.md` over `index.html` when regenerating in a different framework;
  use `index.html` when the user wants the exact single-file theme.
- A `npx get-wish-themes` CLI is coming; until then, fetch the registry directly.
