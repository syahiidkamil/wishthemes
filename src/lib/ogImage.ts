import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { getCollection } from "astro:content";
import { bundleDir } from "./bundleFiles";

// Social cards for theme pages. LinkedIn, X and Slack show og:image at about
// 1.91:1 and crop anything else, so a 1440x900 thumbnail lost its edges. Each
// theme gets a 1200x630 card cut from its thumbnail at build time: scaled to
// the full width, then cropped from the top, because the top of a page holds
// the header and the headline. Nothing is letterboxed and nothing is committed
// per theme; the card is not in the bundle folder, so it never shows up in
// files.media or bundle.zip.

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** Site-relative URL of a theme's social card. */
export const themeOgPath = (slug: string) => `/og/themes/${slug}.png`;

/** Static paths for /og/themes/<slug>.png, one per published theme. */
export async function themeOgPaths() {
  const themes = await getCollection("themes");
  return themes.map((entry) => ({ params: { slug: entry.id } }));
}

/** The 1200x630 PNG for one theme, cut from its thumbnail.png. */
export async function renderThemeOg(slug: string): Promise<Uint8Array> {
  // sharp ships with Astro (its image service). Import it lazily so pages
  // that never render a card do not load the native module.
  const { default: sharp } = await import("sharp");
  const source = resolve(bundleDir("themes", slug), "thumbnail.png");
  const input = await readFile(source).catch((error: unknown) => {
    throw new Error(`og card for theme ${slug}: cannot read ${source}`, { cause: error });
  });
  const png = await sharp(input)
    .resize({ width: OG_WIDTH, height: OG_HEIGHT, fit: "cover", position: "top" })
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Uint8Array(png);
}
