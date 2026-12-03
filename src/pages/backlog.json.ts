import type { APIRoute } from "astro";
import { loadCatalog } from "../lib/catalog";
import { WISH_URL } from "../config/site";

// Static machine-readable wishlist served at /backlog.json: the planned
// counterpart to /registry.json. Items that have been published (matched by
// their `backlogId`) are removed at build time, so the two never overlap.
// Consumed by the `wish-themes` CLI and by agents deciding what to wish for.
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const { planned } = await loadCatalog();

  const body = {
    version: "1.0.0",
    generatedAt: new Date().toISOString(),
    count: planned.length,
    wishUrl: WISH_URL,
    registry: `${base}/registry.json`,
    items: planned,
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
