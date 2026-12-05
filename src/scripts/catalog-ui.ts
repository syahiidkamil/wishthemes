// Eager code is dependency-free and tiny: view/tab/chip/show-more filtering.
// The search engine (synonyms + BM25 + typo tolerance) lives in a separate
// chunk that loads on first interaction with the search box.
const LIMIT = 9; // 3×3 before "Show all"
// One column on a phone: nine cards were 4,400px of catalog before anything
// else on the landing. Six there, keeping one asset and one component in the mix.
const PHONE = matchMedia("(max-width: 620px)");
const PHONE_LIMIT = 6;
// /catalog shows this many cards, then a "Show more" button adds the next
// page. All 244 planned cards at once made a 92,000px page on a phone.
const PAGE = 24;
const grid = document.getElementById("cat-grid");
const emptyEl = document.getElementById("cat-empty");
const countEl = document.getElementById("cat-count");
const altEl = document.getElementById("cat-alt");
const altText = altEl?.querySelector<HTMLElement>(".cat-alt-text") ?? null;
const altBtn = altEl?.querySelector<HTMLButtonElement>(".cat-alt-btn") ?? null;
const moreLink = document.getElementById("cat-more") as HTMLAnchorElement | null;
const nextBtn = document.getElementById("cat-next") as HTMLButtonElement | null;
const searchInput = document.getElementById(
  "cat-search"
) as HTMLInputElement | null;
const tabs = Array.from(
  document.querySelectorAll<HTMLButtonElement>(".cat-tabs .chip")
);
const viewGroup = document.querySelector<HTMLElement>(".cat-view");
const viewBtns = Array.from(
  document.querySelectorAll<HTMLButtonElement>(".cat-view button")
);
const groupRows = Array.from(
  document.querySelectorAll<HTMLElement>(".cat-groups")
);

/** Which shelf the grid shows: what ships today, or the planned backlog. */
type View = "ready" | "planned";
const NOUN: Record<string, [string, string]> = {
  theme: ["theme", "themes"],
  component: ["component", "components"],
  asset: ["asset", "assets"],
  tips: ["tip", "tips"],
  all: ["item", "items"],
};

/**
 * Tips (design articles, data-type="tips") are not items and have no planned
 * shelf. They show on the Tips tab in either view, with the Ready / Planned
 * switch hidden, and on All only as search matches in the ready view; the
 * landing's browse mix and the planned shelf never hold them.
 */
const TIPS = "tips";

if (grid) {
  const items = Array.from(grid.querySelectorAll<HTMLElement>(".cat-item"));

  // The catalog opens on ready items; planned placeholders are one click
  // (or ?view=planned) away instead of a 38,000px tail under the real work.
  let view: View = "ready";
  let tab = "all";
  let bucket = "all";
  // The standalone /catalog page shows everything; the landing section
  // collapses to LIMIT and links to /catalog for the rest.
  const showAll = grid.dataset.showAll === "true";
  /** id -> rank when a query is active, else null */
  let ranks: Map<string, number> | null = null;
  /** How many cards /catalog shows; grows by PAGE, resets when the filter changes. */
  let pageSize = PAGE;

  type SearchFn = (q: string) => { id: string; score: number }[];
  let searchFn: SearchFn | null = null;
  let searchLoading: Promise<SearchFn> | null = null;

  /**
   * Two indexes. Items rank in an index of exactly the documents the CLI
   * ranks, so the site and `wishthemes find` agree. Tips rank in an index of
   * those documents plus the tips, which gives their scores the same word
   * weights as the items' (an index of a handful of tips alone would rate
   * every word as common), and only its tip results are kept.
   */
  function loadSearch(): Promise<SearchFn> {
    if (searchFn) return Promise.resolve(searchFn);
    searchLoading ??= import("./catalog-search").then((mod) => {
      const docsOf = (id: string) => JSON.parse(document.getElementById(id)?.textContent || "[]");
      const itemDocs = docsOf("cat-search-data");
      const tipDocs = docsOf("cat-tip-search-data");
      const items = mod.createSearch(itemDocs);
      const withTips = tipDocs.length ? mod.createSearch([...itemDocs, ...tipDocs]) : null;
      const tipIds = new Set(tipDocs.map((d: { id: string }) => d.id));
      const fn: SearchFn = (q) =>
        withTips
          ? [...items(q), ...withTips(q).filter((r) => tipIds.has(r.id))].sort((a, b) => b.score - a.score)
          : items(q);
      searchFn = fn;
      return fn;
    });
    return searchLoading;
  }

  const other = (v: View): View => (v === "ready" ? "planned" : "ready");

  /** Build-time count for a tab in a view (data-ready / data-planned). */
  function tabCount(id: string, v: View): number {
    const btn = tabs.find((t) => t.dataset.tab === id);
    return Number(btn?.dataset[v] ?? 0);
  }

  function passes(el: HTMLElement, v: View): boolean {
    if (el.dataset.type === TIPS) {
      if (tab !== TIPS && !(tab === "all" && ranks && v === "ready")) return false;
    } else if (el.classList.contains("live") !== (v === "ready")) return false;
    if (tab !== "all" && el.dataset.type !== tab) return false;
    if (bucket !== "all" && el.dataset.bucket !== bucket) return false;
    if (ranks && !ranks.has(el.dataset.id || "")) return false;
    return true;
  }

  function apply() {
    const visible = items.filter((el) => passes(el, view));
    // The Tips tab has one shelf: there is no other view to offer.
    const otherCount = tab === TIPS ? 0 : items.filter((el) => passes(el, other(view))).length;

    // A live query shows every match ranked by relevance; landing browse
    // mode collapses to LIMIT and defers the rest to /catalog.
    let shown = ranks || showAll ? visible : landingSlice(visible);
    if (showAll && shown.length > pageSize) {
      // Best matches first, so the first page of a search holds them.
      const r = ranks;
      const ordered = r
        ? [...shown].sort((a, b) => (r.get(a.dataset.id!) ?? 0) - (r.get(b.dataset.id!) ?? 0))
        : shown;
      shown = ordered.slice(0, pageSize);
    }
    const shownSet = new Set(shown);
    items.forEach((el) => {
      const isShown = shownSet.has(el);
      el.style.display = isShown ? "" : "none";
      el.style.order = isShown && ranks ? String(ranks.get(el.dataset.id!)) : "";
    });

    renderAlt(visible.length, otherCount);
    if (emptyEl) emptyEl.hidden = visible.length !== 0 || otherCount !== 0;
    if (countEl) {
      // The untouched landing grid leaves the count to the "See all" link,
      // which already says how many there are. A search or filter brings the
      // count back.
      const landingBrowse = !showAll && !ranks && tab === "all" && bucket === "all";
      countEl.textContent = visible.length && !landingBrowse
        ? `showing ${shown.length} of ${visible.length}`
        : "";
    }
    if (moreLink) {
      // The label counts the build's own numbers for this tab and view, and
      // the link opens the same tab and view in /catalog.
      const n = tabCount(tab, view);
      moreLink.hidden = shown.length >= visible.length;
      moreLink.textContent =
        tab === TIPS
          ? `See all ${n} tips`
          : view === "planned"
          ? `See all ${n} planned`
          : n > 1 ? `See all ${n} ready today` : n === 1 ? "See the 1 ready today" : "See the full catalog";
      const q = new URLSearchParams();
      if (tab !== "all") q.set("tab", tab);
      if (view === "planned" && tab !== TIPS) q.set("view", "planned");
      moreLink.href = `/catalog${q.toString() ? `?${q}` : ""}`;
    }
    if (nextBtn) {
      const left = visible.length - shown.length;
      nextBtn.hidden = left <= 0;
      nextBtn.textContent = `Show ${Math.min(PAGE, left)} more`;
    }
    updateCounts();
  }

  nextBtn?.addEventListener("click", () => {
    pageSize += PAGE;
    apply();
  });

  /**
   * When the other shelf has matches, say so and offer it: as the empty state
   * when this view has nothing, as a quiet line when a query matches both.
   */
  function renderAlt(here: number, there: number) {
    if (!altEl || !altText || !altBtn) return;
    const show = there > 0 && (here === 0 || ranks !== null);
    altEl.hidden = !show;
    if (!show) return;
    const [one, many] = NOUN[tab] ?? NOUN.all;
    const noun = there === 1 ? one : many;
    const alt = other(view);
    const q = searchInput?.value.trim() ?? "";
    let text: string;
    if (here > 0) {
      text = `${there} ${alt} ${noun} also ${there === 1 ? "matches" : "match"}.`;
    } else if (ranks) {
      text = view === "ready"
        ? `Nothing ready matches “${q}” yet, but ${there} planned ${noun} ${there === 1 ? "does" : "do"}.`
        : `Nothing planned matches “${q}”, but ${there} ready ${noun} ${there === 1 ? "does" : "do"}.`;
    } else {
      text = view === "ready"
        ? `Nothing here is ready yet, but ${there} ${noun} ${there === 1 ? "is" : "are"} planned.`
        : `Nothing here is planned. ${there} ${noun} ${there === 1 ? "is" : "are"} ready.`;
    }
    altEl.classList.toggle("is-empty", here === 0);
    altText.textContent = text;
    altBtn.textContent = `Show ${alt} (${there})`;
    altBtn.dataset.view = alt;
  }

  /** Tab chips count the current view; the view switch counts the current tab. */
  function updateCounts() {
    if (viewGroup) viewGroup.hidden = tab === TIPS;
    tabs.forEach((t) => {
      const n = t.querySelector(".n");
      if (n) n.textContent = String(tabCount(t.dataset.tab || "all", view));
    });
    viewBtns.forEach((b) => {
      const v = b.dataset.view as View;
      const n = b.querySelector(".n");
      if (n) n.textContent = String(tabCount(tab, v));
      b.setAttribute("aria-pressed", String(v === view));
    });
  }

  /**
   * The landing's first LIMIT cards. Unfiltered and ready, that is the mix
   * the build picked (data-home: themes, assets and a component), topped up
   * in grid order if it is short; otherwise simply the first LIMIT.
   */
  function landingSlice(visible: HTMLElement[]): HTMLElement[] {
    const limit = PHONE.matches ? PHONE_LIMIT : LIMIT;
    if (tab !== "all" || bucket !== "all") return visible.slice(0, limit);
    const picks = visible.filter((el) => el.dataset.home !== undefined);
    const fill = visible.filter((el) => el.dataset.home === undefined);
    const ordered = [...picks, ...fill];
    return PHONE.matches ? phoneMix(ordered) : ordered.slice(0, limit);
  }

  /** The first PHONE_LIMIT cards with at most one asset and one component. */
  function phoneMix(ordered: HTMLElement[]): HTMLElement[] {
    const kindOf = (el: HTMLElement) =>
      el.dataset.type === "asset" || el.dataset.type === "component" ? el.dataset.type : "theme";
    const quota: Record<string, number> = { theme: PHONE_LIMIT - 2, asset: 1, component: 1 };
    const chosen = ordered.filter((el) => quota[kindOf(el)]-- > 0);
    // Top up in order when a kind has fewer items than its share.
    const rest = ordered.filter((el) => !chosen.includes(el));
    return [...chosen, ...rest].slice(0, PHONE_LIMIT);
  }
  // Rotating a phone or resizing across the breakpoint changes the count.
  PHONE.addEventListener("change", () => apply());

  function setGroupRow() {
    groupRows.forEach((row) => {
      row.hidden = row.dataset.for !== tab;
      row.querySelectorAll(".chip").forEach((c, i) => {
        c.classList.toggle("active", i === 0);
      });
    });
  }

  /**
   * Mirror the view, tab and group into the URL (replaceState, no history
   * entry, no storage), so a copied link reopens the same shelf. Other
   * parameters are kept; `category` is folded into tab and bucket.
   */
  function syncUrl() {
    const p = new URLSearchParams(location.search);
    ["category", "tab", "bucket", "view"].forEach((k) => p.delete(k));
    if (tab !== "all") p.set("tab", tab);
    if (bucket !== "all") p.set("bucket", bucket);
    if (view === "planned" && tab !== TIPS) p.set("view", "planned");
    const qs = p.toString();
    history.replaceState(history.state, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
  }

  function setView(v: View) {
    view = v;
    pageSize = PAGE;
    apply();
    syncUrl();
  }

  viewBtns.forEach((b) =>
    b.addEventListener("click", () => setView(b.dataset.view as View))
  );

  altBtn?.addEventListener("click", () => {
    setView((altBtn.dataset.view as View) || "planned");
    // The button that was clicked may now be hidden; keep focus on the switch.
    viewBtns.find((b) => b.dataset.view === view)?.focus();
  });

  tabs.forEach((t) =>
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      tab = t.dataset.tab || "all";
      bucket = "all";
      pageSize = PAGE;
      setGroupRow();
      apply();
      syncUrl();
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
      pageSize = PAGE;
      apply();
      syncUrl();
    })
  );

  // Deep links: /catalog?category=admin preselects the Web (theme) tab and
  // that theme group, so a preview breadcrumb can jump straight to it;
  // /catalog?tab=asset (optionally &bucket=scenes) opens any tab directly,
  // and &view=planned opens the planned shelf.
  const liveBucket: Record<string, string> = JSON.parse(
    grid.dataset.liveBucket || "{}"
  );
  const params = new URLSearchParams(location.search);
  if (params.get("view") === "planned") view = "planned";
  const deepCat = params.get("category");
  // Slides and motion are tabs of their own: their bucket names the tab, and
  // there is no chip row to preselect.
  const catBucket = deepCat ? liveBucket[deepCat] : undefined;
  const ownTab = catBucket && tabs.some((x) => x.dataset.tab === catBucket);
  const deepTab = catBucket ? (ownTab ? catBucket : "theme") : params.get("tab");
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
    pageSize = PAGE;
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
