// Behaviour for <AssetStage>: switch between the set's files, and recolor the
// inline SVG by setting the CSS custom properties it reads on the stage.
// Palettes are derived from the art's own fallback colours (hue shifts and a
// monochrome), so they work for any asset without per-asset configuration.

type Rgb = [number, number, number];

const hexToRgb = (hex: string): Rgb =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb;

const rgbToHex = (rgb: Rgb) =>
  "#" + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, "0")).join("");

function rgbToHsl([r, g, b]: Rgb): Rgb {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb([h, s, l]: Rgb): Rgb {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}

/** Apply a palette to one fallback colour. */
function transform(hex: string, palette: string): string {
  if (palette === "original") return hex;
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  if (palette === "mono") return rgbToHex(hslToRgb([h, 0, l]));
  return rgbToHex(hslToRgb([(h + Number(palette)) % 360, s, l]));
}

function setup(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>("[data-stage]");
  const inputs = Array.from(root.querySelectorAll<HTMLInputElement>("input[data-prop]"));
  const palettes = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-palette]"));
  const fileButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-file]"));
  if (!stage) return;

  const apply = () =>
    inputs.forEach((input) => stage.style.setProperty(input.dataset.prop!, input.value));

  inputs.forEach((input) =>
    input.addEventListener("input", () => {
      palettes.forEach((p) => p.setAttribute("aria-pressed", "false"));
      apply();
    })
  );

  palettes.forEach((button) => {
    const palette = button.dataset.palette!;
    const dots = button.querySelector(".as-dots");
    inputs.slice(0, 4).forEach((input) => {
      const dot = document.createElement("i");
      dot.style.background = transform(input.dataset.default!, palette);
      dots?.append(dot);
    });
    button.addEventListener("click", () => {
      inputs.forEach((input) => (input.value = transform(input.dataset.default!, palette)));
      palettes.forEach((p) => p.setAttribute("aria-pressed", String(p === button)));
      apply();
    });
  });

  root.querySelector<HTMLButtonElement>("[data-copy-css]")?.addEventListener("click", async (e) => {
    const button = e.currentTarget as HTMLButtonElement;
    const css = `:root {\n${inputs.map((i) => `  ${i.dataset.prop}: ${i.value};`).join("\n")}\n}\n`;
    try {
      await navigator.clipboard.writeText(css);
      button.textContent = "Copied";
    } catch (error) {
      console.error("Copy CSS failed", error);
      button.textContent = "Copy failed";
    }
    setTimeout(() => (button.textContent = "Copy CSS"), 1600);
  });

  fileButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const template = root.querySelector<HTMLTemplateElement>(
        `template[data-svg="${CSS.escape(button.dataset.file!)}"]`
      );
      if (!template) return;
      stage.querySelectorAll<HTMLElement>("[data-art]").forEach((art) => {
        // The stage fits the SVG box to the file's own proportions.
        art.style.setProperty("--art-w", template.dataset.w!);
        art.style.setProperty("--art-h", template.dataset.h!);
        art.replaceChildren(template.content.cloneNode(true));
      });
      fileButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    })
  );
}

document.querySelectorAll<HTMLElement>("[data-asset-stage]").forEach(setup);
