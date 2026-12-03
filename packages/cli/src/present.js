import { CliError, EXIT } from "./errors.js";
import { columns } from "./output.js";
import { searchItems } from "./search.js";

/** The public JSON shape of an item: no raw registry data, no undefined keys. */
export function itemJson(item, extra = {}) {
  const { raw, ...rest } = item;
  return JSON.parse(JSON.stringify({ ...rest, ...extra }));
}

/**
 * One line per item: status, id, kind, title, group, tier. Stable column
 * order so `cut`, `awk` and agents can rely on it.
 */
export function itemRows(items, paint) {
  const rows = items.map((i) => [
    i.status,
    i.id,
    i.kind,
    i.title,
    i.group,
    i.tier !== undefined ? `tier ${i.tier}` : "",
  ]);
  const status = (s) => (s.trim() === "published" ? paint.green(s) : paint.yellow(s));
  return columns(rows, [status, paint.bold, paint.dim, null, paint.dim, paint.dim]);
}

/**
 * Not-found error with "did you mean" suggestions from the same search the
 * user would get, so a typo in a slug still lands somewhere useful.
 */
export function notFoundError(input, items) {
  const guesses = searchItems(items, input)
    .slice(0, 3)
    .map((r) => r.item.id);
  return new CliError(`no theme, component, asset or skill called "${input}"`, {
    hint: guesses.length
      ? `Did you mean ${guesses.join(", ")}? Or: wish-themes search "${input}"`
      : `Try: wish-themes search "${input}"`,
    exitCode: EXIT.NOT_FOUND,
  });
}

/** A planned item cannot be installed yet; point at the wish form instead. */
export function plannedError(item) {
  return new CliError(`${item.id} "${item.title}" is planned, not published yet`, {
    hint: `Wish for it (upvotes decide what ships next): ${item.wishUrl}`,
    exitCode: EXIT.PLANNED,
  });
}
