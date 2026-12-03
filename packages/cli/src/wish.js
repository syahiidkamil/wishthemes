import { spawn } from "node:child_process";
import { REPO } from "./config.js";

const ISSUE_URL = `https://github.com/${REPO}/issues/new`;

/**
 * Prefilled GitHub issue form URL for .github/ISSUE_TEMPLATE/theme-wish.yml.
 * GitHub fills issue-form fields from query parameters named after the
 * field ids (`surface`, `details`).
 *
 * @param {{ idea: string, details?: string }} wish
 */
export function wishUrl({ idea, details }) {
  const params = new URLSearchParams({
    template: "theme-wish.yml",
    title: `[Wish]: ${idea}`,
    surface: idea,
  });
  if (details) params.set("details", details);
  return `${ISSUE_URL}?${params}`;
}

/** Wish URL for a planned backlog item, naming its id so wishes can be matched up. */
export function wishUrlFor(item) {
  return wishUrl({ idea: item.title, details: `Backlog id: ${item.id}` });
}

/**
 * Opens a URL in the default browser without waiting for it.
 * Calls onError if the opener is missing, so the caller can say so.
 */
export function openUrl(url, { platform, onError }) {
  const [cmd, args] =
    platform === "darwin"
      ? ["open", [url]]
      : platform === "win32"
        ? // rundll32 takes the URL as one argument; `start` would reparse & in it.
          ["rundll32", ["url.dll,FileProtocolHandler", url]]
        : ["xdg-open", [url]];
  try {
    const child = spawn(cmd, args, { stdio: "ignore", detached: true });
    child.on("error", onError);
    child.unref();
  } catch (err) {
    onError(err);
  }
}
