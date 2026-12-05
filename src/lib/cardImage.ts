import { resolve } from "node:path";
import { getCollection } from "astro:content";
import sharp from "sharp";
import { bundleDir } from "./bundleFiles";

// Card-sized WebP copies of each theme's thumbnail.png, made at build time.
//
// thumbnail.png is the contract's 1440x900 screenshot and stays as it is (the
// registry, the ZIP and the social card use it). Catalog cards show it about
// 320 to 400 CSS pixels wide, and the 24 PNGs came to 11.5 MB on one page, so
// cards and the preview poster load these instead through srcset.

/** Widths offered in srcset: a phone card, a card on a dense screen, the preview poster. */
export const CARD_WIDTHS = [640, 960, 1440] as const;
const WEBP_QUALITY = 80;

export const cardUrl = (slug: string, width: number) => `/cards/${width}/${slug}.webp`;

export const cardSrcset = (slug: string) =>
  CARD_WIDTHS.map((width) => `${cardUrl(slug, width)} ${width}w`).join(", ");

/**
 * How wide a catalog card's image is at each breakpoint of the catalog grid
 * (one column to 560px, two to 900px, three above, in a 1200px container).
 */
export const CARD_SIZES = "(max-width: 560px) calc(100vw - 4.5rem), (max-width: 900px) 46vw, 380px";

/** Static paths for `/cards/<width>/<slug>.webp`. */
export async function cardPaths() {
  const themes = await getCollection("themes");
  return themes.flatMap((theme) =>
    CARD_WIDTHS.map((width) => ({ params: { width: String(width), slug: theme.id } }))
  );
}

export async function renderCard(slug: string, width: number): Promise<Buffer> {
  return sharp(resolve(bundleDir("themes", slug), "thumbnail.png"))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toBuffer();
}
