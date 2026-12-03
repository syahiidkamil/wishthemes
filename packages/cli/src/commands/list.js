import { compareItems } from "../catalog.js";
import { usageError } from "../errors.js";
import { columns } from "../output.js";
import { itemJson, itemRows } from "../present.js";
import { statusFilter } from "./filters.js";

/** Kind words that list accepts in place of a group. */
const KINDS = { theme: "theme", themes: "theme", asset: "asset", assets: "asset", skill: "skill",
  skills: "skill", component: "component", components: "component" };

export default {
  name: "list",
  aliases: ["ls"],
  summary: "Browse the catalog tree, or every item in one group",
  usage: `wish-themes list [group] [--published | --planned] [--json]

Without a group: every group with its published and planned counts.
With a group: its items. A group is a path prefix such as "marketing" or
"dashboards/business-ops", or a kind: themes, assets, skills, components.

Options:
  --published    only items you can add today
  --planned      only items on the roadmap
  --json         machine-readable output

Examples:
  wish-themes list
  wish-themes list dashboards
  wish-themes list assets --published`,

  async run(ctx, args, opts) {
    const keep = statusFilter(opts);
    const all = [...(await ctx.loadPublished()), ...(await ctx.loadPlanned())];
    const [group] = args;
    if (!group) return printTree(ctx, all.filter(keep), opts);

    const key = group.toLowerCase().replace(/\/+$/, "");
    const kind = KINDS[key];
    const inGroup = all.filter((i) =>
      kind ? i.kind === kind : i.group === key || i.group.startsWith(`${key}/`)
    );
    const items = inGroup.filter(keep).sort(compareItems);

    // A real group that the status filter empties is "nothing yet", not a typo.
    if (!inGroup.length && !kind) {
      const tops = [...new Set(all.map((i) => i.group.split("/")[0]))].sort();
      throw usageError(`no group called "${group}"`, `Groups: ${tops.join(", ")}. Or a kind: themes, assets, skills.`);
    }
    if (opts.json) {
      ctx.out.json({ group: key, total: items.length, items: items.map((i) => itemJson(i)) });
      return;
    }
    if (!items.length) {
      ctx.out.note(`Nothing in "${group}" yet.`);
      return;
    }
    for (const line of itemRows(items, ctx.out.paint)) ctx.out.line(line);
    ctx.out.note(`${items.length} item(s). Next: wish-themes info <id>, or wish-themes add <id>`);
  },
};

function printTree(ctx, items, opts) {
  const counts = new Map();
  for (const i of items) {
    const c = counts.get(i.group) ?? { group: i.group, published: 0, planned: 0 };
    c[i.status] += 1;
    counts.set(i.group, c);
  }
  const groups = [...counts.values()].sort((a, b) => a.group.localeCompare(b.group));
  if (opts.json) {
    ctx.out.json({ groups });
    return;
  }
  const rows = groups.map((g) => [g.group, `${g.published} published`, `${g.planned} planned`]);
  for (const line of columns(rows, [ctx.out.paint.bold])) ctx.out.line(line);
  ctx.out.note("Next: wish-themes list <group>, for example wish-themes list dashboards");
}
