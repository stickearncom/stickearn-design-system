# Phase 2: make it shippable

Goal: a fresh app installs the **packed** packages and renders a component with the Playlog brand. This page is the record of how Phase 2 was done and tested. It is not a to-do list. The current release flow is in [RELEASING](../05-release/RELEASING.md).

## Status

All 11 steps are **done**. Steps 1 to 9 were tested on local tarballs. Steps 10 and 11 were done by the owner on 2026-12-15: `@stickearn/ui` and `@stickearn/tokens` are on public npm (`0.1.1`, then `0.1.2`), and Storybook is on Cloudflare Pages. The Phase 2 goal is met.

| # | Step | Result |
|---|---|---|
| 1 | Audit what ships | Done. Findings below |
| 2 | Build `@stickearn/tokens` | Done. CSS, JSON, icon data and the Playlog fonts. The test brand is not packed |
| 3 | Build `@stickearn/ui` JS and types | Done. Vite library mode, ESM, one file per component, `.d.ts` for every file |
| 4 | Precompiled, scoped CSS | Done. `dist/styles.css`, scoped by `scripts/scope-css.mjs` |
| 5 | Clean the dependencies | Done. See "What changed in package.json" |
| 6 | Consume test | Passed. A fresh Vite + React app built with strict types and rendered Button, Dialog, Select, Popover, Tooltip, Dropdown menu, a chart and an icon |
| 7 | Legacy leak test | Passed with limits. See "Legacy test" |
| 8 | Public-package check | Done. `pnpm check:package`, also in CI |
| 9 | Release dry run | Done in a copy. Changesets gave both packages `0.1.0`. `pnpm publish --dry-run` passed |
| 10 | First publish (owner) | Done (2026-12-15). `@stickearn/ui` and `@stickearn/tokens` `0.1.1` are on npm with provenance. Publishing uses npm trusted publishing (OIDC), so no `NPM_TOKEN`. `npm-release` has two required reviewers |
| 11 | Storybook deploy (owner) | Done (2026-12-15). Cloudflare Pages project `stickearn-storybook`, built from `main`. Public by choice, no Cloudflare Access. Crawlers are blocked with `robots.txt`, `X-Robots-Tag: noindex` and a robots meta tag |

## How the build works

`pnpm build` in `packages/ui` runs four things in order:

1. `vite build`: JS, one file per component, hook, lib file and icon file. Libraries such as React, Base UI, Recharts and `@stickearn/tokens` stay external.
2. `vite build --config vite.css.config.ts`: compiles `src/styles/library.css` with Tailwind v4. This includes the shared theme and the Playlog brand.
3. `node scripts/scope-css.mjs`: scopes the CSS (next section).
4. `tsc -p tsconfig.build.json`: `.d.ts` files.

`@stickearn/tokens` has a small `tsc` build for the icon data. Everything else in it is plain files.

**Published exports.** Inside the monorepo the packages still export source files, so Storybook and the web app are unchanged. The published `exports` come from `publishConfig.exports`, which `pnpm pack` and `pnpm publish` apply. The check script confirms the packed `package.json` has no `src/` path.

## How the CSS is scoped

The legacy pages use Vue and ant-design-vue. The library CSS must not change them, and their CSS must not break the library. `scripts/scope-css.mjs` does this:

- Every selector is prefixed with `:is(.ds-root, [data-slot$="-portal"])`. The CSS applies inside an element with class `ds-root`, and inside the portals our components create.
- The global reset (Tailwind preflight), the `body` styles and the theme variables are scoped the same way. Nothing targets `html`, `body` or a bare tag outside the scope.
- **Cascade layers are removed.** Unlayered legacy CSS always beats layered CSS, so layers made our utilities lose to rules such as ant-design-vue's `button` and `h2`. The first version of the test showed this.
- **`:is()` instead of `:where()`.** The scope adds one class of specificity, so our rules beat plain legacy selectors (`button`, `h2`, `.flex`).
- The root resets inherited text styles (font size, weight, number style, spacing). A legacy `<body>` would otherwise flow in.
- Keyframe names get a `ds-` prefix (`ds-spin`, `ds-enter`).

**Rules for people who use the package**

- Put class `ds-root` on the element that holds the React app (the remote's mount root).
- Overlays render outside that element. They are scoped because every `Portal` sets `data-slot="<name>-portal"`. `pnpm lint` runs `scripts/check-portals.mjs`, which fails if a new `Portal` does not.
- Dark mode is the `.dark` class on `<html>` or on a parent of `ds-root`.

## Legacy test (step 7)

Setup: a Vue 3.2 page with ant-design-vue 3.2.15 and legacy CSS, plus a React island using the packed packages. Four builds: legacy only (A), legacy and island (B and C), island only (D). B has legacy classes called `.flex`, `.p-4`, `.hidden`, `.container` and `.grid`, on purpose. C has no such classes.

| Direction | Result |
|---|---|
| Library CSS to legacy page | **No change.** 48 legacy elements, every computed style property equal with and without the library CSS. Pixel diff: 4 pixels, 1/255 each (antialiasing) |
| Legacy CSS to React island, ant-design-vue only (C) | Components look right, dialog and overlays included. Left: inherited custom properties from ant-design-vue (`--antd-*`) and `touch-action: manipulation`. Raw tags such as `<h2>` take ant-design-vue's colour (see limits) |
| Legacy CSS to React island, clashing class names (B) | Properties we set win. Properties we do not set can still leak: a legacy `.p-4 { background: ... }` adds a background to our `.p-4` |

## Limits (known, not fixed)

- **Generic class names.** If the legacy app defines classes with Tailwind-like names (`.flex`, `.p-4`, `.hidden`), those can add properties to our elements. Before the first remote, search the legacy CSS for such names. The fix, if needed, is a Tailwind prefix, which touches every component, so it is a separate decision.
- **Raw tags.** A plain `<h1>`, `<a>` or `<p>` inside `ds-root` can still take legacy tag styles. Our components set their own colours and fonts. Use them, or add classes.
- **Brands.** `styles.css` contains the Playlog brand only. A second product brand needs a scoped build of its own. The test brand is not shipped.
- **Bundle size.** The chart components pull in Recharts. Import only the files you use. The consume app that used a chart built a 760 kB JS file (228 kB gzip).
- **Not tested.** A real Module Federation host, Next.js (the `"use client"` lines are kept in the output, but nobody checked), React 18, and the Select value label (the consume test showed the raw value `a`, not the item label, when `items` was not passed).

## What the audit found (step 1)

- Runtime libraries: `@base-ui/react`, `@shadcn/react`, `class-variance-authority`, `cn`, `react-day-picker`, `recharts`, `shiki`, `sonner`, `@stickearn/tokens`.
- `zod` and `@fontsource-variable/geist` were listed but never imported. Removed.
- `shadcn` and `tw-animate-css` are used at build time only (CSS imports). Moved to `devDependencies`.
- `react` and `react-dom` are now `peerDependencies` (`^19`).
- The Playlog font files lived in `apps/web/public/fonts` and the brand CSS used `/fonts/...` URLs. That would break every consumer. The fonts now live in `packages/tokens/brands/playlog/fonts/` and use relative URLs, so a bundler copies them.
- Seven kinds of overlay had no `data-slot` on their `Portal`. Without it they would be unstyled in the package. Fixed, and guarded by `check-portals`.
- Components import each other as `@stickearn/ui/components/...`. The build maps this to relative paths in JS. The `.d.ts` files keep the package path, which the `exports` map resolves.

## What changed in package.json

| Package | Change |
|---|---|
| `@stickearn/tokens` | `files`, `sideEffects`, `publishConfig`, a `tsc` build, README and LICENSE |
| `@stickearn/ui` | `peerDependencies`, trimmed `dependencies`, `files`, `sideEffects`, `publishConfig`, build script, README and LICENSE |
| Both | `"license": "SEE LICENSE IN LICENSE"`. `"private": true` was removed before the first publish |

## How the first publish was done (2026-12-15)

1. `repository`, `homepage` and `bugs` were set in both `package.json` files.
2. npm: the `@stickearn` organisation was created with two-factor authentication, and each package got a trusted publisher that names this repository and `release.yml`. No npm token was created.
3. GitHub: the `npm-release` environment with required reviewers.
4. `"private": true` was removed from both packages.
5. The repository variable `RELEASE_ENABLED` was set to `true`.
6. A changeset was merged, then the "Version Packages" pull request. The workflow published `0.1.1` with provenance, and `0.1.2` after it.
7. A starter app installed `@stickearn/ui` and `@stickearn/tokens` from npm and rendered a Playlog Button. Done with `0.1.1` in a fresh Vite 8 + React 19 + TypeScript 6 app. Button colour, radius and height matched the brand. Not checked: dark mode and other components.

Storybook hosting (step 11) is in [REPOSITORY-SETUP.md](../06-operate/REPOSITORY-SETUP.md).

## Not in Phase 2

Agent rules, the starter and the component catalog are Phase 3 ([PHASE-3](../01-plan/PHASE-3.md)). The first real consumer (Insight) is Phase 4.
