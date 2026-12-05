import { CliError } from "./errors.js";

const TIMEOUT_MS = 15_000;
/**
 * Per-file cap. The largest real files are theme photographs, which the site's
 * check keeps under 400 KB; anything this large is a misconfigured or hostile server.
 */
const MAX_FILE_BYTES = 25 * 1024 * 1024;

/**
 * Builds the HTTP helpers around an injected fetch, so tests and other
 * runtimes can swap it.
 *
 * @param {{ fetch: typeof fetch, userAgent: string }} deps
 */
export function createHttp({ fetch, userAgent }) {
  async function request(url, accept) {
    let res;
    try {
      res = await fetch(url, {
        headers: { accept, "user-agent": userAgent },
        redirect: "follow",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (err) {
      throw new CliError(`could not reach ${url} (${describeNetworkError(err)})`, {
        hint: "Check your connection, or point at another origin with --registry <url>.",
        retryable: true,
      });
    }
    if (!res.ok) {
      throw new CliError(`${url} answered HTTP ${res.status}`, {
        hint:
          res.status === 404
            ? "Check the --registry URL; it should be a Wish Themes site origin."
            : "The server had a problem; try again in a minute.",
        retryable: res.status >= 500,
      });
    }
    return res;
  }

  /** GETs a URL and parses it as JSON. */
  async function getJson(url) {
    const res = await request(url, "application/json");
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      throw new CliError(`${url} did not return valid JSON`, {
        hint: "Check the --registry URL; it should serve /registry.json.",
      });
    }
  }

  /** GETs a file as bytes, refusing anything over MAX_FILE_BYTES. */
  async function getBytes(url) {
    const res = await request(url, "*/*");
    const declared = Number(res.headers.get("content-length"));
    if (declared > MAX_FILE_BYTES) throw tooLarge(url);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength > MAX_FILE_BYTES) throw tooLarge(url);
    return buf;
  }

  /** GETs a text file (a card, a spec) as a string. */
  async function getText(url) {
    return (await getBytes(url)).toString("utf8");
  }

  return { getJson, getBytes, getText };
}

function tooLarge(url) {
  return new CliError(`${url} is larger than ${MAX_FILE_BYTES / 1024 / 1024} MB`, {
    hint: "Theme files are small; check that the registry points at the right server.",
  });
}

/** Turns undici's generic "fetch failed" into the reason that matters. */
function describeNetworkError(err) {
  if (err?.name === "TimeoutError") return `timed out after ${TIMEOUT_MS / 1000}s`;
  const cause = err?.cause;
  if (cause?.code) return cause.code;
  return cause?.message || err?.message || String(err);
}
