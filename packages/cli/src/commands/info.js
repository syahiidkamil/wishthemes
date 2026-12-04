import { resolveItem } from "../catalog.js";
import { usageError } from "../errors.js";
import { columns } from "../output.js";
import { itemJson, notFoundError } from "../present.js";

export default {
  name: "info",
  summary: "Show one item: status, tags, files and links",
  usage: `wish-themes info <slug | backlog-id> [--json]

Shows a published theme, component, asset or skill (files and links) or a planned
item (tier and the link to wish for it).

Examples:
  wish-themes info inventory-warehouse-admin
  wish-themes info T132 --json`,

  async run(ctx, args, opts) {
    const [input] = args;
    if (!input) throw usageError("info needs a slug or id", "Example: wish-themes info inventory-warehouse-admin");

    const published = await ctx.loadPublished();
    const planned = await ctx.loadPlanned();
    const item = resolveItem(input, published) || resolveItem(input, [], planned);
    if (!item) throw notFoundError(input, [...published, ...planned]);

    if (opts.json) {
      ctx.out.json(itemJson(item));
      return;
    }
    const { paint } = ctx.out;
    const rows = [
      ["id", item.id],
      ["title", item.title],
      ["status", item.status],
      ["kind", item.assetKind ? `${item.kind} (${item.assetKind})` : item.kind],
      ["format", item.assetFormat],
      ["group", item.group],
      ["category", item.category],
      ["tier", item.tier],
      ["backlog id", item.backlogId],
      ["tags", item.tags.join(", ")],
      ["description", item.description],
      ["page", item.page],
      ["preview", item.preview],
      ["wish", item.wishUrl],
      ["photos", photoLine(item)],
      ...item.files.map((f, n) => [n ? "" : "files", `${f.name}  ${f.url}`]),
      ["install", item.status === "published" ? `npx wish-themes add ${item.id}` : undefined],
    ].filter(([, v]) => v !== undefined && v !== "");
    for (const line of columns(rows.map(([k, v]) => [k, String(v)]), [paint.dim])) ctx.out.line(line);
  },
};

/** "3 (credits in PHOTOS.md)", or undefined so themes without media show no row. */
function photoLine(item) {
  if (item.photos === undefined) return undefined;
  return item.photoCredits ? `${item.photos} (credits in ${item.photoCredits})` : String(item.photos);
}
