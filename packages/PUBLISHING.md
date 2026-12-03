# Publishing the CLI to npm

Two packages live here:

| Folder | npm name | What it is |
|---|---|---|
| `packages/cli/` | `wish-themes` | The CLI itself (`npx wish-themes ...`). **This is the launch.** |
| `packages/wishthemes-alias/` | `wishthemes` | Optional. A tiny alias that depends on `wish-themes` (`npx wishthemes ...`). |

All launch copy, the site and the README say `npx wish-themes`. Nothing user-facing depends
on the alias, so publishing it is a nice-to-have, attempted second, and npm may refuse it
(step 4). The alias depends on `wish-themes`, so it cannot install until that exists.

## Before the first publish

1. **Node 22.13 or newer** on your machine (`node --version`). Users only need Node 18.3+,
   but the pre-publish check regenerates the shared search module with Node's built-in
   type stripper, which arrived in 22.13.
2. **An npm account with two-factor authentication.** Sign in at https://www.npmjs.com,
   then Account settings > Two-Factor Authentication > "Authorization and writes".
   npm requires 2FA (or a granular token) to publish.
3. **Deploy the site first.** The CLI reads `https://wishthemes.com/registry.json`. Until
   the registry v1.1 build is live, `add design-skill` and asset slugs answer "not found".
4. **Check the names are still free.** A 404 means free:

   ```sh
   npm view wish-themes
   npm view wishthemes
   ```

## 1. Log in

```sh
npm login          # opens the browser; finish the sign-in there
npm whoami         # prints your npm username when it worked
```

## 2. Publish `wish-themes`

```sh
cd packages/cli
npm test                 # all tests should pass
npm pack --dry-run       # the list should be: LICENSE, README.md, package.json, bin/, src/ (24 files)
npm publish
```

`npm publish` first runs `prepublishOnly`, which checks that
`src/generated/catalog-search.js` matches the site's `src/scripts/catalog-search.ts` and
runs the tests. If either fails, nothing is published. Read the message, fix, and re-run.

npm then asks for 2FA: either a browser window opens to approve, or it prompts for the
6-digit code from your authenticator app. On a terminal that cannot prompt, pass the code:
`npm publish --otp=123456`.

## 3. Check it from a clean folder

```sh
npm view wish-themes version          # 0.1.0
cd "$(mktemp -d)"
npx wish-themes@latest --version      # 0.1.0
npx wish-themes search "crm dashboard"
npx wish-themes add inventory-warehouse-admin
ls wishthemes/inventory-warehouse-admin   # components.html  design.md  index.html
npx wish-themes add design-skill          # needs the v1.1 site deployed
```

The npm page is at https://www.npmjs.com/package/wish-themes (the README there is
`packages/cli/README.md`).

## 4. Optional: try the `wishthemes` alias

Only after step 3 works. The launch is already done at this point; this step either adds
a second spelling or ends with an expected refusal.

```sh
cd packages/wishthemes-alias
npm pack --dry-run       # LICENSE, README.md, package.json, bin/wishthemes.js
npm publish
```

**Expected possible outcome: `403 ... Package name too similar to existing package wish-themes`.**
npm blocks a new name that matches an existing one once punctuation is removed
(`wish-themes` and `wishthemes` both become `wishthemes`), and there is no documented
exception for the same owner. If you see this 403, stop there: nothing was published,
nothing is broken, and no page or README needs changing, because none of them mention
`npx wishthemes`. Keep the folder for later. If you want the name anyway, you can ask npm
support (https://www.npmjs.com/support), naming both packages and that you own
`wish-themes`. They are not obliged to say yes.

If it publishes, check from a clean folder: `npx wishthemes@latest --version` should
print `0.1.0`.

## 5. Tell the site it is live

In `src/config/site.ts` set `CLI_PUBLISHED = true`, then build and deploy the site. That
removes every "soon" badge and updates `/llms.txt`.

## Releasing a new version later

1. Make the change in `packages/cli/`, then run `npm test`.
2. If the site's search changed (`src/scripts/catalog-search.ts`), regenerate the copy:
   `npm run build:search`, and commit `src/generated/catalog-search.js`.
3. Bump the version without npm touching git (this is a subfolder of the site repo):

   ```sh
   npm version patch --no-git-tag-version   # 0.1.0 -> 0.1.1, for fixes
   npm version minor --no-git-tag-version   # 0.1.x -> 0.2.0, for new commands or flags
   ```

4. Commit, and tag it if you like: `git tag wish-themes@0.1.1`.
5. `npm publish`, then check with `npx wish-themes@latest --version`.

The alias's dependency is `^0.1.0`, which follows every `0.1.x` release by itself. When
`wish-themes` moves to `0.2.0`, update the alias too: set its dependency to `^0.2.0`, run
`npm version minor --no-git-tag-version` in `packages/wishthemes-alias/`, and publish it.

## If a release is broken

- Publish a fixed patch version. That is almost always the right move.
- Warn people off the bad one: `npm deprecate wish-themes@0.1.1 "broken add, use 0.1.2"`.
- `npm unpublish wish-themes@0.1.1` only works within 72 hours. A version number can never
  be reused, even after unpublishing.
