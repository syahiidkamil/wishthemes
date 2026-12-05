/**
 * Catalog search — semantic-feel retrieval without a vector DB or embeddings.
 *
 * Three layers, cheapest first:
 *   1. Query expansion over curated concept clusters ("login" also searches
 *      auth, signin, otp, password…) — the human-curated stand-in for
 *      embedding similarity.
 *   2. BM25-style field-weighted scoring (name ≫ keywords ≫ group) with an
 *      idf term so rare words dominate ("crm" beats "page").
 *   3. Prefix + trigram fallback for partial typing and typos ("dashbord").
 *
 * This module is dynamically imported on first search interaction — it must
 * never be referenced from eagerly-executed client code. Build-time imports
 * (Astro frontmatter, src/lib) are fine: they never reach the browser.
 *
 * Pure on purpose: no DOM, no Astro imports, erasable-only TypeScript. The
 * `wishthemes` CLI strips the types and ships this file as-is
 * (packages/cli/scripts/build-search.mjs).
 */

export interface SearchDoc {
  id: string;
  name: string;
  group: string;
  /** Extra text: tags/description for live themes. */
  extra?: string;
  /** Published (downloadable today) rather than a planned placeholder. */
  published?: boolean;
}

export interface SearchResult {
  id: string;
  score: number;
}

/** A theme as published in /registry.json v1.3. */
export interface RegistryTheme {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  frameworks: string[];
  description: string;
  thumbnail: string;
  files: {
    html: string;
    components: string;
    design: string;
    bundle: string;
    /** v1.2: bundle files beyond the core four (photographs, PHOTOS.md); may be empty. v1.4 adds `bytes`. */
    media: { name: string; url: string; bytes?: number }[];
    /** v1.4: size in bytes of the keyed files above. */
    bytes?: { html?: number; components?: number; design?: number; thumbnail?: number };
  };
  /** v1.4: URL of the item's card, a small markdown page with its files and their sizes. */
  markdown?: string;
  links: Record<string, string | undefined>;
  featured: boolean;
  /** YYYY-MM-DD */
  date: string;
  backlogId?: string;
  /** Catalog group (`admin/operations`); see CATEGORY_GROUP for the fallback. */
  group: string;
}

/** An asset set (SVG or raster) as published in /registry.json v1.3. */
export interface RegistryAsset {
  slug: string;
  title: string;
  kind: string;
  /** v1.3: the preview file's format (`svg`, `png`, `webp`, `gif`). Absent before 1.3, which was SVG only. */
  format?: string;
  tags: string[];
  description: string;
  preview: string;
  /** v1.3 adds `format` per file: its extension (`svg`, `png`, `json`, `md`, ...). v1.4 adds `bytes`. */
  files: { name: string; url: string; format?: string; bytes?: number }[];
  bundle: string;
  /** v1.4: URL of the item's card. */
  markdown?: string;
  backlogId?: string;
  group: string;
  /** YYYY-MM-DD */
  date: string;
}

/** A planned item as listed in /backlog.json (and src/data/backlog.json). */
export interface BacklogItem {
  id: string;
  name: string;
  group: string;
  tier: number;
  type: string;
  description: string;
}

/*
 * Fallback groups for items published without a backlogId. With a backlogId
 * the planned item's own group wins (src/lib/catalog.ts), so filters and
 * search treat the published item exactly like the placeholder it replaces.
 * The CLI keeps a mirror of both maps; its parity test reads these literals,
 * so keep them as plain `const NAME = { ... };` objects.
 */
export const CATEGORY_GROUP: Record<string, string> = {
  landing: "marketing/saas",
  saas: "marketing/saas",
  portfolio: "marketing/personal-content",
  blog: "marketing/personal-content",
  agency: "marketing/agency-services",
  ecommerce: "shops/by-industry",
  dashboard: "dashboards/horizontal",
  admin: "admin/operations",
  // No backlog items yet: these two groups exist only through this fallback.
  "mobile-app": "apps/mobile",
  game: "games/gaming",
  slides: "slides/decks",
  motion: "motion/reels",
};
export const KIND_GROUP: Record<string, string> = {
  "empty-state": "assets/empty-states",
  scene: "assets/scenes",
  background: "assets/blobs-bg",
  decorative: "assets/decorative",
  icon: "assets/icons",
  sprite: "assets/sprites",
  isometric: "assets/isometric",
  animated: "assets/animated",
};

/** A standalone component as published in /registry.json v1.3. */
export interface RegistryComponent {
  slug: string;
  title: string;
  /** Always the group of the backlog item it fulfils (`components/inputs`). */
  group: string;
  tags: string[];
  description: string;
  /** The live component, index.html. */
  preview: string;
  /** v1.4 adds `bytes` per file. */
  files: { name: string; url: string; bytes?: number }[];
  bundle: string;
  /** v1.4: URL of the item's card. */
  markdown?: string;
  backlogId: string;
  /** YYYY-MM-DD */
  date: string;
}

// Only the fields search reads, so the site can pass its catalog records and
// the CLI can pass registry records without reshaping either.
type SearchableTheme = Pick<RegistryTheme, "slug" | "title" | "category" | "description" | "tags"> & {
  group?: string;
};
type SearchableAsset = Pick<RegistryAsset, "slug" | "title" | "kind" | "description" | "tags" | "format"> & {
  group?: string;
};
type SearchableComponent = Pick<RegistryComponent, "slug" | "title" | "group" | "description" | "tags">;
type SearchablePlanned = Pick<BacklogItem, "id" | "name" | "group" | "description">;

/**
 * Builds the search documents for published themes, assets and components
 * plus planned items. Shared by the site catalog and the `wishthemes` CLI:
 * ranking depends on the whole document set, so both must build it the same
 * way. A record's own `group` wins; registries without one fall back by
 * category or asset kind.
 */
export function toSearchDocs(input: {
  themes?: SearchableTheme[];
  assets?: SearchableAsset[];
  components?: SearchableComponent[];
  planned?: SearchablePlanned[];
}): SearchDoc[] {
  const { themes = [], assets = [], components = [], planned = [] } = input;
  return [
    ...themes.map((t) => ({
      id: t.slug,
      name: t.title,
      group: t.group || CATEGORY_GROUP[t.category] || "",
      extra: `${t.description} ${t.tags.join(" ")} ${t.category}`,
      published: true,
    })),
    ...assets.map((a) => ({
      id: a.slug,
      name: a.title,
      group: a.group || KIND_GROUP[a.kind] || "",
      // Registries before 1.3 carry no format: every asset there was SVG.
      extra: `${a.description} ${a.tags.join(" ")} ${a.kind} ${a.format || "svg"}`,
      published: true,
    })),
    ...components.map((c) => ({
      id: c.slug,
      name: c.title,
      group: c.group,
      extra: `${c.description} ${c.tags.join(" ")} component`,
      published: true,
    })),
    ...planned.map((i) => ({ id: i.id, name: i.name, group: i.group, extra: i.description })),
  ];
}

/**
 * Concept clusters. Any query token found in a cluster expands to the whole
 * cluster (at a dampened weight). A word may live in several clusters —
 * expansion takes the union. Keep entries lowercase, single tokens.
 */
const CONCEPTS: string[][] = [
  ["login", "signin", "signup", "register", "auth", "authentication", "password", "otp", "sso", "rbac"],
  ["shop", "store", "storefront", "ecommerce", "commerce", "retail", "sell", "selling", "shopping", "boutique", "megastore", "shops"],
  ["marketplace", "multivendor", "vendors", "b2b", "wholesale"],
  ["dashboard", "admin", "panel", "backoffice", "console", "dashboards"],
  ["table", "datatable", "grid", "datagrid", "spreadsheet", "rows", "sortable", "columns"],
  ["calendar", "schedule", "scheduler", "booking", "appointment", "agenda", "reservation"],
  ["date", "datepicker", "time", "range", "picker"],
  ["upload", "dropzone", "file", "files", "attachment", "crop", "image"],
  ["chart", "charts", "graph", "analytics", "metrics", "kpi", "stat", "stats", "bi", "reporting", "sparkline", "gauge"],
  ["landing", "homepage", "hero", "marketing", "website", "site", "web"],
  ["saas", "software", "product", "platform", "tool", "b2b"],
  ["ai", "ml", "llm", "gpt", "chatbot", "agent", "intelligence", "assistant"],
  ["crypto", "bitcoin", "web3", "nft", "token", "defi", "blockchain", "coin", "wallet"],
  ["trading", "exchange", "market", "stocks", "forex", "candlestick", "broker", "invest", "investment"],
  ["finance", "fintech", "bank", "banking", "payment", "payments", "money", "financial"],
  ["invoice", "invoicing", "billing", "accounting", "bookkeeping", "receipt", "erp"],
  ["realestate", "property", "realtor", "housing", "apartment", "listing", "proptech", "architecture", "interior", "construction"],
  ["health", "medical", "doctor", "clinic", "hospital", "dentist", "therapy", "healthcare", "pharmacy", "patient", "veterinary", "vet", "healthtech"],
  ["food", "restaurant", "cafe", "bakery", "menu", "dining", "catering", "grocery", "winery", "brewery"],
  ["delivery", "takeaway", "ordering"],
  ["hotel", "resort", "travel", "tour", "tours", "tourism", "vacation", "hospitality", "rental", "airbnb"],
  ["fitness", "gym", "yoga", "sport", "sports", "workout", "wellness", "spa", "salon", "barbershop", "coach", "coaching"],
  ["school", "education", "course", "courses", "lms", "academy", "university", "bootcamp", "learning", "kindergarten", "daycare", "edtech", "teacher", "gradebook"],
  ["portfolio", "cv", "resume", "vcard", "personal", "showcase", "freelancer"],
  ["blog", "article", "articles", "news", "magazine", "journal", "editorial", "podcast", "publication"],
  ["docs", "documentation", "api", "reference", "changelog", "knowledge", "wiki", "helpcenter"],
  ["developer", "dev", "devtool", "cli", "sdk", "code", "terminal", "opensource", "github"],
  ["email", "mail", "inbox", "newsletter"],
  ["chat", "messaging", "message", "conversation", "thread", "comment", "comments", "bubble"],
  ["hr", "hris", "people", "employee", "employees", "staff", "team", "recruiting", "payroll", "org"],
  ["job", "jobs", "career", "careers", "hiring", "recruitment", "vacancy"],
  ["crm", "sales", "pipeline", "lead", "leads", "customer", "customers", "deal", "deals", "contact", "contacts"],
  ["inventory", "warehouse", "stock", "sku", "pos", "supply", "logistics", "fleet", "shipping", "freight", "shipment", "transport", "tracking"],
  ["project", "kanban", "task", "tasks", "board", "workflow", "gantt", "sprint"],
  ["helpdesk", "support", "ticket", "ticketing", "faq", "help"],
  ["waitlist", "prelaunch", "teaser", "launch", "soon", "countdown"],
  ["select", "dropdown", "combobox", "multiselect", "autocomplete", "suggestions", "tag", "tags", "chips", "options"],
  ["input", "field", "form", "forms", "textbox", "validation"],
  ["wizard", "stepper", "steps", "onboarding", "multistep", "checklist"],
  ["modal", "dialog", "popup", "drawer", "sheet", "overlay", "lightbox", "popover", "tooltip"],
  ["toast", "notification", "notifications", "alert", "snackbar", "feed", "activity"],
  ["skeleton", "loading", "loader", "spinner", "shimmer", "progress"],
  ["empty", "blank", "nodata", "404", "500", "offline", "error", "maintenance"],
  ["editor", "wysiwyg", "richtext", "markdown", "tiptap", "writing", "compose"],
  ["cart", "checkout", "basket", "bag", "order", "orders", "wishlist"],
  ["pricing", "plans", "tiers", "subscription", "comparison", "price"],
  ["charity", "ngo", "nonprofit", "donation", "donate", "fundraising", "church", "political", "environmental", "volunteer"],
  ["wedding", "conference", "event", "events", "festival", "meetup", "summit", "planner"],
  ["car", "auto", "automotive", "dealership", "vehicle", "garage", "repair"],
  ["law", "legal", "lawyer", "attorney", "firm", "legaltech", "insurance", "compliance"],
  ["agency", "consulting", "consultant", "studio", "corporate", "business", "services", "company", "vc", "fund", "coworking"],
  ["security", "cyber", "cybersecurity", "privacy", "shield", "protection"],
  ["iot", "smarthome", "energy", "solar", "renewable", "sensors", "manufacturing", "industrial", "agriculture", "farm"],
  ["icon", "icons", "illustration", "illustrations", "svg", "graphic", "graphics", "art", "blob", "blobs", "background", "backgrounds", "pattern", "asset", "assets", "scene", "spot", "mascot", "decorative", "divider", "avatar", "confetti"],
  ["mobile", "ios", "android", "extension", "browser"],
  // Native app screens. "react native" tokenizes to react + native.
  ["mobile", "ios", "android", "iphone", "phone", "smartphone", "native", "flutter", "reactnative", "screens", "apps"],
  // Not "player": media players (podcast, video) would read as games.
  ["game", "games", "gaming", "gamer", "gamers", "hud", "esports", "arcade", "rpg", "multiplayer", "leaderboard"],
  ["slides", "slide", "deck", "decks", "presentation", "presentations", "pitch", "keynote", "powerpoint", "pptx"],
  // "video" stays out: a video player page is not a motion template.
  ["motion", "animation", "animations", "animated", "reel", "reels", "shorts", "tiktok", "transition", "transitions", "intro", "outro", "kinetic", "composition", "videography"],
  ["sprite", "sprites", "spritesheet", "pixel", "pixelart", "isometric", "3d", "gif", "gifs", "lottie"],
  ["community", "forum", "social", "directory", "dating", "membership"],
  ["photographer", "photography", "artist", "gallery", "music", "band"],
  ["hero", "feature", "features", "testimonial", "testimonials", "cta", "section", "block", "blocks"],
  ["sidebar", "topbar", "navbar", "navigation", "nav", "menu", "breadcrumbs", "footer", "pagination", "tabs", "palette"],
];

/** Index-time enrichment: every doc gets its group's concept words. */
const GROUP_KEYWORDS: Record<string, string> = {
  "marketing/saas": "saas landing software product startup website",
  "marketing/startup-app": "startup launch app landing website waitlist",
  "marketing/agency-services": "agency services business firm professional website",
  "marketing/finance-property": "finance property crypto investment website",
  "marketing/local-health": "local health hospitality education clinic website",
  "marketing/nonprofit-events": "nonprofit charity event community website",
  "marketing/personal-content": "personal portfolio content blog website",
  "marketing/industry": "industry platform business website",
  "marketing/utility": "utility page website",
  "shops/by-industry": "shop store ecommerce storefront retail online",
  "shops/by-page": "shop store ecommerce page retail online",
  "shops/by-structure": "shop store ecommerce catalog retail online",
  "dashboards/horizontal": "dashboard admin app panel saas",
  "dashboards/business-ops": "dashboard admin app panel business operations",
  "dashboards/vertical": "dashboard admin app panel industry",
  "apps/mobile": "mobile app ios android native screens",
  "games/gaming": "game gaming hud interface",
  "slides/decks": "slides deck presentation pitch keynote",
  "motion/reels": "motion animation reels transition video composition",
  "components/inputs": "component input form field ui",
  "components/data": "component data display ui",
  "components/nav": "component navigation ui",
  "components/overlay": "component overlay feedback ui",
  "components/content": "component content block ui",
  "assets/empty-states": "asset svg illustration empty state",
  "assets/scenes": "asset svg illustration scene hero",
  "assets/blobs-bg": "asset svg background pattern blob",
  "assets/spot-vertical": "asset svg illustration spot art",
  "assets/decorative": "asset svg decorative graphic",
  "assets/icons": "asset svg icon icons glyph pictogram ui brand logo social",
  "assets/sprites": "asset sprite sheet frames animation game pixel",
  "assets/isometric": "asset isometric 3d icon render illustration",
  "assets/animated": "asset animated gif loop animation",
};

const tokenize = (s: string): string[] =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((t) => t.length > 1 || /\d/.test(t));

/** token -> union of every cluster containing it */
const conceptIndex = new Map<string, Set<string>>();
for (const cluster of CONCEPTS) {
  for (const word of cluster) {
    let set = conceptIndex.get(word);
    if (!set) conceptIndex.set(word, (set = new Set()));
    for (const w of cluster) if (w !== word) set.add(w);
  }
}

const trigrams = (t: string): Set<string> => {
  const s = `  ${t} `;
  const grams = new Set<string>();
  for (let i = 0; i < s.length - 2; i++) grams.add(s.slice(i, i + 3));
  return grams;
};

const trigramSim = (a: Set<string>, b: Set<string>): number => {
  let inter = 0;
  for (const g of a) if (b.has(g)) inter++;
  return (2 * inter) / (a.size + b.size);
};

interface IndexedDoc {
  id: string;
  /** Score multiplier: PUBLISHED_BOOST for published docs, else 1. */
  boost: number;
  /** token -> field weight (name 4, extra 2, group/keywords 1.5) */
  weights: Map<string, number>;
}

const FIELD_NAME = 4;
const FIELD_EXTRA = 2;
const FIELD_GROUP = 1.5;
const EXPANDED_DAMP = 0.55;
const PREFIX_DAMP = 0.6;
const TYPO_DAMP = 0.45;
/*
 * Published items can be used today, so when a published and a planned item
 * match about equally well the published one should come first. The boost
 * sits between two ratios of the field weights above:
 *   - above 1.1 = FIELD_NAME * EXPANDED_DAMP / FIELD_EXTRA, so a published
 *     item whose tags say the query word ("pharmacy") beats a planned item
 *     whose title only holds a synonym ("Healthtech ... landing page");
 *   - well below 2 = FIELD_NAME / FIELD_EXTRA, so a planned item whose title
 *     is the query ("Pharmacy site") is not buried by a published item that
 *     only mentions it in the description.
 */
const PUBLISHED_BOOST = 1.3;

export function createSearch(docs: SearchDoc[]) {
  const index: IndexedDoc[] = [];
  const docFreq = new Map<string, number>();

  for (const doc of docs) {
    const weights = new Map<string, number>();
    const addField = (text: string, weight: number) => {
      for (const tok of tokenize(text)) {
        if ((weights.get(tok) || 0) < weight) weights.set(tok, weight);
      }
    };
    addField(doc.name, FIELD_NAME);
    if (doc.extra) addField(doc.extra, FIELD_EXTRA);
    addField(doc.group, FIELD_GROUP);
    addField(GROUP_KEYWORDS[doc.group] || "", FIELD_GROUP);

    for (const tok of weights.keys()) {
      docFreq.set(tok, (docFreq.get(tok) || 0) + 1);
    }
    index.push({ id: doc.id, boost: doc.published ? PUBLISHED_BOOST : 1, weights });
  }

  const N = docs.length;
  const idf = (tok: string) => {
    const df = docFreq.get(tok) || 0;
    return df === 0 ? 0 : Math.log(1 + (N - df + 0.5) / (df + 0.5));
  };
  const vocab = [...docFreq.keys()];
  const vocabTrigrams = new Map(vocab.map((v) => [v, trigrams(v)]));

  /** Terms a query token contributes, each with a damp factor. */
  const expand = (qtok: string): Map<string, number> => {
    const terms = new Map<string, number>([[qtok, 1]]);
    for (const w of conceptIndex.get(qtok) || []) {
      if (!terms.has(w)) terms.set(w, EXPANDED_DAMP);
    }
    // Typo tolerance: only when the token itself hits nothing in the vocab.
    if (qtok.length >= 4 && !docFreq.has(qtok)) {
      const qGrams = trigrams(qtok);
      let best: string | null = null;
      let bestSim = 0.5; // minimum similarity to accept a correction
      for (const v of vocab) {
        if (Math.abs(v.length - qtok.length) > 2) continue;
        const sim = trigramSim(qGrams, vocabTrigrams.get(v)!);
        if (sim > bestSim) {
          bestSim = sim;
          best = v;
        }
      }
      if (best) {
        terms.set(best, Math.max(terms.get(best) || 0, TYPO_DAMP));
        for (const w of conceptIndex.get(best) || []) {
          if (!terms.has(w)) terms.set(w, TYPO_DAMP * EXPANDED_DAMP);
        }
      }
    }
    return terms;
  };

  return function search(query: string): SearchResult[] {
    const qtoks = tokenize(query);
    if (!qtoks.length) return [];
    const expansions = qtoks.map(expand);

    const results: SearchResult[] = [];
    for (const doc of index) {
      let score = 0;
      for (let i = 0; i < expansions.length; i++) {
        let tokenBest = 0;
        for (const [term, damp] of expansions[i]) {
          const w = doc.weights.get(term);
          if (w) {
            tokenBest = Math.max(tokenBest, w * damp * idf(term));
          } else if (term.length >= 3) {
            // Prefix match for partial typing ("dashb" -> dashboard).
            for (const [docTok, dw] of doc.weights) {
              if (docTok.startsWith(term)) {
                tokenBest = Math.max(
                  tokenBest,
                  dw * damp * PREFIX_DAMP * idf(docTok)
                );
              }
            }
          }
        }
        score += tokenBest;
      }
      if (score > 0) results.push({ id: doc.id, score: score * doc.boost });
    }
    results.sort((a, b) => b.score - a.score);
    return results;
  };
}
