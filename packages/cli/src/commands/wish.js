import { usageError } from "../errors.js";
import { openUrl, wishUrl } from "../wish.js";

export default {
  name: "wish",
  summary: "Open a prefilled GitHub wish for a theme that does not exist yet",
  usage: `wish-themes wish "<idea>" [--no-open] [--json]

Prints a GitHub issue link with the wish form already filled in. In a
terminal it also opens the link in your browser; upvotes on wishes decide
what gets built next. Nothing is sent until you submit the form yourself.

Options:
  --no-open   print the link without opening a browser
  --json      print { "url": ... } only

Examples:
  wish-themes wish "Dark pricing page with a feature comparison table"`,

  async run(ctx, args, opts, env) {
    const idea = args.join(" ").trim();
    if (!idea) throw usageError("wish needs an idea", 'Example: wish-themes wish "Podcast landing page"');
    const url = wishUrl({ idea });

    if (opts.json) {
      ctx.out.json({ url });
      return;
    }
    ctx.out.line(url);
    // Only open a browser for a person at a terminal, never for scripts or agents.
    if (ctx.out.isTTY && !opts["no-open"] && !env.vars.CI) {
      openUrl(url, {
        platform: env.platform,
        onError: (err) => ctx.out.warn(`could not open a browser (${err.message}); open the link above.`),
      });
      ctx.out.note("Opening the wish form in your browser.");
    } else {
      ctx.out.note("Open the link above to submit the wish.");
    }
  },
};
