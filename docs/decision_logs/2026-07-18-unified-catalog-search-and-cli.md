# Unified catalog, curated retrieval search, CLI rename, llms.txt

**Date:** 2026-07-18 · **Decided by:** Boss (WishThemesDev) with ATLAS

## 1. Browse themes + wishlist → one catalog

The old "Browse themes" gallery (2 live themes) and the wishlist section
duplicated search + filter UI. Merged into `Catalog.astro`: live cards
(ThemeCard, real screenshots, span-2 grid) first, 276 planned wireframe cards
after, with tabs All/Live/Themes/Components/Assets + adaptive group chips.
One search covers everything. Anchors `#gallery` and `#wishlist` both resolve
to the section, so no inbound link broke.

**Rejected:** keeping two sections with shared components — twice the controls,
and a search that can't answer "do you have X?" across live and planned at once.

## 2. Search: curated retrieval instead of fuzzy matching

Boss asked for search that "resembles a vector database without a vector DB or
embeddings." Chosen design (`src/scripts/catalog-search.ts`):

- **Concept-cluster query expansion** — ~60 hand-curated synonym clusters
  (login→auth/otp/password, shop→ecommerce/storefront, doctor→clinic/medical…).
  This is the curation-as-product ethos applied to retrieval: the clusters are
  the poor man's embedding space, and unlike embeddings they're auditable.
- **BM25-style scoring** — field weights (name 4 > extra 2 > group 1.5) × idf,
  so rare specific words dominate generic ones.
- **Prefix + trigram typo correction** ("dashbord" → dashboard), applied only
  when a token misses the vocabulary entirely.
- Index-time enrichment: every doc inherits its group's concept keywords.

**Rejected:** keeping fuse.js (typo-tolerant but zero semantic association;
"login" found nothing named login) · minisearch/lunr (BM25 but still no
synonyms — the cluster layer was the actual gap, and once written, the scoring
core is ~100 lines) · real embeddings (build-time cost, opaque, and against the
no-infra ethos). Lesson from testing: keep generic words ("center", "app",
"management") OUT of clusters — expanded rare-synonym idf spikes rank noise
above true hits.

## 3. Performance: search JS is lazy

Eager per-page JS for the catalog is 1.45 KB gzip (vanilla filtering).
The search engine is a separate chunk (3.6 KB gzip) dynamically imported on
first focus of the search box — verified via network log that it does not load
with the page. fuse.js removed from dependencies entirely. The 278-card grid
stays server-rendered HTML (compresses well, needs no JS to display).

## 4. CLI: `wish-themes`, subcommand surface

`get-wish-themes` retired (verb-first names read badly with subcommands).
npm names `wish-themes`, `wishthemes`, `get-wish-themes` all verified
unclaimed (registry 404s, 2026-07-18). Primary: **`wish-themes`**, with
`wishthemes` to be published as a forwarding alias. Surface:
`search|find`, `add <slug>`, `list`, `info`, `wish`. Full design in
`docs/design/cli.md`. The CLI reuses the same catalog-search module so site
and CLI rank identically.

## 5. Machine surface: /llms.txt + /backlog.json

- `/llms.txt` (llmstxt.org convention, à la Anthropic/Cartesia/Tavus docs):
  concise markdown map — live themes with file links, machine access, tier-1
  wishlist, project links.
- `/backlog.json`: the full planned catalog as JSON (counterpart to
  `/registry.json`), so agents and the future CLI can read the wishlist.
