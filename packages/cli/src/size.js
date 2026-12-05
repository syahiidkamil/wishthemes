/*
 * File sizes as a reader's cost. An agent's context is the scarce resource,
 * so the CLI says what a file costs before printing or pointing at it. The
 * website's item cards use the same units and the same estimate
 * (src/lib/itemCard.ts in the site).
 */

/** Extensions an agent reads as text; everything else is binary to `show`. */
const TEXT_EXTENSIONS = new Set(["md", "html", "json", "svg", "txt", "css", "js"]);

export const extensionOf = (name) => String(name).split(".").pop().toLowerCase();
export const isTextFile = (name) => TEXT_EXTENSIONS.has(extensionOf(name));

/** "182 KB" in decimal units; under 1 KB reads as bytes. */
export function humanSize(bytes) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1000) return `${Math.round(bytes / 1000)} KB`;
  return `${bytes} B`;
}

/**
 * Rough reading cost of a text file at four bytes per token. An estimate for
 * deciding whether to read a file whole, never a measurement.
 */
export function tokenEstimate(bytes) {
  const tokens = bytes / 4;
  return tokens < 1000 ? "under 1k tokens" : `about ${Math.round(tokens / 1000)}k tokens`;
}

/** "182 KB, about 46k tokens" for text, "182 KB" for binary, "" when the size is unknown. */
export function sizeLabel(file) {
  if (file.bytes === undefined) return "";
  const size = humanSize(file.bytes);
  return isTextFile(file.name) ? `${size}, ${tokenEstimate(file.bytes)}` : size;
}
