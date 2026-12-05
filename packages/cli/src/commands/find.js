import { usageError } from "../errors.js";
import { itemJson, itemRows } from "../present.js";
import { searchItems } from "../search.js";
import { statusFilter } from "./filters.js";

const DEFAULT_LIMIT = 10;

export default {
  name: "find",
  aliases: ["search"],
  summary: "Find the design that fits a need, published or planned",
  usage: `wishthemes find <what you need> [--limit <n>] [--published | --planned] [--json]

Ranks published and planned items with the same search the website uses
(synonyms, field weighting, typo tolerance). Each match is one line (status,
id, kind, title, group, tier) with its description under it. Planned items
can be wished for, not added.

Options:
  --limit <n>    show at most n results (default ${DEFAULT_LIMIT}, 0 for all)
  --published    only items you can add today
  --planned      only items on the roadmap
  --json         machine-readable results with scores and descriptions
  --no-cache     skip the local cache and fetch fresh data

Examples:
  wishthemes find "crm dashboard"
  wishthemes find login --published
  wishthemes find "empty state" --json`,

  async run(ctx, args, opts) {
    const query = args.join(" ").trim();
    if (!query) throw usageError("find needs a query", 'Example: wishthemes find "pricing page"');
    const limit = parseLimit(opts.limit);

    // Rank over the full catalog, then filter, so scores match the website.
    const all = [...(await ctx.loadPublished()), ...(await ctx.loadPlanned())];
    const keep = statusFilter(opts);
    const matches = searchItems(all, query).filter((r) => keep(r.item));
    const shown = limit ? matches.slice(0, limit) : matches;

    if (opts.json) {
      ctx.out.json({
        query,
        total: matches.length,
        results: shown.map((r) => itemJson(r.item, { score: round(r.score) })),
      });
      return;
    }
    if (!shown.length) {
      ctx.out.note(`No matches for "${query}". Wish for it: wishthemes wish "${query}"`);
      return;
    }
    // The description under each row is what lets a reader choose without a
    // second command per candidate.
    const rows = itemRows(shown.map((r) => r.item), ctx.out.paint);
    shown.forEach((r, i) => {
      ctx.out.line(rows[i]);
      if (r.item.description) ctx.out.line(`    ${ctx.out.paint.dim(r.item.description)}`);
    });
    const more = matches.length > shown.length ? ` (${matches.length - shown.length} more: --limit 0)` : "";
    ctx.out.note(
      `${shown.length} of ${matches.length}${more}. Next: wishthemes show <id> for its files and their sizes, then wishthemes add <id>`
    );
  },
};

function parseLimit(raw) {
  if (raw === undefined) return DEFAULT_LIMIT;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0) throw usageError(`--limit must be a whole number, got "${raw}"`);
  return n;
}

const round = (n) => Math.round(n * 1000) / 1000;
