/**
 * Output helpers. Colour only when the stream is a terminal and NO_COLOR is
 * unset (https://no-color.org), so piped output and agents get plain text.
 *
 * @param {{ stdout: NodeJS.WriteStream, stderr: NodeJS.WriteStream,
 *   env: Record<string, string | undefined> }} io
 */
export function createOutput({ stdout, stderr, env }) {
  const noColor = Boolean(env.NO_COLOR);
  const paint = makePaint(Boolean(stdout.isTTY) && !noColor);
  const paintErr = makePaint(Boolean(stderr.isTTY) && !noColor);

  return {
    paint,
    isTTY: Boolean(stdout.isTTY),
    /** One line of results to stdout. */
    line: (text = "") => stdout.write(`${text}\n`),
    json: (value) => stdout.write(`${JSON.stringify(value, null, 2)}\n`),
    /** Hints and warnings go to stderr so stdout stays parseable. */
    note: (text) => stderr.write(`${paintErr.dim(text)}\n`),
    warn: (text) => stderr.write(`${paintErr.yellow("warning:")} ${text}\n`),
    error: (message, hint) => {
      stderr.write(`${paintErr.red("error:")} ${message}\n`);
      if (hint) stderr.write(`  ${paintErr.dim(`hint: ${hint}`)}\n`);
    },
  };
}

function makePaint(enabled) {
  const wrap = (open, close) => (s) => (enabled ? `\x1b[${open}m${s}\x1b[${close}m` : String(s));
  return {
    bold: wrap(1, 22),
    dim: wrap(2, 22),
    red: wrap(31, 39),
    green: wrap(32, 39),
    yellow: wrap(33, 39),
    cyan: wrap(36, 39),
  };
}

/**
 * Space-padded columns. Widths come from the plain text and colour is applied
 * per cell afterwards, so ANSI codes never skew the alignment.
 *
 * @param {string[][]} rows  plain text cells
 * @param {((s: string) => string)[]} [styles]  optional per-column painter
 * @returns {string[]} lines
 */
export function columns(rows, styles = []) {
  const widths = [];
  for (const row of rows) {
    row.forEach((cell, i) => {
      widths[i] = Math.max(widths[i] ?? 0, cell.length);
    });
  }
  return rows.map((row) => {
    // Drop trailing empty cells so no padding or colour codes dangle at line end.
    let end = row.length;
    while (end > 1 && !row[end - 1]) end--;
    return row
      .slice(0, end)
      .map((cell, i) => {
        const padded = i === end - 1 ? cell : cell.padEnd(widths[i]);
        return styles[i] ? styles[i](padded) : padded;
      })
      .join("  ");
  });
}
