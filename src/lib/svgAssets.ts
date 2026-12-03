import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { bundleDir } from "./bundleFiles";

// Reads an asset set's SVG files for its detail page: markup that is safe to
// inline (so CSS custom properties reach it), and the custom properties the
// art reads, with their fallback colours, for the recolor demo.

export interface SvgFile {
  name: string;
  /** The SVG without an XML prolog or doctype, ready for inline use. */
  markup: string;
}

export interface ColorProp {
  name: string;
  fallback: string;
}

const PROP_PATTERN = /var\(\s*(--[\w-]+)\s*,\s*([^)]+?)\s*\)/g;

export async function readSvgFiles(slug: string, names: string[]): Promise<SvgFile[]> {
  return Promise.all(
    names.map(async (name) => {
      const raw = await readFile(resolve(bundleDir("assets", slug), name), "utf8");
      const markup = raw
        .replace(/<\?xml[^>]*\?>/i, "")
        .replace(/<!DOCTYPE[^>]*>/i, "")
        .trim();
      if (!markup.startsWith("<svg")) {
        throw new Error(`${slug}/${name} does not start with an <svg> element`);
      }
      return { name, markup };
    })
  );
}

/** Every `var(--x, fallback)` across the files, first fallback wins. */
export function readColorProps(files: SvgFile[]): ColorProp[] {
  const props = new Map<string, string>();
  for (const file of files) {
    for (const [, name, fallback] of file.markup.matchAll(PROP_PATTERN)) {
      if (!props.has(name)) props.set(name, fallback);
    }
  }
  return [...props].map(([name, fallback]) => ({ name, fallback }));
}

/** `#abc` -> `#aabbcc`; anything that is not hex comes back undefined. */
export function toHex6(value: string): string | undefined {
  const hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
  if (!hex) return undefined;
  return `#${hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex}`.toLowerCase();
}
