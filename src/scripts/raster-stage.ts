// Behaviour for <RasterStage>: switch between the set's images, zoom pixel art
// by whole numbers, and play a sprite sheet's frames from its JSON frame map.
// The player starts paused for people who ask for reduced motion.

interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
  offsetX: number;
  offsetY: number;
  duration: number;
}

const pressOnly = (buttons: NodeListOf<HTMLButtonElement>, chosen: HTMLButtonElement) =>
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === chosen)));

function setupViewer(stage: HTMLElement) {
  const view = stage.querySelector<HTMLImageElement>("[data-view]");
  const sizeLabel = stage.querySelector<HTMLElement>("[data-size-label]");
  if (!view) return;

  const files = stage.querySelectorAll<HTMLButtonElement>("[data-file]");
  files.forEach((button) =>
    button.addEventListener("click", () => {
      pressOnly(files, button);
      view.src = button.dataset.file!;
      view.width = Number(button.dataset.w);
      view.height = Number(button.dataset.h);
      view.alt = `${button.textContent?.trim()} at its own size`;
      view.style.setProperty("--w", button.dataset.w!);
      if (sizeLabel) sizeLabel.textContent = button.dataset.size ?? "";
    })
  );

  const zooms = stage.querySelectorAll<HTMLButtonElement>("[data-zoom]");
  zooms.forEach((button) =>
    button.addEventListener("click", () => {
      pressOnly(zooms, button);
      view.style.setProperty("--zoom", button.dataset.zoom!);
    })
  );
}

function setupPlayer(player: HTMLElement) {
  const frames: Frame[] = JSON.parse(player.dataset.frames ?? "[]");
  const scale = Number(player.dataset.scale) || 1;
  const sprite = player.querySelector<HTMLElement>("[data-frame]");
  const play = player.querySelector<HTMLButtonElement>("[data-play]");
  const count = player.querySelector<HTMLElement>("[data-count]");
  if (!frames.length || !sprite || !play) return;

  let index = 0;
  let timer: number | undefined;

  const draw = () => {
    const f = frames[index];
    Object.assign(sprite.style, {
      left: `${f.offsetX * scale}px`,
      top: `${f.offsetY * scale}px`,
      width: `${f.w * scale}px`,
      height: `${f.h * scale}px`,
      backgroundPosition: `${-f.x * scale}px ${-f.y * scale}px`,
    });
    if (count) count.textContent = `Frame ${index + 1} of ${frames.length}`;
  };

  const tick = () => {
    index = (index + 1) % frames.length;
    draw();
    timer = window.setTimeout(tick, frames[index].duration);
  };

  const setPlaying = (on: boolean) => {
    window.clearTimeout(timer);
    timer = undefined;
    play.setAttribute("aria-pressed", String(on));
    play.textContent = on ? "Pause" : "Play";
    if (on && frames.length > 1) timer = window.setTimeout(tick, frames[index].duration);
  };

  play.addEventListener("click", () => setPlaying(timer === undefined));
  player.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((button) =>
    button.addEventListener("click", () => {
      setPlaying(false);
      index = (index + Number(button.dataset.step) + frames.length) % frames.length;
      draw();
    })
  );

  draw();
  setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

document.querySelectorAll<HTMLElement>("[data-raster-stage]").forEach((stage) => {
  setupViewer(stage);
  stage.querySelectorAll<HTMLElement>("[data-player]").forEach(setupPlayer);
});
