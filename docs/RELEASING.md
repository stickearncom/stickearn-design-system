# Releasing

How a change becomes a published version of `@stickearn/ui` and `@stickearn/tokens`.

> **Status: not active.** The packages build, but are private and not published. The tooling (Changesets, the release workflow) is in place, but nothing can publish until the owner steps in the checklist below are done. The release workflow stays off until the repository variable `RELEASE_ENABLED` is `true`.

## The flow

1. **You change a published package** (`packages/ui` or `packages/tokens`) in a pull request.
2. **Add a changeset** in the same pull request:

   ```bash
   pnpm changeset
   ```

   Choose the bump and write one or two plain sentences for the changelog. Commit the new file in `.changeset/`.
3. **Merge the pull request.** CI has already passed lint, typecheck and build.
4. **The release workflow opens a "Version Packages" pull request.** It holds the new version numbers and the changelog.
5. **A code owner merges that pull request.** The workflow then publishes both packages to npm, creates the git tags and the GitHub releases.

A change that only touches `apps/`, `docs/` or `.github/` does not need a changeset.

## Choosing the bump

While the version is `0.x`, breaking changes may go in a **minor**. From `1.0.0`, follow this table.

| Change | Bump |
|---|---|
| Fix a visual bug, a11y bug or a typo in a story | patch |
| Add a component, a variant, a size or a token | minor |
| Rename or remove a token, a prop, a variant or a component | **major** |
| Change what a prop value does, or the DOM structure that consumers target in tests | **major** |
| Make a brand look different (new colour values for an existing brand) | minor, and say so |

A token rename is always major, because every product breaks. This is why the neutral token prefix is set in Phase 1, before the first release.

## One version for both packages

`@stickearn/ui` and `@stickearn/tokens` are `fixed` in `.changeset/config.json`: they always get the same version number. A consumer installs two packages and uses one number. If you prefer independent versions, change `fixed` to `linked` or remove it.

## Before the first release: Phase 2 checklist

Do these in order. Do not set `RELEASE_ENABLED` before all of them.

**Packages**

- [x] Library build for `packages/ui`: ESM, `.d.ts` and one precompiled `styles.css`.
- [x] The CSS is scoped so it cannot leak into legacy pages (tested with Vue 3 + ant-design-vue, see [PHASE-2.md](PHASE-2.md)).
- [x] `exports` (through `publishConfig.exports`) and `files` point at `dist/`.
- [x] `react` and `react-dom` are `peerDependencies`.
- [x] `publishConfig.access` is `public`. `license` is `SEE LICENSE IN LICENSE`.
- [ ] **Owner:** remove `"private": true` from both packages (last, together with `RELEASE_ENABLED`).
- [ ] **Owner:** `repository`, `homepage` and `bugs` fields filled in (needs the real GitHub URL).
- [x] The demo brand is excluded: `files` lists `brands/playlog` only, and `check:package` fails if another brand is packed.
- [x] `pnpm pack` in each package, installed in a scratch app: Button, Dialog, Select, Popover, Tooltip, Dropdown menu and a chart render. The same in a Vue page. (Not yet from the real npm registry.)

**Public-package check (every release)**

- [x] `pnpm check:package` (also in CI) packs both packages and checks the file list, the exports, and searches every text file for tokens, e-mail addresses, internal host names and unlisted URLs. It was tested with a planted secret, a planted test brand and a missing file.
- [ ] Still a human check: sample data in stories is fake. The script cannot know.

**npm and GitHub**

- [ ] Create the `@stickearn` organization on npmjs.com (free for public packages). Turn on required two-factor authentication. Keep the owner list short.
- [ ] Create an npm **automation** token with publish rights on that org. Only the CI uses it.
- [ ] In the GitHub repository: *Settings → Environments → New environment* named `npm-release`. Add the secret `NPM_TOKEN`. Turn on **Required reviewers** (one code owner) and limit deployment to the `main` branch.
- [ ] *Settings → Secrets and variables → Actions → Variables*: add `RELEASE_ENABLED` = `true`. This is the last step.

## Provenance

npm provenance proves which commit built a package. It only works when the GitHub repository is public. This repository is private, so provenance is off. See the note in `.github/workflows/release.yml` if that changes.

## If a bad version is published

1. Do not delete it. Others may already use it.
2. Run `npm deprecate "@stickearn/ui@<bad version>" "Use <fixed version>"`.
3. Fix the problem and release a new patch.
4. If a secret was published, rotate the secret first, then follow the steps above.

## Commands

| Command | What it does |
|---|---|
| `pnpm changeset` | Add a changeset |
| `pnpm changeset status` | Show pending changesets and the bumps they cause |
| `pnpm version-packages` | Apply changesets to versions and changelogs (the workflow runs this) |
| `pnpm release` | Build, then publish (the workflow runs this) |
