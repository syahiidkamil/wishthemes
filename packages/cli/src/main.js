import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import add from "./commands/add.js";
import find from "./commands/find.js";
import init from "./commands/init.js";
import list from "./commands/list.js";
import show from "./commands/show.js";
import wish from "./commands/wish.js";
import { logicalCwd, resolveCacheDir, resolveCacheTtlMs, resolveEndpoints } from "./config.js";
import { createContext } from "./context.js";
import { CliError, EXIT, usageError } from "./errors.js";
import { createOutput } from "./output.js";

export const VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;

// Help lists them in the order a session uses them.
const COMMANDS = [init, find, show, add, list, wish];
const BY_NAME = new Map(COMMANDS.flatMap((c) => [c.name, ...(c.aliases ?? [])].map((n) => [n, c])));

const OPTIONS = {
  json: { type: "boolean" },
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
  registry: { type: "string" },
  dir: { type: "string" },
  agent: { type: "string" },
  global: { type: "boolean", short: "g" },
  force: { type: "boolean", short: "f" },
  limit: { type: "string" },
  published: { type: "boolean" },
  planned: { type: "boolean" },
  "no-cache": { type: "boolean" },
  "no-open": { type: "boolean" },
};

const HELP = `wishthemes ${VERSION}
Free interface designs from wishthemes.com for AI coding agents to read and
rebuild: themes (a whole page or app as one index.html with a design.md spec),
UI components, and SVG and raster assets.

Usage: wishthemes <command> [options]

Commands:
${COMMANDS.map((c) => `  ${c.name.padEnd(7)}${c.summary}`).join("\n")}

A usual session:
  wishthemes init                            installs the skill, once per project
  wishthemes find "crm dashboard"            ranked matches with descriptions
  wishthemes show crm-dashboard              its files, sizes and reading order
  wishthemes show crm-dashboard design.md    prints the spec, writes nothing
  wishthemes add crm-dashboard               writes ./wishthemes/crm-dashboard/

Options:
  --json             machine-readable output, on every command
  --registry <url>   use another site origin, e.g. http://localhost:4321
                     (or set WISHTHEMES_REGISTRY)
  --no-cache         fetch fresh data instead of the 10 minute local cache
  -h, --help         help for a command: wishthemes add --help
  -v, --version      print the version

No command asks a question, so an agent can run all of them. Results go to
stdout, hints and warnings to stderr.
Exit codes: 0 ok, 1 error, 2 bad usage, 3 not found, 4 planned but not published.
Also accepted: search for find, info for show, ls for list.
Docs: https://wishthemes.com/docs  Source: https://github.com/syahiidkamil/wishthemes`;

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
      throw usageError(`unknown command "${name}"`, `Commands: ${COMMANDS.map((c) => c.name).join(", ")}. See wishthemes --help.`);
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
      userAgent: `wishthemes-cli/${VERSION} (+https://wishthemes.com)`,
      out,
    });
    const cwd = logicalCwd(io.cwd, io.env);
    await command.run(ctx, args, opts, { cwd, platform: io.platform, vars: io.env, homedir: io.homedir });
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
  if (env.WISHTHEMES_DEBUG) out.note(err?.stack ?? "");
  return EXIT.ERROR;
}
