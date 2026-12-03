import type { APIRoute, GetStaticPaths } from "astro";
import { renderThemeOg, themeOgPaths } from "../../../lib/ogImage";

// /og/themes/<slug>.png: a theme's 1200x630 social card (see src/lib/ogImage.ts).
export const getStaticPaths = (() => themeOgPaths()) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const png = await renderThemeOg(params.slug!);
  return new Response(png, {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
};
