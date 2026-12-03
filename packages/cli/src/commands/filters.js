import { usageError } from "../errors.js";

/** --published / --planned as an item predicate; both together is a mistake. */
export function statusFilter(opts) {
  if (opts.published && opts.planned) {
    throw usageError("--published and --planned exclude each other; pass one or neither");
  }
  if (opts.published) return (i) => i.status === "published";
  if (opts.planned) return (i) => i.status === "planned";
  return () => true;
}
