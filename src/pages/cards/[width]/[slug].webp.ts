import type { APIRoute, GetStaticPaths } from "astro";
import { cardPaths, renderCard } from "../../../lib/cardImage";

// /cards/<width>/<slug>.webp: a theme's thumbnail at card size (see src/lib/cardImage.ts).
export const getStaticPaths = (() => cardPaths()) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const webp = await renderCard(params.slug!, Number(params.width));
  return new Response(webp, {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
};
