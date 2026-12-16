## Dependency audit alerts

Notes for the `resolve-audit-alerts` skill: fixing `npm audit` and `pnpm audit` alerts with lockfile updates and scoped overrides.

### Conventions
- Commit message and PR title: `security: Fix pnpm audit alerts`, with `npm audit alerts` when only npm projects changed and `audit alerts` when both did. Use something more specific for a single change, e.g. `security: Update semver (GHSA-rfgr-cjwv-66j6)`.
- PR: assign it to yourself, with no reviewers or labels. CODEOWNERS requests reviews.

### Projects
Ship all of them in one branch and PR.
- pnpm: the repo root (workspace `packages/*`), and `tools/make-sbom` with its own lockfile and `pnpm-workspace.yaml`.
- npm: the eight Next.js test apps in `apps/nextjs-testing/*`, and `scripts/regenerate-nextjs-apps`.
- `tools/make-sbom` depends on the private `@devexpress/sbom-toolkit` from GitHub Packages, so `pnpm i` there needs a GitHub Packages token with `read:packages`, which each person provides through their own setup. Without one, it fails with 401. If `pnpm audit` there isn't clean and the install fails with 401, stop that project and report that fixing it needs such a token.

### The Next.js test apps are generated
`pnpm run regenerate-nextjs-apps` deletes and recreates each app with `create-next-app`, adds the overrides from `npmOverrides` in `scripts/regenerate-nextjs-apps/index.js` to its `package.json`, and creates the lockfile with `npm install --package-lock-only --ignore-scripts`. So:
- Keep the `overrides` of all eight apps identical, and change `npmOverrides` together with them, for additions and removals alike. Otherwise the next regeneration undoes the fix. The script adds `overrides` only when `npmOverrides` has entries (it's empty as of 2026-12-16).
- Don't bump `create-next-app`. Its version is pinned in `scripts/regenerate-nextjs-apps/package.json`, must match `latest-versions.js`, and CI checks it against `.generator-meta.json`.
- Leave each app's `.npmrc` alone. It's copied from `apps/nextjs-testing/.npmrc`, with `min-release-age=0.5` and `os`/`cpu` lists.
- Install with `--ignore-scripts`, as the script and CI do.

### Checks CI runs
- Root: `pnpm run lint`, plus `pnpm --filter devextreme-schematics run build` and `run test`.
- Next.js apps (`check-nextjs.yml`): `npm ci`, `devextreme-cli add devextreme-react` and `npm run build`. Locally, `npm ci --ignore-scripts && npm run build` in each app whose lockfile changed is enough. Build the apps one at a time: parallel `next build` runs race on Next's SWC download cache, fail with `ENOENT`, and then fall back to WASM bindings, which Turbopack can't use. After such a failure, run `npm ci --ignore-scripts` in that app again before rebuilding.

### Known quirks
- Root overrides that must stay (2026-12-16):
  - `cross-spawn: 7.1.2`: `pre-commit` 1.2.2, its latest release, depends on cross-spawn 5.x, which has no fix.
  - `"minimatch@<11.0.1"`: `@microsoft/eslint-plugin-sdl` 1.1.0, its latest release, pins `eslint-plugin-n` 17.10.3, which uses minimatch 9. Minimatch has no fix for 9.x or 10.x (GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4); recheck with `gh api /advisories/<GHSA>`.
- The Next.js apps no longer need a minimatch override: `typescript-eslint` 8.74.0 and later depend on `minimatch ^11.0.1`. Update `typescript-eslint` and all `@typescript-eslint/*` packages together, since they share one version and depend on each other exactly.
