import type { APIRoute } from "astro";
import backlog from "../data/backlog.json";

// Static machine-readable wishlist served at /backlog.json — the planned
// counterpart to /registry.json (published themes). Consumed by the (future)
// `npx wish-themes` CLI and by agents deciding what to wish for.
export const GET: APIRoute = ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";

  const body = {
    version: "1.0.0",
    generatedAt: new Date().toISOString(),
    count: backlog.length,
    wishUrl:
      "https://github.com/syahiidkamil/wishthemes/issues/new?template=theme-wish.yml",
    registry: `${base}/registry.json`,
    items: backlog,
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
