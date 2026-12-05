import { resolveItem } from "../catalog.js";
import { CliError, EXIT, usageError } from "../errors.js";
import { columns } from "../output.js";
import { itemJson, notFoundError, plannedError } from "../present.js";
import { humanSize, isTextFile, sizeLabel, tokenEstimate } from "../size.js";

/**
 * Largest text file `show <slug> <file>` prints without --force. Every spec
 * (design.md, component.md, usage.md) fits; a theme's index.html (55 KB to
 * 250 KB) does not, on purpose: printing it would spend the reader's context
 * on one command. `add` puts it on disk to be read in parts instead.
 */
export const PRINT_LIMIT_BYTES = 48_000;

export default {
  name: "show",
  aliases: ["info"],
  summary: "An item's card (files, sizes, what to read first), or one of its text files",
  usage: `wishthemes show <slug | backlog-id> [file] [--force] [--json]

Without a file: the item's card. For a published theme, component or asset
that is a short markdown page listing every file with its size, what it is
for and the order to read them in. For a planned item it is its tier and the
link to wish for it.

With a file: prints that one text file to stdout and writes nothing, for
example the spec when you mean to rebuild the design and do not need the
files in the project. Files over ${humanSize(PRINT_LIMIT_BYTES)} are refused unless you pass
--force, because printing them costs more context than reading them in parts
from disk (use add). Images are never printed.

Options:
  --force, -f    print a text file even when it is over the size limit
  --json         the item as JSON, or { id, file, bytes, content } for a file

Examples:
  wishthemes show inventory-warehouse-admin
  wishthemes show inventory-warehouse-admin design.md
  wishthemes show T132 --json`,

  async run(ctx, args, opts) {
    const [input, fileName, extra] = args;
    if (!input) throw usageError("show needs a slug or id", "Example: wishthemes show inventory-warehouse-admin");
    if (extra) throw usageError(`show takes a slug and at most one file, got "${extra}" as well`);

    const published = await ctx.loadPublished();
    const planned = await ctx.loadPlanned();
    const item = resolveItem(input, published) || resolveItem(input, [], planned);
    if (!item) throw notFoundError(input, [...published, ...planned]);

    if (fileName) return printFile(ctx, item, fileName, opts);
    if (opts.json) return ctx.out.json(itemJson(item));
    if (item.card) return printCard(ctx, item);
    printSummary(ctx, item);
  },
};

/**
 * The card is written once, by the site, so the command line and a plain
 * fetch show an agent the same text. A site that cannot serve it (older
 * registry, a dropped connection after the registry came from cache) still
 * gets the summary built from the registry.
 */
async function printCard(ctx, item) {
  let card;
  try {
    card = await ctx.http.getText(item.card);
  } catch (err) {
    ctx.out.warn(`card unavailable (${err.message}); showing the registry entry instead`);
    return printSummary(ctx, item);
  }
  ctx.out.line(card.trimEnd());
}

function printSummary(ctx, item) {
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
    ...item.files.map((f, n) => [n ? "" : "files", [f.name, sizeLabel(f), f.url].filter(Boolean).join("  ")]),
    ["get it", item.status === "published" ? `npx wishthemes add ${item.id}` : undefined],
  ].filter(([, v]) => v !== undefined && v !== "");
  for (const line of columns(rows.map(([k, v]) => [k, String(v)]), [paint.dim])) ctx.out.line(line);
}

async function printFile(ctx, item, fileName, opts) {
  if (item.status !== "published") throw plannedError(item);
  const file = item.files.find((f) => f.name.toLowerCase() === fileName.toLowerCase());
  if (!file) {
    throw new CliError(`${item.id} has no file called "${fileName}"`, {
      hint: `Its files: ${item.files.map((f) => f.name).join(", ")}`,
      exitCode: EXIT.NOT_FOUND,
    });
  }
  if (!isTextFile(file.name)) {
    throw usageError(
      `${file.name} is not a text file, so show does not print it`,
      `Download it with: wishthemes add ${item.id}`
    );
  }
  // Refuse before fetching when the registry says the size; check again after,
  // for registries older than 1.4 that do not.
  if (!opts.force && file.bytes !== undefined) assertPrintable(item, file.name, file.bytes);
  const content = await ctx.http.getText(file.url);
  const bytes = Buffer.byteLength(content);
  if (!opts.force) assertPrintable(item, file.name, bytes);

  if (opts.json) return ctx.out.json({ id: item.id, file: file.name, bytes, content });
  ctx.out.line(content.trimEnd());
}

function assertPrintable(item, name, bytes) {
  if (bytes <= PRINT_LIMIT_BYTES) return;
  throw usageError(
    `${name} is ${humanSize(bytes)} (${tokenEstimate(bytes)}), over the ${humanSize(PRINT_LIMIT_BYTES)} that show prints`,
    `Put it on disk and read it in parts: wishthemes add ${item.id}. Or pass --force to print it anyway.`
  );
}

/** "3 (credits in PHOTOS.md)", or undefined so themes without media show no row. */
function photoLine(item) {
  if (item.photos === undefined) return undefined;
  return item.photoCredits ? `${item.photos} (credits in ${item.photoCredits})` : String(item.photos);
}
