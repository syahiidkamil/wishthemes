// Preload: the bundled Playwright browser is not downloaded on this machine, so launch the
// installed Google Chrome (headless, temporary profile) instead. Nothing is installed.
import { createRequire } from "node:module";

const { chromium } = createRequire(process.cwd() + "/")("playwright");
const launch = chromium.launch.bind(chromium);
chromium.launch = (options = {}) => launch({ channel: "chrome", ...options });
