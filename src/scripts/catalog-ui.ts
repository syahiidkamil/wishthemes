// Eager code is dependency-free and tiny: tab/chip/show-more filtering.
// The search engine (synonyms + BM25 + typo tolerance) lives in a separate
// chunk that loads on first interaction with the search box.
const LIMIT = 9; // 3×3 before "Show all"
const grid = document.getElementById("cat-grid");
const emptyEl = document.getElementById("cat-empty");
const countEl = document.getElementById("cat-count");
const moreLink = document.getElementById("cat-more") as HTMLAnchorElement | null;
const searchInput = document.getElementById(
  "cat-search"
) as HTMLInputElement | null;
const tabs = Array.from(
  document.querySelectorAll<HTMLButtonElement>(".cat-tabs .chip")
);
const groupRows = Array.from(
  document.querySelectorAll<HTMLElement>(".cat-groups")
);

if (grid) {
  const items = Array.from(grid.querySelectorAll<HTMLElement>(".cat-item"));

  let tab = "all";
  let bucket = "all";
  // The standalone /catalog page shows everything; the landing section
  // collapses to LIMIT and links to /catalog for the rest.
  const showAll = grid.dataset.showAll === "true";
  const published: Record<string, number> = JSON.parse(moreLink?.dataset.published || "{}");
  /** id -> rank when a query is active, else null */
  let ranks: Map<string, number> | null = null;

  type SearchFn = (q: string) => { id: string; score: number }[];
  let searchFn: SearchFn | null = null;
  let searchLoading: Promise<SearchFn> | null = null;

  function loadSearch(): Promise<SearchFn> {
    if (searchFn) return Promise.resolve(searchFn);
    searchLoading ??= import("./catalog-search").then((mod) => {
      const dataEl = document.getElementById("cat-search-data");
      const docs = JSON.parse(dataEl?.textContent || "[]");
      searchFn = mod.createSearch(docs);
      return searchFn;
    });
    return searchLoading;
  }

  function apply() {
    const visible = items.filter((el) => {
      if (tab !== "all" && el.dataset.type !== tab) return false;
      if (bucket !== "all" && el.dataset.bucket !== bucket) return false;
      if (ranks && !ranks.has(el.dataset.id || "")) return false;
      return true;
    });

    // A live query shows every match ranked by relevance; landing browse
    // mode collapses to LIMIT and defers the rest to /catalog.
    const shown = ranks || showAll ? visible : landingSlice(visible);
    const shownSet = new Set(shown);
    items.forEach((el) => {
      const isShown = shownSet.has(el);
      el.style.display = isShown ? "" : "none";
      el.style.order = isShown && ranks ? String(ranks.get(el.dataset.id!)) : "";
    });

    if (emptyEl) emptyEl.hidden = visible.length !== 0;
    if (countEl) {
      // The untouched landing grid leaves the count to the "See all N ready
      // today" link: "of 277" counts planned placeholders and read as a
      // contradiction next to it. A search or filter brings the count back.
      const landingBrowse = !showAll && !ranks && tab === "all" && bucket === "all";
      countEl.textContent = visible.length && !landingBrowse
        ? `showing ${shown.length} of ${visible.length}`
        : "";
    }
    if (moreLink) {
      // The label counts what is published (the build's own numbers), not the
      // planned placeholders, and the link opens the same tab in /catalog.
      const ready = published[tab] ?? 0;
      moreLink.hidden = shown.length >= visible.length;
      moreLink.textContent =
        ready > 1 ? `See all ${ready} ready today` : ready === 1 ? "See the 1 ready today" : "See the full catalog";
      moreLink.href = tab === "all" ? "/catalog" : `/catalog?tab=${encodeURIComponent(tab)}`;
    }
  }

  /**
   * The landing's first LIMIT cards. Unfiltered, that is the mix the build
   * picked (data-home: themes, assets and a component), topped up in grid
   * order if it is short; on a tab or group, simply the first LIMIT.
   */
  function landingSlice(visible: HTMLElement[]): HTMLElement[] {
    if (tab !== "all" || bucket !== "all") return visible.slice(0, LIMIT);
    const picks = visible.filter((el) => el.dataset.home !== undefined);
    const fill = visible.filter((el) => el.dataset.home === undefined);
    return [...picks, ...fill].slice(0, LIMIT);
  }

  function setGroupRow() {
    groupRows.forEach((row) => {
      row.hidden = row.dataset.for !== tab;
      row.querySelectorAll(".chip").forEach((c, i) => {
        c.classList.toggle("active", i === 0);
      });
    });
  }

  tabs.forEach((t) =>
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      tab = t.dataset.tab || "all";
      bucket = "all";
      setGroupRow();
      apply();
    })
  );

  groupRows.forEach((row) =>
    row.addEventListener("click", (e) => {
      const chip = (e.target as HTMLElement).closest<HTMLButtonElement>(
        ".chip"
      );
      if (!chip) return;
      row.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      bucket = chip.dataset.bucket || "all";
      apply();
    })
  );

  // Deep links: /catalog?category=admin preselects the Web (theme) tab and
  // that theme group, so a preview breadcrumb can jump straight to it;
  // /catalog?tab=asset (optionally &bucket=scenes) opens any tab directly.
  const liveBucket: Record<string, string> = JSON.parse(
    grid.dataset.liveBucket || "{}"
  );
  const params = new URLSearchParams(location.search);
  const deepCat = params.get("category");
  const deepTab = deepCat && liveBucket[deepCat] ? "theme" : params.get("tab");
  const deepBucket = deepCat ? liveBucket[deepCat] : params.get("bucket");
  if (deepTab && tabs.some((x) => x.dataset.tab === deepTab)) {
    tab = deepTab;
    tabs.forEach((x) => x.classList.toggle("active", x.dataset.tab === tab));
    setGroupRow();
    const row = groupRows.find((r) => r.dataset.for === tab);
    const chips = Array.from(row?.querySelectorAll<HTMLElement>(".chip") || []);
    if (deepBucket && chips.some((c) => c.dataset.bucket === deepBucket)) {
      bucket = deepBucket;
      chips.forEach((c) => c.classList.toggle("active", c.dataset.bucket === bucket));
    }
  }

  // Prewarm the search chunk as soon as the user shows intent.
  searchInput?.addEventListener("focus", () => void loadSearch(), {
    passive: true,
  });

  let pending = 0;
  searchInput?.addEventListener("input", async () => {
    const q = searchInput.value.trim();
    const ticket = ++pending;
    if (!q) {
      ranks = null;
      apply();
      return;
    }
    const fn = await loadSearch();
    if (ticket !== pending) return; // a newer keystroke superseded this one
    ranks = new Map(fn(q).map((r, i) => [r.id, i]));
    apply();
  });

  apply();
}
