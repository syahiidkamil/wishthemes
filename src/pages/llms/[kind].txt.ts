import type { APIRoute, GetStaticPaths } from "astro";
import { loadCatalog } from "../../lib/catalog";
import { fitted, sections, type Section } from "../../lib/llmsIndex";

// /llms/themes.txt, /llms/components.txt, /llms/assets.txt: one kind's items,
// one line each, linking the card. Always built, so the URL holds whether or
// not /llms.txt still lists that kind inline. See src/lib/llmsIndex.ts.

export const getStaticPaths: GetStaticPaths = () =>
  (["themes", "components", "assets"] as const).map((kind) => ({ params: { kind } }));

function render(base: string, s: Section, published: number, lines: string): string {
  return `# Wish Themes: ${s.heading.toLowerCase()}

> Every published ${s.kind} of Wish Themes, one line each. The full index of all ${published} items, with how to use them, is ${base}/llms.txt.

Fetch the card linked on a line to see that ${s.kind}'s files, their sizes and the order to read them in. Fetch only what the card tells you to. Never fetch the design files without reading the card first.

## ${s.heading} (${s.count})

${s.intro}

${lines || "None published yet."}
`;
}

export const GET: APIRoute = async ({ site, params }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const catalog = await loadCatalog();
  const section = sections(catalog).find((s) => s.plural === params.kind);
  if (!section) return new Response("Not found", { status: 404 });

  const body = fitted((describe) => render(base, section, catalog.counts.published, section.lines(base, describe)));
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
