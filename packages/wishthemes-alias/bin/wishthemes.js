#!/usr/bin/env node
// `wishthemes` is an alias: run the real CLI from the wish-themes package.
// Importing its bin runs it with this process's argv, stdio and exit code.
// This deep import relies on wish-themes having no "exports" map; if one is
// added there, export "./bin/wish-themes.js" from it too.
import "wish-themes/bin/wish-themes.js";
