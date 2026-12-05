import path from "node:path";
import { resolveItem } from "../catalog.js";
import { usageError } from "../errors.js";
import { destinationFor, installItem } from "../install.js";
import { itemJson, notFoundError, plannedError } from "../present.js";
import { sizeLabel } from "../size.js";

/** The spec to read first for each kind, and what to do with the rest. */
const SPEC = { theme: "design.md", component: "component.md", asset: "usage.md" };
const AFTER_SPEC = {
  theme: "index.html is the design itself",
  component: "index.html shows the component in every state",
  asset: "it says how to embed the files",
};

/**
 * What to read next, with what it costs: the reader is usually an agent, and
 * a theme's index.html can be larger than everything else it will read.
 */
function nextStep(item) {
  if (item.kind === "skill") {
    return "Your agent picks the skill up from this folder on its next start. For other agents, run: wishthemes init";
  }
  const spec = item.files.find((f) => f.name === SPEC[item.kind]);
  if (!spec) return "";
  const size = (f) => (sizeLabel(f) ? ` (${sizeLabel(f)})` : "");
  const html = item.files.find((f) => f.name === "index.html");
  const large = html?.bytes > 60_000 ? `; it is ${sizeLabel(html)}, so read it in parts, the :root tokens first` : "";
  return `Read ${spec.name} first${size(spec)}. Then ${AFTER_SPEC[item.kind]}${item.kind === "asset" ? "" : large}.`;
}

export default {
  name: "add",
  summary: "Download a theme, component, asset or skill into your project",
  usage: `wishthemes add <slug> [--dir <path>] [--force] [--json]

Downloads a published item by slug (or by its backlog id, such as T003).
A slug is looked up in themes, then components, then assets, then skills.

  theme      index.html, components.html, design.md  into ./wishthemes/<slug>/
             plus its photo-*.webp files and PHOTOS.md when it has photos
  component  index.html, component.md                into ./wishthemes/<slug>/
  asset      its SVG files and usage.md               into ./wishthemes/<slug>/
  skill      SKILL.md and any extra files             into ./.claude/skills/wishthemes/
             (to set a project up for any agent, use: wishthemes init)

Options:
  --dir <path>   install into exactly this folder instead
  --force, -f    overwrite files that already exist
  --json         print what was written as JSON

Examples:
  wishthemes add inventory-warehouse-admin
  wishthemes add empty-state-404 --dir public/illustrations`,

  async run(ctx, args, opts, env) {
    const [input, extra] = args;
    if (!input) throw usageError("add needs a slug", "Example: wishthemes add inventory-warehouse-admin");
    if (extra) throw usageError(`add takes one slug, got "${input}" and "${extra}"`);

    const published = await ctx.loadPublished();
    let item = resolveItem(input, published);
    if (!item) {
      const planned = await ctx.loadPlanned();
      const plannedItem = resolveItem(input, [], planned);
      if (plannedItem) throw plannedError(plannedItem);
      throw notFoundError(input, [...published, ...planned]);
    }

    const dir = destinationFor(item, opts.dir, env.cwd);
    const written = await installItem(item, dir, {
      force: Boolean(opts.force),
      getBytes: ctx.http.getBytes,
    });

    if (opts.json) {
      ctx.out.json({ ...itemJson(item), dir, written });
      return;
    }
    for (const f of written) ctx.out.line(display(env.cwd, f.path));
    ctx.out.note(`Added ${item.kind} ${item.id}. ${nextStep(item)}`.trim());
    // Photo licences (CC BY in particular) require the credit to travel with the photos.
    if (item.photoCredits) ctx.out.note(`Keep ${item.photoCredits} with the photos: it holds their credits and licences.`);
  },
};

/** Relative paths read better; fall back to absolute when outside cwd. */
function display(cwd, p) {
  const rel = path.relative(cwd, p);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? rel : p;
}
