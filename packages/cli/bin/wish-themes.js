#!/usr/bin/env node
import { homedir } from "node:os";
import { main } from "../src/main.js";

// `wish-themes search x | head` closes stdout early; that is not an error.
process.stdout.on("error", (err) => {
  if (err.code === "EPIPE") process.exit(0);
  throw err;
});

process.exitCode = await main({
  argv: process.argv.slice(2),
  env: process.env,
  cwd: process.cwd(),
  platform: process.platform,
  homedir: homedir(),
  stdout: process.stdout,
  stderr: process.stderr,
  fetch: globalThis.fetch,
});
