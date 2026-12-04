import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import add from "./commands/add.js";
import info from "./commands/info.js";
import list from "./commands/list.js";
import search from "./commands/search.js";
import wish from "./commands/wish.js";
import { logicalCwd, resolveCacheDir, resolveCacheTtlMs, resolveEndpoints } from "./config.js";
import { createContext } from "./context.js";
import { CliError, EXIT, usageError } from "./errors.js";
import { createOutput } from "./output.js";

export const VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;

const COMMANDS = [search, add, list, info, wish];
const BY_NAME = new Map(COMMANDS.flatMap((c) => [c.name, ...(c.aliases ?? [])].map((n) => [n, c])));

const OPTIONS = {
  json: { type: "boolean" },
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
  registry: { type: "string" },
  dir: { type: "string" },
  force: { type: "boolean", short: "f" },
  limit: { type: "string" },
  published: { type: "boolean" },
  planned: { type: "boolean" },
  "no-cache": { type: "boolean" },
  "no-open": { type: "boolean" },
};

const HELP = `wish-themes ${VERSION}
Free single-file HTML themes, UI components, SVG and raster assets and agent skills
from wishthemes.com, each documented in markdown your AI coding agent can read.

Usage: wish-themes <command> [options]

Commands:
${COMMANDS.map((c) => `  ${[c.name, ...(c.aliases ?? [])].join(", ").padEnd(14)}${c.summary}`).join("\n")}

Options:
  --json             machine-readable output (search, list, info, add, wish)
  --registry <url>   use another site origin, e.g. http://localhost:4321
                     (or set WISH_THEMES_REGISTRY)
  --no-cache         fetch fresh data instead of the 10 minute local cache
  -h, --help         help for a command: wish-themes add --help
  -v, --version      print the version

Examples:
  npx wish-themes search "crm dashboard"
  npx wish-themes add inventory-warehouse-admin
  npx wish-themes add design-skill

Exit codes: 0 ok, 1 error, 2 bad usage, 3 not found, 4 planned but not published.
Docs: https://wishthemes.com  Source: https://github.com/syahiidkamil/wishthemes`;

/**
 * Runs the CLI once. Every side channel is passed in, so tests and other
 * hosts can drive it without touching the real process.
 *
 * @param {{ argv: string[], env: Record<string, string | undefined>, cwd: string,
 *   platform: string, homedir: string, stdout: any, stderr: any, fetch: typeof fetch }} io
 * @returns {Promise<number>} exit code
 */
export async function main(io) {
  const out = createOutput(io);
  try {
    const { values: opts, positionals } = parse(io.argv);
    if (opts.version) {
      out.line(VERSION);
      return EXIT.OK;
    }
    const [name, ...args] = positionals;
    if (!name || name === "help") {
      const topic = name === "help" && BY_NAME.get(args[0]);
      out.line(topic ? topic.usage : HELP);
      return EXIT.OK;
    }
    const command = BY_NAME.get(name);
    if (!command) {
      throw usageError(`unknown command "${name}"`, `Commands: ${COMMANDS.map((c) => c.name).join(", ")}. See wish-themes --help.`);
    }
    if (opts.help) {
      out.line(command.usage);
      return EXIT.OK;
    }

    const ctx = createContext({
      endpoints: resolveEndpoints(opts.registry, io.env),
      cacheDir: resolveCacheDir(io.env, io.platform, io.homedir),
      cacheTtlMs: resolveCacheTtlMs(io.env),
      useCache: !opts["no-cache"],
      fetch: io.fetch,
      userAgent: `wish-themes-cli/${VERSION} (+https://wishthemes.com)`,
      out,
    });
    const cwd = logicalCwd(io.cwd, io.env);
    await command.run(ctx, args, opts, { cwd, platform: io.platform, vars: io.env });
    return EXIT.OK;
  } catch (err) {
    return report(out, err, io.env);
  }
}

function parse(argv) {
  try {
    return parseArgs({ args: argv, options: OPTIONS, allowPositionals: true, strict: true });
  } catch (err) {
    if (String(err.code).startsWith("ERR_PARSE_ARGS")) throw usageError(err.message);
    throw err;
  }
}

/** Prints an error with its fix hint and picks the exit code. */
function report(out, err, env) {
  if (err instanceof CliError) {
    out.error(err.message, err.hint);
    return err.exitCode;
  }
  if (err?.syscall && err?.code) {
    // Filesystem trouble (permissions, a folder where a file should go).
    out.error(err.message, "Check that the target folder exists and is writable.");
    return EXIT.ERROR;
  }
  out.error(err?.message ?? String(err), "This looks like a bug; please report it at https://github.com/syahiidkamil/wishthemes/issues");
  if (env.WISH_THEMES_DEBUG) out.note(err?.stack ?? "");
  return EXIT.ERROR;
}
