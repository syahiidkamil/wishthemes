// GENERATED FILE, do not edit.
// Source: src/scripts/catalog-search.ts (the website's search module).
// Regenerate: npm run build:search (in packages/cli).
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
 * never be referenced from eagerly-executed code.
 */

                            
             
               
                
                                                      
                 
 

                               
             
                
 

/**
 * Concept clusters. Any query token found in a cluster expands to the whole
 * cluster (at a dampened weight). A word may live in several clusters —
 * expansion takes the union. Keep entries lowercase, single tokens.
 */
const CONCEPTS             = [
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
  ["community", "forum", "social", "directory", "dating", "membership"],
  ["photographer", "photography", "artist", "gallery", "music", "band", "gaming", "esports"],
  ["hero", "feature", "features", "testimonial", "testimonials", "cta", "section", "block", "blocks"],
  ["sidebar", "topbar", "navbar", "navigation", "nav", "menu", "breadcrumbs", "footer", "pagination", "tabs", "palette"],
];

/** Index-time enrichment: every doc gets its group's concept words. */
const GROUP_KEYWORDS                         = {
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
};

const tokenize = (s        )           =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((t) => t.length > 1 || /\d/.test(t));

/** token -> union of every cluster containing it */
const conceptIndex = new Map                     ();
for (const cluster of CONCEPTS) {
  for (const word of cluster) {
    let set = conceptIndex.get(word);
    if (!set) conceptIndex.set(word, (set = new Set()));
    for (const w of cluster) if (w !== word) set.add(w);
  }
}

const trigrams = (t        )              => {
  const s = `  ${t} `;
  const grams = new Set        ();
  for (let i = 0; i < s.length - 2; i++) grams.add(s.slice(i, i + 3));
  return grams;
};

const trigramSim = (a             , b             )         => {
  let inter = 0;
  for (const g of a) if (b.has(g)) inter++;
  return (2 * inter) / (a.size + b.size);
};

                      
             
                                                                    
                               
 

const FIELD_NAME = 4;
const FIELD_EXTRA = 2;
const FIELD_GROUP = 1.5;
const EXPANDED_DAMP = 0.55;
const PREFIX_DAMP = 0.6;
const TYPO_DAMP = 0.45;

export function createSearch(docs             ) {
  const index               = [];
  const docFreq = new Map                ();

  for (const doc of docs) {
    const weights = new Map                ();
    const addField = (text        , weight        ) => {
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
    index.push({ id: doc.id, weights });
  }

  const N = docs.length;
  const idf = (tok        ) => {
    const df = docFreq.get(tok) || 0;
    return df === 0 ? 0 : Math.log(1 + (N - df + 0.5) / (df + 0.5));
  };
  const vocab = [...docFreq.keys()];
  const vocabTrigrams = new Map(vocab.map((v) => [v, trigrams(v)]));

  /** Terms a query token contributes, each with a damp factor. */
  const expand = (qtok        )                      => {
    const terms = new Map                ([[qtok, 1]]);
    for (const w of conceptIndex.get(qtok) || []) {
      if (!terms.has(w)) terms.set(w, EXPANDED_DAMP);
    }
    // Typo tolerance: only when the token itself hits nothing in the vocab.
    if (qtok.length >= 4 && !docFreq.has(qtok)) {
      const qGrams = trigrams(qtok);
      let best                = null;
      let bestSim = 0.5; // minimum similarity to accept a correction
      for (const v of vocab) {
        if (Math.abs(v.length - qtok.length) > 2) continue;
        const sim = trigramSim(qGrams, vocabTrigrams.get(v) );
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

  return function search(query        )                 {
    const qtoks = tokenize(query);
    if (!qtoks.length) return [];
    const expansions = qtoks.map(expand);

    const results                 = [];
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
      if (score > 0) results.push({ id: doc.id, score });
    }
    results.sort((a, b) => b.score - a.score);
    return results;
  };
}
