import { lstat, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { CliError, usageError } from "../errors.js";
import { columns } from "../output.js";
import { safeTarget } from "../paths.js";

/** The skill's folder name; it matches the `name` in the skill's front matter. */
export const SKILL_FOLDER = "wishthemes";

/*
 * Where agents look for skills (the Agent Skills convention: a folder holding
 * SKILL.md). Two places cover nearly every agent:
 *   .claude/skills/   Claude Code
 *   .agents/skills/   Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode,
 *                     Cline, Amp and about twenty more
 * `markers` are the files and folders that show an agent is used in a
 * project; `homeMarkers` do the same for --global.
 */
const TARGETS = {
  claude: {
    label: "Claude Code",
    skills: [".claude", "skills"],
    markers: [".claude", "CLAUDE.md"],
    homeMarkers: [".claude"],
  },
  universal: {
    label: "agents that read .agents/skills (Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode and others)",
    skills: [".agents", "skills"],
    markers: [".agents", "AGENTS.md", ".codex", ".cursor", ".gemini", ".opencode", ".github/copilot-instructions.md"],
    homeMarkers: [".agents", ".codex"],
  },
};

export default {
  name: "init",
  summary: "Set a project up: install the Wish Themes skill where your agent looks",
  usage: `wishthemes init [--agent <claude | universal | all>] [--global] [--dir <path>] [--json]

Installs the Wish Themes skill, a short SKILL.md that teaches a coding agent
to find a design in the catalog, read it without wasting context, and rebuild
it in your stack. It never asks a question, so an agent can run it too.

Where it goes:
  .claude/skills/wishthemes/   when the project uses Claude Code
                               (it has a .claude folder or a CLAUDE.md)
  .agents/skills/wishthemes/   when it uses Codex, Cursor, Gemini CLI,
                               GitHub Copilot, OpenCode or another agent that
                               reads .agents/skills (it has an AGENTS.md or
                               that agent's folder)
  both                         when neither can be told; delete the one your
                               agent does not read

Run it again to update the skill: the file is replaced when it has changed.

Options:
  --agent <name>   claude, universal or all, instead of detecting
  --global, -g     install for every project: ~/.claude/skills/wishthemes/
                   and ~/.agents/skills/wishthemes/ (Codex and others; some
                   agents keep global skills elsewhere, use --dir for those)
  --dir <path>     install into exactly this folder
  --json           print what was written as JSON

Examples:
  wishthemes init
  wishthemes init --agent claude
  wishthemes init --global`,

  async run(ctx, args, opts, env) {
    if (args.length) throw usageError(`init takes no arguments, got "${args[0]}"`);
    if (opts.dir && (opts.agent || opts.global)) {
      throw usageError("--dir names the exact folder, so it cannot be combined with --agent or --global");
    }
    const root = opts.global ? env.homedir : env.cwd;
    const targets = opts.dir
      ? [{ agent: "custom", label: opts.dir, dir: path.resolve(env.cwd, opts.dir) }]
      : await chooseTargets(root, opts);

    const skill = await findSkill(ctx);
    // Every name is checked before the first fetch or write, as `add` does.
    const plans = targets.map((target) =>
      skill.files.map((f) => ({ name: f.name, path: safeTarget(target.dir, f.name) }))
    );
    const contents = await Promise.all(skill.files.map((f) => ctx.http.getBytes(f.url)));

    const results = [];
    for (const [n, target] of targets.entries()) {
      const files = [];
      await mkdir(target.dir, { recursive: true });
      for (const [i, planned] of plans[n].entries()) {
        files.push({ ...planned, state: await writeIfChanged(planned.path, contents[i]) });
      }
      results.push({ agent: target.agent, dir: target.dir, files });
    }

    if (opts.json) {
      ctx.out.json({ skill: skill.id, detected: targets.every((t) => t.detected), targets: results });
      return;
    }
    const rows = results.flatMap((r) => r.files.map((f) => [display(env.cwd, f.path), f.state]));
    for (const line of columns(rows)) ctx.out.line(line);
    for (const t of targets) if (t.label && t.agent !== "custom") ctx.out.note(`For ${t.label}.`);
    if (targets.length > 1 && targets.every((t) => !t.detected) && !opts.agent) {
      ctx.out.note("No agent folder was found here, so the skill is in both places. Delete the one your agent does not read.");
    }
    ctx.out.note('Start a new agent session, then ask for a design, for example: "Find a Wish Themes dashboard for this app and rebuild it in our stack."');
  },
};

/** The folders to write, from --agent or from what the project (or home folder) contains. */
async function chooseTargets(root, opts) {
  const dirOf = (key) => path.resolve(root, ...TARGETS[key].skills, SKILL_FOLDER);
  const pick = (key, detected) => ({ agent: key, label: TARGETS[key].label, dir: dirOf(key), detected });

  if (opts.agent) {
    const name = String(opts.agent).toLowerCase();
    if (name === "all") return Object.keys(TARGETS).map((key) => pick(key, true));
    if (!TARGETS[name]) {
      throw usageError(`unknown agent "${opts.agent}"`, "Use claude, universal or all. For any other folder: --dir <path>.");
    }
    return [pick(name, true)];
  }

  const markers = opts.global ? "homeMarkers" : "markers";
  const found = [];
  for (const key of Object.keys(TARGETS)) {
    for (const marker of TARGETS[key][markers]) {
      if (await exists(path.resolve(root, marker))) {
        found.push(key);
        break;
      }
    }
  }
  if (found.length) return found.map((key) => pick(key, true));
  return Object.keys(TARGETS).map((key) => pick(key, false));
}

/** The registry's skill entry: the one named like the folder, else the first. */
async function findSkill(ctx) {
  const skills = (await ctx.loadPublished()).filter((i) => i.kind === "skill");
  const skill = skills.find((s) => s.id === SKILL_FOLDER) ?? skills[0];
  if (!skill || !skill.files.length) {
    throw new CliError("the registry lists no skill to install", {
      hint: "Check the --registry URL; it should be a Wish Themes site origin.",
    });
  }
  for (const f of skill.files) {
    if (!/^https?:\/\//.test(f.url)) {
      throw new CliError(`registry gives ${f.name} a non-http URL: ${JSON.stringify(f.url)}`);
    }
  }
  return skill;
}

/** Writes the file unless it already holds exactly these bytes. */
async function writeIfChanged(target, bytes) {
  let current;
  try {
    current = await readFile(target);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
  if (current && Buffer.compare(current, bytes) === 0) return "unchanged";
  await writeFile(target, bytes);
  return current ? "updated" : "installed";
}

async function exists(p) {
  try {
    await lstat(p);
    return true;
  } catch (err) {
    if (err.code === "ENOENT" || err.code === "ENOTDIR") return false;
    throw err;
  }
}

/** Relative paths read better; fall back to absolute when outside cwd. */
function display(cwd, p) {
  const rel = path.relative(cwd, p);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? rel : p;
}
