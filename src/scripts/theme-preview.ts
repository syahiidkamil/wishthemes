// Behaviour for <ThemePreview>: lazy-load the iframe near the viewport, and
// render it at the chosen device width scaled down to fit the stage.

const PHONE_STAGE = 560; // below this stage width, start on the mobile view

function setup(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>(".tp-stage");
  const frame = root.querySelector<HTMLIFrameElement>(".tp-frame");
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-device-width]"));
  if (!stage || !frame) return;

  let deviceWidth = Number(root.dataset.width) || 1440;

  function layout() {
    const stageWidth = stage!.clientWidth;
    const stageHeight = stage!.clientHeight;
    const scale = Math.min(1, stageWidth / deviceWidth);
    frame!.style.width = `${deviceWidth}px`;
    frame!.style.height = `${Math.ceil(stageHeight / scale)}px`;
    const left = Math.max(0, (stageWidth - deviceWidth * scale) / 2);
    frame!.style.transform = `translate(${left}px, 0) scale(${scale})`;
  }

  function choose(width: number) {
    deviceWidth = width;
    root.dataset.width = String(width);
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(Number(b.dataset.deviceWidth) === width))
    );
    layout();
  }

  buttons.forEach((b) => b.addEventListener("click", () => choose(Number(b.dataset.deviceWidth))));
  if (stage.clientWidth < PHONE_STAGE) choose(390);
  new ResizeObserver(layout).observe(stage);
  layout();

  // Light / dark host (component pages). The framed file is same-origin, so
  // the host sets the two standard hooks on its root: `data-theme`, which a
  // component's dark token set can key on (`:root[data-theme="dark"]`), and
  // `color-scheme`, which flips form controls, scrollbars and `light-dark()`.
  const schemeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-scheme-choice]"));
  let scheme = "light";
  function applyScheme() {
    const doc = frame!.contentDocument?.documentElement;
    if (!doc) return; // not loaded yet; the load handler applies it
    doc.dataset.theme = scheme;
    doc.style.colorScheme = scheme;
  }
  schemeButtons.forEach((b) =>
    b.addEventListener("click", () => {
      scheme = b.dataset.schemeChoice || "light";
      root.dataset.scheme = scheme;
      schemeButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      applyScheme();
    })
  );

  frame.addEventListener("load", () => {
    if (!frame.src) return;
    root.classList.add("is-loaded");
    if (schemeButtons.length) applyScheme();
  });
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      frame.src = frame.dataset.src || "";
    },
    { rootMargin: "300px" }
  );
  observer.observe(root);
}

document.querySelectorAll<HTMLElement>("[data-theme-preview]").forEach(setup);
