# Publishing the CLI to npm

One package: `packages/cli/` is published as **`wishthemes`** and installs the `wishthemes`
command (`npx wishthemes ...`). The repository root is the website; it is marked
`"private": true` so it can never be published by accident. Always publish from
`packages/cli/`.

The short version, once you are logged in to npm:

```sh
cd packages/cli
npm publish
```

Version `0.1.0` is already set, so the first publish needs no `npm version`. Later releases
do (see "Releasing a new version later").

## Before the first publish

1. **Node 22.13 or newer** on your machine (`node --version`). Users only need Node 18.3+,
   but the pre-publish check regenerates the shared search module with Node's built-in
   type stripper, which arrived in 22.13.
2. **An npm account with two-factor authentication.** Sign in at https://www.npmjs.com,
   then Account settings > Two-Factor Authentication > "Authorization and writes".
   npm requires 2FA (or a granular token) to publish.
3. **The site is deployed.** The CLI reads `https://wishthemes.com/registry.json`, so what
   it can find and add is whatever the live site publishes. `show` needs registry 1.4
   (`curl -s https://wishthemes.com/registry.json | grep -m1 '"version"'`).
4. **Check the name is still free.** A 404 means free:

   ```sh
   npm view wishthemes
   ```

## 1. Log in

```sh
npm login          # opens the browser; finish the sign-in there
npm whoami         # prints your npm username when it worked
```

## 2. Publish

```sh
cd packages/cli
npm publish --dry-run    # runs the same checks and lists the files, publishes nothing
npm publish
```

`npm publish` first runs `prepublishOnly`, which checks that
`src/generated/catalog-search.js` matches the site's `src/scripts/catalog-search.ts` and
runs the tests. If either fails, nothing is published. Read the message, fix, and re-run.

npm then asks for 2FA: either a browser window opens to approve, or it prompts for the
6-digit code from your authenticator app. On a terminal that cannot prompt, pass the code:
`npm publish --otp=123456`.

If npm answers `403 ... Package name too similar to existing package`, someone has taken a
near-identical name since the last check (npm compares names with punctuation removed).
Nothing was published. Stop and decide on a name before changing anything else.

## 3. Check it from a clean folder

```sh
npm view wishthemes version          # 0.1.0
cd "$(mktemp -d)"
npx wishthemes@latest --version      # 0.1.0
npx wishthemes init                  # .claude/skills/wishthemes/SKILL.md and .agents/skills/wishthemes/SKILL.md
npx wishthemes find "crm dashboard"
npx wishthemes show crm-dashboard    # the card: files, sizes, reading order
npx wishthemes add crm-dashboard
ls wishthemes/crm-dashboard          # components.html  design.md  index.html  photos
```

The npm page is at https://www.npmjs.com/package/wishthemes (the README there is
`packages/cli/README.md`).

## 4. Tell the site it is live

In `src/config/site.ts` set `CLI_PUBLISHED = true`, then run `npm run build` and
`npm run check` at the repository root, commit and push. That removes every "soon" label
and makes `/llms.txt` and every item's card print the commands. Until then, the files written
for agents deliberately print no `npx` command, and `npm run check` fails if one appears.

This step is what switches agents over. The skill people have installed does not know
whether the package exists; it checks `/llms.txt` for the phrase `wishthemes find`, which is
there only when the flag is true. So publish first, flip the flag second, and do not flip it
before the package is really on npm.

Check it after the deploy (the count must be 1 or more):

```sh
curl -s https://wishthemes.com/llms.txt | grep -c "wishthemes find"
```

## Releasing a new version later

1. Make the change in `packages/cli/`, then run `npm test`.
2. If the site's search changed (`src/scripts/catalog-search.ts`), regenerate the copy:
   `npm run build:search`, and commit `src/generated/catalog-search.js`.
3. Bump the version. `packages/cli/` is a subfolder of the site repository, so `npm version`
   changes `package.json` there and does not commit or tag by itself:

   ```sh
   cd packages/cli
   npm version patch --no-git-tag-version   # 0.1.0 -> 0.1.1, for fixes
   npm version minor --no-git-tag-version   # 0.1.x -> 0.2.0, for new commands or flags
   ```

4. Commit the bump, and tag it if you like: `git tag cli-v0.1.1`.
5. `npm publish`, then check with `npx wishthemes@latest --version`.

## If a release is broken

- Publish a fixed patch version. That is almost always the right move.
- Warn people off the bad one: `npm deprecate wishthemes@0.1.1 "broken add, use 0.1.2"`.
- `npm unpublish wishthemes@0.1.1` only works within 72 hours. A version number can never
  be reused, even after unpublishing.
